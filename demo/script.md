# Demo: A playable map of AI tools

Start `pnpm dev` and open [localhost:4321](http://localhost:4321). Keep the demo inside the site.

1. **Map — `/`.** “This site shows where Devin and Modal fit and lets you try both without an account.”
   Open the agents layer to show what agents do. Point out Devin there and Modal under places where code runs.
2. **Devin — `/tools/devin/`.** “Devin takes a task, works on it, and proposes changes for you to review.”
   Step through the simulation from task to pull request. Compare a vague task with a clear one.
3. **Modal — `/tools/modal/`.** “Modal provides a place to run code without managing the servers yourself.”
   Step through a function call, then compare a cold start with a container kept ready.
4. **Together — `/setups/devin-on-modal/`.** Advance the shared simulation. “Devin plans the task. Modal runs it in a sandbox.”
   Point out the plan and credential requirements for a real setup without running the wizard.
5. **Words — `/concepts/#sandbox`.** Open “sandbox” from the setup page to show how unfamiliar words are explained.
   Close with: “You can return to the map whenever you want to see where a tool fits.”

Official references: [Devin overview](https://docs.devin.ai/get-started/devin-intro),
[Modal cold starts](https://modal.com/docs/guide/cold-start), and [Devin on Modal](https://modal.com/docs/devin).
