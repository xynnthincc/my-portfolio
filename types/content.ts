import type { Locale } from "@/lib/i18n/config";

export type LocalizedText = Record<Locale, string>;

export type ProjectStatus = "published" | "draft" | "archived";
export type ProjectCategory = "web-app" | "mobile" | "desktop" | "platform" | "experiment" | "tool" | "other";

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  kind: "repository" | "demo" | "documentation" | "other";
}

export interface ProjectMedia {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
  kind: "cover" | "gallery";
}

export interface EvidenceMedia {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface ProjectRecord {
  slug: string;
  status: ProjectStatus;
  featured: boolean;
  year?: string;
  category: ProjectCategory;
  stack: string[];
  role: LocalizedText;
  context: LocalizedText; // individual/team note
  title: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  contribution: LocalizedText;
  outcome: LocalizedText;
  links: ProjectLink[];
  media: ProjectMedia[];
  evidenceNote?: string; // internal
}

export interface ExperienceItem {
  organization: string;
  logo?: string;
  role: LocalizedText;
  period: string;
  description: LocalizedText;
  type: "education" | "organization" | "work" | "other";
  certificate?: EvidenceMedia;
  gallery?: EvidenceMedia[];
}

export interface AchievementItem {
  title: LocalizedText;
  issuer: string;
  logo?: string;
  year: string;
  level: LocalizedText;
  note?: LocalizedText;
  certificate?: EvidenceMedia;
  gallery?: EvidenceMedia[];
}

export interface SkillGroup {
  title: LocalizedText;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email" | "website" | "instagram" | "other";
}

export interface Profile {
  name: string;
  role: LocalizedText;
  location: LocalizedText;
  email?: string;
  phone?: string;
  github: string;
  linkedin?: string;
  instagram?: string;
  website?: string;
  resumeUrl?: string;
  photoUrl?: string;
  availability: LocalizedText;
  socials: SocialLink[];
}
