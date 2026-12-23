import type { Profile } from "@/types/content";

export const profile: Profile = {
  name: "Zakii Maulana Maalik",
  role: {
    en: "Full-Stack Developer",
    id: "Full-Stack Developer",
  },
  location: {
    en: "Bandung, Indonesia",
    id: "Bandung, Indonesia",
  },
  // TODO(owner): confirm public email before publishing a mailto link.
  email: undefined,
  github: "https://github.com/xynnthincc",
  linkedin: undefined,
  website: "https://xynnthinc.id",
  resumeUrl: undefined,
  availability: {
    en: "Open to selected opportunities and collaborations.",
    id: "Terbuka untuk peluang dan kolaborasi terpilih.",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/xynnthincc", kind: "github" },
    { label: "Website", href: "https://xynnthinc.id", kind: "website" },
  ],
};
