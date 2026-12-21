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
