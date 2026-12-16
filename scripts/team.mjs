// LOCKED. Keeps every lane on the latest framework and inside its own folders.
//   pnpm sync      get the newest main, then list any framework changes to read
//   pnpm check     includes the lane check below
import { execFileSync } from 'node:child_process';

const LANES = {
  1: ['src/modal/', 'starters/', 'facts/modal.yaml', 'progress/P1.md'],
  2: ['src/devin/', 'facts/devin.yaml', 'progress/P2.md'],
  3: ['src/map/', 'src/concepts/', 'src/setup/', 'demo/', 'README.md', 'progress/P3.md'],
};
const FRAMEWORK = ['AGENTS.md', 'PLAN.md', 'plan_light.md', 'decisions', 'src/kit', 'src/layouts', 'src/pages', 'src/styles', 'scripts', '.github',
  'package.json', 'pnpm-lock.yaml', 'astro.config.mjs', 'tsconfig.json', '.gitignore'];

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trimEnd();
const lines = (t) => t.split('\n').filter(Boolean);
const stop = (m) => { console.error(`\nSTOP: ${m}\n`); process.exit(1); };
const isFramework = (f) => FRAMEWORK.some((x) => f === x || f.startsWith(x + '/'));
const branch = process.env.GITHUB_HEAD_REF || git('rev-parse', '--abbrev-ref', 'HEAD');
const fetch = () => { try { git('fetch', 'origin', 'main'); } catch { stop('Could not reach GitHub. Check the connection, then try again.'); } };
const missing = () => lines(git('diff', '--name-only', 'HEAD...origin/main', '--', ...FRAMEWORK));

if (process.argv[2] === 'sync') {
  fetch();
  if (git('status', '--porcelain')) stop('Commit your work first, then run pnpm sync again.');
  const changed = missing();
  const commits = git('log', '--format=  %h %an, %ar: %s', 'HEAD..origin/main');
  try { git('merge', '--no-edit', 'origin/main'); } catch {
    try { git('merge', '--abort'); } catch {}
    stop('Your branch clashes with main. Nothing was changed. Tell your human.');
  }
  console.log(commits ? `New commits added to your branch:\n${commits}` : 'You already have the newest main.');
  if (changed.length) console.log(`\nTHE FRAMEWORK CHANGED. Read these before you build:\n${changed.map((f) => '  ' + f).join('\n')}`);
  console.log(`\nLatest commit on main: ${git('log', '-1', '--format=%h %an: %s', 'origin/main')}`);
  if (branch === 'main') console.log('You are on main. Make a branch with your lane in its name before editing.');
} else {
  if (branch === 'setup/starter') process.exit(0); // the first push only
  if (!process.env.CI) fetch();
  if (branch === 'main') { if (!process.env.CI && git('status', '--porcelain')) stop('You are editing main. Make a branch first.'); process.exit(0); }
  const old = missing();
  if (old.length) stop(`The team framework changed. Run pnpm sync, read these, then try again:\n  ${old.join('\n  ')}`);
  const files = [...new Set([...lines(git('diff', '--name-only', '--no-renames', 'origin/main...HEAD')),
    ...lines(git('diff', '--name-only', '--no-renames', 'HEAD')), ...lines(git('ls-files', '--others', '--exclude-standard'))])];
  const lane = /(?:^|[/_-])p([123])(?=[/_-]|$)/i.exec(branch)?.[1];
  const isFrameworkBranch = /framework/i.test(branch) || (!lane && files.every(isFramework));
  if (!isFrameworkBranch && !lane) stop(`Put your lane in the branch name, for example p1/modal-model. Yours is "${branch}".`);
  const ok = isFrameworkBranch ? isFramework : (f) => LANES[lane].some((x) => f === x || (x.endsWith('/') && f.startsWith(x)));
  const bad = files.filter((f) => !ok(f));
  if (bad.length) stop(`${isFrameworkBranch ? 'A framework branch' : 'P' + lane} may not change:\n  ${bad.join('\n  ')}`);
  console.log(`Lane check passed (${isFrameworkBranch ? 'framework' : 'P' + lane}, ${files.length} files).`);
}
