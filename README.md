# Stackroom — A Playable Library of AI Tools

Build your perfect AI stack without creating accounts or reading dense manuals. Stackroom is an interactive, plain-English visual guide to modern AI tools for non-engineers and builders.

## What's Inside

- **Interactive AI Landscape**: 32 tools organized across 5 stack layers (*Models*, *Agents*, *Compute*, *Data & Memory*, *Monitoring*) with bespoke geometric icons, animated SVG connection lines showing which tools pair well, curated presets, and clickable layer explainers.
- **32 Beginner-Friendly Tool Pages**:
  - **6 Full Interactive Exhibits** (*Modal*, *Devin*, *Claude*, *Supabase*, *Langfuse*, *Vercel*) following a progressive depth ladder:
    1. **30 seconds**: Plain-English overview + 16-second interactive demo clip.
    2. **5 minutes**: High-level 3-step visual guide + comparison, followed by an interactive playable simulation with controls, logs, code, and exercises.
    3. **Test**: Dedicated self-check quiz.
    4. **In your stack**: Handoff flow, costs, and common beginner traps.
    5. **Build it**: Step-by-step real build guide (~15 min).
  - **26 Quick Stack Guides**: Every remaining tool on the map includes a concrete **Real-world example in 30 seconds** (`You give it → Tool does → You get back`), beginner tip, when to use it, and alternatives.
- **Cool Stacks**: Explains how the 5 layers cover each other's blind spots, with 4 copyable stack blueprints (*Weekend SaaS*, *Autonomous Engineering*, *Grounded Knowledge*, *Voice & Media Studio*) and 3 stack-building rules.
- **Stacked Setups**: Multi-tool workflows including a combined **Devin + Modal** playable simulation.
- **Site-Wide Linked Vocabulary**: 24 plain-English glossary terms automatically linked across every explanation, opening directly to the term and returning you to your exact tab, scroll position, and simulation state.

## Run Locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production Build

```bash
pnpm build
```

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 (`@tailwindcss/vite`)
- `lucide-react`
