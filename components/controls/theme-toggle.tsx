"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import type { CommonDictionary } from "@/content/en/common";

type Theme = "light" | "dark";

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(callback: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  return () => {
    mq.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): Theme {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return getSystemTheme();
}

function getServerSnapshot(): Theme {
  return "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle({ dict }: { dict: CommonDictionary }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const commit = () => {
      localStorage.setItem("theme", next);
      applyTheme(next);
      window.dispatchEvent(new StorageEvent("storage", { key: "theme" }));
    };

    if (typeof document.startViewTransition !== "function" || prefersReduced) {
      commit();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(commit);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: "cubic-bezier(0.19, 1, 0.22, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Silently ignore if interrupted
      });
  }

  const isDark = theme === "dark";
  const label = isDark ? dict.theme.light : dict.theme.dark;

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={`${dict.theme.label}: ${label}`}
      aria-pressed={isDark}
      title={`${dict.theme.label}: ${label}`}
    >
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          width: 15,
          height: 15,
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-hidden="true"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.24 }}
              style={{ display: "inline-flex" }}
            >
              <Sun size={15} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.24 }}
              style={{ display: "inline-flex" }}
            >
              <Moon size={15} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="theme-toggle-text">{label}</span>
    </button>
  );
}
