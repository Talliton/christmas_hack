# The product: a playable map of AI tools

What we are building and why. Agents: read all of this before your first task; most judgement calls in [AGENTS.md](../AGENTS.md) and [SPEC.md](SPEC.md) are settled here.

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
| Tool | What it is, how it works, how to use it in your stack | One plain sentence; the playable model; how it works in detail (parts, what happens per call or task, where state lives); in your stack (ways in, authentication, setup, configuration, integrations, pricing model, limits, common errors, day-to-day operation); when you would and would not use it; position on the map, alternatives, partners; concepts it relies on; sources and last-checked date |
| Concept | One idea, explained once | Plain definition, one small diagram, where it appears. Shown as a hover card wherever the word appears. Full page only when two or more pages use it. |
| Setup | How tools combine to reach a goal | Named by the goal, not the tools. Combined model showing which tool does which part; sequence of events; setup steps from both vendors' docs |
| Tutorial | One real task, start to finish | Guided run on the model, then the real thing built on official docs, then a replay. Labelled "run by us on [date]" or "derived from docs, not run". |
| Exercise | Practice inside the model | A goal and a check, no account needed |
| Build | One small real thing | Brief, starter files, hints one at a time, a check, a shareable result page |

## Practice and build

Each tool has three rungs, each with a clear finish and an automatic check:

1. **Exercises in the playable model.** Modal: "the first call is slow; change one setting so the tenth call is fast". Devin: "this task description gets a poor result; add the missing details (what done looks like, which files, how to test) so Devin succeeds". The reader picks from structured options, because a static site cannot judge free text.
2. **Example work on the real tool.** The tutorial, with starter files, so a first run cannot fail for reasons unrelated to the tool.
3. **A small build,** under an hour, using the tool's main idea.
   - Modal: put a small function online that anyone can call through a link.
   - Devin: have Devin add one feature to a practice repository, then review and merge its pull request.
   - Setup (advanced): have Devin train a small model on a Modal GPU, following the vendors' own walkthrough (https://docs.devin.ai/tutorial-library/post-training-modal.md). Devin Outposts needs a paid Devin plan (Pro, Max or Teams, per https://docs.devin.ai/cloud/outposts/overview.md); the cost note says so before the reader starts.

In version 0, real work runs on the reader's own vendor account; we guide and check, and state the cost up front. Checks for real work are scripts the reader runs (for example, call the deployed link and compare the answer), shipped in the starter files. The "shareable result" in version 0 is the reader's own artifact (a live Modal link, a merged pull request) shown on a static "what you built" page; a hosted result page comes later. A hosted in-browser workspace comes later, after the format is proven.

## Version 0 scope

Two tools, Devin and Modal. They sit in different layers (an agent, and a place to run code) and have a real, documented integration: Devin Outposts on Modal (https://docs.devin.ai/cloud/outposts/overview.md, https://modal.com/docs/devin).

1. Setup: let an AI engineer use rented GPUs (Devin on Modal)
2. Tool pages: Devin, Modal
3. Map: the full layer structure, these two tools placed, other layers shown as coming. Proposed layers, to be confirmed by a human: models; agents that do work; places where code runs; data and memory; checking and monitoring
4. Tutorials: a first Devin task to a merged pull request; a first function deployed on Modal
5. Exercises (2 or 3 per tool) and one build per tool
6. About 20 concepts: large language model, prompt, AI agent, session, sandbox, container, image, serverless, cold start, volume, secret, environment variable, control plane and data plane, queue, repository, pull request, GPU, fine-tuning, API, endpoint, deployment, CLI

## Phases

| Phase | Output | Test |
| --- | --- | --- |
| 0. Proof by hand | Modal and Devin tool pages with hand-built models. No engine. | The phase 0 test below |
| 1. Engine | Schemas, player, layouts; phase 0 pages rebuilt from model files | Phase 0 tests pass unchanged |
| 2. First slice | Devin on Modal setup page | Which tool does which part is clear |
| 3. Version 0 | Everything in Version 0 scope | No term a tester had to look up elsewhere; builds finished without help |
| 4. Scale | Monitoring, more tools | A new tool goes from docs to published in days |

**Phase 0 test.** The depth rule says a reader must be able to *use* the tool, so the test checks doing as well as explaining. Proposed protocol, to be confirmed by a human:

- At least 6 testers from the target audience, none of whom has used the tool. Each tester gets one source per tool: our page, the official docs, or a chatbot, rotated so each source is used equally.
- 20 minutes reading, then two tasks without the source open. **Explain back:** score 0 to 2 on each of the six depth items (how it works, connect, set up, cost and limits, run day to day, choose). **Do:** a short real task (Modal: deploy a function that returns a fixed answer; Devin: write a task description that a reviewer scores against a checklist). Record time taken and any false belief.
- **Go** if our page has the best median score on both tasks for both tools and no tester left with a false belief caused by a model. **Change** if it wins on one task. **Stop** otherwise.

**Stop rule:** if the phase 0 pages do not clearly beat the docs and a chatbot, the format is rethought before any engine is built. Agents do not start phase 1 tasks until a human records a go decision.

## Quality bar

Four failures matter more than any feature:

- **A page that stays high-level.** If a reader could not implement the tool in their own stack after its pages, the page is not done, whatever else passes.
- **A model that teaches something false.** Every model step must rest on a doc page. Every model says what it simplifies.
- **A stale page.** Every page shows when it was last checked. A page past 30 days says so.
- **A build that fails for reasons unrelated to the tool.** Starter files, stated costs, a check at each step.

Every page also meets a baseline: the playable model works by keyboard and with a screen reader (each step's text is announced); it respects reduced motion; it works on a 360-pixel-wide phone screen; and every step's text is also in the static HTML, so the page reads without JavaScript and search can index it.
