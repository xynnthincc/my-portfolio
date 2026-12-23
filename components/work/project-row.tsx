import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { ProjectRecord } from "@/types/content";
import { IconSwap } from "@/components/ui/icon-swap";
import { TechIcon } from "@/components/ui/tech-icon";

export function ProjectRow({
  project,
  locale,
  index,
  dict,
  onHoverStart,
  onHoverEnd,
}: {
  project: ProjectRecord;
  locale: Locale;
  index: number;
  dict: Dictionary;
  onHoverStart?: (project: ProjectRecord, num: string) => void;
  onHoverEnd?: () => void;
}) {
  const num = String(index + 1).padStart(2, "0");
  const hasLive = project.links.some((l) => l.kind === "demo");

  return (
    <article
      className="project-row"
      onMouseEnter={onHoverStart ? () => onHoverStart(project, num) : undefined}
      onMouseLeave={onHoverEnd}
    >
      <div className="project-row-wash" aria-hidden="true" />
      <Link href={`/${locale}/work/${project.slug}`} className="project-row-link">
        <div className="project-row-index">
          <span className="project-num">{num}</span>
        </div>
        <div className="project-row-main">
          <div className="project-row-top">
            <p className="project-category">{project.category.replace("-", " ")}</p>
            {project.year ? <p className="project-year">{project.year}</p> : null}
            {hasLive ? (
              <span className="project-live-badge">
                <span className="status-dot" aria-hidden="true" />
                Live
              </span>
            ) : null}
          </div>
          <h3 className="project-title">{project.title[locale]}</h3>
          <p className="project-summary">{project.summary[locale]}</p>
          <div className="project-row-bottom">
            <ul className="project-stack" aria-label={dict.common.labels.stack}>
              {project.stack.slice(0, 5).map((s) => (
                <li key={s} className="stack-tag">
                  <TechIcon name={s} size={12} colored />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <span className="project-cta">
              <span>{dict.common.actions.viewProject}</span>
              <IconSwap direction="up-right" size={16} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
