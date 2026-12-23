"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ThemeToggle } from "@/components/controls/theme-toggle";
import { LiveClock } from "@/components/ui/live-clock";
import { ScrollProgressRail, STUDIO_EASE } from "@/components/motion/studio-motion";

const navItems = [
  { key: "home", href: "" },
  { key: "work", href: "/work" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const nav = dict.common.nav;
  const labels: Record<string, string> = {
    home: nav.home,
    work: nav.work,
    about: nav.about,
    contact: nav.contact,
  };

  function isActive(href: string) {
    const full = `/${locale}${href}`;
    if (href === "") {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname === full || pathname.startsWith(full + "/");
  }

  return (
    <>
      <ScrollProgressRail />
      <header className={`site-header ${scrolled || open ? "is-scrolled" : ""}`}>
        <div className="container-shell header-inner">
          <Link
            href={`/${locale}`}
            className="brand-wordmark"
            aria-label={dict.common.brand}
          >
            <span className="brand-wordmark-text">zakii</span>
            <span className="brand-wordmark-dot" aria-hidden="true">.</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={`nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="active-nav-pill"
                      className="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{labels[item.key]}</span>
                </Link>
              );
            })}
          </nav>

          <div className="header-controls">
            <LiveClock />
            <div className="locale-switcher" aria-label={dict.common.locale.label}>
              <Link
                href={switchLocalePath(pathname, "en")}
                className={`locale-link ${locale === "en" ? "is-active" : ""}`}
                aria-current={locale === "en" ? "true" : undefined}
                hrefLang="en"
              >
                {locale === "en" ? (
                  <motion.span
                    layoutId="active-locale-pill"
                    className="locale-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span>EN</span>
              </Link>
              <Link
                href={switchLocalePath(pathname, "id")}
                className={`locale-link ${locale === "id" ? "is-active" : ""}`}
                aria-current={locale === "id" ? "true" : undefined}
                hrefLang="id"
              >
                {locale === "id" ? (
                  <motion.span
                    layoutId="active-locale-pill"
                    className="locale-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span>ID</span>
              </Link>
            </div>
            <ThemeToggle dict={dict.common} />
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? dict.common.actions.close : dict.common.actions.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="x"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: "inline-flex" }}
                  >
                    <X size={19} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: "inline-flex" }}
                  >
                    <Menu size={19} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id="mobile-nav"
              className="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.36, ease: STUDIO_EASE }}
            >
              <nav className="container-shell mobile-nav-inner" aria-label="Mobile primary">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.32, delay: 0.05 * idx, ease: STUDIO_EASE }}
                  >
                    <Link
                      href={`/${locale}${item.href}`}
                      className={`mobile-nav-link ${isActive(item.href) ? "is-active" : ""}`}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span className="mobile-nav-left">
                        <span className="mobile-nav-index" aria-hidden="true">
                          0{idx + 1}
                        </span>
                        <span>{labels[item.key]}</span>
                      </span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
