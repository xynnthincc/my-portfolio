# Implementation Plan & Delivery Gates

This plan is milestone-based rather than time-based. Complete each gate before treating the next as ready.

## Phase 0 — Project setup

**Deliverables**
- Next.js App Router project scaffold.
- Strict TypeScript and lint configuration.
- Tailwind and design-token foundation.
- Root scripts and lockfile.
- Repository structure documented.

**Exit criteria**
- App runs locally.
- Lint, typecheck, and build commands are configured.

## Phase 1 — Discovery and repository audit

**Deliverables**
- Repository inventory.
- Candidate analysis with evidence.
- Project ranking and recommendation.
- Questions about team ownership and individual contribution.

**Exit criteria**
- Every selected project has inspected evidence.
- Owner confirms personal role and contribution.
- Unverified claims are explicitly excluded.

## Phase 2 — Content and asset approval

**Deliverables**
- Approved profile copy in English and Indonesian.
- 3–5 project case-study records.
- Verified social/contact links.
- Confirmed education/experience entries.
- Project screenshots, diagrams, and optional portrait.

**Exit criteria**
- No public draft fields remain.
- All media has usage permission and descriptive alt text.

## Phase 3 — Design system and shell

**Deliverables**
- Typography and color tokens.
- Light/dark theme system.
- Responsive container/grid.
- Header, navigation, footer, buttons, and shared primitives.
- Locale routes and language switcher.

**Exit criteria**
- Both themes and locales function on all shell routes.
- Keyboard navigation works.
- Responsive layout has no horizontal overflow.

## Phase 4 — Page implementation

**Deliverables**
- Home.
- Work index.
- Project detail template and selected project pages.
- About.
- Contact.
- Not-found state.

**Exit criteria**
- Entire information architecture is functional.
- Content comes from structured data.
- No fake or broken links.

## Phase 5 — Motion and refinement

**Deliverables**
- Purposeful micro-interactions.
- Responsive media treatment.
- Hover/focus/active state refinement.
- Reduced-motion behavior.

**Exit criteria**
- Motion does not block content or navigation.
- No layout shift or major performance regression.

## Phase 6 — QA and release

**Deliverables**
- Functional, responsive, content, accessibility, SEO, and performance QA.
- Production build.
- Deployment configuration.
- Domain/HTTPS setup if owner supplied domain.

**Exit criteria**
- All P0 checks pass.
- Owner approves public content.
- Production deployment is smoke-tested.

## Backlog after v1

Potential additions only after a useful reason is established:
- Blog / writing archive.
- More detailed project galleries.
- Content management workflow.
- Analytics with owner consent and privacy review.
- Project filtering if portfolio volume justifies it.
- Contact form with a real delivery and spam-prevention service.
