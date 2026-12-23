# Design System & Art Direction

**Direction:** Contemporary Digital Studio  
**Design intent:** a highly considered personal digital studio, balancing editorial expression with the clarity of a professional engineering portfolio.

## 1. Experience principles

1. **Distinctive but legible:** strong typography and composition must never obscure content.
2. **Work is the hero:** projects receive visual priority; decoration is secondary.
3. **Controlled experimentation:** asymmetric grids, scale shifts, and graphic details are allowed when they support hierarchy.
4. **Two complete themes:** light and dark should each feel deliberately designed, not color-inverted.
5. **Motion with purpose:** transitions guide attention and provide feedback; they do not delay reading or navigation.
6. **Content density is intentional:** do not fill every empty area with badges, labels, icons, or decorative shapes.

## 2. Visual identity

### Suggested palette

These are starting tokens, not immutable brand constraints. Validate contrast in implementation.

| Token | Light theme | Dark theme | Use |
|---|---|---|---|
| `--color-bg` | `#F5F4F0` | `#111210` | Main page background |
| `--color-surface` | `#FFFFFF` | `#1A1B18` | Raised surfaces |
| `--color-surface-muted` | `#EAE9E3` | `#22231F` | Subtle sections |
| `--color-text` | `#171815` | `#F1F0EA` | Primary text |
| `--color-text-muted` | `#686A62` | `#A6A79E` | Secondary text |
| `--color-border` | `#D8D8D0` | `#34362F` | Dividers and outlines |
| `--color-accent` | `#E34B36` | `#FF705B` | Primary accent |
| `--color-accent-contrast` | `#FFFFFF` | `#171815` | Text on accent |
| `--color-focus` | `#235DCE` | `#8DB2FF` | Keyboard focus ring |
| `--color-success` | `#287A50` | `#75C99A` | Success states only |
| `--color-danger` | `#B42318` | `#FF8A7A` | Error text, alerts, and invalid fields |

Use the accent sparingly: selected navigation state, key CTA, small editorial markers, or interaction feedback. Do not color every heading or icon.

### Surface treatment

- Prefer flat surfaces, fine borders, and subtle tonal separation.
- Use shadows only when they clarify layering.
- Avoid defaulting every component to a rounded card.
- Use corner radii intentionally: square/low-radius for editorial panels, larger radius only for controls or media where appropriate.

## 3. Typography

Use a three-role type system:

- **Display:** expressive contemporary grotesk or editorial sans, for hero and section statements.
- **Text:** highly legible sans-serif for body copy and interface labels.
- **Mono:** restrained monospace for metadata, project numbers, stack annotations, dates, and technical labels.

Suggested options: Geist/Geist Sans for interface and body, paired with a distinctive licensed/available display family. If using a variable font, verify weight axes and loading behavior. Do not download or redistribute unlicensed fonts.

### Type scale (fluid)

| Role | Suggested size | Notes |
|---|---:|---|
| Hero display | `clamp(3.25rem, 9vw, 8.5rem)` | Tight line-height; avoid clipping |
| Page title | `clamp(2.75rem, 6vw, 6rem)` | Responsive display |
| Section title | `clamp(2rem, 4vw, 4rem)` | Clear section hierarchy |
| Project title | `clamp(1.75rem, 3vw, 3.25rem)` | Project-specific emphasis |
| Body large | `1.125rem–1.25rem` | Hero lead/intro |
| Body | `1rem` | Main reading |
| Small | `0.8125rem–0.9375rem` | Secondary copy; maintain legibility |
| Eyebrow/mono | `0.6875rem–0.8125rem` | Metadata, uppercase labels with tracking |

Do not use small text for essential project details. Keep paragraph line length comfortable (roughly 45–75 characters where practical).

## 4. Grid and spacing

- Use a responsive 12-column desktop grid as a compositional reference.
- Tablet may reduce to 8 columns; mobile to 4 columns or a single-column stack.
- Set a centered content container with a maximum width in the approximate range of 76–88rem.
- Use fluid horizontal padding: about 1.125rem on small screens, scaling toward 3–5rem on larger screens.
- Establish spacing tokens in a consistent scale (for example 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px).
- Use large section spacing to create editorial rhythm, but avoid excessive empty scrolling.

Project layouts should be varied but based on repeatable patterns: split image/text, full-bleed media, offset grids, or typography-led panels. A pattern should be selected based on the project's actual available media and story.

## 5. Component principles

### Navigation

- Compact and persistent enough to orient the visitor without dominating the page.
- Show the current route clearly.
- Provide explicit locale and theme controls with accessible names.
- Mobile navigation must expose state (`aria-expanded`) and trap focus only if implemented as a modal dialog.

### Buttons and links

- Distinguish primary, secondary, and text-link actions.
- Provide hover, active, disabled, and focus-visible states.
- Use action labels that describe the destination, such as “Explore project” or “View repository”.
- Do not style a non-functional element as a button.

### Project feature

Each project preview should include a title, one-sentence value statement, category/stack context, and a visible route to its case study. Avoid turning the whole site into identical cards.

### Forms

- Keep labels visible above inputs; do not rely on placeholders as labels.
- Mark optional fields explicitly instead of only marking required ones.
- Style invalid fields with both color and text/`aria-invalid`; never rely on red alone.
- Use the `--color-danger` token for error text and banners, and `--color-success` for confirmation states.
- Disable the submit control while a request is in flight and announce success/error feedback.
- Include a short privacy note explaining how submitted details are used.

### Technical tags

- Use compact labels only when they add scanning value.
- Do not display every dependency from a package file as a skill.
- Separate core technologies from incidental tooling.

### Image/media

- Use verified product screenshots, project artwork, or owner-supplied photographs.
- Define intentional aspect ratios and responsive crops.
- Provide descriptive alt text for meaningful images; empty alt for purely decorative artwork.
- Never use a generated mock interface as proof of an implemented feature.

## 6. Motion and interaction

Use Motion/Framer Motion only if the installed version is compatible with the chosen Next.js/React versions.

Allowed patterns:
- Short opacity/transform entrance for a section or media block.
- Underline or subtle position transition on navigation hover.
- Small project-media scale shift on pointer hover.
- Theme color transitions that do not cause flashing.
- Locale navigation that preserves the equivalent page where possible.

Avoid:
- Long intro sequences before content becomes usable.
- Scroll hijacking.
- Parallax on every section.
- Cursor replacement as the only pointer affordance.
- Infinite looping motion for decoration.
- Motion that causes layout shift.

Honor `prefers-reduced-motion: reduce`; use instant state changes or minimal opacity transitions where appropriate.

## 7. Responsive behavior

### Mobile

- Prioritize readable title wrapping and a compact nav.
- Stack complex grid compositions intentionally.
- Keep interactive targets at least 44×44 CSS pixels where practical.
- Avoid hover-only functionality.
- Make project media and metadata readable without horizontal scrolling.

### Tablet

- Preserve editorial asymmetry only where it remains legible.
- Avoid squeezed two-column body copy.

### Desktop

- Make use of wide canvas through grid composition, not oversized empty margins.
- Keep body copy constrained and project imagery deliberate.

## 8. Theme behavior

- First visit: use system preference unless product owner later chooses a fixed default.
- After user choice: persist preference (e.g. local storage or cookie) and respect it on next visit.
- Avoid visible theme flash; use a small pre-hydration theme strategy that is safe and does not cause hydration mismatch.
- Theme toggle must have an accessible label and expose current state.
- Ensure charts, screenshots, icons, borders, and focus indicators remain visible in both themes.

## 9. Accessibility and contrast

- Target WCAG 2.2 AA for text and interactive components.
- Do not rely on accent color alone to indicate state.
- Provide visible keyboard focus.
- Use semantic landmarks and heading order.
- Ensure dialog/mobile menu behavior is keyboard accessible.
- Avoid text embedded in images when it can be real HTML text.

## 10. Design QA checklist

- [ ] The first viewport communicates the person, role, and next action.
- [ ] The work section has a stronger visual presence than decorative elements.
- [ ] No section looks like an unmodified template block.
- [ ] Both themes are individually art-directed.
- [ ] All text sizes remain readable on mobile.
- [ ] Accent color is used with restraint.
- [ ] Motion supports feedback/hierarchy and respects reduced motion.
- [ ] Keyboard focus is visible on every interactive element.
- [ ] No horizontal overflow at supported viewport widths.
- [ ] All media is real, accurately labeled, and optimized.
