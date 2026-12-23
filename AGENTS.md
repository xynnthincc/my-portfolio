# AI Coding Agent Instructions

You are implementing the personal portfolio of Zakii Maulana Maalik. Treat the documents in `/docs` as the project source of truth.

## Operating rules

1. Read `README.md`, `docs/PRD.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, and `docs/REPOSITORY_AUDIT.md` before implementation.
2. Audit `https://github.com/xynnthincc` only when network/GitHub access is genuinely available. If unavailable, state that clearly and ask for repository URLs, archives, or pasted README/source material. Never imply that an audit happened when it did not.
3. Do not invent biography, employment, client work, project features, technical stacks, metrics, awards, credentials, dates, responsibilities, or outcomes.
4. Treat owner-provided facts as provisional until confirmed where dates, role scope, or project ownership are unclear.
5. Curate 3–5 projects based on evidence and quality, not repository count or commit count alone.
6. Keep English and Indonesian content semantically equivalent. Do not use machine-translated filler or mix languages within one locale unintentionally.
7. Build the actual complete experience. Do not stop after the hero or return only a mockup.
8. Use Server Components by default. Add Client Components only for real interaction or browser-dependent behavior.
9. Use semantic HTML, accessible controls, keyboard support, and `prefers-reduced-motion` handling.
10. Use CSS variables/design tokens from `docs/DESIGN.md`; do not scatter arbitrary colors and spacing values throughout components.
11. All external links must be real and verified. Unknown links must be omitted or rendered as explicitly unavailable—not as dead buttons.
12. Do not add analytics, tracking, a CMS, authentication, a database, or a contact backend unless the owner explicitly approves the need.
13. Keep dependencies lean. Check compatibility before adding packages.
14. Run lint, typecheck, production build, and the relevant QA checks before reporting completion. Report failures honestly.
15. Update documentation when implementation decisions materially diverge from this specification.

## Required implementation sequence

### Gate 1 — Discovery
- Inventory accessible repositories.
- Read READMEs, package manifests, important source files, and available deployment metadata.
- Produce an evidence-backed project audit.
- Identify uncertain ownership, project status, and missing assets.

### Gate 2 — Content approval
- Draft the profile, project summaries, skills, experience, and achievements from verified information.
- Mark every unverified item.
- Do not publish unverified claims.

### Gate 3 — Foundation
- Scaffold Next.js App Router with strict TypeScript.
- Establish localization routes, design tokens, fonts, theme handling, and shared layout.
- Ensure the first render does not flash the wrong theme.

### Gate 4 — Build
- Implement home, work index, project detail, about, and contact/resume affordances.
- Add real bilingual copy and selected project content.
- Add motion only after static layout and responsive behavior are sound.

### Gate 5 — Verification
- Run the complete `docs/QA.md` checklist.
- Test both locales, both themes, mobile/tablet/desktop, keyboard operation, reduced motion, metadata, and all links.
- Report remaining blockers and owner actions.

## Reporting format

At each major milestone, report:
- What was completed.
- Files/routes changed.
- Tests/commands run and their results.
- Facts still awaiting owner validation.
- Known limitations or blockers.

Do not claim production readiness while P0 requirements or verification steps remain incomplete.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
