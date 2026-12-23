import type { SkillGroup } from "@/types/content";

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Languages", id: "Bahasa Pemrograman" },
    items: ["TypeScript", "JavaScript", "Kotlin", "Python", "Dart", "C/C++/C#", "PHP"],
  },
  {
    title: { en: "Web & Frontend", id: "Web & Frontend" },
    items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "HTML/CSS"],
  },
  {
    title: { en: "Backend & APIs", id: "Backend & API" },
    items: ["Express", "NestJS", "Node.js", "Go", "Prisma"],
  },
  {
    title: { en: "Mobile", id: "Mobile" },
    items: ["React Native (Expo)", "Flutter", "Android (Java/Kotlin)"],
  },
  {
    title: { en: "Database", id: "Database" },
    items: ["MySQL", "PostgreSQL", "Supabase", "Firebase", "SQLite"],
  },
  {
    title: { en: "IoT & Embedded", id: "IoT & Embedded" },
    items: ["Arduino", "ESP32", "PlatformIO", "C++ (Firmware)"],
  },
  {
    title: { en: "AI & DevOps", id: "AI & DevOps" },
    items: ["Google Gemini", "OpenAI", "Claude", "YOLO / OpenCV", "Docker", "Kubernetes", "Vercel", "GitHub Actions", "npm/pnpm"],
  },
];
