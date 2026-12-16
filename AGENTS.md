# AGENTS.md: a playable map of AI tools

This file is the single source of truth for coding agents building this project. Part 1 says what we are building and why. Part 2 says how to build it, task by task. Read all of Part 1 before your first task: most judgement calls in Part 2 are settled by it.

Version: 16 Dec 2026.

---

# Part 1: The product

## What we are building

A wiki of AI tools for people who are new to AI and want to use it. Every tool is explained by a small **playable model** that the reader operates, placed on a shared **map** of the field, with every claim traced to the tool's **official documentation**. The reader finishes each tool by **building** one small real thing with it.

The promise to the reader: pick any tool, and within minutes you can explain what it does, how it works, and when you would use it. Within an hour you have made something with it. By the end of its pages you can put the tool into your own stack and run it for real work.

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
4. **Learning by building.** The reader does exercises, then example work on the real tool, then one small build. Each step has a check.

## Page types

Every tool page offers five depths the reader chooses between: 30 seconds (definition and playable model), 5 minutes (how it works), in your stack (the practical reference), do it (tutorial), build it (exercises and a small build). The first two are the way in; the last three are where most of the page's substance lives.

| Page | Job | Contents |
| --- | --- | --- |
| Map (home) | Orientation | Layers, every tool placed. Click a layer to learn what that kind of tool is for; click a tool to open its page. |
| Tool | What it is, how it works, how to use it in your stack | One plain sentence; the playable model; how it works in detail (parts, what happens per call or task, where state lives); in your stack (ways in, authentication, setup, configuration, integrations, pricing model, limits, common errors, day-to-day operation); when you would and would not use it; position on the map, alternatives, partners; concepts it relies on; a closing "Check your understanding" quiz; sources and last-checked date |
| Concept | One idea, explained once | Plain definition, one small diagram, where it appears. Shown as a hover card wherever the word appears. Full page only when two or more pages use it. |
| Setup | How tools combine to reach a goal | Named by the goal, not the tools. Combined model showing which tool does which part; sequence of events; setup steps from both vendors' docs |
| Tutorial | One real task, start to finish | Guided run on the model, then the real thing built on official docs, then a replay. Labelled "run by us on [date]" or "derived from docs, not run". |
| Exercise | Practice inside the model | A goal and a check, no account needed |
| Build | One small real thing | Brief, starter files, hints one at a time, a check, a shareable result page |

## The four learning layers

Every tool is taught through four layers. The reader moves down them: understand, do, verify, inspect. Do not confuse these with the map's layers, which are categories of tools.

1. **Teaching.** The written content: what the tool is, how it works, the words it uses.
2. **Execution.** The reader runs the real thing: commands, SDK calls, deployed code.
3. **Provider UI.** The reader verifies the result where the vendor shows it: the Modal dashboard, the pull request on GitHub. Layer 3 is what the vendor chooses to show you.
4. **Technical interface.** The reader inspects the machine directly: consoles, logs, shells into a sandbox, raw API responses. Layer 4 is what the machine will tell you if you ask it directly: uglier than the dashboard, but complete. For a tool with no sandbox, layer 4 is whatever its lowest-level observable interface is: a SQL console, raw JSON, a log stream.

Layer 4 per tool is its inspection inventory, listed on the tool page. Modal: logs (`modal logs`), `modal shell` (a terminal inside the container), container and function-call inspection, and the `Sandbox` primitive that Devin Outposts run on. Devin: the machine view inside a session (shell, editor, browser), session logs and the API.

**The playable model simulates layers 2 to 4.** A model can show the call being made, a miniature dashboard panel, and a console pane streaming what the tool would print, so the reader rehearses the full "I did a thing, the dashboard changed, the console shows why" rhythm with no account. Layer 1 is the page around it.

Tutorial and build checks live at layers 3 and 4 wherever possible: not "did the command exit zero" but "can you see the app on the dashboard" and "can you find the log line".

## Practice and build

Each tool has three rungs, each with a clear finish and an automatic check:

1. **Exercises in the playable model.** Modal: "the first call is slow; change one setting so the tenth call is fast". Devin: "this task description gets a poor result; rewrite it so Devin succeeds".
2. **Example work on the real tool.** The tutorial, with starter files, so a first run cannot fail for reasons unrelated to the tool.
3. **A small build,** under an hour, using the tool's main idea.
   - Modal: put a small function online that anyone can call through a link.
   - Devin: have Devin add one feature to a practice repository, then review and merge its pull request.
   - Setup (advanced): have Devin train a small model on a Modal GPU.

In version 0, real work runs on the reader's own vendor account; we guide and check, and state the cost up front. A hosted in-browser workspace comes later, after the format is proven.

## Version 0 scope

Two tools, Devin and Modal. They sit in different layers (an agent, and a place to run code) and have a real, documented integration (Devin Outposts on Modal).

1. Setup: let an AI engineer use rented GPUs (Devin on Modal)
2. Tool pages: Devin, Modal
3. Map: the full layer structure, these two tools placed, other layers shown as coming
4. Tutorials: a first Devin task to a merged pull request; a first function deployed on Modal
5. Exercises (2 or 3 per tool) and one build per tool
6. 17 concepts: AI agent, session, sandbox, container, image, serverless, cold start, volume, secret, control plane and data plane, queue, repository, pull request, GPU, fine-tuning, API, CLI
7. A "Check your understanding" quiz at the end of each tool page

## Phases

| Phase | Output | Test |
| --- | --- | --- |
| 0. Proof by hand | Modal and Devin tool pages with hand-built models. No engine. | A small group of testers learns both tools from the pages and finds it enjoyable and clear (a qualitative check) |
| 1. Engine | Schemas, player, layouts; phase 0 pages rebuilt from model files | Phase 0 tests pass unchanged |
| 2. First slice | Devin on Modal setup page | Which tool does which part is clear |
| 3. Version 0 | Everything in Version 0 scope | No term a tester had to look up elsewhere; builds finished without help |
| 4. Scale | Monitoring, more tools | A new tool goes from docs to published in days |

**Stop rule:** if the phase 0 testers do not find learning from the pages enjoyable and clear, the format is rethought before any engine is built. Agents do not start phase 1 tasks until a human records a go decision.

## Quality bar

Four failures matter more than any feature:

- **A page that stays high-level.** If a reader could not implement the tool in their own stack after its pages, the page is not done, whatever else passes.
- **A model that teaches something false.** Every model step must rest on a doc page. Every model says what it simplifies.
- **A stale page.** Every page shows when it was last checked. A page past 30 days says so.
- **A build that fails for reasons unrelated to the tool.** Starter files, stated costs, a check at each step.

---

# Part 2: How to build it

## How to work

1. One task per session, one pull request per task, taken from the task table in order. Do not start a task until every task it depends on is merged.
2. Stay inside the task. A change to the stack, schemas or folder layout needs its own task; propose it in the pull request description instead.
3. Never state a fact about a tool that the dated docs snapshot does not support. Cite the source URL. If the docs are silent, leave `TODO(source)` and list it in the pull request.
4. Run `pnpm check` before opening the pull request. It must pass.
5. When a task is ambiguous, ask in the pull request rather than guess. Use Part 1 to settle judgement calls.
6. Do not touch human-only work (below).

## Human-only work

Not for agents: these need judgement, money or accounts.

- Confirm the stack
- Create Devin and Modal accounts; store keys as Devin secrets, never in the repository
- Review each fact sheet before its page is built
- Run the phase 0 tester sessions and record the go, change or stop decision
- Review vendor terms before any vendor image is used

## Stack

| Area | Choice |
| --- | --- |
| Site | Astro, static output, content collections |
| Interactive parts | React islands, TypeScript in strict mode |
| Diagrams and models | SVG drawn by React from description files; no canvas, no image files |
| Schemas | Zod, shared by content collections and the engine |
| Styles | CSS variables from one design-token file; no UI framework |
| Search | Pagefind, built at build time |
| Tests | Vitest for units, Playwright for pages and players |
| Tooling | pnpm, Node LTS, GitHub Actions running `pnpm check` on every pull request |
| Hosting | Any static host, chosen later. The site must build to static files. |

## Repository layout

```text
AGENTS.md                               this file
docs-snapshots/<vendor>/<YYYY-MM-DD>/   vendor docs as markdown
content/
  map.yaml                              layers of the map and which tools sit in each
  tools/ concepts/ setups/ tutorials/ exercises/ builds/   one .mdx per page
models/<slug>.model.yaml                engine descriptions
src/engine/                             schemas, player, exercise checker
src/components/                         MapView, HoverCard, ModelPlayer, Sources, StepView
src/layouts/                            one layout per page type
scripts/                                ingest, diff-snapshots, check-links
tests/
```

Docs sources for ingest:
- Devin: https://docs.devin.ai/llms.txt (index of every page, each available as markdown)
- Modal: https://modal.com/llms-full.txt (full docs in one file)

## Content schemas

The build must fail when a page lacks a required field or links to a slug that does not exist.

| Page type | Required fields |
| --- | --- |
| Every page | title, slug, summary (one plain sentence, at most 25 words), sources (url, title, snapshot date), lastChecked, status (draft or verified) |
| Tool | layer, model, useWhen (3 items), avoidWhen (1 to 3), concepts, alternatives, partners, howItWorks (section), inYourStack (with subsections: waysIn, auth, setup, configuration, integrations, pricing, limits, errors, operation), quiz (about 6 multiple-choice questions, at least one per depth area and one practical "what would you type or ask"; each with the correct answer, a one-line explanation, a source, and the page section it links back to), inspection (the layer-4 inventory: consoles, logs, shells, raw responses) |
| Concept | shortDefinition (at most 2 sentences, shown in hover cards), analogy (optional, labelled as one), model (optional) |
| Setup | goal (also the title), tools (2 or more), model (a joined description) |
| Tutorial | tool, runStatus (run or derived), runDate when run, prerequisites, steps (instruction, agentPrompt or command, check) |
| Exercise | tool, model, goal, check (a condition on the model's final state) |
| Build | tool, brief, starterRepo, hints (ordered), check, costNote |

Every concept slug gets a hover card. A full concept page is generated only when two or more pages link to that slug, computed at build time.

## Engine description format

One YAML file per tool. Actor kinds are a fixed list: person, agent, control-plane, sandbox, repository, queue, secret, gpu. Every step carries the source URL it rests on.

```yaml
tool: modal
simplification: "Shows one container; real Modal runs many in parallel."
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
```

A setup's model lists the tool models it joins and a `links` map saying which actors in one are the same as actors in another.

## Tasks

| ID | Task | Depends on | Done when |
| --- | --- | --- | --- |
| T01 | Repository skeleton: stack, `pnpm check`, CI, this AGENTS.md at the root | none | CI runs `pnpm check` green; an empty home page builds |
| T02 | Ingest script for both docs sources into a dated snapshot; diff script | T01 | Snapshot committed; a rerun makes a new dated folder; diff lists changed pages |
| T03 | Modal fact sheet: claims for the tool page, each with a snapshot URL | T02 | Covers every item in "Depth: practical and deep" (how it works, ways in, auth, setup, configuration, integrations, pricing, limits, errors, operation, choosing); every claim's URL exists in the snapshot; a human has reviewed it |
| T04 | Modal tool page with a hand-built model (phase 0, no engine) | T03 | Every tool-page field shows except the quiz (T19), including a full "In your stack" section; the model plays call, start, run, idle, scale to zero, with each step's source; labelled a simplification; actors, steps and player controls carry stable `data-testid` hooks, listed in the pull request; a Playwright test clicks through it using only those hooks |
| T05a | Devin fact sheet, as T03 | T02 | Same as T03, for Devin |
| T05b | Devin tool page with a hand-built model, as T04 | T05a | Same as T04; the model plays task, plan, work in its machine, pull request |
| T06 | Zod schemas for all page types and the model format | T01, go decision | Fixture pages with a missing field or a broken slug fail the build |
| T07 | Engine player: renders any model file; step forward and back; click an actor for its card | T06 | Playwright passes on three fixture models of different shapes |
| T08 | Rebuild the Modal and Devin pages from model files | T04, T05b, T07 | T04's and T05b's Playwright tests pass unchanged against the new pages |
| T09 | Hover cards, concept pages by the two-use rule, backlinks | T06 | A slug used once shows only a hover card; used twice gets a page; backlinks list every linking page |
| T10 | Layouts for every page type; Sources block; banner when lastChecked is over 30 days old | T06 | Each layout renders its fixture; the banner shows on a stale fixture |
| T11 | Joined models; the Devin on Modal setup page | T07, T08 | The combined model shows which tool does each part; every step cites Devin or Modal docs |
| T12 | Map home page from map.yaml | T10 | All layers show; placed tools link to their pages; empty layers say coming |
| T13 | Tutorials: first Modal function; first Devin task to a merged pull request | T10 | Each step has a check; runStatus label shows; derived tutorials say not run |
| T14 | Exercises with the checker, 2 or 3 per tool | T07 | Each exercise passes with the intended answer and fails with a wrong one, in tests |
| T15 | Builds: brief, starter repository, hints one at a time, check, shareable result page | T10 | Each build's check passes on a finished example and fails on the starter |
| T16 | Search and the site's own llms.txt | T10 | Search finds every page by title; llms.txt lists every page |
| T17 | Write the 17 version 0 concepts | T03, T05a, T09 | Each has a sourced short definition and a hover card; full pages exist only where the two-use rule applies; no concept link on the site is broken |
| T18 | Weekly monitoring: ingest, diff, open an issue listing pages whose sources changed | T02 | A test with a changed fixture snapshot opens the right issue |
| T19 | "Check your understanding" quiz component; quizzes for the Modal and Devin pages | T08, T10 | Each quiz checks answers in the browser with no account; a wrong answer shows its explanation and links to its page section; every question cites the snapshot; a Playwright test passes with the correct answers and shows explanations for wrong ones |

T01 to T05b are phase 0. T06 onward starts only after a human records a go decision.

## Writing rules for content

- Practical and specific: real command names, SDK calls, settings, limits and error messages, each sourced. A sentence that would fit any tool says nothing; cut it or make it specific.
- Simple words for hard things. Never drop a hard part to keep a page short.
- Our own words. Never copy a sentence from vendor docs.
- Sentences under 25 words. Every term a newcomer may not know links to its concept.
- No claim without a source URL from the snapshot.
- Every model states what it simplifies in its `simplification` field.
- No vendor images until a human has reviewed that vendor's terms.

## Definition of done for every task

- `pnpm check` passes in CI
- The pull request description lists the task's "Done when" items, each ticked with how it was verified
- UI changes include screenshots or a Playwright trace
- New facts are cited; open `TODO(source)` items are listed
- Nothing outside the task changed
