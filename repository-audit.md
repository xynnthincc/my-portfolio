# Repository Audit

## Audit metadata
- **Profile:** https://github.com/xynnthincc (Zakii Maalik / `xynnthincc`)
- **Audit date:** 2026-12-23
- **Audit method:** Public GitHub profile + GitHub REST API repo listing + profile README + selected repo metadata/manifests/READMEs fetched via raw.githubusercontent.com. No repositories were cloned, executed, or had dependencies installed.
- **Access limitations:** Public data only. This is an evidence snapshot, not a full source-code audit. For most candidates, only manifests/README/top-level structure were inspected (not feature-level code paths). Private repos (if any) not visible. Contribution/authorship cannot be proven from code presence alone; owner confirmation required.

## Profile evidence (verified)
- Name: Zakii Maalik; bio: "Full Stack Developer"; location: Bandung; blog: `xynnthinc.id` (public profile field). GitHub: https://github.com/xynnthincc.
- Profile README lists selected work: Hive, SIPP, TrailLink, BESTARI, CredChain, Portfolio.
- Pinned repos also include `inconquested/allevi` and `zDarkx1/event-twin` (both owned by other users) — collaboration signal only; personal contribution not verified.

## Repository inventory (public repos, evidence snapshot)

| Repository | Stack (evidence) | Status (observed) | Owner role confirmed? | Candidate? | Evidence |
|---|---|---|---|---|---|
| [SIPP](https://github.com/xynnthincc/SIPP) | TypeScript; frontend `package.json` (Next 16.3.3, React 19, Tailwind 4, axios); backend has `package.json` (Laravel/Vite/Tailwind scaffold style) | Active push 2026-12-23; no README on main | No | Yes (needs audit) | Repo contents show `backend`, `frontend`, `docs`; manifests inspected |
| [Hive](https://github.com/xynnthincc/Hive) | TypeScript; frontend `package.json` (Next 16.2.4, React 19, Tailwind 4, axios, lucide-react, react-markdown); backend Laravel/Vite style; homepage `https://hive-tawny-eight.vercel.app` | Pushed 2026-10-20; no README on main | No | Yes (needs audit) | Top-level shows `backend`, `frontend`, `backend.zip`; manifest inspected |
| [TrailLink](https://github.com/xynnthincc/TrailLink) | C# / .NET; WPF desktop (`net10.0-windows`, UseWPF); EF Core 9 + Pomelo MySQL, CommunityToolkit.Mvvm, MahApps.Metro.IconPacks, QuestPDF | Pushed 2026-07-29; no README | No | Yes (distinct platform) | `.csproj` and folder structure inspected (Views/ViewModels/Models/Services/Data/Migrations) |
| [BESTARI](https://github.com/xynnthincc/BESTARI) | Kotlin Android; Jetpack Compose, Hilt, Firebase (Auth/Firestore/Storage), MVVM+Repository, Coil (per README) | Pushed 2026-08-01; README present | No | Yes (strong README) | README inspected; features described but not code-verified |
| [CredChain](https://github.com/xynnthincc/CredChain) | TypeScript/Next.js (`next` 16.2.12, React 19, Supabase, ethers, Google Generative AI, qrcode, html5-qrcode, Tailwind 4); has `docs/`, `AGENTS.md` | Pushed 2026-04-20; README is create-next-app boilerplate | No | Yes (needs audit) | `package.json` + repo contents inspected; description: "AI-powered verifiable skill passport built on BOT Chain" |
| [portfolio](https://github.com/xynnthincc/portfolio) | TypeScript/Next.js (Next 16.4.1, React 19, framer-motion, gsap, lenis, Tailwind 4); homepage vercel | Pushed 2026-10-15; README boilerplate | No | Maybe (existing portfolio) | `package.json` inspected; scope/quality not audited |
| [Foton](https://github.com/xynnthincc/Foton) | TypeScript/Next.js (Next 16.4.0, KaTeX, Tailwind 4); homepage `https://foton-six.vercel.app` | Pushed 2026-10-16; README boilerplate | No | Maybe | Description: "web-based physics reference and study guide for high school students" |
| [OH_2026](https://github.com/xynnthincc/OH_2026) | TypeScript frontend + Express backend + MySQL (per README) | Pushed 2026-04-14 | No (school/event context likely) | Maybe (needs role clarity) | README inspected; "Open House RPL SMKN 1 Cimahi - Elemental" |
| [Echoes-Of-Steel](https://github.com/xynnthincc/Echoes-Of-Steel) | C# | Pushed 2026-09-23 | No | Low | Metadata only |
| [Echoes-Of-Steal](https://github.com/xynnthincc/Echoes-Of-Steal) | C# | Pushed 2026-09-22 | No | Low (possible duplicate/name variant) | Metadata only |
| [runway](https://github.com/xynnthincc/runway) | Unknown (no language metadata) | Pushed 2026-05-07 | No | Low | No README |
| [katalog_haneul](https://github.com/xynnthincc/katalog_haneul) | TypeScript | Pushed 2026-04-07 | No | Low | Metadata only |
| [likmi](https://github.com/xynnthincc/likmi) | CSS | Pushed 2026-04-07 | No | Low | Metadata only |
| [haneulid](https://github.com/xynnthincc/haneulid) | TypeScript; homepage vercel | Pushed 2026-04-07 | No | Low/Maybe | Metadata only |
| [haneulid-gacha](https://github.com/xynnthincc/haneulid-gacha) | Unknown | Pushed 2026-04-07; empty/minimal | No | No | Metadata only |
| [tugas_laravel](https://github.com/xynnthincc/tugas_laravel) | Blade/PHP (Laravel assignment) | Pushed 2026-02-04 | No | No (assignment) | Repo name/metadata |
| [wellify](https://github.com/xynnthincc/wellify) | Unknown; repo size 0 | Created 2026-01-28; empty | No | No (empty) | Metadata only; matches prior "Wellify" lead but **no code evidence** in this repo |
| [spmb-darussurur](https://github.com/xynnthincc/spmb-darussurur) | Blade/PHP | Pushed 2026-01-25 | No | Low | Metadata only |
| [xynnthincc/xynnthincc](https://github.com/xynnthincc/xynnthincc) | Profile README repo | Active | n/a | No (not a product project) | Profile README inspected |

## Pinned/collaboration repos (not owned by profile)

| Repository | Stack (evidence) | Status | Owner role confirmed? | Candidate? | Evidence |
|---|---|---|---|---|---|
| [inconquested/allevi](https://github.com/inconquested/allevi) | TypeScript; "Emergency relief and donations DApp"; homepage `https://allevi.devgroupbdg.com` | Public, not fork | **No — must confirm personal contribution** | Maybe (only if role confirmed) | GitHub API metadata; pinned on profile |
| [zDarkx1/event-twin](https://github.com/zDarkx1/event-twin) | TypeScript; "Digital twin acara..." ITechno Cup 2026; homepage `https://event-twin.vercel.app` | Public, not fork | **No — must confirm personal contribution** | Maybe (only if role confirmed) | GitHub API metadata; pinned on profile |

## Candidate analysis (top evidence-backed candidates)

### SIPP
- **Purpose:** Unknown from repo (no README). Name/structure suggests an information/system app; not confirmed.
- **Evidence inspected:** GitHub metadata; top-level contents (`backend`, `frontend`, `docs`); frontend `package.json`; backend `package.json`.
- **Architecture (observed):** Separate `frontend` (Next.js + React + TS + Tailwind) and `backend` (Laravel/Vite scaffold signals). Actual API/features not inspected.
- **Verified features:** None verified from UI/code behavior (no source read).
- **Potential case-study angle:** Full-stack web app with separated frontend/backend — *only if owner confirms purpose and role*.
- **Owner contribution question:** What is SIPP? What was your exact role? Was backend/frontend built by you? Team or solo?
- **Missing assets/facts:** README, purpose, features, screenshots, demo, role, status.
- **Risks/limitations:** No public description/readme; easy to overclaim.
- **Score (tentative):** Technical substance 3/5, Problem/usefulness ?/5, Contribution clarity 1/5, Completeness 2/5, Storytelling 2/5, Relevance 4/5. **Not publishable without owner input.**

### Hive
- **Purpose:** Unknown from repo (no README). Has Vercel homepage.
- **Evidence inspected:** Metadata/homepage; top-level (`backend`, `frontend`); frontend/backend manifests.
- **Architecture (observed):** Next.js frontend (TS, Tailwind, axios, markdown rendering libs) + Laravel/Vite backend.
- **Verified features:** None code-verified.
- **Potential case-study angle:** Full-stack product with deployed frontend — *if purpose/role confirmed*.
- **Owner contribution question:** What does Hive do? Your role? Is the deployed site the same project?
- **Missing assets/facts:** README, purpose, features, screenshots, role, deployment status.
- **Risks/limitations:** `backend.zip` in repo suggests messy packaging; needs review.
- **Score (tentative):** Substance 3/5, Usefulness ?/5, Contribution 1/5, Completeness 2/5, Storytelling 2/5, Relevance 4/5. **Not publishable without owner input.**

### TrailLink
- **Purpose:** Unknown (no README). Name suggests trail/link/travel-related app; not confirmed.
- **Evidence inspected:** `.csproj`, solution structure (WPF, MVVM folders, EF Core MySQL, QuestPDF).
- **Architecture (observed):** WPF desktop app, .NET (`net10.0-windows`), EF Core + Pomelo MySQL, MVVM (CommunityToolkit), QuestPDF.
- **Verified features:** PDF generation dependency present (QuestPDF) — feature-level use not confirmed.
- **Potential case-study angle:** Desktop engineering (.NET/WPF) showing range beyond web.
- **Owner contribution question:** What is TrailLink for? Solo/team? What did you implement?
- **Missing assets/facts:** README, purpose, screenshots, role, status.
- **Risks/limitations:** No docs; niche stack claims must be code-verified.
- **Score (tentative):** Substance 3/5, Usefulness ?/5, Contribution 1/5, Completeness 2/5, Storytelling 1/5, Relevance 3/5.

### BESTARI
- **Purpose (from README, owner-authored):** Android asset/infrastructure management system (catalog, borrowing, damage reporting, role-based access).
- **Evidence inspected:** README; repo metadata (Kotlin).
- **Architecture (from README, not code-verified):** Kotlin, Jetpack Compose, Hilt, Firebase Auth/Firestore/Storage, MVVM+Repository, Coil.
- **Verified features:** README claims catalog, RBAC (Peminjam/Petugas/Admin), damage reporting with photo, PDF/Excel export. **Code not inspected to confirm.**
- **Potential case-study angle:** Mobile + Firebase product with clear domain and roles.
- **Owner contribution question:** Was this solo or team/school? Your exact contribution? Are claimed features fully implemented?
- **Missing assets/facts:** Screenshots, demo/video, role confirmation, feature verification, status.
- **Risks/limitations:** README claims can overstate; "production-ready"/completeness not verified.
- **Score (tentative):** Substance 3/5, Usefulness 3/5, Contribution 1/5, Completeness 3/5, Storytelling 3/5, Relevance 3/5.

### CredChain
- **Purpose (from repo description):** "AI-powered verifiable skill passport built on BOT Chain" for storing/verifying/sharing certificates.
- **Evidence inspected:** repo description; `package.json`; top-level contents (`docs/`, `AGENTS.md`, app structure present). README is boilerplate.
- **Architecture (observed from deps):** Next.js/React/TS, Supabase, ethers, Google Generative AI, QR code libs, Tailwind/shadcn.
- **Verified features:** Dependencies suggest QR + blockchain + AI + Supabase integration; **actual implemented features not verified**.
- **Potential case-study angle:** Web3 + AI product concept with modern full-stack stack — strong only with verified implementation.
- **Owner contribution question:** Is this your project? What works today? What is BOT Chain integration status? Solo/team?
- **Missing assets/facts:** Real README, feature evidence, demo flow, screenshots, role, status.
- **Risks/limitations:** High risk of overclaiming ("blockchain/AI") without code/demo evidence.
- **Score (tentative):** Substance 3/5, Usefulness 3/5, Contribution 1/5, Completeness 2/5, Storytelling 3/5, Relevance 4/5.

## Recommended selection (TENTATIVE — pending owner confirmation)

No final selection can be published yet. Based on evidence diversity and visible substance, the best candidates to **investigate further** are:

1. **SIPP** — recent full-stack TS/Next+Laravel split; needs purpose/role/demo evidence.
2. **Hive** — full-stack TS/Next+Laravel with deployed homepage; needs purpose/role evidence.
3. **BESTARI** — clearest README and distinct Android/mobile stack; needs role/feature verification.
4. **CredChain** — distinctive domain (AI + credential verification) and modern stack; needs real feature/demo verification.
5. **TrailLink** — distinct desktop C#/.NET/WPF stack; needs purpose/role/screenshots.

**Do not publish this as the final portfolio selection.** Final curation requires owner confirmation of role/contribution and deeper code inspection per candidate.

## Items requiring owner confirmation

- [ ] For each candidate (SIPP, Hive, TrailLink, BESTARI, CredChain, Foton, OH_2026, portfolio): what is the project, what is your exact personal role/contribution, and was it solo or team?
- [ ] Which 3–5 projects should be showcased on the portfolio?
- [ ] For pinned collaboration repos (`inconquested/allevi`, `zDarkx1/event-twin`): what did you personally implement? Can we include them, and how should attribution be worded?
- [ ] SIPP: real product name/purpose, key features you built, demo URL, screenshots, status.
- [ ] Hive: real purpose, key features you built, is `hive-tawny-eight.vercel.app` the correct demo, status.
- [ ] TrailLink: purpose, key features, screenshots/demo (desktop app), status.
- [ ] BESTARI: confirm README features are implemented; your role; screenshots/demo/APK status; any school/team context.
- [ ] CredChain: what works end-to-end? is BOT Chain integration real/testnet/demo? your role; screenshots/demo.
- [ ] OH_2026: was this a team/school project? your exact contribution.
- [ ] `wellify` repo is empty — is there a different Wellify repo or material? Confirm the earlier Wellify/Top 10 claim before any public mention.
- [ ] Public contact email, LinkedIn URL, resume PDF, portrait/photo permission, domain.
- [ ] Confirmed education/experience/org entries with dates and role descriptions.
- [ ] Any awards/certificates with verifiable proof.

## Safe/unsafe claim notes (from this audit)
- **Safe (if owner confirms role):** "Built with Next.js/TypeScript" for SIPP/Hive/CredChain/Foton/portfolio (manifests show Next/TS). "Android app using Kotlin/Jetpack Compose/Firebase" for BESTARI (README + repo language) — verify in code before publishing detailed feature claims. "WPF/.NET desktop app using EF Core/MySQL" for TrailLink (csproj evidence).
- **Unsafe now:** any claim about users, awards, production usage, "led team", "full ownership" of collab repos, or Wellify competition/result claims. Also unsafe to claim CredChain blockchain/AI features work without code/demo verification.
