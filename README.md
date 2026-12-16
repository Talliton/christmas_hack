# Stackroom

**A playable library of AI tools, for people who are new to AI.**

It is hard to know which AI tools exist, what each one does and which ones work together. Trying one usually means making an account before you know if you need it. Stackroom lets you see how a tool works by playing with a simulation of it, with no account.

## What you can do

- **Explore the map.** See 32 AI tools in five layers: models, agents that do work, places where code runs, data and memory, and checking and monitoring. Lines show which tools work well together.
- **Play with a tool.** Six tools have a full interactive guide: **Modal, Devin, Claude, Supabase, Langfuse and Vercel**. The other 26 have a short overview with an everyday example.
- **Combine tools.** Four ready-made stacks show which tools to use for a goal, such as launching a web app. Three step-by-step setups show how to connect them, such as using Devin and Modal together.
- **Look up a word.** A vocabulary page explains AI terms in plain English.

## How a full guide works

Start simple and go as deep as you like:

1. **30 seconds:** what the tool does, with a short animated demo
2. **5 minutes:** how it works, with a simulation whose settings you can change
3. **Test:** a quick quiz to check what you learned
4. **In your stack:** how it fits with other tools, and what it costs
5. **Build it:** a small real project, with the cost and requirements listed first

The demos and simulations are simplified examples. They do not connect to the real tools. Each tool page links to its official docs.

## Run it

You need [Node.js](https://nodejs.org) 22 and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/Talliton/christmas_hack.git
cd christmas_hack/playable-library
pnpm install
pnpm dev
```

Then open http://localhost:5173. No API keys are needed.

To make a production build, run `pnpm build`.

## Built with

React, TypeScript, Vite and Tailwind CSS.

## What is in this repo

| Path | What it is |
|---|---|
| `playable-library/` | The app |
| `plan_light.md` | The product vision |
| `demo/remotion/` | The project used to make an earlier demo video |
