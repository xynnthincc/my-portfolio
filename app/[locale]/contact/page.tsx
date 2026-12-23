import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileText, Mail, Phone } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { profile } from "@/content/profile";
import {
  EditorialRule,
  MagneticWrap,
  MaskedReveal,
  StudioReveal,
} from "@/components/motion/studio-motion";
import { IconSwap } from "@/components/ui/icon-swap";
import { CopyButton } from "@/components/ui/copy-button";
import { TechIcon } from "@/components/ui/tech-icon";
import { ContactForm } from "@/components/contact/contact-form";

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
      ? "Hubungi Zakii Maulana Maalik untuk kolaborasi atau peluang."
      : "Get in touch with Zakii Maulana Maalik for collaboration or opportunities.";
  return {
    title: dict.common.nav.contact,
    description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: "/en/contact",
        id: "/id/contact",
        "x-default": "/en/contact",
      },
    },
    openGraph: {
      title: `${dict.common.nav.contact} — ${dict.common.brand}`,
      description,
      url: `/${locale}/contact`,
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);

  return (
    <>
      <section className="page-hero">
        <div className="container-shell">
          <StudioReveal immediate delay={0.05} y={12}>
            <p className="eyebrow">{dict.contact.eyebrow}</p>
          </StudioReveal>
          <h1 className="page-title">
            <MaskedReveal delay={0.12}>{dict.contact.title}</MaskedReveal>
          </h1>
          <StudioReveal immediate delay={0.24} y={14}>
            <p className="body-lead">{dict.contact.intro}</p>
          </StudioReveal>
        </div>
      </section>

      <div className="container-shell">
        <EditorialRule immediate delay={0.32} />
      </div>

      <section className="section-block-sm contact-form-section" aria-labelledby="contact-form-heading">
        <div className="contact-form-bg" aria-hidden="true">
          <div className="contact-form-grid-layer" />
          <div className="contact-form-glow" />
        </div>
        <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
          <div className="contact-form-layout">
            <StudioReveal className="contact-form-intro">
              <p className="eyebrow">{dict.contact.form.eyebrow}</p>
              <h2 id="contact-form-heading" className="section-title">
                {dict.contact.form.title}
              </h2>
              <p className="body-text">{dict.contact.form.intro}</p>
              {profile.email ? (
                <p className="contact-form-direct">
                  {dict.contact.form.directEmailPrefix}{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              ) : null}
            </StudioReveal>
            <StudioReveal delay={0.08} y={18} className="contact-form-panel">
              <ContactForm copy={dict.contact.form} email={profile.email} />
            </StudioReveal>
          </div>
        </div>
      </section>

      <div className="container-shell">
        <EditorialRule />
      </div>

      <section className="section-block-sm">
        <div className="container-shell">
          <div className="contact-layout">
            <div>
              <StudioReveal delay={0.06} y={16} className="contact-card">
                <div className="contact-card-head">
                  <span className="contact-card-label" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <Mail size={13} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                    {dict.contact.emailLabel}
                  </span>
                  {profile.email ? (
                    <CopyButton
                      value={profile.email}
                      label={l === "id" ? "Salin" : "Copy"}
                      copiedLabel={l === "id" ? "Disalin" : "Copied"}
                    />
                  ) : null}
                </div>
                {profile.email ? (
                  <>
                    <p className="contact-card-value">
                      <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    </p>
                    <p className="contact-card-note">{dict.contact.emailNote}</p>
                  </>
                ) : (
                  <p className="contact-card-value muted">{dict.contact.emailPending}</p>
                )}
              </StudioReveal>

              {profile.phone ? (
                <StudioReveal delay={0.12} y={16} className="contact-card">
                  <div className="contact-card-head">
                    <span className="contact-card-label" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                      <Phone size={13} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                      {dict.contact.phoneLabel}
                    </span>
                    <CopyButton
                      value={profile.phone}
                      label={l === "id" ? "Salin" : "Copy"}
                      copiedLabel={l === "id" ? "Disalin" : "Copied"}
                    />
                  </div>
                  <p className="contact-card-value">
                    <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>
                      {profile.phone}
                    </a>
                  </p>
                  <p className="contact-card-note">{dict.contact.phoneNote}</p>
                </StudioReveal>
              ) : null}

              <StudioReveal delay={0.18} y={16} className="contact-card">
                <span className="contact-card-label" style={{ marginBottom: "0.75rem", display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                  <FileText size={13} style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                  Resume
                </span>
                {profile.resumeUrl ? (
                  <>
                    <div style={{ marginTop: "0.25rem" }}>
                      <MagneticWrap>
                        <a
                          className="btn-primary"
                          href={profile.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{dict.common.actions.resume}</span>
                          <IconSwap direction="up-right" size={16} />
                        </a>
                      </MagneticWrap>
                    </div>
                    <p className="contact-card-note">{dict.contact.resumeNote}</p>
                  </>
                ) : (
                  <p className="contact-card-note">{dict.contact.resumeNote}</p>
                )}
              </StudioReveal>
            </div>

            <StudioReveal delay={0.14} y={20}>
              <p className="eyebrow" style={{ marginBottom: "1rem" }}>
                {dict.contact.socialTitle}
              </p>
              <div className="contact-socials">
                {profile.socials.map((s) => (
                  <a
                    key={s.href}
                    className="social-row"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-row-brand">
                      <span className="social-row-icon" aria-hidden="true">
                        <TechIcon name={s.label} size={16} colored />
                      </span>
                      <span className="social-row-name">{s.label}</span>
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                      <span className="muted" style={{ fontSize: "0.8125rem" }}>
                        {s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                      </span>
                      <IconSwap direction="up-right" size={15} />
                    </span>
                  </a>
                ))}
              </div>
            </StudioReveal>
          </div>
        </div>
      </section>
    </>
  );
}
