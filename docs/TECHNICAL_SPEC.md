# Technical Specification

## 1. Baseline stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js App Router | Use a currently supported compatible release |
| UI | React | Match the framework's supported version |
| Language | TypeScript | Strict mode enabled |
| Styling | Tailwind CSS + CSS variables | Tokens defined in `DESIGN.md` |
| Motion | Motion/Framer Motion | Add only for purposeful interactions |
| Icons | Lucide React | Consistent stroke and size system |
| Content | Typed local data | No CMS in v1 |
| Hosting | TBD | Confirm provider before deployment |

Do not pin arbitrary versions in this document. During setup, choose mutually compatible stable releases and commit the lockfile.

## 2. Required capabilities

### Localization
- Supported locales: `en`, `id`.
- Default locale: `en`.
- URL prefixes identify locale.
- All visible copy and metadata must be localized.
- Set `<html lang>` correctly.
- Add locale alternates only where matching pages exist.

### Theme
- `light`, `dark` values.
- System preference on first visit.
- Explicit user selection persists.
- Theme control has an accessible name and current state.

### Project pages
- Only published project records are publicly routable.
- Each page has localized content.
- Project links are optional and validated.
- Project media has alt text and dimensions/aspect ratio.
- Draft fields never leak into production content or metadata.

### Contact form
- Located on both locale contact pages with visible labels, required-field semantics, and a privacy note.
- Client and server validation share field limits; field errors are announced and linked with `aria-describedby`.
- Submission disables the submit control, announces busy state, and shows localized success or error feedback.
- Spam controls: hidden honeypot, minimum fill time, and best-effort in-memory per-IP rate limiting.
- Delivery uses `POST /api/contact` with a server-only Resend API key; the API key is never sent to the browser.
- Missing configuration returns a clear fallback error that offers the direct email link.

### Navigation
- Home, Work, About, Contact.
- Expertise may be a section or secondary anchor.
- Mobile menu must expose and communicate open/closed state.
- Active route is perceivable without color alone.

## 3. Data type reference

A suggested contract is included in `CONTENT_MODEL.md`. Keep shared project facts separate from localized copy.

## 4. External link policy

- Use absolute HTTPS URLs for public external profiles/repositories/demos.
- Validate links before release.
- Hide absent links rather than rendering disabled-looking fake actions.
- Use `target="_blank"` only when useful; if used, include safe `rel` attributes.

## 5. Error handling

- Unknown routes render a branded 404.
- Unknown project slug renders 404.
- Missing image must not break page layout; use a designed fallback.
- Invalid locale must not render mixed-language content.
- Build-time content validation should fail or warn clearly for missing required published fields.

## 6. Environment variables

The contact form requires server-only environment variables (see `.env.example`):
- `RESEND_API_KEY` — required for form delivery; never expose to the browser.
- `CONTACT_TO_EMAIL` — optional destination override; defaults to the public email in `content/profile.ts`.
- `CONTACT_FROM_EMAIL` — optional sender; defaults to `Portfolio Contact <onboarding@resend.dev>`, which can only deliver to the Resend account owner's inbox until a domain is verified.

Document each variable in `.env.example`. Never commit real secrets or `RESEND_API_KEY` to the client bundle. If variables are absent, document the resulting behavior (the form returns a fallback error with the direct email link).

## 7. Suggested scripts

Implement scripts equivalent to the following in `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

Adapt the lint command to the selected ESLint/Next.js setup. Add tests only when test infrastructure is configured.

## 8. Acceptance checks

- Production build succeeds.
- TypeScript check succeeds.
- Lint succeeds without unresolved errors.
- Both locale route trees work.
- Both theme modes render correctly.
- No console errors or broken links.
- No horizontal overflow on target viewports.
- Accessibility checks in `QA.md` pass.
