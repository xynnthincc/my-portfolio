import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { profile } from "@/content/profile";
import { EditorialRule, MagneticWrap, StudioReveal } from "@/components/motion/studio-motion";
import { TechIcon } from "@/components/ui/tech-icon";
import { CopyButton } from "@/components/ui/copy-button";
import { IconSwap } from "@/components/ui/icon-swap";
import {
  FooterBackToTopOrb,
  FooterInteractiveStage,
  FooterKineticWordmark,
  FooterLiveClock,
} from "@/components/shell/footer-interactive";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const isId = locale === "id";

  return (
    <FooterInteractiveStage>
      <div className="container-shell footer-creative-inner">
        <EditorialRule />

        {/* Telemetry Status Rail */}
        <StudioReveal y={14}>
          <div className="footer-telemetry-bar">
            <div className="footer-telemetry-item">
              <span className="footer-telemetry-label">
                {isId ? "Status" : "Status"}
              </span>
              <span className="footer-telemetry-value is-live">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.availability?.[locale] ?? dict.common.footer.status}</span>
              </span>
            </div>

            <FooterLiveClock label={isId ? "Waktu Lokal" : "Local Time"} />

            <div className="footer-telemetry-item">
              <span className="footer-telemetry-label">
                {isId ? "Koordinat" : "Coordinates"}
              </span>
              <span className="footer-telemetry-value">06°52&apos;S · 107°32&apos;E</span>
            </div>

            <div className="footer-telemetry-item footer-telemetry-end">
              <span className="footer-telemetry-label">
                {isId ? "Edisi" : "Edition"}
              </span>
              <span className="footer-telemetry-value">© {year}</span>
            </div>
          </div>
        </StudioReveal>

        {/* Main Studio Grid */}
        <div className="footer-creative-main">
          <StudioReveal y={20} className="footer-creative-cta">
            <p className="eyebrow">
              {isId ? "Kolaborasi & Diskusi" : "Let's talk"}
            </p>
            <h2 className="footer-cta-headline">
              {isId ? (
                <>
                  Punya ide <span className="font-serif-accent">seru</span> buat
                  dibangun bareng?
                </>
              ) : (
                <>
                  Got an idea worth <span className="font-serif-accent">shipping</span>?
                </>
              )}
            </h2>
            <div className="footer-cta-actions">
              <MagneticWrap>
                <Link className="btn-primary" href={`/${locale}/contact`}>
                  <span>{isId ? "Kirim pesan" : "Start a conversation"}</span>
                  <IconSwap direction="right" size={16} />
                </Link>
              </MagneticWrap>
              {profile.email ? (
                <CopyButton
                  value={profile.email}
                  label={profile.email}
                  copiedLabel={isId ? "Email disalin" : "Email copied"}
                />
              ) : null}
            </div>
          </StudioReveal>

          <StudioReveal y={20} delay={0.08} className="footer-creative-navcol">
            <div className="footer-creative-listgroup">
              <p className="meta-label">{isId ? "Halaman" : "Index"}</p>
              <ul className="footer-index-list">
                {[
                  { href: `/${locale}`, label: dict.common.nav.home, num: "01" },
                  { href: `/${locale}/work`, label: dict.common.nav.work, num: "02" },
                  { href: `/${locale}/about`, label: dict.common.nav.about, num: "03" },
                  { href: `/${locale}/contact`, label: dict.common.nav.contact, num: "04" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="footer-index-link">
                      <span className="footer-index-num">{item.num}</span>
                      <span className="footer-index-label">{item.label}</span>
                      <ArrowUpRight size={14} className="footer-index-arrow" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-creative-listgroup">
              <p className="meta-label">{dict.contact.socialTitle}</p>
              <ul className="footer-social-grid">
                {profile.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-chip"
                    >
                      <TechIcon name={s.label} size={14} colored />
                      <span>{s.label}</span>
                      <ArrowUpRight size={12} className="footer-social-chip-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </StudioReveal>
        </div>

        {/* Interactive Per-Letter Closing Wordmark + Scroll Echo */}
        <FooterKineticWordmark word="zakii" />

        {/* Signature Bottom Bar */}
        <div className="footer-creative-bottom">
          <div className="footer-bottom-meta">
            <p className="footer-small muted">
              {dict.common.brand} — {dict.common.footer.note}
            </p>
            <p className="footer-small muted">
              {profile.location[locale]} · {dict.common.footer.rights}
            </p>
          </div>
          <FooterBackToTopOrb label={isId ? "Ke atas" : "Top"} />
        </div>
      </div>
    </FooterInteractiveStage>
  );
}
