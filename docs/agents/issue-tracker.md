# Local Markdown issue tracker

Issues and specifications live locally under `.scratch/` at the repository root.

## Conventions

- Use one directory per feature at `.scratch/<feature-slug>/`.
- Store the feature specification in `spec.md` inside that directory.
- Give each implementation ticket its own file at `issues/<NN>-<slug>.md` inside the feature directory. Start numbering at `01`.
- Never combine multiple tickets into one file.
- Record the current status on a `Status:` line near the top of each ticket.
- Append conversation history under `## Comments`.

## Publishing issues

Create the appropriate Markdown file locally. Create parent directories when necessary.
Do not use GitHub Issues, GitLab Issues or remote issue trackers.

## Fetching issues

Read the referenced local Markdown file. When given a ticket number, look it up in the relevant feature's `issues/` directory.

## Wayfinding operations

- Store the map in `.scratch/<effort>/map.md` and child tickets in `.scratch/<effort>/issues/NN-<slug>.md`.
- Put the question in the ticket body. Record `Type:` (research, prototype, grilling or task), `Status:` and any dependencies as `Blocked by: 01, 02` near the top.
- A ticket is unblocked when all listed dependencies are resolved. Select the lowest-numbered open, unblocked, unclaimed ticket.
- Save `Status: claimed` before starting work.
- Append the answer under `## Answer` and set `Status: resolved`.
- Add a summary and a link to the ticket under `## Decisions so far` in `map.md`.
