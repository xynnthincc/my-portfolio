# Architecture Decision Records (ADR)

## ADR-001 — Next.js App Router

**Status:** Accepted  
**Decision:** Use Next.js App Router with React and TypeScript.  
**Reason:** Strong support for content-focused routes, server rendering, static generation, metadata, and a maintainable React component architecture.  
**Trade-offs:** Requires care around Server/Client Component boundaries and hydration. Keep client-side code limited.

## ADR-002 — Locale-prefixed routes

**Status:** Accepted  
**Decision:** Use `/en` and `/id` route prefixes, with English as the default locale.  
**Reason:** Shareable, indexable language-specific URLs and clear locale state.  
**Trade-offs:** Every page requires locale-aware routing and metadata.

## ADR-003 — Typed local content for v1

**Status:** Accepted  
**Decision:** Store portfolio content in typed local modules/data files; do not add a CMS or database in the first release.  
**Reason:** The portfolio is small, mostly static, and owner-maintained.  
**Trade-offs:** Content edits require a code change and deployment.

## ADR-004 — CSS-variable theme tokens

**Status:** Accepted  
**Decision:** Implement light and dark palettes using semantic CSS variables.  
**Reason:** Consistent theming and centralized visual governance.  
**Trade-offs:** Components must use semantic tokens rather than hard-coded colors.

## ADR-005 — Evidence-based project curation

**Status:** Accepted  
**Decision:** Audit repositories and confirm owner contributions before publishing project case studies.  
**Reason:** Credible portfolio storytelling requires proof and accurate attribution.  
**Trade-offs:** Some projects may be excluded or remain draft until information is confirmed.

## ADR-006 — No backend contact form in v1

**Status:** Superseded by ADR-008  
**Decision:** Use owner-approved email/social links; defer form submission.  
**Reason:** A form without a real delivery path, spam controls, and privacy handling is misleading.  
**Trade-offs:** Visitors use external email or social channels.  
**Superseded:** The owner explicitly requested a working contact form; see ADR-008.

## ADR-007 — Motion is progressive enhancement

**Status:** Accepted  
**Decision:** Build readable static layouts first, then add restrained motion.  
**Reason:** Visual quality should not depend on JavaScript animation and should respect reduced-motion preferences.  
**Trade-offs:** The site may be less animated than experimental portfolios, intentionally.

## ADR-008 — Contact form delivered through Resend

**Status:** Accepted  
**Decision:** Add a bilingual contact form on `/[locale]/contact` that posts JSON to the `app/api/contact/route.ts` Route Handler. The handler validates fields, checks a honeypot and minimum fill time, applies best-effort per-IP rate limiting, and sends the message through the Resend HTTP API. The API key stays server-side (`RESEND_API_KEY`); optional `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` override the destination and sender. By default, mail is delivered to the public email in `content/profile.ts`.  
**Reason:** The owner approved a contact form that delivers directly to their inbox. Resend avoids an extra SDK dependency and keeps credentials out of the browser.  
**Trade-offs:** Requires a Resend account/API key and a server runtime (the app can no longer be exported as a purely static site). In-memory rate limiting is per-instance and best-effort; add durable rate limiting or CAPTCHA if abuse becomes a problem. The default `onboarding@resend.dev` sender only delivers to the Resend account owner's inbox until a domain is verified.

## Decisions still open

- Hosting provider and domain.
- Public email and LinkedIn URL.
- Whether to publish a portrait.
- Final display typeface.
- Exact accent hue after contrast and design review.
- Whether project detail routes should use shared slugs across locales or localized slugs.
