# AGENTS.md: a playable map of AI tools

Rules for coding agents building this project: a wiki that teaches newcomers AI tools through playable models, a map of the field, official docs and small builds.

Version: 16 Dec 2026.

**Read before your first task:**

1. [docs/PRODUCT.md](docs/PRODUCT.md): what we are building and why. Most judgement calls are settled there.
2. [docs/SPEC.md](docs/SPEC.md): formats for snapshots, fact sheets, content schemas and models.
3. This file: how to work, the stack, and the task list.

This file is kept under 16 KB so agent tools that truncate long rule files still load all of it.

## How to work

1. One task per session, one pull request per task, taken from the task table in order. Do not start a task until every task it depends on is merged and every human gate it depends on is recorded.
2. Each task has a GitHub issue titled with its ID. The issue tracks status; this file is the spec.
3. Stay inside the task. A change to the stack, schemas, formats or folder layout needs its own task; propose it in the pull request description instead.
4. Never state a fact about a tool that the dated docs snapshot does not support. Cite it through a fact sheet claim. If the docs are silent, leave `TODO(source)` and list it in the pull request.
5. Run `pnpm check` before opening the pull request. It must pass.
6. When a task is ambiguous, ask in the pull request rather than guess.
7. Real vendor runs (a tutorial marked `run`) use only the keys stored as Devin secrets and stay within the spending cap a human set. Without a cap, mark the tutorial `derived`.
8. Do not do human-only work.

## Human-only work

Not for agents: these need judgement, money or accounts. Each is a gate in the task table.

| Gate | Work |
| --- | --- |
| H1 | Confirm the stack and the map's layers |
| H2 | Create Devin and Modal accounts; store keys as Devin secrets, never in the repository; set a spending cap per vendor |
| H3 | Review vendor terms: committing doc snapshots to this repository, quoting code samples, using vendor images. Keep the repository private until done |
| H4 | Review each fact sheet before its page is built (approving the fact sheet pull request counts) |
| H5 | Run the phase 0 test in PRODUCT.md and record the go, change or stop decision in an issue |

## Stack

| Area | Choice |
| --- | --- |
| Site | Astro, static output, content collections |
| Interactive parts | React islands, TypeScript in strict mode; step text also rendered to static HTML |
| Diagrams and models | SVG drawn by React from description files; no canvas, no image files |
| Schemas | Zod, shared by content collections and the engine |
| Styles | CSS variables from one design-token file; no UI framework |
| Search | Pagefind, built at build time |
| Tests | Vitest for units, Playwright for pages and players, axe checks in Playwright |
| Tooling | pnpm, Node LTS pinned in `.nvmrc`, GitHub Actions running `pnpm check` on every pull request and uploading the built site and Playwright traces as artifacts |
| Hosting | Any static host, chosen later. The site must build to static files. |

`pnpm check` runs, in order: format check, `astro check` and `tsc`, Vitest, `astro build` (which validates content, slugs and claim ids), link check, Playwright.

## Repository layout

```text
AGENTS.md                               this file
docs/PRODUCT.md, docs/SPEC.md           product and formats
docs-snapshots/<vendor>/<YYYY-MM-DD>/   vendor docs, one markdown file per page
facts/<tool>.yaml                       fact sheets: claims, each with a snapshot URL
content/
  map.yaml                              layers of the map
  tools/ concepts/ setups/ tutorials/ exercises/ builds/   one .mdx per page
models/<slug>.model.yaml                engine descriptions
starters/<build-slug>/                  starter files, check script, finished example
src/engine/                             schemas, player, exercise checker
src/components/                         MapView, HoverCard, ModelPlayer, Sources, StepView
src/layouts/                            one layout per page type
scripts/                                ingest, diff-snapshots, check-links
tests/
```

## Tasks

| ID | Task | Depends on | Done when |
| --- | --- | --- | --- |
| T01 | Repository skeleton: stack, `pnpm check`, CI | H1 | CI runs `pnpm check` green; an empty home page builds |
| T02 | Ingest script for both docs sources into a dated snapshot (format in SPEC.md); diff script | T01, H3 | Snapshot committed; every page has its own file and URL; a rerun makes a new dated folder; diff lists changed pages |
| T03 | Modal fact sheet | T02 | Covers every item in PRODUCT.md "Depth" (how it works, ways in, auth, setup, configuration, integrations, pricing, limits, errors, operation, choosing); every source URL is in the snapshot index; H4 done |
| T04 | Modal tool page with a hand-built model (phase 0, no engine) | T03 | Every tool-page field shows, including a full "In your stack" section; the model plays call, start, run, idle, scale to zero, with each step's source; labelled a simplification; follows the player test contract; a Playwright test clicks through it by test id and by keyboard |
| T05 | Devin fact sheet | T02 | As T03, for Devin |
| T06 | Devin tool page with a hand-built model | T05 | As T04; the model plays task, plan, work in its machine, pull request |
| T07 | Zod schemas for all page types, fact sheets and the model format | T01, H5 go | Fixture pages with a missing field, a broken slug or an unknown claim id fail the build |
| T08 | Engine player: renders any model file; controls, clock and `when`; step forward and back; click an actor for its card | T07 | Playwright passes on three fixture models of different shapes, one with controls |
| T09 | Rebuild the Modal and Devin pages from model files | T04, T06, T08 | T04's and T06's Playwright tests pass unchanged against the new pages |
| T10 | Hover cards, concept pages by the two-use rule, backlinks | T07 | A slug used once shows only a hover card; used twice gets a page; backlinks list every linking page |
| T11 | Layouts for every page type; Sources block from claims; draft banner; stale banner | T07 | Each layout renders its fixture; the stale banner shows on a fixture over 30 days old, computed in the browser |
| T12 | Joined models; the Devin on Modal setup page | T08, T09 | The combined model shows which tool does each part; every step cites Devin or Modal docs; cost note states the Devin plan Outposts needs |
| T13 | Map home page from map.yaml and tool `layer` fields | T11 | All layers show; verified tools link to their pages; empty layers say coming |
| T14 | Tutorials: first Modal function; first Devin task to a merged pull request | T11 | Each step has a check; runStatus label shows; derived tutorials say not run |
| T15 | Exercises with the checker, 2 or 3 per tool | T08 | Each exercise passes with the intended answer and fails with a wrong one, in tests |
| T16 | Builds: brief, starter folder, hints one at a time, check script, "what you built" page | T11 | Each build's check passes on the finished example and fails on the starter, in CI |
| T17 | Search and the site's own llms.txt | T11 | Search finds every verified page by title and by model step text; llms.txt lists every verified page |
| T18 | Write the version 0 concept files (about 20, listed in PRODUCT.md) | T03, T05, T10 | Each has a sourced definition; no concept link on the site is broken |
| T19 | Weekly monitoring: ingest, diff, open an issue listing claims and pages whose sources changed; bump lastChecked where nothing changed | T02, T07 | Tests with a changed and an unchanged fixture snapshot open the right issue and bump the right dates |

T01 to T06 are phase 0. T07 onward starts only after H5 records a go decision.

## Writing rules for content

- Practical and specific: real command names, SDK calls, settings, limits and error messages, each sourced. A sentence that would fit any tool says nothing; cut it or make it specific.
- Simple words for hard things. Never drop a hard part to keep a page short.
- Our own words. Never copy a sentence from vendor docs. Commands, settings and code identifiers are used exactly as the docs give them.
- Sentences under 25 words. Every term a newcomer may not know links to its concept.
- No claim without a fact sheet claim behind it.
- Every model states what it simplifies in its `simplification` field.
- No vendor images or copied code samples until H3 is done.

## Definition of done for every task

- `pnpm check` passes in CI
- The pull request description lists the task's "Done when" items, each ticked with how it was verified
- UI changes include screenshots or a Playwright trace
- New facts are cited; open `TODO(source)` items are listed
- Nothing outside the task changed
