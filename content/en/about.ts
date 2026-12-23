import type { Locale } from "@/lib/i18n/config";

export const about = {
  en: {
    eyebrow: "About",
    title: "A bit about me.",
    intro:
      "I'm Zakii Maulana Maalik, a full-stack developer based in Cimahi, Indonesia. I build web and mobile products with a focus on clear structure and practical, well-crafted solutions.",
    storyTitle: "Background",
    story: [
      "I work across web and mobile development, moving from interface to backend. Most of my projects are built hands-on end to end, from shaping the idea to shipping the implementation.",
      "I care about software that is easy to understand and reliable to use. I like solving real problems with solutions that stay simple, useful, and thoughtfully made.",
    ],
    expertiseTitle: "Skills & tools",
    experienceTitle: "Education & experience",
    experienceNote:
      "A snapshot of my education, organization roles, and selected competition experience.",
    valuesTitle: "How I work",
    values: [
      { title: "Clarity first", body: "Simple, readable solutions over unnecessary complexity." },
      { title: "Built end-to-end", body: "Comfortable working from UI to data and infrastructure." },
      { title: "Practical craft", body: "Focused on useful products that feel considered and well-made." },
    ],
  },
  id: {
    eyebrow: "Tentang",
    title: "Sedikit tentang saya.",
    intro:
      "Saya Zakii Maulana Maalik, full-stack developer yang berbasis di Cimahi, Indonesia. Saya membangun produk web dan mobile dengan fokus pada struktur yang jelas dan solusi yang praktis serta rapi.",
    storyTitle: "Latar belakang",
    story: [
      "Saya bekerja di pengembangan web dan mobile, bergerak dari antarmuka hingga backend. Sebagian besar proyek saya kerjakan secara langsung end-to-end, dari membentuk ide sampai mengirimkan implementasinya.",
      "Saya peduli pada perangkat lunak yang mudah dipahami dan andal digunakan. Saya suka memecahkan masalah nyata dengan solusi yang tetap sederhana, berguna, dan dibuat dengan matang.",
    ],
    expertiseTitle: "Keahlian & tools",
    experienceTitle: "Pendidikan & pengalaman",
    experienceNote:
      "Ringkasan pendidikan, peran organisasi, dan pengalaman kompetisi pilihan.",
    valuesTitle: "Cara saya bekerja",
    values: [
      { title: "Kejelasan dulu", body: "Solusi sederhana dan mudah dibaca, bukan kompleksitas yang tidak perlu." },
      { title: "Dibangun end-to-end", body: "Nyaman bekerja dari UI hingga data dan infrastruktur." },
      { title: "Kualitas yang praktis", body: "Fokus pada produk berguna yang terasa matang dan dibuat dengan baik." },
    ],
  },
} as const satisfies Record<Locale, unknown>;

export type AboutDictionary = (typeof about)[Locale];
