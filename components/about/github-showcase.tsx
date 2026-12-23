import { ExternalLink, MapPin } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { GitHubStatsData } from "@/lib/github";
import { TechIcon } from "@/components/ui/tech-icon";
import { IconSwap } from "@/components/ui/icon-swap";
import { profile } from "@/content/profile";

function getMonthLabels(
  weeks: NonNullable<GitHubStatsData["contributions"]>["weeks"]
) {
  const labels: Array<{ label: string; colIndex: number }> = [];
  let lastMonth = -1;
  const formatter = new Intl.DateTimeFormat("en-US", { month: "short" });

  weeks.forEach((week, colIndex) => {
    const first = week[0];
    if (!first) return;
    const d = new Date(first.date);
    if (Number.isNaN(d.getTime())) return;
    const month = d.getUTCMonth();
    if (month !== lastMonth) {
      labels.push({ label: formatter.format(d), colIndex });
      lastMonth = month;
    }
  });
  return labels;
}

export function GitHubShowcase({
  data,
  locale,
}: {
  data: GitHubStatsData | null;
  locale: Locale;
}) {
  const githubHref = data?.htmlUrl ?? profile.github;
  const recentWeeks = data?.contributions?.weeks.slice(-52) ?? [];
  const monthLabels = getMonthLabels(recentWeeks);

  return (
    <div className="gh-ed">
      {/* Left-aligned studio header matching the rest of the portfolio */}
      <div className="section-head">
        <div className="section-head-row">
          <div>
            <p className="eyebrow">
              {locale === "id" ? "Open Source · @xynnthincc" : "Open Source · @xynnthincc"}
            </p>
            <h2 className="section-title">
              {locale === "id" ? (
                <>
                  Aktivitas <span className="font-serif-accent">GitHub</span>.
                </>
              ) : (
                <>
                  In the <span className="font-serif-accent">open</span>.
                </>
              )}
            </h2>
          </div>

          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <TechIcon name="GitHub" size={15} />
            <span>{locale === "id" ? "Buka profil GitHub" : "Visit GitHub"}</span>
            <IconSwap direction="up-right" size={15} />
          </a>
        </div>
      </div>

      {data ? (
        <div className="gh-ed-body">
          {/* Open Identity & Big Serif Metrics Ribbon (no boxy card) */}
          <div className="gh-ed-ribbon">
            <div className="gh-ed-identity">
              <div className="gh-ed-avatar-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.avatarUrl}
                  alt={`${data.name} GitHub avatar`}
                  className="gh-ed-avatar"
                />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="gh-ed-name-row">
                  <h3 className="gh-ed-name">{data.name}</h3>
                  <span className="gh-ed-handle">@{data.login}</span>
                </div>
                {data.bio ? <p className="gh-ed-bio">{data.bio}</p> : null}
                {data.location ? (
                  <p className="gh-ed-location">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{data.location}</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="gh-ed-metrics">
              <div className="gh-ed-metric">
                <span className="gh-ed-metric-num">{data.publicRepos}</span>
                <span className="gh-ed-metric-label">Repos</span>
              </div>
              <div className="gh-ed-metric">
                <span className="gh-ed-metric-num">{data.followers}</span>
                <span className="gh-ed-metric-label">Followers</span>
              </div>
              <div className="gh-ed-metric">
                <span className="gh-ed-metric-num">{data.following}</span>
                <span className="gh-ed-metric-label">Following</span>
              </div>
              {data.contributions ? (
                <div className="gh-ed-metric is-accent">
                  <span className="gh-ed-metric-num">
                    {data.contributions.total.toLocaleString("en-US")}
                  </span>
                  <span className="gh-ed-metric-label">
                    {locale === "id" ? "Kontribusi" : "Contributions"}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Full-width Editorial Contribution Stage */}
          <div className="gh-ed-stage">
            <div className="gh-ed-stage-head">
              <span className="meta-label" style={{ margin: 0 }}>
                {locale === "id"
                  ? "Aktivitas 12 bulan terakhir"
                  : "12-month contribution rhythm"}
              </span>
              <div className="gh-legend" style={{ marginTop: 0 }} aria-hidden="true">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span key={lvl} className={`gh-cell is-lvl-${lvl}`} />
                ))}
                <span>More</span>
              </div>
            </div>

            {data.contributions && recentWeeks.length > 0 ? (
              <div className="gh-heatmap-scroll">
                <div
                  className="gh-months-row"
                  style={{
                    gridTemplateColumns: `repeat(${recentWeeks.length}, 1fr)`,
                  }}
                  aria-hidden="true"
                >
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.colIndex}`}
                      className="gh-month-label"
                      style={{ gridColumnStart: m.colIndex + 1 }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div
                  className="gh-heatmap-grid"
                  style={{
                    gridTemplateColumns: `repeat(${recentWeeks.length}, 1fr)`,
                  }}
                  role="img"
                  aria-label={`${data.contributions.total} contributions in the last year`}
                >
                  {recentWeeks.map((week, wIdx) => (
                    <div key={wIdx} className="gh-heatmap-col">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          className={`gh-cell is-lvl-${day.level}`}
                          title={`${day.count} contributions on ${day.date}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="gh-empty">
                {locale === "id"
                  ? "Grafik kontribusi tidak dapat dimuat saat ini."
                  : "Contribution graph couldn't be loaded right now."}{" "}
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gh-inline-link"
                >
                  GitHub <ExternalLink size={12} aria-hidden="true" />
                </a>
              </p>
            )}
          </div>

          {/* Open Horizontal Languages Ledger */}
          {data.languages.length > 0 ? (
            <div className="gh-ed-langs">
              <div className="gh-ed-langs-head">
                <span className="meta-label" style={{ margin: 0 }}>
                  {locale === "id" ? "Distribusi bahasa" : "Language mix"}
                </span>
                <div className="gh-ed-lang-bar" aria-hidden="true">
                  {data.languages.map((lang) => (
                    <span
                      key={lang.name}
                      style={{
                        width: `${lang.percentage}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  ))}
                </div>
              </div>

              <ul className="gh-ed-lang-list">
                {data.languages.map((lang, idx) => (
                  <li key={lang.name} className="gh-ed-lang-item">
                    <span className="gh-ed-lang-idx">0{idx + 1}</span>
                    <span
                      className="gh-lang-dot"
                      style={{ backgroundColor: lang.color }}
                      aria-hidden="true"
                    />
                    <span className="gh-ed-lang-name">{lang.name}</span>
                    <span className="gh-ed-lang-pct">{lang.percentage}%</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="gh-ed-fallback">
          <p className="body-text">
            {locale === "id"
              ? "Statistik live GitHub sedang tidak dapat diambil. Kunjungi profil GitHub langsung untuk melihat repositori dan aktivitas terbaru."
              : "Live GitHub stats couldn't be reached right now. Visit the profile directly to explore repositories and recent activity."}
          </p>
          <a
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <TechIcon name="GitHub" size={16} />
            <span>@xynnthincc</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
