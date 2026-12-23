# Product Requirements Document (PRD)

**Product:** Zakii Maulana Maalik — Personal Portfolio  
**Status:** Draft baseline; owner content and repository audit pending  
**Version:** 1.0  
**Primary platform:** Responsive web  

## 1. Executive summary

Build a polished, bilingual personal portfolio that presents Zakii Maulana Maalik as a Full-Stack Developer. The product should feel like a contemporary independent digital studio: design-conscious, technically credible, editorial, and personal without becoming self-promotional or visually gimmicky.

The portfolio is both a professional introduction and an evidence-based showcase of selected software projects. Projects and claims must be grounded in inspected repositories or owner-confirmed information.

## 2. Problem statement

A conventional CV or a list of GitHub repositories does not necessarily explain how a developer thinks, what problems they solve, what they personally contributed, or how their projects work. The portfolio should bridge that gap through clear storytelling, curated project case studies, and an intentional visual system.

## 3. Goals

### Primary goals

1. Communicate the owner's identity and Full-Stack Developer positioning quickly.
2. Showcase 3–5 high-quality, verified projects with meaningful technical context.
3. Make the owner's capabilities understandable to recruiters, collaborators, educators, and other developers.
4. Provide a complete English and Bahasa Indonesia experience.
5. Offer accessible light and dark themes.
6. Deliver a fast, responsive, maintainable Next.js application.

### Success signals

- A first-time visitor can identify the owner, role, and main work without navigating deeply.
- Selected projects explain the problem, role, implementation, stack, and outcome/status where known.
- All factual claims can be traced to repository evidence or owner confirmation.
- English and Indonesian routes contain complete, reviewed copy.
- Visitors can reach GitHub and verified contact channels.
- No critical functional, accessibility, responsive, or production-build defects remain at release.

No visitor counts, conversion targets, performance scores, or project impact metrics should be invented. Instrumentation may be considered later only with owner approval and a privacy review.

## 4. Non-goals

The first release does not require:

- A blog or CMS.
- User accounts or authentication.
- A database or general-purpose backend beyond the contact form delivery route.
- A client dashboard.
- A project-management interface.
- Artificial skill percentages or proficiency meters.
- Fake testimonials, client logos, project metrics, or awards.
- A custom cursor or animation-heavy experience.

## 5. Target audiences

| Audience | Primary question | Portfolio response |
|---|---|---|
| Recruiter / hiring reviewer | Who is this developer and what can they build? | Clear positioning, skills grounded in work, selected projects, resume/contact |
| Developer / technical reviewer | How were the projects implemented? | Stack, architecture notes, role, decisions, repository links |
| Potential collaborator | What does this person care about and how can we connect? | About, project context, verified contact channels |
| General visitor | What is this site and where should I go next? | Clear navigation, readable hierarchy, obvious work and contact paths |

## 6. Product principles

- **Evidence over claims:** show working projects and explain actual contributions.
- **Project-first:** let the work demonstrate capability before listing technologies.
- **Editorial, not ornamental:** layout and typography create personality; effects remain restrained.
- **Bilingual by design:** both languages are first-class, not an afterthought.
- **Accessible by default:** keyboard, contrast, semantics, motion preferences, and responsive behavior are foundational.
- **Fast by default:** avoid unnecessary client-side JavaScript and heavy dependencies.
- **Honest presentation:** omit unknown details or label them for owner review.

## 7. Scope and requirements

Priority definitions: **P0** = required for first release; **P1** = desirable for first release; **P2** = future enhancement.

### 7.1 Global experience

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| G-01 | P0 | Responsive site shell | Layout works at phone, tablet, laptop, and wide desktop widths without horizontal overflow. |
| G-02 | P0 | Bilingual routes | Every public page is available in English and Indonesian. |
| G-03 | P0 | Theme switch | User can switch light/dark theme; choice persists across navigation and reloads. |
| G-04 | P0 | Accessible navigation | Navigation is keyboard-operable, has visible focus, and communicates current page/locale. |
| G-05 | P0 | Metadata | Each route has a meaningful title, description, canonical URL, and social metadata. |
| G-06 | P0 | Real links | All visible links have verified destinations; no fake buttons. |
| G-07 | P1 | Locale-aware preference | Locale choice may persist as a preference without overriding an explicitly opened locale URL. |
| G-08 | P1 | Reduced motion | Motion is reduced or removed when the user requests reduced motion. |

### 7.2 Home

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| H-01 | P0 | Distinctive introduction | Name, role, concise statement, and clear path to selected work are visible. |
| H-02 | P0 | Selected work preview | 3–5 audited/approved projects are presented, or the section stays clearly in draft state until approved. |
| H-03 | P0 | Contact path | At least one owner-approved contact method or public GitHub link is available. |
| H-04 | P1 | Availability/status note | Only show availability when owner supplies current wording and agrees to publish it. |

### 7.3 Work index and project detail

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| W-01 | P0 | Curated work index | Project selection is based on repository audit and owner validation. |
| W-02 | P0 | Project detail template | Each selected project can explain overview, problem, role, implementation, stack, and status. |
| W-03 | P0 | Ownership clarity | Individual contribution is stated accurately, especially for team projects. |
| W-04 | P0 | Verified outbound links | Repository/demo links are tested and omitted if unavailable. |
| W-05 | P1 | Project filtering | Optional categories only if there are enough projects to make filtering useful. |
| W-06 | P1 | Gallery/media | Use real screenshots or clearly labeled original visuals; never imply a concept render is a real product screen. |

### 7.4 About and expertise

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| A-01 | P0 | About content | Education and personal story are factual, concise, and owner-reviewed. |
| A-02 | P0 | Expertise taxonomy | Skills are grouped by domain and supported by projects or owner confirmation. |
| A-03 | P0 | Experience accuracy | Organization, education, and experience roles include confirmed names/dates. |
| A-04 | P1 | Timeline | Use a timeline only when there is enough verified chronology. |
| A-05 | P1 | Achievements | Only verified awards, certificates, and milestones are shown. |

### 7.5 Contact and resume

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| C-01 | P0 | Contact channels | Email/social links are owner-approved and functional. |
| C-02 | P1 | Resume action | Download action appears only after a current PDF is supplied. |
| C-03 | P0 | Contact form | `/[locale]/contact` includes a bilingual form that delivers to the owner email through `POST /api/contact` and Resend, with validation, spam controls (honeypot, fill-time check, best-effort rate limit), a privacy note, and an accessible fallback error with the direct email link. |

## 8. Content constraints

The following must not be inferred from code alone: job title held, duration of employment, team role, client identity, user counts, production usage, business impact, awards, or personal biography. Repository inspection may support technical statements but cannot automatically prove individual authorship. Obtain owner confirmation for public-facing role and contribution claims.

## 9. Information architecture

- Home: `/en`, `/id`
- Work index: `/en/work`, `/id/work`
- Project detail: `/en/work/[slug]`, `/id/work/[slug]`
- About: `/en/about`, `/id/about`
- Contact: `/en/contact`, `/id/contact`

A separate expertise route is optional; the first release may include expertise as a home/about section to keep navigation focused.

## 10. Content and assets required

See [`CONTENT_INTAKE.md`](CONTENT_INTAKE.md). Minimum publishable content includes approved name/role, short bio, selected projects with verified contributions, a working contact link, social links to publish, and project media where available.

## 11. Release acceptance criteria

The release is accepted when:

1. All P0 requirements are met.
2. All public-facing facts have owner approval.
3. Every selected project has an evidence-backed case study.
4. Both locales are complete and reviewed.
5. Both themes are complete and legible.
6. No broken internal or external links remain.
7. Keyboard navigation and reduced-motion behavior pass.
8. Responsive checks pass at the viewport set in `QA.md`.
9. Lint, TypeScript, and production build pass.
10. SEO metadata, sitemap, robots, and social preview are configured.

## 12. Open questions

- Which email address should be public?
- Is there a LinkedIn profile to link?
- Which projects did the owner personally build, and which were team projects?
- What are the confirmed roles and dates for organization/experience entries?
- Is there a current resume PDF?
- Is there an approved portrait/photo, or should the site use typography/graphic art instead?
- What domain will host the portfolio?
