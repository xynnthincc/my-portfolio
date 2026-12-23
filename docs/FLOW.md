# User Flow & Experience Flow

## 1. Primary visitor journey

```mermaid
flowchart TD
    A[Visitor opens portfolio] --> B[Home / introduction]
    B --> C{What does visitor want?}
    C -->|Review work| D[Selected work]
    D --> E[Project detail]
    E --> F{Next action}
    F -->|Inspect code| G[Verified GitHub repository]
    F -->|Try product| H[Verified live demo]
    F -->|Contact| I[Contact page / form or email]
    C -->|Understand profile| J[About / expertise]
    J --> I
    C -->|Make contact| I
    I --> K[Send form message, email, or verified social channel]
```

## 2. Global navigation flow

```mermaid
flowchart LR
    Home[Home] <--> Work[Work index]
    Work <--> Detail[Project detail]
    Home <--> About[About]
    About <--> Contact[Contact]
    Work <--> Contact
    Header[Global header] -. links to .-> Home
    Header -. links to .-> Work
    Header -. links to .-> About
    Header -. links to .-> Contact
```

The header should not expose more navigation items than the content can justify. “Expertise” can be a section on the home/about page rather than a top-level route in the first release.

## 3. Locale switching flow

```mermaid
flowchart TD
    A[Visitor on /en/work/example] --> B[Choose Bahasa Indonesia]
    B --> C{Equivalent Indonesian page exists?}
    C -->|Yes| D[Navigate to /id/work/example]
    C -->|No| E[Fallback to /id/work]
    D --> F[Update document language to id]
    E --> F
    F --> G[Update locale preference]
```

Rules:
- English is the default locale.
- Locale is explicit in the URL (`/en` and `/id`).
- Switching language should preserve the current page when a translated equivalent exists.
- If a project slug has no counterpart in the target locale, route to the target locale's work index or the localized project page using the shared slug, based on implementation.
- Do not show a language switcher that leads to a 404.

## 4. Theme preference flow

```mermaid
flowchart TD
    A[First visit] --> B{Saved user preference?}
    B -->|Yes| C[Apply saved light/dark theme]
    B -->|No| D[Read operating system preference]
    D --> E[Apply system theme]
    C --> F[Render page]
    E --> F
    F --> G[User toggles theme]
    G --> H[Apply new theme]
    H --> I[Persist explicit preference]
```

The preference should remain stable across locale and route changes. A user's explicit selection takes precedence over system changes until cleared.

## 5. Project case-study flow

```mermaid
flowchart TD
    A[Repository inventory] --> B[Inspect README, manifest, source, deployment]
    B --> C[Record evidence and uncertainties]
    C --> D[Score project candidates]
    D --> E[Confirm authorship and contribution with owner]
    E --> F{Enough verified material?}
    F -->|No| G[Request missing facts/assets]
    G --> E
    F -->|Yes| H[Draft EN and ID case study]
    H --> I[Owner reviews copy and claims]
    I --> J[Publish project page]
```

## 6. Responsive navigation behavior

| Viewport | Expected interaction |
|---|---|
| Mobile | Compact menu control; open/close state announced; menu closes after navigation |
| Tablet | Use compact or full nav based on available width, not a hard-coded device assumption |
| Desktop | Inline navigation with clear active route |

## 7. Error and fallback states

- Unknown project slug: show a designed not-found page with a link back to Work.
- Missing project media: use a designed typographic placeholder or omit the media; do not show a broken image icon.
- Missing external demo: hide the demo action.
- Missing resume: do not render a download button.
- Missing contact email: use an owner-approved public social/contact link; if none exists, keep contact section unpublished until supplied.
- Missing translation: do not silently display copy from the other language as though translated. Fall back to a safe localized index or mark content as draft in development.
