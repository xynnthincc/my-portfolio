"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  label: string;
}

export function DetailToc({ items, title }: { items: TocItem[]; title: string }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="detail-toc-sticky">
      <p className="meta-label" style={{ marginBottom: "0.75rem" }}>
        {title}
      </p>
      <nav className="detail-toc" aria-label={title}>
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`detail-toc-link ${activeId === item.id ? "is-active" : ""}`}
            aria-current={activeId === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
