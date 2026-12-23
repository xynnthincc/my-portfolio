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

No environment variables are required for a static-first v1 unless the selected deployment/analytics/contact integration introduces them. If variables become necessary:
- Document each variable in `.env.example`.
- Never commit real secrets.
- Keep public variables explicitly prefixed and safe for browser exposure.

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
