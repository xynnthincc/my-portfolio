# Quality Assurance & Release Checklist

## 1. Commands

Run the scripts actually defined by the application. Expected checks may include:

```bash
npm run lint
npm run typecheck
npm run build
```

If automated browser testing is configured, run the relevant test suite as well. Record command output and unresolved warnings.

## 2. Functional checks

- [ ] Root `/` redirects to the default locale.
- [ ] English home works.
- [ ] Indonesian home works.
- [ ] Work index works in both locales.
- [ ] Each published project detail works in both locales.
- [ ] Unknown project slug shows a designed 404.
- [ ] About works in both locales.
- [ ] Contact works in both locales.
- [ ] Locale switch preserves the equivalent page where available.
- [ ] Locale switch has a safe fallback when no equivalent page exists.
- [ ] Theme toggles between light and dark.
- [ ] Explicit theme preference persists after reload/navigation.
- [ ] First-visit theme respects system preference.
- [ ] Mobile menu opens, closes, and closes after navigation.
- [ ] All CTA, repository, demo, email, and social links work.
- [ ] Resume action exists only if a valid resume file is supplied.
- [ ] Contact form validates required fields and shows accessible inline errors.
- [ ] Contact form sends a test message via Resend and shows the success state.
- [ ] Contact form shows the fallback error with a direct email link when delivery is unavailable.
- [ ] Contact form honeypot/rate-limit behavior is verified without sending spam.

## 3. Content checks

- [ ] Name and role are correct.
- [ ] Biography is approved by the owner.
- [ ] Education and experience names/dates are confirmed.
- [ ] Project authorship and role are confirmed.
- [ ] Project features match inspected code or owner evidence.
- [ ] Tech stacks list meaningful, verified technologies only.
- [ ] Metrics and outcomes have evidence or are omitted.
- [ ] No placeholder, TODO, draft copy, or fake link appears publicly.
- [ ] English and Indonesian copy are complete and equivalent.
- [ ] All claims that imply leadership, employment, awards, or production use are validated.

## 4. Responsive viewport matrix

Test at minimum:

| Class | Example viewport | Checks |
|---|---:|---|
| Small mobile | 360 × 800 | No overflow, readable hero, menu and controls usable |
| Large mobile | 430 × 932 | Media crop and section rhythm |
| Tablet portrait | 768 × 1024 | Grid adaptation and navigation |
| Laptop | 1366 × 768 | First viewport composition, content width |
| Desktop | 1440 × 900 | Grid balance, image scale, spacing |
| Wide desktop | 1920 × 1080 | Content max width, no stretched text |

Also test browser zoom at 200% and a narrow viewport around 320 CSS pixels where supported.

## 5. Accessibility checks

- [ ] Full site can be navigated by keyboard.
- [ ] Focus indicator is always visible.
- [ ] Skip-to-content link exists.
- [ ] Heading hierarchy is logical.
- [ ] Landmarks are semantic.
- [ ] Images have suitable alt text.
- [ ] Decorative images use empty alt or are hidden from assistive technology.
- [ ] Controls have accessible names and states.
- [ ] Mobile menu state is announced.
- [ ] Text and controls meet WCAG 2.2 AA contrast targets.
- [ ] Color is not the only indicator of active/current/error state.
- [ ] Reduced-motion preference is respected.
- [ ] External links communicate context clearly.

## 6. SEO and sharing checks

- [ ] Unique title and description per page and locale.
- [ ] Correct canonical URL.
- [ ] Correct `html lang`.
- [ ] Locale alternate links only for matching pages.
- [ ] Open Graph image/title/description are valid.
- [ ] Sitemap lists only published pages.
- [ ] Robots configuration is correct for production.
- [ ] Not-found and draft pages are not listed in sitemap.
- [ ] Favicon and app icons exist.

## 7. Performance checks

- [ ] Images are sized and optimized appropriately.
- [ ] Images include dimensions/aspect ratio to reduce layout shift.
- [ ] Below-the-fold media is lazy-loaded where appropriate.
- [ ] Hero/LCP asset is not accidentally lazy-loaded.
- [ ] Fonts are limited to necessary families/weights.
- [ ] No unnecessary client-side JavaScript.
- [ ] No layout shift caused by animation or late-loading media.
- [ ] No console errors or hydration warnings.
- [ ] Performance audit is run on a production build where feasible.

Do not assert a Lighthouse score unless it was actually measured, and record the test environment if reporting one.

## 8. Cross-browser checks

At minimum, test current stable Chromium-based browser and one additional engine/browser where feasible. Confirm theme, navigation, typography, media, and layout remain usable.

## 9. Release blockers

Do not publish if any of the following remains:
- Unverified public claims about ownership, employment, awards, users, or impact.
- Broken navigation or external links.
- Locale route errors or untranslated core content.
- Theme unreadable in either mode.
- Critical keyboard or mobile usability issue.
- Production build failure.
- Exposed credentials or private owner data.
