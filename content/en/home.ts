import type { Locale } from "@/lib/i18n/config";

export const home = {
  en: {
    eyebrow: "Full-Stack Developer / Cimahi, Indonesia",
    headline: "Building practical digital products with clarity and care.",
    intro:
      "I'm Zakii Maulana Maalik, a full-stack developer based in Cimahi, Indonesia. I build web and mobile products with a focus on clear structure and practical, well-crafted solutions.",
    primaryCta: "View selected work",
    secondaryCta: "About me",
    selectedEyebrow: "Selected work",
    selectedTitle: "Projects built with intent.",
    selectedNote:
      "A small selection of projects across web, mobile, and product experiments. Screenshots will be added soon.",
    aboutEyebrow: "About",
    aboutTitle: "A developer who values clarity.",
    aboutBody:
      "I work across the stack, from interface to backend, and enjoy turning real problems into software that feels simple, useful, and well-made.",
    aboutLink: "More about me",
    contactEyebrow: "Contact",
    contactTitle: "Let's build something useful.",
    contactBody:
      "For collaboration or opportunities, reach out by email or find me on the platforms below.",
  },
  id: {
    eyebrow: "Full-Stack Developer / Cimahi, Indonesia",
    headline: "Membangun produk digital yang praktis dengan kejelasan dan ketelitian.",
    intro:
      "Saya Zakii Maulana Maalik, full-stack developer yang berbasis di Cimahi, Indonesia. Saya membangun produk web dan mobile dengan fokus pada struktur yang jelas dan solusi yang praktis serta rapi.",
    primaryCta: "Lihat karya pilihan",
    secondaryCta: "Tentang saya",
    selectedEyebrow: "Karya pilihan",
    selectedTitle: "Proyek yang dibangun dengan tujuan jelas.",
    selectedNote:
      "Pilihan kecil proyek di ranah web, mobile, dan eksperimen produk. Screenshot akan ditambahkan segera.",
    aboutEyebrow: "Tentang",
    aboutTitle: "Developer yang mengutamakan kejelasan.",
    aboutBody:
      "Saya bekerja di seluruh stack, dari antarmuka hingga backend, dan menikmati mengubah masalah nyata menjadi perangkat lunak yang sederhana, berguna, dan dibuat dengan baik.",
    aboutLink: "Selengkapnya tentang saya",
    contactEyebrow: "Kontak",
    contactTitle: "Mari bangun sesuatu yang berguna.",
    contactBody:
      "Untuk kolaborasi atau peluang, hubungi lewat email atau temukan saya di platform di bawah ini.",
  },
} as const satisfies Record<Locale, unknown>;

export type HomeDictionary = (typeof home)[Locale];
