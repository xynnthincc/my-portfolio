# Content Model & Localization Contract

## 1. Content principles

- Keep content separate from page layout.
- Store shared technical/project facts once.
- Store user-facing copy per locale.
- Only publish owner-reviewed records.
- Unknown facts remain absent or explicitly marked as draft/TODO in editorial documents; do not display TODOs publicly.

## 2. Locale configuration

```ts
export const locales = ['en', 'id'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
```

## 3. Profile model (suggested)

```ts
export type LocalizedText = Record<Locale, string>;

export interface SocialLink {
  label: string;
  href: string;
  kind: 'github' | 'linkedin' | 'email' | 'website' | 'other';
  verified: boolean;
}

export interface ProfileContent {
  name: string;
  title: LocalizedText;
  shortBio: LocalizedText;
  longBio?: LocalizedText;
  location?: LocalizedText;
  email?: string;
  github: string;
  linkedin?: string;
  resumeUrl?: string;
  socials: SocialLink[];
}
```

Do not add exact location, age, personal identifiers, or other unnecessary personal details. Publish only information the owner chooses to disclose.

## 4. Project model (suggested)

```ts
export type ProjectStatus = 'published' | 'draft' | 'archived';
export type ProjectCategory = 'web-app' | 'platform' | 'experiment' | 'tool' | 'other';

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  kind: 'repository' | 'demo' | 'documentation' | 'other';
  verified: boolean;
}

export interface ProjectMedia {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  role: 'cover' | 'gallery' | 'diagram';
}

export interface ProjectContent {
  slug: string;
  status: ProjectStatus;
  featured: boolean;
  year?: string; // Use a confirmed year or omit.
  category: ProjectCategory;
  role: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  problem?: LocalizedText;
  solution?: LocalizedText;
  contribution?: LocalizedText;
  implementation?: LocalizedText;
  outcome?: LocalizedText;
  limitations?: LocalizedText;
  stack: string[]; // Verified core technologies only.
  links: ProjectLink[];
  media: ProjectMedia[];
  collaborators?: LocalizedText;
  evidenceNotes?: string[]; // Editorial/internal only; never render publicly.
}
```

The final model may be simplified after the repository audit. Do not force every field to be present. For example, do not manufacture an “outcome” when the project has no measurable or documented outcome.

## 5. Experience model (suggested)

```ts
export interface ExperienceItem {
  id: string;
  organization: string;
  role: LocalizedText;
  period: string; // Confirmed display string, e.g. '2025–2026'.
  description: LocalizedText;
  type: 'education' | 'organization' | 'leadership' | 'internship' | 'work' | 'other';
  verified: boolean;
}
```

Only include verified items. For activities with unclear dates or scope, request owner confirmation.

## 6. Skill taxonomy

Suggested categories:

- Frontend Engineering
- Backend Engineering
- Programming Languages
- Databases
- Tooling and Workflow
- Deployment / Infrastructure

A technology should be listed if it is evidenced by a meaningful project or explicitly confirmed by the owner. Package presence alone may mean it was installed, not necessarily mastered. Avoid star ratings, arbitrary percentages, or “expert” labels.

## 7. Translation guidelines

- Translate the meaning, not only the words.
- Keep project names, technology names, and proper nouns unchanged.
- Ensure role/contribution nuance is equivalent in both languages.
- Avoid literal translations that sound unnatural.
- Keep CTA labels action-oriented and concise.
- Review both locales for terminology consistency.

## 8. Example project record (shape only)

This is a schema illustration, not verified portfolio content:

```ts
const exampleProject: ProjectContent = {
  slug: 'example-project',
  status: 'draft',
  featured: false,
  category: 'web-app',
  role: { en: 'TODO: confirm role', id: 'TODO: konfirmasi peran' },
  title: { en: 'Example Project', id: 'Example Project' },
  summary: { en: 'TODO: verified summary', id: 'TODO: ringkasan terverifikasi' },
  stack: [],
  links: [],
  media: [],
  evidenceNotes: ['Replace this draft with audited and owner-approved information.']
};
```

Never publish this example record. It exists only to clarify the expected data shape.
