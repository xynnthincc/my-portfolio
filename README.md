# Zakii Maulana Maalik — Personal Portfolio

A bilingual personal portfolio for **Zakii Maulana Maalik**, positioned as a **Full-Stack Developer** and art-directed as a **Contemporary Digital Studio**.

This documentation pack is the product and engineering source of truth for planning and implementing the portfolio with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Product snapshot

| Item | Decision |
|---|---|
| Product | Personal developer portfolio |
| Owner | Zakii Maulana Maalik |
| Positioning | Full-Stack Developer |
| GitHub | <https://github.com/xynnthincc> |
| Languages | English (`en`, default) and Bahasa Indonesia (`id`) |
| Themes | Light and dark, user-selectable |
| Art direction | Contemporary Digital Studio |
| Framework | Next.js App Router |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS plus semantic CSS variables |
| Motion | Motion library only where it adds meaning |
| Icons | Lucide React |

## Documentation map

| Document | Purpose |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | Product requirements, audience, scope, stories, acceptance criteria |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Visual direction, design tokens, typography, layout, interaction rules |
| [`docs/FLOW.md`](docs/FLOW.md) | Visitor journeys, navigation, theme/language and content flows |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Next.js routes, component structure, rendering and localization architecture |
| [`docs/TECHNICAL_SPEC.md`](docs/TECHNICAL_SPEC.md) | Functional and non-functional implementation requirements |
| [`docs/CONTENT_MODEL.md`](docs/CONTENT_MODEL.md) | Bilingual content structure and TypeScript data contracts |
| [`docs/REPOSITORY_AUDIT.md`](docs/REPOSITORY_AUDIT.md) | Evidence-based GitHub audit and project curation procedure |
| [`docs/QA.md`](docs/QA.md) | Accessibility, responsive, functional, SEO and release checklist |
| [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) | Development phases, deliverables and completion gates |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Initial architecture and product decisions (ADRs) |
| [`docs/CONTENT_INTAKE.md`](docs/CONTENT_INTAKE.md) | Facts and assets required from the portfolio owner |
| [`AGENTS.md`](AGENTS.md) | Instructions for AI coding agents working in the project |
| [`templates/project-case-study.md`](templates/project-case-study.md) | Reusable project case-study intake template |

## How to use this pack

1. Read `AGENTS.md` and `docs/PRD.md` first.
2. Audit the GitHub profile and public repositories using `docs/REPOSITORY_AUDIT.md`.
3. Validate owner-supplied facts using `docs/CONTENT_INTAKE.md`.
4. Finalize project selection and case studies before writing public-facing claims.
5. Implement the design system and architecture described in `docs/DESIGN.md` and `docs/ARCHITECTURE.md`.
6. Use `docs/QA.md` as the release gate.

## Important verification note

The GitHub profile URL is supplied by the owner, but this documentation pack does **not** claim that its repositories have already been inspected. Repository names, project details, technical stacks, authorship, outcomes, screenshots, and live URLs must be populated only after an actual audit. Unknown facts are intentionally marked as `TODO` or `TBD`.

## Local development (after app scaffolding)

The application source code is not included in this documentation-only pack. Once the Next.js application has been scaffolded and its dependencies installed, the expected scripts should be:

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

The exact scripts must be implemented in `package.json`; do not assume they exist before scaffolding.

## Contact form delivery

The contact page posts to `/api/contact`, which delivers messages through the [Resend](https://resend.com) HTTP API to the public email in `content/profile.ts`.

1. Copy `.env.example` to `.env.local`.
2. Set `RESEND_API_KEY` from a Resend account (sign up with the destination inbox for the simplest setup).
3. Optionally set `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. To send from your own domain, verify it in Resend and update `CONTACT_FROM_EMAIL`.

Without `RESEND_API_KEY`, the form still renders but returns a clear fallback error with a direct `mailto:` link. The default `onboarding@resend.dev` sender can only deliver to the Resend account owner's inbox until a sending domain is verified. The contact route requires a server runtime (for example Vercel); a purely static export will not serve it.

## Definition of done

The portfolio is ready to publish only when all P0 requirements in the PRD are implemented, every public claim has been verified by the owner, all project links are tested, the bilingual routes work, both themes are complete, and the release checklist in `docs/QA.md` passes.
