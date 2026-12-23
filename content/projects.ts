import type { ProjectRecord } from "@/types/content";

export const projects: ProjectRecord[] = [
  {
    slug: "pactra",
    status: "published",
    featured: true,
    year: "2026",
    category: "platform",
    stack: ["TypeScript", "Next.js", "Express", "PostgreSQL", "Prisma", "Supabase", "Viem", "MetaMask SDK"],
    role: { en: "Full-stack developer", id: "Full-stack developer" },
    context: {
      en: "Independent project. Built end-to-end; screenshots coming soon.",
      id: "Proyek mandiri. Dikerjakan end-to-end; screenshot menyusul.",
    },
    title: { en: "Pactra", id: "Pactra" },
    summary: {
      en: "An AI-assisted acceptance and settlement product for small localization jobs, where buyers and workers agree on rules before work starts.",
      id: "Produk acceptance dan settlement berbantuan AI untuk pekerjaan lokalisasi kecil, tempat buyer dan worker menyepakati aturan sebelum pekerjaan dimulai.",
    },
    problem: {
      en: "Unclear or changing acceptance requirements can create disputes, and unrelated work often gets held up together.",
      id: "Persyaratan penerimaan yang tidak jelas atau berubah bisa memicu sengketa, dan pekerjaan yang tidak terkait sering tertahan bersama.",
    },
    solution: {
      en: "Pactra freezes a source snapshot and acceptance rules up front, runs reproducible objective checks plus advisory AI review with evidence, and lets accepted deliverables move toward settlement independently.",
      id: "Pactra mengunci snapshot sumber dan aturan penerimaan sejak awal, menjalankan pengecekan objektif yang reproducible plus review AI advisory dengan bukti, lalu memungkinkan deliverable yang diterima bergerak ke settlement secara terpisah.",
    },
    contribution: {
      en: "Built across the stack (frontend, backend, and integrations) as an independent end-to-end project.",
      id: "Dikerjakan di seluruh stack (frontend, backend, dan integrasi) sebagai proyek mandiri end-to-end.",
    },
    outcome: {
      en: "Completed product prototype with a public repository. Demo and screenshots are being prepared.",
      id: "Prototipe produk selesai dengan repositori publik. Demo dan screenshot sedang disiapkan.",
    },
    links: [
      {
        label: { en: "View repository", id: "Lihat repositori" },
        href: "https://github.com/zDarkx1/Pactra",
        kind: "repository",
      },
    ],
    media: [],
  },
  {
    slug: "sipp",
    status: "published",
    featured: true,
    year: "2026",
    category: "web-app",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Laravel"],
    role: { en: "Full-stack developer", id: "Full-stack developer" },
    context: {
      en: "Independent project. Built end-to-end; screenshots coming soon.",
      id: "Proyek mandiri. Dikerjakan end-to-end; screenshot menyusul.",
    },
    title: { en: "SIPP", id: "SIPP" },
    summary: {
      en: "A full-stack web application with a Next.js frontend and a Laravel backend, organized as separate modules.",
      id: "Aplikasi web full-stack dengan frontend Next.js dan backend Laravel, diorganisir sebagai modul terpisah.",
    },
    problem: {
      en: "Built to handle a structured information/process workflow in a single, clear web system.",
      id: "Dibangun untuk menangani alur informasi/proses yang terstruktur dalam satu sistem web yang jelas.",
    },
    solution: {
      en: "A split frontend/backend architecture: a TypeScript Next.js interface connected to a Laravel backend, with documentation kept alongside the source.",
      id: "Arsitektur frontend/backend terpisah: antarmuka Next.js berbasis TypeScript yang terhubung ke backend Laravel, dengan dokumentasi disimpan bersama source code.",
    },
    contribution: {
      en: "Built end-to-end across frontend and backend as an independent project.",
      id: "Dikerjakan end-to-end di sisi frontend dan backend sebagai proyek mandiri.",
    },
    outcome: {
      en: "Completed project with a public repository. Screenshots will be added soon.",
      id: "Proyek selesai dengan repositori publik. Screenshot akan ditambahkan segera.",
    },
    links: [
      {
        label: { en: "View repository", id: "Lihat repositori" },
        href: "https://github.com/xynnthincc/SIPP",
        kind: "repository",
      },
    ],
    media: [],
  },
  {
    slug: "hive",
    status: "published",
    featured: true,
    year: "2026",
    category: "web-app",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Laravel"],
    role: { en: "Full-stack developer", id: "Full-stack developer" },
    context: {
      en: "Independent project. Built end-to-end.",
      id: "Proyek mandiri. Dikerjakan end-to-end.",
    },
    title: { en: "Hive", id: "Hive" },
    summary: {
      en: "A full-stack web application with a Next.js frontend and Laravel backend, deployed publicly.",
      id: "Aplikasi web full-stack dengan frontend Next.js dan backend Laravel, yang dideploy secara publik.",
    },
    problem: {
      en: "Built to deliver a web product with a clear interface and a dedicated backend service.",
      id: "Dibangun untuk menghadirkan produk web dengan antarmuka yang jelas dan layanan backend tersendiri.",
    },
    solution: {
      en: "A TypeScript Next.js frontend backed by a Laravel service layer, structured as separate modules and shipped with a public deployment.",
      id: "Frontend Next.js berbasis TypeScript yang didukung service layer Laravel, disusun sebagai modul terpisah dan dirilis dengan deployment publik.",
    },
    contribution: {
      en: "Built end-to-end across frontend and backend as an independent project.",
      id: "Dikerjakan end-to-end di sisi frontend dan backend sebagai proyek mandiri.",
    },
    outcome: {
      en: "Completed and publicly deployed.",
      id: "Selesai dan dideploy secara publik.",
    },
    links: [
      {
        label: { en: "View repository", id: "Lihat repositori" },
        href: "https://github.com/xynnthincc/Hive",
        kind: "repository",
      },
      {
        label: { en: "Open live site", id: "Buka situs" },
        href: "https://hive-tawny-eight.vercel.app",
        kind: "demo",
      },
    ],
    media: [],
  },
  {
    slug: "allevi",
    status: "published",
    featured: true,
    year: "2026",
    category: "platform",
    stack: ["TypeScript", "Next.js", "Solidity/Hardhat", "wagmi", "viem"],
    role: { en: "Backend & smart contract contributor", id: "Kontributor backend & smart contract" },
    context: {
      en: "Team project (inconquested/allevi). Contributed on backend and smart contract.",
      id: "Proyek tim (inconquested/allevi). Berkontribusi pada backend dan smart contract.",
    },
    title: { en: "Allevi", id: "Allevi" },
    summary: {
      en: "A decentralized emergency-relief donation DApp where donations are held in escrow on BOT Chain and withdrawn by verified recipients.",
      id: "DApp donasi bantuan darurat terdesentralisasi di mana donasi ditahan dalam escrow di BOT Chain dan ditarik oleh penerima terverifikasi.",
    },
    problem: {
      en: "Emergency donations can be slowed by intermediaries and are hard for donors to audit transparently.",
      id: "Donasi darurat bisa terhambat perantara dan sulit diaudit secara transparan oleh donatur.",
    },
    solution: {
      en: "A web DApp with smart-contract escrow on BOT Chain. The protocol tracks raised and withdrawn amounts on-chain and lets verified recipients withdraw directly.",
      id: "DApp web dengan escrow smart contract di BOT Chain. Protokol mencatat dana terkumpul dan ditarik secara on-chain serta memungkinkan penerima terverifikasi menarik dana langsung.",
    },
    contribution: {
      en: "Handled the backend and smart-contract side of the project within a team.",
      id: "Menangani sisi backend dan smart contract dalam tim.",
    },
    outcome: {
      en: "Completed and publicly available, including a live site.",
      id: "Selesai dan tersedia secara publik, termasuk situs live.",
    },
    links: [
      {
        label: { en: "View repository", id: "Lihat repositori" },
        href: "https://github.com/inconquested/allevi",
        kind: "repository",
      },
      {
        label: { en: "Open live site", id: "Buka situs" },
        href: "https://allevi.devgroupbdg.com",
        kind: "demo",
      },
    ],
    media: [],
  },
  {
    slug: "haneul-id",
    status: "published",
    featured: false,
    year: "2026",
    category: "web-app",
    stack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Prisma"],
    role: { en: "Full-stack developer", id: "Full-stack developer" },
    context: {
      en: "Independent project. Built end-to-end.",
      id: "Proyek mandiri. Dikerjakan end-to-end.",
    },
    title: { en: "Haneul ID", id: "Haneul ID" },
    summary: {
      en: "A K-pop photocard blind-box gacha web app with collection and a secure token-based payment flow.",
      id: "Aplikasi web gacha blind-box photocard K-pop dengan koleksi dan alur pembayaran berbasis token yang aman.",
    },
    problem: {
      en: "Fans need a simple, fun way to collect photocards digitally with a fair and secure exchange flow.",
      id: "Penggemar butuh cara sederhana dan seru untuk mengoleksi photocard secara digital dengan alur tukar yang adil dan aman.",
    },
    solution: {
      en: "A Next.js web app where users pick a group, buy and open a blind box with equal odds, collect cards, and redeem a top-up code through a QR/token flow that confirms before tokens are spent.",
      id: "Aplikasi web Next.js tempat pengguna memilih grup, membeli dan membuka blind box dengan peluang setara, mengoleksi kartu, dan menukar kode top-up lewat alur QR/token yang mengonfirmasi sebelum token dipakai.",
    },
    contribution: {
      en: "Built end-to-end as an independent project.",
      id: "Dikerjakan end-to-end sebagai proyek mandiri.",
    },
    outcome: {
      en: "Completed and publicly deployed.",
      id: "Selesai dan dideploy secara publik.",
    },
    links: [
      {
        label: { en: "View repository", id: "Lihat repositori" },
        href: "https://github.com/xynnthincc/haneulid",
        kind: "repository",
      },
      {
        label: { en: "Open live site", id: "Buka situs" },
        href: "https://haneulid.vercel.app",
        kind: "demo",
      },
    ],
    media: [],
  },
  {
    slug: "wellify",
    status: "published",
    featured: false,
    year: "2025",
    category: "web-app",
    stack: ["Web", "UI/UX", "Frontend"],
    role: { en: "Contributor (web/UI)", id: "Kontributor (web/UI)" },
    context: {
      en: "Team project (private repository). Showcased by permission; source is not public.",
      id: "Proyek tim (repositori privat). Ditampilkan atas izin; source tidak publik.",
    },
    title: { en: "Wellify", id: "Wellify" },
    summary: {
      en: "A healthy lifestyle companion web app focused on simple, motivating daily wellness guidance.",
      id: "Aplikasi web pendamping gaya hidup sehat yang berfokus pada panduan wellness harian yang sederhana dan memotivasi.",
    },
    problem: {
      en: "Healthy routines are easier to start when guidance feels simple, friendly, and accessible in one place.",
      id: "Rutinitas sehat lebih mudah dimulai ketika panduan terasa sederhana, ramah, dan mudah diakses dalam satu tempat.",
    },
    solution: {
      en: "A web experience that presents healthy-lifestyle guidance through a clean, approachable interface.",
      id: "Pengalaman web yang menyajikan panduan gaya hidup sehat melalui antarmuka yang bersih dan mudah didekati.",
    },
    contribution: {
      en: "Contributed to the web/UI side of the project as part of a team.",
      id: "Berkontribusi pada sisi web/UI proyek sebagai bagian dari tim.",
    },
    outcome: {
      en: "Completed team project. Repository is private; a public case-study page is shown here.",
      id: "Proyek tim yang selesai. Repositori bersifat privat; halaman studi kasus publik ditampilkan di sini.",
    },
    links: [],
    media: [],
  },
];

export function getPublishedProjects() {
  return projects.filter((p) => p.status === "published");
}

export function getFeaturedProjects() {
  return getPublishedProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string) {
  return getPublishedProjects().find((p) => p.slug === slug);
}
