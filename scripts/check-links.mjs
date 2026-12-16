import { readdir, readFile } from "node:fs/promises";
import { extname, join, posix } from "node:path";
import { parse } from "parse5";

const dist = "dist";
const origin = "https://example.invalid";

async function listFiles(directory, prefix = "") {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (entry.isDirectory()) {
      files.push(...(await listFiles(join(directory, entry.name), path + "/")));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }
  return files;
}

function inspectHtml(html) {
  const anchors = new Set();
  const links = [];
  let baseHref;
  function visit(node) {
    const href = node.attrs?.find(({ name }) => name === "href")?.value;
    if (node.tagName === "base") {
      baseHref ??= href;
    } else if (href !== undefined) {
      links.push(href);
    }
    for (const { name, value } of node.attrs ?? []) {
      if (name === "id" || (name === "name" && node.tagName === "a")) {
        anchors.add(value);
      }
    }
    node.childNodes?.forEach(visit);
  }
  visit(parse(html));
  return { anchors, links, baseHref };
}

function getPageUrl(path) {
  const route = path.replace(/(^|\/)index\.html$/, "$1");
  return new URL(
    "/" + route.split("/").map(encodeURIComponent).join("/"),
    origin,
  );
}

const files = new Set(await listFiles(dist));
const htmlPaths = [...files].filter((path) => extname(path) === ".html");
if (htmlPaths.length === 0) {
  console.error("No HTML files found in dist/.");
  process.exit(1);
}

const pages = new Map();
for (const path of htmlPaths) {
  pages.set(path, inspectHtml(await readFile(join(dist, path), "utf8")));
}

const broken = [];
let checked = 0;
for (const [path, { links, baseHref }] of pages) {
  const pageUrl = getPageUrl(path);
  const base =
    baseHref === undefined
      ? pageUrl
      : (URL.parse(baseHref, pageUrl) ?? pageUrl);
  for (const href of links) {
    try {
      const url = new URL(href, base);
      if (
        url.origin !== origin ||
        !["http:", "https:"].includes(url.protocol)
      ) {
        continue;
      }
      checked++;
      const pathname = decodeURIComponent(url.pathname.slice(1));
      const target = files.has(pathname)
        ? pathname
        : posix.join(pathname, "index.html");
      if (!files.has(target)) {
        broken.push(`${path}: ${JSON.stringify(href)} (missing file)`);
        continue;
      }
      const fragment = decodeURIComponent(url.hash.slice(1)).split(":~:")[0];
      if (
        fragment &&
        fragment.toLowerCase() !== "top" &&
        pages.has(target) &&
        !pages.get(target).anchors.has(fragment)
      ) {
        broken.push(`${path}: ${JSON.stringify(href)} (missing fragment)`);
      }
    } catch {
      broken.push(`${path}: ${JSON.stringify(href)} (invalid URL)`);
    }
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links:\n${broken.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${checked} internal links across ${pages.size} HTML files.`,
  );
}
