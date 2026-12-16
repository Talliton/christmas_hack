# Spec: formats the build relies on

Data formats for snapshots, fact sheets, content and models. Changing anything here needs its own task (see [AGENTS.md](../AGENTS.md)).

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

One file per tool, `facts/<tool>.yaml`, written before the tool's page and reviewed by a human.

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
| Tool | layer, model, useWhen (3 items), avoidWhen (1 to 3), concepts, alternatives, partners, howItWorks (section), inYourStack (with subsections: waysIn, auth, setup, configuration, integrations, pricing, limits, errors, operation) |
| Concept | shortDefinition (at most 2 sentences, shown in hover cards), analogy (optional, labelled as one), model (optional; rendered as the concept's diagram) |
| Setup | goal (also the title), tools (2 or more), model (a joined description) |
| Tutorial | tool, runStatus (run or derived), runDate when run, prerequisites, costNote, steps (instruction, agentPrompt or command, check) |
| Exercise | tool, model, goal, check (a condition on the model's final state, see below) |
| Build | tool, brief, starter (folder under `starters/`), hints (ordered), check (script in the starter folder), costNote |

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

The phase 0 hand-built players (T04, T05) and the engine player (T07) expose the same test ids, so T08 can pass the phase 0 tests unchanged:

| Test id | Element |
| --- | --- |
| `model-player` | The player root, with `data-step` (current step index) |
| `step-next`, `step-prev` | Step controls (also keyboard: right and left arrows) |
| `step-say` | The current step's text (an aria-live region) |
| `step-source` | Link to the current step's source |
| `actor-<id>` | Each actor, with `data-state` |
| `control-<id>` | Each control |
| `model-simplification` | The simplification label |
