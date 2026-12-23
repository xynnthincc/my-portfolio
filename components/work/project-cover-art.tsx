import type { ProjectRecord } from "@/types/content";

/**
 * Abstract editorial geometric artwork per project slug.
 * Intentionally non-representational (no fake product screenshots).
 */
export function ProjectCoverArt({
  project,
  index,
  compact = false,
}: {
  project: ProjectRecord;
  index: number;
  compact?: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");
  const variant = project.slug;

  return (
    <div className={`cover-art ${compact ? "is-compact" : ""}`} aria-hidden="true">
      <div className="cover-art-grid" />

      {variant === "pactra" ? (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <rect x="44" y="42" width="132" height="136" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
          <rect x="224" y="42" width="132" height="136" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
          <line x1="176" y1="86" x2="224" y2="86" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="176" y1="134" x2="224" y2="134" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="110" cy="110" r="28" stroke="var(--color-accent)" strokeWidth="1.4" />
          <circle cx="290" cy="110" r="28" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="200" cy="86" r="5" fill="var(--color-accent)" />
          <line x1="68" y1="68" x2="152" y2="68" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="248" y1="152" x2="332" y2="152" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      ) : variant === "sipp" ? (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <rect x="52" y="34" width="296" height="32" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="52" y="80" width="90" height="106" stroke="var(--color-accent)" strokeWidth="1.3" />
          <rect x="156" y="80" width="192" height="46" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
          <rect x="156" y="140" width="88" height="46" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="260" y="140" width="88" height="46" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="72" cy="50" r="3.5" fill="var(--color-accent)" />
          <line x1="86" y1="50" x2="142" y2="50" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      ) : variant === "hive" ? (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <polygon points="200,32 246,58 246,110 200,136 154,110 154,58" stroke="var(--color-accent)" strokeWidth="1.5" />
          <polygon points="154,110 200,136 200,188 154,214 108,188 108,136" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
          <polygon points="246,110 292,136 292,188 246,214 200,188 200,136" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
          <polygon points="108,58 154,84 154,136 108,162 62,136 62,84" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
          <polygon points="292,58 338,84 338,136 292,162 246,136 246,84" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="200" cy="84" r="6" fill="var(--color-accent)" />
        </svg>
      ) : variant === "allevi" ? (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <circle cx="200" cy="110" r="76" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
          <circle cx="200" cy="110" r="52" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="200" cy="110" r="24" stroke="var(--color-accent)" strokeWidth="1.5" />
          <line x1="80" y1="110" x2="176" y2="110" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="224" y1="110" x2="320" y2="110" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
          <circle cx="124" cy="110" r="4" fill="currentColor" fillOpacity="0.5" />
          <circle cx="276" cy="110" r="4" fill="var(--color-accent)" />
          <circle cx="200" cy="34" r="3.5" fill="currentColor" fillOpacity="0.4" />
          <circle cx="200" cy="186" r="3.5" fill="currentColor" fillOpacity="0.4" />
        </svg>
      ) : variant === "haneul-id" ? (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <rect x="92" y="42" width="84" height="126" rx="4" transform="rotate(-12 134 105)" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <rect x="158" y="38" width="84" height="126" rx="4" stroke="var(--color-accent)" strokeWidth="1.5" />
          <rect x="224" y="42" width="84" height="126" rx="4" transform="rotate(12 266 105)" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="200" cy="101" r="14" stroke="var(--color-accent)" strokeWidth="1.2" />
          <circle cx="200" cy="101" r="4" fill="var(--color-accent)" />
        </svg>
      ) : (
        <svg viewBox="0 0 400 220" className="cover-art-svg" fill="none">
          <path d="M40 150 C110 150, 120 70, 200 70 C280 70, 290 150, 360 150" stroke="var(--color-accent)" strokeWidth="1.5" />
          <path d="M40 164 C110 164, 130 96, 200 96 C270 96, 290 164, 360 164" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="200" cy="70" r="5" fill="var(--color-accent)" />
          <line x1="200" y1="36" x2="200" y2="184" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 4" />
        </svg>
      )}

      <div className="cover-art-meta">
        <span className="cover-art-num">NO. {num}</span>
        <span className="cover-art-cat">{project.category.replace("-", " ")}</span>
      </div>
    </div>
  );
}
