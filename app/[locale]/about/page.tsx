import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Briefcase,
  Compass,
  Layers,
  MapPin,
  Sparkles,
  Wrench,
} from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { skillGroups } from "@/content/skills";
import { achievements, education } from "@/content/experience";
import { profile } from "@/content/profile";
import { DotGridCanvas } from "@/components/reactbits/dot-grid";
import { DecryptedText } from "@/components/reactbits/decrypted-text";
import { StudioTicker, type TickerSegment } from "@/components/home/studio-ticker";
import { OpenSkillsExplorer } from "@/components/about/open-skills-explorer";
import { ExperienceStream } from "@/components/about/experience-stream";
import { GitHubShowcase } from "@/components/about/github-showcase";
import { getGitHubStats } from "@/lib/github";
import {
  EditorialRule,
  MagneticWrap,
  MaskedReveal,
  PortraitParallax,
  StudioReveal,
} from "@/components/motion/studio-motion";
import { SchoolEmblem } from "@/components/ui/school-emblem";
import { TechIcon } from "@/components/ui/tech-icon";
import { CopyButton } from "@/components/ui/copy-button";
import { IconSwap } from "@/components/ui/icon-swap";
import { GsapParallax } from "@/components/motion/gsap-parallax";

function ValueIcon({ index }: { index: number }) {
  if (index === 0) return <Compass size={18} strokeWidth={1.6} aria-hidden="true" />;
  if (index === 1) return <Layers size={18} strokeWidth={1.6} aria-hidden="true" />;
  return <Wrench size={18} strokeWidth={1.6} aria-hidden="true" />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const description =
    locale === "id"
      ? "Tentang Zakii Maulana Maalik, full-stack developer yang berbasis di Cimahi, Indonesia."
      : "About Zakii Maulana Maalik, a full-stack developer based in Cimahi, Indonesia.";
  return {
    title: dict.common.nav.about,
    description,
    alternates: {
      canonical: `/${locale}/about`,
      languages: { en: "/en/about", id: "/id/about", "x-default": "/en/about" },
    },
    openGraph: {
      title: `${dict.common.nav.about} — ${dict.common.brand}`,
      description,
      url: `/${locale}/about`,
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);
  const githubStats = await getGitHubStats("xynnthincc");

  const aboutTicker: TickerSegment[] =
    l === "id"
      ? [
          { text: "Belajar Cepat", style: "solid", sep: "spark" },
          { text: "Problem Solver", style: "outline", sep: "arrow" },
          { text: "RPL SMKN 1", style: "serif-italic", sep: "diamond" },
          { text: "Hands-On Builder", style: "muted-italic", sep: "slash" },
          { text: "Open to Collab", style: "solid", sep: "spark" },
        ]
      : [
          { text: "Fast Learner", style: "solid", sep: "spark" },
          { text: "Problem Solver", style: "outline", sep: "arrow" },
          { text: "End-to-End", style: "serif-italic", sep: "diamond" },
          { text: "Hands-On Builder", style: "muted-italic", sep: "slash" },
          { text: "Open to Collab", style: "solid", sep: "spark" },
        ];

  return (
    <>
      {/* Editorial Hero with subtle DotGrid */}
      <section className="page-hero" style={{ overflow: "clip" }}>
        <DotGridCanvas />
        <GsapParallax y={48} className="hero-accent-orb" />
        <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
          <StudioReveal immediate delay={0.05} y={12}>
            <p className="eyebrow">
              <DecryptedText text={dict.about.eyebrow} />
            </p>
          </StudioReveal>
          <h1 className="page-title">
            <MaskedReveal delay={0.12}>
              {l === "id" ? (
                <>
                  Developer yang suka{" "}
                  <span className="font-serif-accent">eksekusi</span> nyata.
                </>
              ) : (
                <>
                  A builder who turns ideas into{" "}
                  <span className="font-serif-accent">real</span> products.
                </>
              )}
            </MaskedReveal>
          </h1>
          <StudioReveal immediate delay={0.24} y={14}>
            <p className="body-lead">{dict.about.intro}</p>
          </StudioReveal>
        </div>
      </section>

      <div className="container-shell">
        <EditorialRule immediate delay={0.32} />
      </div>

      {/* Rich Profile Split: Big Framed Portrait + Story + Identity Facts */}
      <section className="section-block">
        <div className="container-shell">
          <div className="about-hero-split">
            {profile.photoUrl ? (
              <StudioReveal y={22} className="about-portrait-col">
                <PortraitParallax
                  src={profile.photoUrl}
                  alt={profile.name}
                  captionLeft="Available"
                  captionRight="Cimahi, Indonesia"
                  priority
                />
              </StudioReveal>
            ) : null}

            <div className="about-content-col">
              <StudioReveal y={16}>
                <div className="about-tag-row">
                  <span className="about-pill-tag">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{dict.about.storyTitle}</span>
                  </span>
                  <span className="about-pill-tag is-live">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{profile.availability?.[l] ?? dict.common.footer.status}</span>
                  </span>
                </div>

                <h2 className="about-pull-quote">
                  {l === "id" ? (
                    <>
                      Saya fokus bikin software yang{" "}
                      <span className="font-serif-accent">jelas</span>, ringan dipakai, dan
                      rapi dari <span className="font-serif-accent">UI sampai backend</span>.
                    </>
                  ) : (
                    <>
                      I care about software that feels{" "}
                      <span className="font-serif-accent">clear</span>, stays practical, and
                      holds together from <span className="font-serif-accent">UI to backend</span>.
                    </>
                  )}
                </h2>
              </StudioReveal>

              <div className="about-story-rich">
                {dict.about.story.map((p, i) => (
                  <StudioReveal key={p.slice(0, 40)} delay={i * 0.08} y={16}>
                    <p>{p}</p>
                  </StudioReveal>
                ))}
              </div>

              {/* Compact Open Identity Ledger (zero boxy cards) */}
              <StudioReveal delay={0.16} y={14} className="about-facts-grid">
                <div className="about-fact-item">
                  <span className="about-fact-label">
                    <Briefcase size={12} aria-hidden="true" />
                    <span>{dict.common.labels.role}</span>
                  </span>
                  <span className="about-fact-value">{profile.role[l]}</span>
                </div>
                <div className="about-fact-item">
                  <span className="about-fact-label">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{l === "id" ? "Domisili" : "Based in"}</span>
                  </span>
                  <span className="about-fact-value">{profile.location[l]}</span>
                </div>
                <div className="about-fact-item">
                  <span className="about-fact-label">
                    <span>{l === "id" ? "Sekolah" : "School"}</span>
                  </span>
                  <span className="about-fact-value" style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                    <SchoolEmblem logo="/images/logo/logo_smkn1cmi.png" alt="SMK Negeri 1 Cimahi" size="sm" />
                    <span>SMK Negeri 1 Cimahi</span>
                  </span>
                </div>
                <div className="about-fact-item">
                  <span className="about-fact-label">
                    <span>{l === "id" ? "Fokus" : "Focus"}</span>
                  </span>
                  <span className="about-fact-value">Web · Mobile · Full-Stack</span>
                </div>
              </StudioReveal>

              {/* Action & Social Strip */}
              <StudioReveal delay={0.2} y={14} className="about-cta-strip">
                <MagneticWrap>
                  <Link className="btn-primary" href={`/${l}/work`}>
                    <span>{dict.home.primaryCta}</span>
                    <IconSwap direction="right" size={16} />
                  </Link>
                </MagneticWrap>
                {profile.email ? (
                  <CopyButton
                    value={profile.email}
                    label={profile.email}
                    copiedLabel={l === "id" ? "Email disalin" : "Email copied"}
                  />
                ) : null}
                <div className="social-icon-strip">
                  {profile.socials.slice(0, 3).map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-btn"
                      aria-label={s.label}
                    >
                      <TechIcon name={s.label} size={14} colored />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </StudioReveal>
            </div>
          </div>
        </div>
      </section>

      <StudioTicker items={aboutTicker} />

      {/* How I work / Values with crisp icons & accent lines */}
      <section className="section-block-sm" aria-labelledby="values-heading">
        <div className="container-shell">
          <div style={{ paddingTop: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            <StudioReveal>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                {dict.about.valuesTitle}
              </p>
              <h2 id="values-heading" className="section-title" style={{ maxWidth: "20ch" }}>
                {l === "id" ? (
                  <>
                    Prinsip kerja yang{" "}
                    <span className="font-serif-accent">sederhana</span>.
                  </>
                ) : (
                  <>
                    Simple principles, applied{" "}
                    <span className="font-serif-accent">consistently</span>.
                  </>
                )}
              </h2>
            </StudioReveal>
            <div className="values-list-rich">
              {dict.about.values.map((v, idx) => (
                <StudioReveal key={v.title} delay={idx * 0.09} y={20} className="value-rich-item">
                  <div className="value-rich-head">
                    <span className="value-rich-icon">
                      <ValueIcon index={idx} />
                    </span>
                    <span className="value-index" aria-hidden="true" style={{ margin: 0 }}>
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="value-title" style={{ fontSize: "1.18rem" }}>
                    {v.title}
                  </h3>
                  <p className="value-body">{v.body}</p>
                </StudioReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact split-tree Tech Stack Console */}
      <section className="section-block" aria-labelledby="expertise-heading">
        <div className="container-shell">
          <EditorialRule />
          <div style={{ paddingTop: "clamp(2.5rem, 5vw, 4.5rem)" }}>
            <StudioReveal className="section-head">
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                {dict.about.expertiseTitle}
              </p>
              <h2 id="expertise-heading" className="section-title">
                Tech stack<span className="font-serif-accent">.</span>
              </h2>
              <p className="section-note">
                {l === "id"
                  ? "Pilih kategori di panel kiri untuk melihat teknologi yang saya gunakan."
                  : "Pick a category on the left to inspect tools across my stack."}
              </p>
            </StudioReveal>
            <OpenSkillsExplorer groups={skillGroups} locale={l} />
          </div>
        </div>
      </section>

      {/* Separate Education Section */}
      <section className="section-block-sm" aria-labelledby="education-heading">
        <div className="container-shell">
          <EditorialRule />
          <div style={{ paddingTop: "clamp(2.5rem, 5vw, 4.5rem)" }}>
            <StudioReveal className="section-head">
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                <DecryptedText
                  text={l === "id" ? "Latar Pendidikan" : "Academic Background"}
                  animateOnMount={false}
                />
              </p>
              <h2 id="education-heading" className="section-title">
                {l === "id" ? (
                  <>
                    Pendidikan<span className="font-serif-accent">.</span>
                  </>
                ) : (
                  <>
                    Education<span className="font-serif-accent">.</span>
                  </>
                )}
              </h2>
            </StudioReveal>

            <div className="edu-separate-list">
              {education
                .filter((item) => item.type === "education")
                .map((item) => (
                  <StudioReveal
                    key={`${item.organization}-${item.role.en}`}
                    className="open-edu-strip"
                    y={16}
                  >
                    <SchoolEmblem
                      logo={item.logo ?? "/images/logo/logo_smkn1cmi.png"}
                      alt={item.organization}
                      size="lg"
                    />
                    <div>
                      <span className="open-edu-role-period">{item.period}</span>
                      <h3
                        className="section-title"
                        style={{ fontSize: "clamp(1.5rem, 2.6vw, 2.2rem)", marginBottom: "0.45rem" }}
                      >
                        {item.organization}
                      </h3>
                      <p style={{ fontSize: "1.05rem", fontWeight: 540, color: "var(--color-text)", marginBottom: "0.5rem" }}>
                        {item.role[l]}
                      </p>
                      <p className="body-text" style={{ fontSize: "0.95rem" }}>
                        {item.description[l]}
                      </p>
                    </div>
                  </StudioReveal>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Unified Scroll-Driven Experience Flow (Leadership & Competitions only) */}
      <section className="section-block" aria-labelledby="experience-heading">
        <div className="container-shell">
          <EditorialRule />
          <div style={{ paddingTop: "clamp(2.5rem, 5vw, 4.5rem)" }}>
            <StudioReveal className="section-head">
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                <DecryptedText
                  text={l === "id" ? "Perjalanan" : "Journey"}
                  animateOnMount={false}
                />
              </p>
              <h2 id="experience-heading" className="section-title">
                {l === "id" ? (
                  <>
                    Pengalaman<span className="font-serif-accent">.</span>
                  </>
                ) : (
                  <>
                    Experience<span className="font-serif-accent">.</span>
                  </>
                )}
              </h2>
              <p className="section-note">
                {l === "id"
                  ? "Aliran peran organisasi, kompetisi, dan hackathon — filter per kategori atau ikuti alurnya ke bawah."
                  : "Leadership roles, competitions, and hackathons — filter by track or scroll through the flow."}
              </p>
            </StudioReveal>
            <ExperienceStream
              education={education}
              achievements={achievements}
              locale={l}
            />
          </div>
        </div>
      </section>

      {/* Live GitHub Activity Showcase */}
      <section className="section-block" aria-label="GitHub Activity">
        <div className="container-shell">
          <EditorialRule />
          <StudioReveal y={22}>
            <div style={{ paddingTop: "clamp(2.5rem, 5vw, 4.5rem)" }}>
              <GitHubShowcase data={githubStats} locale={l} />
            </div>
          </StudioReveal>
        </div>
      </section>
    </>
  );
}
