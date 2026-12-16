# PLAN.md: a playable map of AI tools

This file is the single source of truth for coding agents building this project. Part 1 says what we are building and why. Part 2 says how to build it, task by task. Read all of Part 1 before your first task: most judgement calls in Part 2 are settled by it.

Version: 16 Dec 2026.

---

# Part 1: The product

## What we are building

A wiki of AI tools for people who are new to AI and want to use it. Every tool is explained by a small **playable model** that the reader operates, placed on a shared **map** of the field, with every claim traced to the tool's **official documentation**. The reader finishes each tool by **building** one small real thing with it.

The promise to the reader: pick any tool, and within minutes you can explain what it does, how it works, and when you would use it. Within 15 minutes you have made something with it. By the end of its pages you can put the tool into your own stack and run it for real work.

## Depth: practical and deep, never high-level

This is the rule most likely to be broken, so it comes first. A page that leaves the reader with only a high-level impression ("Modal is serverless GPUs for AI") has failed, however clear it is.

**The test for every tool:** after its pages, can the reader go and implement the tool within their own stack, without going back to the official docs for the basics? That means they know:

- **How it actually works:** the real moving parts, what happens on each call or task, and where state lives.
- **How to connect it:** the ways in (SDK, CLI, API, web app, integrations), what authentication it needs, and how it fits beside the tools they already use.
- **How to set it up:** accounts, keys and secrets, configuration, and the first real run.
- **What it costs and where it breaks:** the pricing model, limits and quotas, common errors and what they mean, what it is bad at.
- **How to run it day to day:** checking results, debugging, monitoring, and handing work to it well.
- **How to choose:** when to use it, when not to, and what to use instead.

The playable model gives the first picture fast. It is the entrance to the depth, not a replacement for it. Plain language is about how we explain, never about how much we leave out: explain the hard parts simply, do not drop them.

## The problem it solves

A newcomer hits three walls, in this order:

1. **No map.** They hear tool names with no idea what kind of thing each one is, which layer it sits in, or which tools are alternatives and which combine.
2. **No vocabulary.** Official docs assume terms the newcomer has never seen.
3. **No way to try.** Trying a real tool needs an account, a card, a terminal and an hour, before they know whether it is relevant.

Docs are accurate but assume the vocabulary. Chatbots explain terms but are often out of date and give no stable picture. Nothing gives the map. Every feature below exists to remove one of these walls.

## Who it is for

The **capable outsider**: smart, motivated, not a software engineer, wanting to build or run something with AI. Founders, operators, analysts, students, people changing field.

The bet behind this: coding agents now write most of the syntax. What a person still has to bring is knowing what exists, what each piece does, how pieces fit, and how to check the result. So the wiki teaches a working understanding, detailed enough to direct an agent precisely and to catch its mistakes. Tutorials teach what to ask for and how to check it worked, and show the real commands and code so nothing is hidden.

When you write anything a reader sees, write for this person.

## The four core ideas

1. **The map.** The home page shows the AI tool stack in layers (for example: models, agents that do work, places where code runs, data and memory, checking and monitoring). Every tool has a position on it. It answers "what kind of thing is this?" before any page is read.
2. **The playable model.** Each tool page opens with a miniature simulation the reader operates. On the Modal page, you call a function and watch a container start, run and scale to zero. On the Devin page, you hand over a task and watch it plan, work in its own machine and open a pull request. No account, no cost. Every model is labelled as a simplification.
3. **The docs as ground truth.** Pages are built from official documentation, rewritten for a newcomer, and show their sources and the date they were last checked.
4. **Learning by building.** With no account, the reader plays the model, does exercises and follows a tutorial inside it. Then, on their own account, they make one small build. Each step has a check.

## Page types

Every tool page offers five depths the reader chooses between: 30 seconds (definition and playable model), 5 minutes (how it works), in your stack (the practical reference), do it (exercises and a tutorial in the model), build it (a small build on your own account). The first two are the way in; the last three are where most of the page's substance lives.

| Page | Job | Contents |
| --- | --- | --- |
| Map (home) | Orientation | Layers, every tool placed. Click a layer to learn what that kind of tool is for; click a tool to open its page. |
| Tool | What it is, how it works, how to use it in your stack | One plain sentence; the playable model; how it works in detail (parts, what happens per call or task, where state lives); in your stack (ways in, authentication, setup, configuration, integrations, pricing model, limits, common errors, day-to-day operation); when you would and would not use it; position on the map, alternatives, partners; concepts it relies on; a closing "Check your understanding" quiz; sources and last-checked date |
| Concept | One idea, explained once | Plain definition, one small diagram, where it appears. Shown as a hover card wherever the word appears. Full page only when two or more pages use it. |
| Setup | How tools combine to reach a goal | Named by the goal, not the tools. Combined model showing which tool does which part; sequence of events; setup steps from both vendors' docs |
| Tutorial | One real task, start to finish, with no account | Run step by step inside the playable model, showing the real commands, prompts and outputs from the docs; then a replay. Labelled "run by us on [date]" if we ran the same steps on a real account, or "derived from docs, not run". |
| Exercise | Practice inside the model | A goal and a check, no account needed |
| Build | One small real thing, on the reader's own account | Brief, prerequisites (accounts and plan), cost note, starter files, hints one at a time, a check script the reader runs, a "what you built" page showing their own result |

## The four learning layers

Every tool is taught through four layers. The reader moves down them: understand, do, verify, inspect. Do not confuse these with the map's layers, which are categories of tools.

1. **Teaching.** The written content: what the tool is, how it works, the words it uses.
2. **Execution.** The reader runs the real thing: commands, SDK calls, deployed code.
3. **Provider UI.** The reader verifies the result where the vendor shows it: the Modal dashboard, the pull request on GitHub. Layer 3 is what the vendor chooses to show you.
4. **Technical interface.** The reader inspects the machine directly: consoles, logs, shells into a sandbox, raw API responses. Layer 4 is what the machine will tell you if you ask it directly: uglier than the dashboard, but complete. For a tool with no sandbox, layer 4 is whatever its lowest-level observable interface is: a SQL console, raw JSON, a log stream.

Layer 4 per tool is its inspection inventory, listed on the tool page. Modal: logs (`modal logs`), `modal shell` (a terminal inside the container), container and function-call inspection, and the `Sandbox` primitive that Devin Outposts run on. Devin: the machine view inside a session (shell, editor, browser), session logs and the API.

**The playable model simulates layers 2 to 4.** A model can show the call being made, a miniature dashboard panel, and a console pane streaming what the tool would print, so the reader rehearses the full "I did a thing, the dashboard changed, the console shows why" rhythm with no account. Layer 1 is the page around it.

Tutorial and build checks live at layers 3 and 4 wherever possible: not "did the command exit zero" but "can you see the app on the dashboard" and "can you find the log line". In the tutorial these are the model's simulated dashboard and console; in the build they are the reader's real dashboard and logs.

## Practice and build

Everything before the build works with no account, no card and no terminal. Each tool has four rungs, each with a clear finish and a check:

1. **Play the model.** The visualisation at the top of the tool page: step through it, click actors, change settings.
2. **Exercises in the playable model.** Modal: "the first call is slow; change one setting so the tenth call is fast". Devin: "this task description gets a poor result; add the missing details (what done looks like, which files, how to test) so Devin succeeds". The reader picks from structured options, because a static site cannot judge free text.
3. **A tutorial in the playable model.** One real task, start to finish, run inside the model. The reader sees the real commands, prompts and outputs from the docs, but nothing runs on a vendor account. Modal: deploy a first function. Devin: take a first task to a merged pull request.
4. **A small build on your own account,** about 15 minutes, counted from when the reader has the vendor account it needs. Starter files make sure a first run cannot fail for reasons unrelated to the tool, and keep the build small enough to fit the time.
   - Modal: put a small function online that anyone can call through a link.
   - Devin: have Devin add one feature to a practice repository, then review and merge its pull request.
   - Setup (advanced): have Devin train a small model on a Modal GPU, following the vendors' own walkthrough (https://docs.devin.ai/tutorial-library/post-training-modal.md). Devin Outposts needs a paid Devin plan (Pro, Max or Teams, per https://docs.devin.ai/cloud/outposts/overview.md); the cost note says so before the reader starts. This setup takes longer than 15 minutes and states its expected time up front.

Builds state the cost and required plan up front. Their checks are scripts the reader runs (for example, call the deployed link and compare the answer), shipped in the starter files. The "what you built" page in version 0 is a static page showing the reader's own result (a live Modal link, a merged pull request); a hosted result page comes later. A hosted in-browser workspace comes later, after the format is proven.

## Version 0 scope

Two tools, Devin and Modal. They sit in different layers (an agent, and a place to run code) and have a real, documented integration: Devin Outposts on Modal (https://docs.devin.ai/cloud/outposts/overview.md, https://modal.com/docs/devin).

1. Setup: let an AI engineer use rented GPUs (Devin on Modal)
2. Tool pages: Devin, Modal
3. Map: the full layer structure, these two tools placed, other layers shown as coming. Proposed layers, to be confirmed in H1: models; agents that do work; places where code runs; data and memory; checking and monitoring
4. Tutorials, run in the playable model with no account: a first Devin task to a merged pull request; a first function deployed on Modal
5. Exercises (2 or 3 per tool) and one build per tool
6. 22 concepts: large language model, prompt, AI agent, session, sandbox, container, image, serverless, cold start, volume, secret, environment variable, control plane and data plane, queue, repository, pull request, GPU, fine-tuning, API, endpoint, deployment, CLI
7. A "Check your understanding" quiz at the end of each tool page

## Phases

| Phase | Output | Test |
| --- | --- | --- |
| 0. Proof by hand | Modal and Devin tool pages with hand-built models. No engine. | A small group of testers learns both tools from the pages and finds it enjoyable and clear (a qualitative check) |
| 1. Engine | Schemas, player, layouts; phase 0 pages rebuilt from model files | Phase 0 tests pass unchanged |
| 2. First slice | Devin on Modal setup page | Which tool does which part is clear |
| 3. Version 0 | Everything in Version 0 scope | No term a tester had to look up elsewhere; builds finished without help |
| 4. Scale | Monitoring, more tools | A new tool goes from docs to published in days |

**Stop rule:** if the phase 0 testers do not find learning from the pages enjoyable and clear, the format is rethought before any engine is built. Agents do not start phase 1 tasks until H5 records a go decision.

## Quality bar

Four failures matter more than any feature:

- **A page that stays high-level.** If a reader could not implement the tool in their own stack after its pages, the page is not done, whatever else passes.
- **A model that teaches something false.** Every model step must rest on a doc page. Every model says what it simplifies.
- **A stale page.** Every page shows when it was last checked. A page past 30 days says so.
- **A build that fails for reasons unrelated to the tool.** Starter files, stated costs, a check at each step.

**Look and feel.** The UI is very clean and simple, with [ElevenLabs](https://elevenlabs.io) as the visual inspiration: generous white space, a restrained palette, clear type, and nothing on screen that does not help the reader understand. The playable model follows the same style.

Every page also meets a baseline: the playable model works by keyboard and with a screen reader (each step's text is announced); it respects reduced motion; it works on a 360-pixel-wide phone screen; and every step's text is also in the static HTML, so the page reads without JavaScript and search can index it.

---

# Part 2: How to build it

## How to work

1. One task per session, one pull request per task, taken from the task table in order. Do not start a task until every task it depends on is merged and every human gate it depends on is recorded.
2. Each task has a GitHub issue titled with its ID. The issue tracks status; this file is the spec.
3. Stay inside the task. A change to the stack, schemas, formats or folder layout needs its own task; propose it in the pull request description instead.
4. Never state a fact about a tool that the dated docs snapshot does not support. Cite it through a fact sheet claim. If the docs are silent, leave `TODO(source)` and list it in the pull request.
5. Run `pnpm check` before opening the pull request. It must pass.
6. When a task is ambiguous, ask in the pull request rather than guess. Use Part 1 to settle judgement calls.
7. Real vendor runs (a tutorial marked `run`, a build's finished example) use only the keys stored as Devin secrets and stay within the spending cap a human set. Without a cap, mark the tutorial `derived`.
8. Do not do human-only work.

## Human-only work

Not for agents: these need judgement, money or accounts. Each is a gate in the task table.

| Gate | Work |
| --- | --- |
| H1 | Confirm the stack and the map's layers |
| H2 | Create Devin and Modal accounts; store keys as Devin secrets, never in the repository; set a spending cap per vendor |
| H3 | Review vendor terms: committing doc snapshots to this repository, quoting code samples, using vendor images. Keep the repository private until done |
| H4 | Review each fact sheet before its page is built (approving the fact sheet pull request counts) |
| H5 | Run the phase 0 tester sessions and record the go, change or stop decision in an issue |

## Stack

| Area | Choice |
| --- | --- |
| Site | Astro, static output, content collections |
| Interactive parts | React islands, TypeScript in strict mode; step text also rendered to static HTML |
| Diagrams and models | SVG drawn by React from description files; no canvas, no image files |
| Schemas | Zod, shared by content collections and the engine |
| Styles | CSS variables from one design-token file; no UI framework; clean and simple, see "Look and feel" |
| Search | Pagefind, built at build time |
| Tests | Vitest for units, Playwright for pages and players, axe checks in Playwright |
| Tooling | pnpm, Node LTS pinned in `.nvmrc`, GitHub Actions running `pnpm check` on every pull request and uploading the built site and Playwright traces as artifacts |
| Hosting | Any static host, chosen later. The site must build to static files. |

`pnpm check` runs, in order: format check, `astro check` and `tsc`, Vitest, `astro build` (which validates content, slugs and claim ids), link check, Playwright.

## Repository layout

```text
PLAN.md                                 this file
docs-snapshots/<vendor>/<YYYY-MM-DD>/   vendor docs, one markdown file per page
facts/<tool>.yaml                       fact sheets: claims, each with a snapshot URL
||||||| 3942826:PLAN.md
PLAN.md                               this file
docs-snapshots/<vendor>/<YYYY-MM-DD>/   vendor docs as markdown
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

## Docs snapshots

The ingest script (T02) writes one markdown file per vendor doc page:

```text
docs-snapshots/<vendor>/<YYYY-MM-DD>/<path-of-the-page>.md
docs-snapshots/<vendor>/<YYYY-MM-DD>/index.json   url -> file, sha256, fetchedAt
```

Each file starts with frontmatter: `url` (the canonical page URL, as cited), `fetchedAt`, `sha256` of the body.

Sources:

- **Devin:** https://docs.devin.ai/llms.txt is a nested index. It links section indexes (for example `https://docs.devin.ai/_llms/en/cloud.txt`), which list every page as a `.md` URL. Follow both levels.
- **Modal:** use https://modal.com/llms.txt as the index and fetch each page's `.md` URL (for example `https://modal.com/docs/guide/cold-start.md`). Do not use `llms-full.txt` as the snapshot: it joins every page into one file without per-page URLs, so claims could not cite the page they rest on.

A rerun writes a new dated folder. Unchanged pages are byte-identical, so git stores them once. The diff script compares two dated folders by `sha256` and lists added, removed and changed URLs.

## Fact sheets

One file per tool, `facts/<tool>.yaml`, written before the tool's page and reviewed by a human (H4).

```yaml
tool: modal
snapshot: 2026-12-16
claims:
  - id: modal.autoscale.min-containers
    section: configuration            # one of the inYourStack subsections, or howItWorks, choosing
    claim: "Setting min_containers keeps that many containers idle and ready, which removes the cold start for those calls."
    source: https://modal.com/docs/guide/scale
```

- Every `source` must be a URL in the named snapshot's `index.json`.
- Pages cite claims by id (`<Claim id="modal.autoscale.min-containers" />`), not by URL. A page's Sources block is built from the claims it cites.
- This gives monitoring (T18) an exact path: changed URL → claims resting on it → pages citing those claims.

## Content schemas

The build must fail when a page lacks a required field, links to a slug that does not exist, or cites a claim id that does not exist.

| Page type | Required fields |
| --- | --- |
| Every page | title, slug, summary (one plain sentence, at most 25 words), lastChecked, status (draft or verified). Sources are derived from cited claims. |
| Tool | layer, model, useWhen (3 items), avoidWhen (1 to 3), concepts, alternatives, partners, howItWorks (section), inYourStack (with subsections: waysIn, auth, setup, configuration, integrations, pricing, limits, errors, operation), quiz (about 6 multiple-choice questions, at least one per depth area and one practical "what would you type or ask"; each with the correct answer, a one-line explanation, a source, and the page section it links back to), inspection (the layer-4 inventory: consoles, logs, shells, raw responses) |
| Concept | shortDefinition (at most 2 sentences, shown in hover cards), analogy (optional, labelled as one), model (optional; rendered as the concept's diagram) |
| Setup | goal (also the title), tools (2 or more), model (a joined description) |
| Tutorial | tool, model, runStatus (run or derived), runDate when run, steps (instruction, agentPrompt or command, expected output, check on the model's state) |
| Exercise | tool, model, goal, options (structured choices), check (a condition on the model's final state, see below) |
| Build | tool, brief, prerequisites (accounts and plan), starter (folder under `starters/`), hints (ordered), check (script in the starter folder), costNote |

Rules the schemas encode:

- **Map:** `content/map.yaml` lists the layers only. A tool's place comes from its own `layer` field. The build fails on an unknown layer.
- **Concepts:** every concept has a file in `content/concepts/` and a hover card. A full concept page is generated only when two or more pages link to that slug, computed at build time.
- **status:** `verified` means a human approved the fact sheet and the page. Draft pages build, show a draft banner, and are left out of the map and search.
- **lastChecked:** the date of the newest snapshot in which none of the page's cited sources changed since a human verified it. Monitoring bumps it automatically when nothing changed. The page compares lastChecked with today's date in the browser and shows the stale banner past 30 days, so the banner appears even if the site is not rebuilt.

## Engine description format

One YAML file per tool, `models/<slug>.model.yaml`. Actor kinds are a fixed list: person, agent, control-plane, sandbox, repository, queue, secret, gpu, storage, endpoint. Every step carries the source URL it rests on.

Exercises need models the reader can change, so a model may declare **controls** (settings the reader can change), a **clock** (steps take time), and **conditional steps** (`when`).

```yaml
tool: modal
simplification: "Shows one container; real Modal runs many in parallel."
controls:
  - { id: min_containers, label: "min_containers", type: number, default: 0, min: 0, max: 2,
      source: https://modal.com/docs/guide/scale }
actors:
  - { id: you, kind: person }
  - { id: modal, kind: control-plane, label: Modal }
  - { id: box, kind: sandbox, label: Container, states: [cold, starting, running, idle, stopped] }
messages:
  - { id: call, from: you, to: modal, label: call the function }
  - { id: start, from: modal, to: box, sets: { box: starting } }
steps:
  - say: "You call the function."
    send: call
    source: <URL of the Modal doc page this step rests on>
  - say: "No container is ready, so Modal starts one. This is the cold start."
    when: "min_containers == 0"
    send: start
    takes: 3s                      # illustrative time, labelled as such in the player
    source: <URL>
```

- `when` is a small expression over controls and actor states (comparisons, `and`, `or`); no other code runs.
- `takes` advances the model clock. Durations are illustrative and the player says so.
- A setup's model lists the tool models it joins and a `links` map saying which actors in one are the same as actors in another.

**Exercise checks** are conditions in the same expression language, evaluated on the final state, for example `clock.lastCall < 1s and box == running`.

## Player test contract

The phase 0 hand-built players (T04, T05b) and the engine player (T07) expose the same test ids, so T08 can pass the phase 0 tests unchanged:

| Test id | Element |
| --- | --- |
| `model-player` | The player root, with `data-step` (current step index) |
| `step-next`, `step-prev` | Step controls (also keyboard: right and left arrows) |
| `step-say` | The current step's text (an aria-live region) |
| `step-source` | Link to the current step's source |
| `actor-<id>` | Each actor, with `data-state` |
| `control-<id>` | Each control |
| `model-simplification` | The simplification label |

## Tasks

| ID | Task | Depends on | Done when |
| --- | --- | --- | --- |
| T01 | Repository skeleton: stack, `pnpm check`, CI, this PLAN.md at the root | H1 | CI runs `pnpm check` green; an empty home page builds |
| T02 | Ingest script for both docs sources into a dated snapshot (format in "Docs snapshots"); diff script | T01, H3 | Snapshot committed; every page has its own file and URL; a rerun makes a new dated folder; diff lists changed pages |
| T03 | Modal fact sheet (`facts/modal.yaml`) | T02 | Covers every item in "Depth: practical and deep" (how it works, ways in, auth, setup, configuration, integrations, pricing, limits, errors, operation, choosing); every source URL is in the snapshot index; H4 done |
| T04 | Modal tool page with a hand-built model (phase 0, no engine) | T03 | Every tool-page field shows except the quiz (T19), including a full "In your stack" section; the model plays call, start, run, idle, scale to zero, with each step's source; labelled a simplification; follows the player test contract; a Playwright test clicks through it by test id and by keyboard |
||||||| 3942826:PLAN.md
| T01 | Repository skeleton: stack, `pnpm check`, CI, this PLAN.md at the root | none | CI runs `pnpm check` green; an empty home page builds |
| T02 | Ingest script for both docs sources into a dated snapshot; diff script | T01 | Snapshot committed; a rerun makes a new dated folder; diff lists changed pages |
| T03 | Modal fact sheet: claims for the tool page, each with a snapshot URL | T02 | Covers every item in "Depth: practical and deep" (how it works, ways in, auth, setup, configuration, integrations, pricing, limits, errors, operation, choosing); every claim's URL exists in the snapshot; a human has reviewed it |
| T04 | Modal tool page with a hand-built model (phase 0, no engine) | T03 | Every tool-page field shows except the quiz (T19), including a full "In your stack" section; the model plays call, start, run, idle, scale to zero, with each step's source; labelled a simplification; actors, steps and player controls carry stable `data-testid` hooks, listed in the pull request; a Playwright test clicks through it using only those hooks |
| T05a | Devin fact sheet, as T03 | T02 | Same as T03, for Devin |
| T05b | Devin tool page with a hand-built model, as T04 | T05a | Same as T04; the model plays task, plan, work in its machine, pull request |
| T06 | Zod schemas for all page types, fact sheets and the model format | T01, H5 go | Fixture pages with a missing field, a broken slug or an unknown claim id fail the build |
| T07 | Engine player: renders any model file; controls, clock and `when`; step forward and back; click an actor for its card | T06 | Playwright passes on three fixture models of different shapes, one with controls |
| T08 | Rebuild the Modal and Devin pages from model files | T04, T05b, T07 | T04's and T05b's Playwright tests pass unchanged against the new pages |
| T09 | Hover cards, concept pages by the two-use rule, backlinks | T06 | A slug used once shows only a hover card; used twice gets a page; backlinks list every linking page |
| T10 | Layouts for every page type; Sources block from claims; draft banner; stale banner | T06 | Each layout renders its fixture; the stale banner shows on a fixture over 30 days old, computed in the browser |
| T11 | Joined models; the Devin on Modal setup page | T07, T08 | The combined model shows which tool does each part; every step cites Devin or Modal docs; cost note states the Devin plan Outposts needs |
| T12 | Map home page from map.yaml and tool `layer` fields | T10 | All layers show; verified tools link to their pages; empty layers say coming |
| T13 | Tutorials in the playable model: first Modal function; first Devin task to a merged pull request | T07, T10 | Each step runs in the model with no account and has a check; every command and prompt shown cites a claim; runStatus label shows; derived tutorials say not run |
| T14 | Exercises with the checker, 2 or 3 per tool | T07 | Each exercise passes with the intended answer and fails with a wrong one, in tests |
| T15 | Builds: brief, prerequisites, starter folder, hints one at a time, check script, "what you built" page | T10 | Each build's check script passes on the finished example and fails on the starter, in CI; the cost note and required plan show before the first step |
| T16 | Search and the site's own llms.txt | T10 | Search finds every verified page by title and by model step text; llms.txt lists every verified page |
| T17 | Write the 22 version 0 concepts | T03, T05a, T09 | Each has a sourced short definition and a hover card; full pages exist only where the two-use rule applies; no concept link on the site is broken |
| T18 | Weekly monitoring: ingest, diff, open an issue listing claims and pages whose sources changed; bump lastChecked where nothing changed | T02, T06 | Tests with a changed and an unchanged fixture snapshot open the right issue and bump the right dates |
| T19 | "Check your understanding" quiz component; quizzes for the Modal and Devin pages | T08, T10 | Each quiz checks answers in the browser with no account; a wrong answer shows its explanation and links to its page section; every question cites a fact sheet claim; a Playwright test passes with the correct answers and shows explanations for wrong ones |

T01 to T05b are phase 0. T06 onward starts only after H5 records a go decision.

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
