# Technical Architecture

## 1. Architecture overview

Use Next.js App Router with React and strict TypeScript. Prefer server rendering and static generation for portfolio content. The site is primarily content-driven and does not require a backend for the first release.

### Main architectural choices

- App Router with locale-prefixed routes.
- English and Indonesian content stored in typed local data/dictionaries.
- Project content represented as structured data, not duplicated page JSX.
- Server Components by default.
- Client Components for theme/language controls, mobile menu, and deliberate motion only.
- CSS custom properties as the source of truth for themes.
- Static generation for known project pages where possible.

## 2. Route structure

```text
app/
  [locale]/
    layout.tsx
    page.tsx                  # Home
    work/
      page.tsx                # Work index
      [slug]/
        page.tsx              # Project case study
    about/
      page.tsx
    contact/
      page.tsx
    not-found.tsx
  api/
    contact/
      route.ts                # POST contact form -> Resend
  globals.css
  sitemap.ts
  robots.ts
components/
  shell/
    site-header.tsx
    site-footer.tsx
    mobile-navigation.tsx
  controls/
    theme-toggle.tsx
    locale-switcher.tsx
  home/
  work/
    project-feature.tsx
    project-meta.tsx
    project-gallery.tsx
  about/
  ui/
content/
  en/
    common.ts
    home.ts
    about.ts
    contact.ts
  id/
    common.ts
    home.ts
    about.ts
    contact.ts
  projects.ts
lib/
  i18n/
    config.ts
    dictionaries.ts
    routing.ts
  metadata/
  utils/
  theme/
types/
  content.ts
public/
  images/
    profile/
    projects/
```

This is a reference structure. Keep it proportional; do not create empty directories or abstractions that the application does not need.

## 3. Routing and localization

Use locale-prefixed URLs:

- `/en` — English home (default)
- `/id` — Indonesian home
- `/en/work` and `/id/work`
- `/en/work/[slug]` and `/id/work/[slug]`
- `/en/about` and `/id/about`
- `/en/contact` and `/id/contact`

The root route `/` should redirect to `/en` by default. An optional future locale preference can redirect `/` to a previously selected locale, but explicit locale routes must never be overridden.

Validate locale params against `['en', 'id']`. Unknown locale values should use a controlled not-found/redirect behavior.

For a small site, a typed dictionary object is sufficient; do not add a localization dependency unless pluralization, formatting, or route complexity justifies it. Keep locale-aware metadata and `html lang` correct.

## 4. Content architecture

Keep project entries in a typed data module with shared technical facts and per-locale copy. See `CONTENT_MODEL.md`.

Do not place repository audit logic in the runtime website. Repository research is an editorial/build-time process; the website should consume reviewed content.

Use explicit status fields (`published`, `draft`, `archived`) and ensure only `published` projects are exposed in production routes and sitemap.

## 5. Rendering strategy

| Area | Strategy | Reason |
|---|---|---|
| Home | Server Component | Mostly static content |
| Work index | Server Component | Data-driven curated content |
| Project detail | Static generation where possible | Stable editorial pages |
| About/contact | Server Component | Static owner content |
| Contact form | Small Client Component posting to a Route Handler | Form validation, submission states, accessible feedback |
| Contact delivery | Route Handler (`app/api/contact`) | Server-only Resend API call, spam checks, rate limiting |
| Theme toggle | Small Client Component | User interaction and persistence |
| Locale switcher | Link-based navigation; client only if needed | Route change, accessible native links preferred |
| Mobile menu | Client Component | Expand/collapse state |
| Motion wrappers | Client Component only where animation requires it | Keep JS limited |

Use `generateStaticParams` for known locales and published project slugs when appropriate. Use `generateMetadata` per page/project.

## 6. Theme implementation

Use semantic tokens in CSS variables. The active theme may be represented by a `data-theme` attribute on the root element.

Requirements:
- Persist explicit choice.
- Use system preference on first visit.
- Avoid flash of incorrect theme.
- Avoid reading browser-only APIs in a Server Component.
- Keep hydration consistent. A minimal pre-hydration inline script or a carefully implemented theme provider may be used; document the approach and test it.

Do not add a large state-management library for a single theme preference.

## 7. Component architecture

Build components around responsibilities, not around every HTML element.

- **Shell:** global layout, navigation, footer, content container.
- **Page sections:** hero, selected work, expertise, about preview, contact CTA.
- **Project components:** preview composition, metadata, gallery, case-study sections.
- **Controls:** theme toggle, locale switcher, mobile menu.
- **UI primitives:** buttons/links, eyebrow label, divider, container, visually-hidden text where needed.

Avoid a single giant page component. Also avoid fragmenting the UI into components with no reuse or meaningful responsibility.

## 8. Data and backend

The site is content-driven with no database, authentication, or general-purpose API. The single server endpoint is `POST /api/contact`, which delivers the contact form through the Resend HTTP API.

A contact form must not be displayed without a real delivery endpoint, validation, spam controls, and a privacy note. The implemented form includes localized client and server validation, a honeypot field, a minimum fill-time check, best-effort per-IP rate limiting, a visible privacy note, and a fallback error state that links to the owner's email. Delivery credentials (`RESEND_API_KEY`, optional `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`) are server-only environment variables documented in `.env.example`. External destinations must be verified.

## 9. SEO and metadata

- Locale-specific title and description.
- Canonical URL for every public page.
- `hreflang` alternates for corresponding locale routes where both exist.
- Open Graph and social card metadata.
- Sitemap must include only published routes.
- Robots config should permit intended public indexing and avoid indexing draft/test routes.
- Use descriptive project slugs.
- Add structured data only when facts are accurate and the schema is appropriate; do not invent employer, organization, or review data.

## 10. Performance strategy

- Prefer Server Components.
- Use `next/image` for raster images where appropriate.
- Supply dimensions/aspect ratios to avoid layout shift.
- Use modern image formats when supported by the pipeline.
- Load non-critical media lazily.
- Avoid autoplay video unless essential and accessible.
- Keep fonts optimized and limited to the necessary families/weights.
- Avoid large animation packages or client-side data fetching for static content.

## 11. Security and privacy

- The contact form collects only the name, email address, optional subject, and message needed to reply; data is sent to the owner's inbox via Resend and is not stored by the site.
- Do not expose secrets in client bundles.
- Do not commit `.env.local` or credentials.
- Validate external URLs in content data before rendering.
- Use safe link attributes for new-tab links (`rel="noopener noreferrer"`).
- Do not add analytics, tracking, or extra data collection without owner approval and a privacy review.

## 12. Deployment assumptions

Deployment provider and domain are TBD. Choose a platform compatible with the generated Next.js output and the owner's needs. Confirm environment variables, domain, HTTPS, redirects, and preview/production behavior before publishing.
