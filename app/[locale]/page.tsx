import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getFeaturedProjects } from "@/content/projects";
import { profile } from "@/content/profile";
import { achievements, education } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { DotGridCanvas } from "@/components/reactbits/dot-grid";
import { DecryptedText } from "@/components/reactbits/decrypted-text";
import { RotatingText } from "@/components/reactbits/rotating-text";
import { FlowingMenu } from "@/components/reactbits/flowing-menu";
import { StudioTicker, type TickerSegment } from "@/components/home/studio-ticker";
import { OpenSkillsExplorer } from "@/components/about/open-skills-explorer";
import { ExperienceStream } from "@/components/about/experience-stream";
import {
  EditorialRule,
  MagneticWrap,
  MaskedReveal,
  PortraitParallax,
  StudioReveal,
} from "@/components/motion/studio-motion";
import { IconSwap } from "@/components/ui/icon-swap";
import { GsapParallax } from "@/components/motion/gsap-parallax";
import { CopyButton } from "@/components/ui/copy-button";
import { TechIcon } from "@/components/ui/tech-icon";
import { SchoolEmblem } from "@/components/ui/school-emblem";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: { absolute: `${dict.common.brand} — ${dict.common.role}` },
    description: dict.common.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", id: "/id", "x-default": "/en" },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);
  const featured = getFeaturedProjects();
  const educationItems = education.filter((item) => item.type === "education");

  const tickerItems: TickerSegment[] =
    l === "id"
      ? [
          { text: "Clean Code", style: "solid", sep: "spark" },
          { text: "Ngoding Terus", style: "outline", sep: "arrow" },
          { text: "Ship Cepat", style: "serif-italic", sep: "diamond" },
          { text: "Bikin & Beresin", style: "muted-italic", sep: "slash" },
          { text: "UI yang Enak", style: "solid", sep: "spark" },
          { text: "Open to Collab", style: "outline", sep: "diamond" },
          { text: "Always Learning", style: "serif-italic", sep: "arrow" },
        ]
      : [
          { text: "Ship Fast", style: "solid", sep: "spark" },
          { text: "Design Thinking", style: "outline", sep: "arrow" },
          { text: "Open to Collab", style: "serif-italic", sep: "diamond" },
          { text: "Building Stuff", style: "muted-italic", sep: "slash" },
          { text: "Pixel to API", style: "solid", sep: "spark" },
          { text: "Clean Code", style: "outline", sep: "diamond" },
          { text: "Keep Shipping", style: "serif-italic", sep: "arrow" },
        ];

  return (
    <>
      <section className="hero" aria-label="Introduction">
        <DotGridCanvas />
        <GsapParallax y={56} className="hero-accent-orb" />
        <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-grid-balanced">
            <div className="hero-copy-col">
              <StudioReveal immediate delay={0.05} y={14}>
                <p className="eyebrow hero-eyebrow">
                  <DecryptedText text={dict.home.eyebrow} />
                </p>
              </StudioReveal>
              <h1 className="display-title">
                {l === "id" ? (
                  <>
                    <MaskedReveal delay={0.12}>Membangun produk</MaskedReveal>
                    <MaskedReveal delay={0.2}>
                      digital dengan{" "}
                      <RotatingText
                        className="font-serif-accent"
                        words={["kejelasan", "ketelitian", "tujuan"]}
                      />
                    </MaskedReveal>
                    <MaskedReveal delay={0.28}>yang nyata.</MaskedReveal>
                  </>
                ) : (
                  <>
                    <MaskedReveal delay={0.12}>Building digital</MaskedReveal>
                    <MaskedReveal delay={0.2}>
                      products with{" "}
                      <RotatingText
                        className="font-serif-accent"
                        words={["clarity", "intent", "craft"]}
                      />
                    </MaskedReveal>
                    <MaskedReveal delay={0.28}>and care.</MaskedReveal>
                  </>
                )}
              </h1>

              <StudioReveal immediate delay={0.32} y={16}>
                <p className="body-lead hero-lead-copy">{dict.home.intro}</p>
              </StudioReveal>

              <StudioReveal immediate delay={0.38} y={16}>
                <div className="hero-actions">
                  <MagneticWrap>
                    <Link className="btn-primary" href={`/${l}/work`}>
                      <span>{dict.home.primaryCta}</span>
                      <IconSwap direction="right" size={16} />
                    </Link>
                  </MagneticWrap>
                  <MagneticWrap>
                    <Link className="btn-secondary" href={`/${l}/about`}>
                      <span>{dict.home.secondaryCta}</span>
                    </Link>
                  </MagneticWrap>
                </div>
              </StudioReveal>
            </div>

            {profile.photoUrl ? (
              <div className="hero-media-col">
                <PortraitParallax
                  src={profile.photoUrl}
                  alt={profile.name}
                  captionLeft="Available"
                  captionRight="Cimahi, Indonesia"
                  priority
                />
              </div>
            ) : null}
          </div>

          <div className="hero-meta" aria-label="Details">
            <EditorialRule immediate delay={0.42} className="hero-meta-rule" />
            <StudioReveal immediate delay={0.46} y={12} className="hero-meta-item">
              <span className="meta-label">{dict.common.labels.role}</span>
              <span className="hero-meta-value">
                <Briefcase size={14} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <span>{profile.role[l]}</span>
              </span>
            </StudioReveal>
            <StudioReveal immediate delay={0.52} y={12} className="hero-meta-item">
              <span className="meta-label">{l === "id" ? "Lokasi" : "Location"}</span>
              <span className="hero-meta-value">
                <MapPin size={14} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <span>{profile.location[l]}</span>
              </span>
            </StudioReveal>
            <StudioReveal immediate delay={0.58} y={12} className="hero-meta-item">
              <span className="meta-label">{l === "id" ? "Pendidikan" : "Education"}</span>
              <span className="hero-meta-value">
                <GraduationCap size={14} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                <span>SMKN 1 Cimahi</span>
              </span>
            </StudioReveal>
            <StudioReveal immediate delay={0.64} y={12} className="hero-meta-item">
              <span className="meta-label">{l === "id" ? "Status" : "Status"}</span>
              <span className="hero-meta-value">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.availability?.[l] ?? dict.common.footer.status}</span>
              </span>
            </StudioReveal>
          </div>
        </div>
      </section>

      {/* Clean minimal editorial ticker replacing CurvedLoop */}
      <StudioTicker items={tickerItems} />

      {/* Full-bleed kinetic FlowingMenu showing title + short description on hover */}
      <section className="section-block-sm" aria-labelledby="selected-work-heading">
        <div className="container-shell">
          <StudioReveal className="section-head">
            <div className="section-head-row">
              <div>
                <p className="eyebrow">
                  <DecryptedText text={dict.home.selectedEyebrow} animateOnMount={false} />
                </p>
                <h2 id="selected-work-heading" className="section-title">
                  {dict.home.selectedTitle}
                </h2>
              </div>
              <Link className="text-link" href={`/${l}/work`}>
                <span>{l === "id" ? "Lihat semua karya" : "Explore all work"}</span>
                <IconSwap direction="right" size={15} />
              </Link>
            </div>
            <p className="section-note">{dict.home.selectedNote}</p>
          </StudioReveal>
        </div>

        <FlowingMenu projects={featured} locale={l} />
      </section>

      {/* Compact split-tree Tech Stack Console */}
      <section className="section-block" aria-labelledby="skills-explorer-heading">
        <div className="container-shell">
          <StudioReveal className="section-head">
            <p className="eyebrow">
              <DecryptedText text="Tech Stack & Tools" animateOnMount={false} />
            </p>
            <h2 id="skills-explorer-heading" className="section-title">
              {l === "id" ? (
                <>
                  Tech stack<span className="font-serif-accent">.</span>
                </>
              ) : (
                <>
                  Tech stack<span className="font-serif-accent">.</span>
                </>
              )}
            </h2>
          </StudioReveal>

          <OpenSkillsExplorer groups={skillGroups} locale={l} />
        </div>
      </section>

      {/* Separate Education Section */}
      <section className="section-block-sm" aria-labelledby="education-heading">
        <div className="container-shell">
          <EditorialRule />
          <div style={{ paddingTop: "clamp(2.5rem, 5vw, 4rem)" }}>
            <StudioReveal className="section-head">
              <p className="eyebrow">
                <DecryptedText
                  text={l === "id" ? "Pendidikan" : "Education"}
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
              {educationItems.map((item) => (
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

      {/* Scroll-driven Experience Flow (Leadership & Competitions only) */}
      <section className="section-block-sm" aria-labelledby="experience-heading">
        <div className="container-shell">
          <EditorialRule />
          <div style={{ paddingTop: "clamp(3rem, 6vw, 5rem)" }}>
            <StudioReveal className="section-head">
              <div className="section-head-row">
                <div>
                  <p className="eyebrow">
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
                </div>
                <Link className="text-link" href={`/${l}/about#experience-heading`}>
                  <span>{l === "id" ? "Lihat perjalanan lengkap" : "View full journey"}</span>
                  <IconSwap direction="right" size={15} />
                </Link>
              </div>
              <p className="section-note">
                {l === "id"
                  ? "Aliran peran organisasi dan kompetisi yang membentuk cara saya membangun produk."
                  : "A flowing log of leadership roles and competitions shaping how I build."}
              </p>
            </StudioReveal>

            <ExperienceStream
              education={education}
              achievements={achievements}
              locale={l}
              compact
            />
          </div>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="contact-band-heading">
        <div className="contact-band-glow" aria-hidden="true" />
        <div className="container-shell">
          <EditorialRule />
          <div
            className="contact-band-inner"
            style={{ paddingTop: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            <StudioReveal>
              <p className="eyebrow">{dict.home.contactEyebrow}</p>
              <h2 id="contact-band-heading" className="section-title">
                {l === "id" ? (
                  <>
                    Mari bangun sesuatu yang{" "}
                    <span className="font-serif-accent">berguna</span>.
                  </>
                ) : (
                  <>
                    Let&apos;s build something{" "}
                    <span className="font-serif-accent">useful</span>.
                  </>
                )}
              </h2>
              <p className="body-lead">{dict.home.contactBody}</p>
              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  alignItems: "center",
                }}
              >
                {profile.email ? (
                  <CopyButton
                    value={profile.email}
                    label={profile.email}
                    copiedLabel={l === "id" ? "Email disalin" : "Email copied"}
                  />
                ) : null}
                <div className="social-icon-strip">
                  {profile.socials.map((s) => (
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
              </div>
            </StudioReveal>
            <StudioReveal delay={0.12} className="contact-band-actions">
              <MagneticWrap>
                <a className="btn-primary" href={`mailto:${profile.email}`}>
                  <span>{dict.common.actions.email}</span>
                  <IconSwap direction="right" size={16} />
                </a>
              </MagneticWrap>
              <MagneticWrap>
                <Link className="btn-secondary" href={`/${l}/contact`}>
                  <span>{dict.common.nav.contact}</span>
                </Link>
              </MagneticWrap>
            </StudioReveal>
          </div>
        </div>
      </section>
    </>
  );
}
