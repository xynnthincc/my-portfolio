"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { ProjectRecord } from "@/types/content";
import { TechIcon } from "@/components/ui/tech-icon";

function getClosestEdge(
  mouseX: number,
  mouseY: number,
  width: number,
  height: number
): "top" | "bottom" {
  const topEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY, 2);
  const bottomEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY - height, 2);
  return topEdgeDist < bottomEdgeDist ? "top" : "bottom";
}

function FlowingMenuItem({
  project,
  locale,
  index,
}: {
  project: ProjectRecord;
  locale: Locale;
  index: number;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [edge, setEdge] = useState<"top" | "bottom">("bottom");

  function handleEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    setEdge(getClosestEdge(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height));
    setHovered(true);
  }

  function handleLeave(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    setEdge(getClosestEdge(e.clientX - rect.left, e.clientY - rect.top, rect.width, rect.height));
    setHovered(false);
  }

  const num = String(index + 1).padStart(2, "0");
  const hasLive = project.links.some((l) => l.kind === "demo");
  const title = project.title[locale];
  const shortDesc = project.summary[locale];

  return (
    <div ref={itemRef} className="flowing-item">
      <Link
        href={`/${locale}/work/${project.slug}`}
        className="flowing-item-link"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onFocus={() => {
          setEdge("bottom");
          setHovered(true);
        }}
        onBlur={() => setHovered(false)}
      >
        <span className="flowing-item-left">
          <span className="flowing-item-num">{num}</span>
          <span className="flowing-item-title">{title}</span>
          {hasLive ? (
            <span className="flowing-live-dot" title="Live demo available">
              <span className="status-dot" aria-hidden="true" />
              Live
            </span>
          ) : null}
        </span>

        <span className="flowing-item-right">
          <span className="flowing-item-cat">
            {project.category.replace("-", " ")}
            {project.year ? ` · ${project.year}` : ""}
          </span>
          <span className="flowing-item-stack" aria-hidden="true">
            {project.stack.slice(0, 3).map((s) => (
              <TechIcon key={s} name={s} size={15} colored />
            ))}
          </span>
          <ArrowUpRight className="flowing-item-arrow" size={22} aria-hidden="true" />
        </span>
      </Link>

      {/* Full-bleed directional marquee ribbon showing title + short description */}
      <div
        className={`flowing-marquee ${hovered ? "is-visible" : ""} ${
          edge === "top" ? "from-top" : "from-bottom"
        }`}
        aria-hidden="true"
      >
        <div className="flowing-marquee-inner">
          {[0, 1].map((dup) => (
            <div key={dup} className="flowing-marquee-group">
              {[0, 1].map((rep) => (
                <span key={`${dup}-${rep}`} className="flowing-marquee-segment">
                  <span className="flowing-marquee-title">{title}</span>
                  <span className="flowing-marquee-desc">{shortDesc}</span>
                  <span className="flowing-marquee-icons">
                    {project.stack.slice(0, 3).map((s) => (
                      <span key={s} className="flowing-marquee-icon-wrap">
                        <TechIcon name={s} size={15} />
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FlowingMenu({
  projects,
  locale,
}: {
  projects: ProjectRecord[];
  locale: Locale;
}) {
  return (
    <div className="flowing-menu">
      {projects.map((project, i) => (
        <FlowingMenuItem
          key={project.slug}
          project={project}
          locale={locale}
          index={i}
        />
      ))}
    </div>
  );
}
