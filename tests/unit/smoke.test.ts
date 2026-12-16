import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { parse } from "yaml";

test("the map declares the five stack layers in order", () => {
  const map = parse(
    readFileSync(new URL("../../content/map.yaml", import.meta.url), "utf8"),
  );

  expect(map.layers).toEqual([
    "models",
    "agents that do work",
    "places where code runs",
    "data and memory",
    "checking and monitoring",
  ]);
});
