# A playable map of AI tools

Learn where Devin and Modal fit, how each works, and how to use them together.
The simulations run in your browser without a Devin or Modal account.

## Explore

- **The map** (`/`): See the five layers and where each tool fits.
- **Devin** (`/tools/devin/`): Follow a task from instructions to a proposed code change.
- **Modal** (`/tools/modal/`): Follow a function call as its container starts, runs, and shuts down.
- **Use both** (`/setups/devin-on-modal/`): See how Devin plans and Modal runs the work.
- **AI words explained** (`/concepts/`): Look up the terms used across the site.

## Run locally

With Node.js installed, use pnpm 10.34.10:

```sh
npm install -g pnpm@10.34.10
pnpm install
pnpm dev
```

Open [localhost:4321](http://localhost:4321). Run `pnpm check` before submitting a change.

The [demo script](demo/script.md) walks through the site without running either vendor’s tools.

Official references: [Devin overview](https://docs.devin.ai/get-started/devin-intro),
[Modal cold starts](https://modal.com/docs/guide/cold-start), and [Devin on Modal](https://modal.com/docs/devin).
