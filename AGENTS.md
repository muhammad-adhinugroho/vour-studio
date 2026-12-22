## Agent skills

### Issue tracker

Issues and specifications are tracked locally as Markdown files under `.scratch/<feature-slug>/`. See [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md).

### Domain docs

This repository uses a single-context domain documentation layout with `GLOSSARY.md` and `docs/adr/`. See [docs/agents/domain.md](docs/agents/domain.md).

## Project documentation

Read the relevant project documents before implementation.

- [docs/PRD.md](docs/PRD.md) — Product requirements and scope.
- [docs/KATALOG.md](docs/KATALOG.md) — Pricing and business rules.
- [docs/TEKNIS.md](docs/TEKNIS.md) — Architecture and technical contracts.
- [docs/DESIGN.md](docs/DESIGN.md) — Design system and interaction rules.
- [docs/ROADMAP.md](docs/ROADMAP.md) — Implementation phases and acceptance tests.

Preserve established business rules and design decisions.
Surface conflicting requirements before changing them.

## Implementation boundaries

- Read [ARCHITECTURE.md](./ARCHITECTURE.md) and the relevant files under [./docs/](./docs/) before editing. Treat DESIGN §7 as the current motion guidance. Keep work inside the claimed ticket.
- **Do not edit `src/app/globals.css` while implementing other tickets.** Use existing semantic utilities and UI primitives. Keep feature styles scoped to the component. Raise missing tokens or conflicting requirements separately before changing the design system. Review shadcn diffs to prevent theme resets.
- Prefer static Server Components. Keep client code local to interactions. Preserve useful HTML without JavaScript, visible keyboard focus, reduced motion and tabular numerals. Never expose server credentials.
- Run `pnpm check` before handoff. Check affected layouts at 375 and 1440 px, including the no-JavaScript path.

## Anti-slop

Follow [DESIGN §8](./docs/DESIGN.md). Use shared grid edges, sentence case in Indonesian, one primary action per decision, flat surfaces and Lucide icons with accessible names for icon-only controls. Avoid decorative gradients, glows, orbs, noise, nested cards, repetitive badges, excessive shadows and emoji icons. Never invent testimonials, urgency, availability, discounts or client outcomes. Label concept work honestly. No blocking preloaders, forced scroll, autoplay carousels or hover-only interactions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
