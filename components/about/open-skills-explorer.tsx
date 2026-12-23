"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import {
  Bot,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Smartphone,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { SkillGroup } from "@/types/content";
import { TechIcon } from "@/components/ui/tech-icon";
import { STUDIO_EASE } from "@/components/motion/studio-motion";

interface TreeSection {
  id: string;
  label: Record<Locale, string>;
  groupKeys: string[];
}

const treeSections: TreeSection[] = [
  {
    id: "dev",
    label: { en: "Development", id: "Pengembangan" },
    groupKeys: ["Languages", "Web & Frontend", "Backend & APIs", "Mobile"],
  },
  {
    id: "data",
    label: { en: "Data & Infrastructure", id: "Data & Infrastruktur" },
    groupKeys: ["Database", "AI & DevOps"],
  },
  {
    id: "hardware",
    label: { en: "Hardware", id: "Perangkat Keras" },
    groupKeys: ["IoT & Embedded"],
  },
];

function GroupIcon({
  title,
  size,
  strokeWidth,
  className,
}: {
  title: string;
  size: number;
  strokeWidth?: number;
  className?: string;
}) {
  const lower = title.toLowerCase();
  if (lower.includes("language")) {
    return <Code2 size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  if (lower.includes("web") || lower.includes("frontend")) {
    return <Layout size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  if (lower.includes("backend")) {
    return <Server size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  if (lower.includes("mobile")) {
    return <Smartphone size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  if (lower.includes("database")) {
    return <Database size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  if (lower.includes("iot") || lower.includes("embedded")) {
    return <Cpu size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
  }
  return <Bot size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

function getSlugName(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function OpenSkillsExplorer({
  groups,
  locale,
}: {
  groups: SkillGroup[];
  locale: Locale;
}) {
  const [activeKey, setActiveKey] = useState<string>(
    groups[1]?.title.en ?? groups[0]?.title.en ?? ""
  );
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, color-mix(in srgb, var(--color-accent) 13%, transparent), transparent 68%)`;

  function handlePanelMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  const activeGroup =
    groups.find((g) => g.title.en === activeKey) ?? groups[0];
  const activeIdx = groups.findIndex((g) => g.title.en === activeGroup?.title.en);

  return (
    <div className="stack-console">
      {/* Left column: compact directory tree */}
      <nav
        className="stack-console-tree"
        aria-label={locale === "id" ? "Kategori tech stack" : "Tech stack categories"}
      >
        <p className="stack-tree-root">~/stack</p>

        <div className="stack-tree-sections">
          {treeSections.map((section) => {
            const sectionGroups = section.groupKeys
              .map((key) => groups.find((g) => g.title.en === key))
              .filter((g): g is SkillGroup => Boolean(g));
            if (sectionGroups.length === 0) return null;

            return (
              <div key={section.id} className="stack-tree-section">
                <p className="stack-tree-parent">{section.label[locale]}</p>
                <ul className="stack-tree-list" role="tablist">
                  {sectionGroups.map((group) => {
                    const isActive = group.title.en === activeGroup?.title.en;
                    return (
                      <li key={group.title.en} className="stack-tree-branch">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`stack-tree-btn ${isActive ? "is-active" : ""}`}
                          onClick={() => setActiveKey(group.title.en)}
                        >
                          {isActive ? (
                            <motion.span
                              layoutId="stack-tree-active-line"
                              className="stack-tree-active-line"
                              transition={{ type: "spring", stiffness: 420, damping: 32 }}
                              aria-hidden="true"
                            />
                          ) : null}
                          <GroupIcon title={group.title.en} size={15} className="stack-tree-icon" />
                          <span className="stack-tree-label">{group.title[locale]}</span>
                          <span className="stack-tree-count">
                            {String(group.items.length).padStart(2, "0")}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Right column: compact inspector panel with layered backdrop */}
      <div
        className="stack-console-panel"
        role="tabpanel"
        onPointerMove={handlePanelMove}
      >
        {/* Subtle blueprint grid + radial glow + pointer spotlight */}
        <div className="stack-panel-bg" aria-hidden="true">
          <div className="stack-panel-blueprint" />
          <div className="stack-panel-glow" />
          <motion.div
            className="stack-panel-spotlight"
            style={{ background: spotlightBg }}
          />
          <div className="stack-panel-watermark">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`wm-${activeGroup.title.en}`}
                initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 1.06, rotate: 2 }}
                transition={{ duration: 0.45, ease: STUDIO_EASE }}
              >
                <GroupIcon title={activeGroup.title.en} size={220} strokeWidth={0.9} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="stack-panel-head">
          <span className="stack-panel-path">
            <span className="stack-panel-dot" aria-hidden="true" />
            <span>{getSlugName(activeGroup.title.en)}.stack</span>
          </span>
          <span className="stack-panel-counter">
            {String(activeIdx + 1).padStart(2, "0")} /{" "}
            {String(groups.length).padStart(2, "0")}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeGroup.title.en}
            className="stack-panel-body"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
          >
            <div className="stack-panel-hero">
              <span className="stack-panel-emblem" aria-hidden="true">
                <GroupIcon title={activeGroup.title.en} size={28} strokeWidth={1.5} />
              </span>
              <h3 className="stack-panel-title">{activeGroup.title[locale]}</h3>
            </div>

            <ul className="stack-panel-grid">
              {activeGroup.items.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: i * 0.03, ease: STUDIO_EASE }}
                  className="stack-panel-item"
                >
                  <span className="stack-panel-item-icon">
                    <TechIcon name={item} size={18} colored />
                  </span>
                  <span className="stack-panel-item-name">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
