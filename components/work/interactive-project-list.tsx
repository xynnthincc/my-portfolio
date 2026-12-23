"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProjectRecord } from "@/types/content";
import { ProjectCoverArt } from "@/components/work/project-cover-art";
import { FlowingMenu } from "@/components/reactbits/flowing-menu";
import { TechIcon } from "@/components/ui/tech-icon";
import { IconSwap } from "@/components/ui/icon-swap";
import { STUDIO_EASE } from "@/components/motion/studio-motion";

export function InteractiveProjectList({
  projects,
  locale,
  dict,
  enableFilter = false,
  defaultView = "list",
}: {
  projects: ProjectRecord[];
  locale: Locale;
  dict: Dictionary;
  enableFilter?: boolean;
  defaultView?: "grid" | "list";
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">(defaultView);

  const categories = ["all", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered =
    enableFilter && activeCategory !== "all"
      ? projects.filter((p) => p.category === activeCategory)
      : projects;

  function formatCategory(cat: string) {
    if (cat === "all") return locale === "id" ? "Semua" : "All";
    return cat.replace("-", " ");
  }

  return (
    <div className="project-list-wrap">
      {enableFilter ? (
        <div className="filter-bar">
          <div
            className="filter-pills"
            role="tablist"
            aria-label={
              locale === "id"
                ? "Filter kategori proyek"
                : "Filter projects by category"
            }
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="filter-pill-bg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{formatCategory(cat)}</span>
                </button>
              );
            })}
          </div>

          <div className="filter-controls-right">
            <p className="filter-count" aria-live="polite">
              {String(filtered.length).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
            <div
              className="view-switch"
              role="group"
              aria-label={locale === "id" ? "Tampilan" : "View mode"}
            >
              <button
                type="button"
                className={`view-switch-btn ${viewMode === "list" ? "is-active" : ""}`}
                aria-label={locale === "id" ? "Tampilan menu" : "Menu view"}
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
              >
                {viewMode === "list" ? (
                  <motion.span
                    layoutId="view-switch-bg"
                    className="view-switch-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
                <List size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`view-switch-btn ${viewMode === "grid" ? "is-active" : ""}`}
                aria-label={locale === "id" ? "Tampilan grid" : "Grid view"}
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
              >
                {viewMode === "grid" ? (
                  <motion.span
                    layoutId="view-switch-bg"
                    className="view-switch-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
                <LayoutGrid size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            className="project-card-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: STUDIO_EASE }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((project, i) => {
                const hasLive = project.links.some((l) => l.kind === "demo");
                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.42,
                      delay: i * 0.045,
                      ease: STUDIO_EASE,
                    }}
                  >
                    <Link
                      href={`/${locale}/work/${project.slug}`}
                      className="project-card"
                    >
                      <ProjectCoverArt project={project} index={i} />
                      <div className="project-card-body">
                        <div
                          className="project-row-top"
                          style={{ marginBottom: 0 }}
                        >
                          <p className="project-category">
                            {project.category.replace("-", " ")}
                          </p>
                          {project.year ? (
                            <p className="project-year">{project.year}</p>
                          ) : null}
                          {hasLive ? (
                            <span className="project-live-badge">
                              <span className="status-dot" aria-hidden="true" />
                              Live
                            </span>
                          ) : null}
                        </div>
                        <h3 className="project-card-title">
                          {project.title[locale]}
                        </h3>
                        <p className="project-card-summary">
                          {project.summary[locale]}
                        </p>
                        <ul
                          className="project-stack"
                          aria-label={dict.common.labels.stack}
                        >
                          {project.stack.slice(0, 4).map((s) => (
                            <li key={s} className="stack-tag">
                              <TechIcon name={s} size={12} colored />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="project-card-footer">
                          <span
                            className="muted"
                            style={{
                              fontSize: "0.78rem",
                              fontFamily: "var(--font-mono)",
                            }}
                          >
                            {project.role[locale]}
                          </span>
                          <span className="project-cta">
                            <span>{dict.common.actions.viewProject}</span>
                            <IconSwap direction="up-right" size={15} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: STUDIO_EASE }}
          >
            <FlowingMenu projects={filtered} locale={locale} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
