# Domain documentation

This repository uses a single bounded context.

## Before exploring

Read `GLOSSARY.md` at the repository root and the architecture decision records (ADRs) under `docs/adr/` relevant to the work.

If these documents do not exist, proceed silently. Create them when domain terms or architectural decisions are resolved.

## Structure

All paths are relative to the repository root.

- `GLOSSARY.md`
- `docs/adr/0001-<decision-slug>.md`
- `docs/adr/0002-<decision-slug>.md`

## Domain vocabulary

Use the terminology defined in `GLOSSARY.md` consistently across issues, specifications, code and tests.
Avoid introducing synonyms for established domain terms.

## ADR conflicts

Explicitly identify conflicts with existing ADRs.
Explain why a decision should be reconsidered before proposing an alternative.
