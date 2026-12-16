# A Playable Map of AI Tools — Product Vision

## What we are building

A wiki of AI tools for people who are new to AI and want to actually use it. Every tool sits on a shared **map** of the AI stack, opens with a **playable model** the reader operates with no account, traces every claim to **official documentation**, and ends with one **small real build**.

**The promise:** pick any tool, and within minutes you can explain what it does, how it works, and when to use it. Within 15 minutes you have built something real with it. By the end of its pages, you can put it into your own stack and run it for real work.

## Who it is for

The **capable outsider**: smart, motivated, not a software engineer, wanting to build or run something with AI — founders, operators, analysts, students, people changing fields.

**The core bet:** AI coding agents now write most of the syntax. What a human still must bring is knowing what tools exist, what each piece does, how pieces fit together, and how to verify the result. This product builds that working understanding — detailed enough to direct an agent precisely and catch its mistakes.

## The problem

A newcomer hits three walls, in order:

1. **No map.** They hear tool names with no idea what kind of thing each one is, which layer of the stack it sits in, which tools compete, and which combine.
2. **No vocabulary.** Official documentation assumes terms a newcomer has never seen.
3. **No way to try.** Trying a real tool requires an account, a card, a terminal, and an hour — before you even know whether it is relevant.

Official docs are accurate but assume the vocabulary. Chatbots explain terms but drift out of date and give no stable picture. Nothing gives the map.

## The defining rule: practical and deep, never high-level

A page that leaves the reader with only a high-level impression ("Modal is serverless GPUs for AI") has failed, however clear it sounds.

**The test for every tool:** after reading its pages, can the reader put the tool into their own stack without going back to the official docs for the basics? That means knowing:

- **How it actually works:** the real moving parts, what happens on each call or task, and where state lives.
- **How to connect it:** every way in, authentication, and how it fits beside other tools.
- **How to set it up:** accounts, keys and secrets, configuration, and the first real run.
- **What it costs and where it breaks:** pricing model, limits and quotas, common errors, and what the tool is bad at.
- **How to run it day to day:** checking results, debugging, monitoring, and handing work to it well.
- **How to choose:** when to use it, when not to, and what to use instead.

The playable model is the fast entrance to this depth, never a substitute for it. Plain language is about how we explain, never about what we leave out: explain the hard parts simply, never drop them.

## The four core ideas

1. **The map.** The home page lays out the AI tool stack in clear layers — models; agents that do work; places where code runs; data and memory; checking and monitoring. Every tool has a position on it, answering "what kind of thing is this?" before a single page is opened.
2. **The playable model.** Every tool page opens with a miniature simulation the reader operates — no account, no cost. Call a function on Modal and watch a container cold-start, run, and scale to zero. Hand a task to Devin and watch it plan, work in its own machine, and open a pull request. Every model states clearly what it simplifies.
3. **Official docs as ground truth.** Every page is grounded in official documentation, rewritten in plain English, with visible sources and freshness so nothing goes silently stale.
4. **Learning by doing and building.** With no account, the reader operates the model, completes exercises, and walks through a real-world tutorial inside it. Then they cross over to one small real build (~15 minutes) on their own account, with every step verified.

## The reader's journey

### Choose your depth
Every tool meets the reader at five depths:

- **30 seconds:** plain-English definition and playable model.
- **5 minutes:** how it works under the hood.
- **In your stack:** the full practical reference.
- **Do it:** interactive exercises and a guided tutorial inside the model (no account).
- **Build it:** one small real build on your own account (~15 minutes).

### Four learning layers
For every tool, the reader moves from understanding to real inspection — **understand, do, verify, inspect**:

1. **Teaching:** plain-English explanation and shared vocabulary (every unfamiliar term defined once and surfaced right where it appears).
2. **Execution:** running real actions, commands, and workflows.
3. **Provider UI:** verifying outcomes where the vendor shows them (dashboards, pull requests) — what the vendor chooses to show you.
4. **Technical interface:** inspecting the machine directly (logs, consoles, shells, raw responses) — uglier than the dashboard, but complete.

The playable model rehearses layers 2 through 4 with zero setup — *"I did a thing, the dashboard changed, the console shows why"* — so the real build feels familiar from the first step.

### Beyond single tools
- **Setups:** multi-tool guides named by the goal, not the vendors — showing which tool does which part and how they combine (for example, letting an AI engineer use rented GPUs by pairing Devin with Modal).
- **Concepts:** one shared, plain-English glossary that removes jargon across the entire site.
- **Self-checks:** short quizzes at the end of each tool so readers can verify their understanding.

## Quality bar and feel

Four failures matter more than any feature:

- **Staying high-level** — leaving the reader unable to actually use the tool.
- **Teaching something false** — every step must rest on official docs and state what it simplifies.
- **Going silently stale** — readers always see when a page was last verified.
- **Frustrating first builds** — costs and prerequisites are stated up front, and builds never fail for reasons unrelated to the tool.

**Look and feel:** clean, calm, and uncluttered (in the spirit of ElevenLabs) — generous white space, a restrained palette, clear typography, and nothing on screen that does not help the reader understand.
