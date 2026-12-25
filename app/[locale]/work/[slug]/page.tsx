import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPublishedProjects, getProjectBySlug } from "@/content/projects";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import {
  EditorialRule,
  MagneticWrap,
  MaskedReveal,
  StudioReveal,
} from "@/components/motion/studio-motion";
import { IconSwap } from "@/components/ui/icon-swap";
import { TechIcon } from "@/components/ui/tech-icon";
import { DetailToc } from "@/components/work/detail-toc";
import { ProjectCoverArt } from "@/components/work/project-cover-art";
import { GsapParallax } from "@/components/motion/gsap-parallax";

export function generateStaticParams() {
  const projects = getPublishedProjects();
  return locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const dict = getDictionary(locale);
  const title = project.title[locale];
  const description = project.summary[locale];
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        id: `/id/work/${slug}`,
        "x-default": `/en/work/${slug}`,
      },
    },
    openGraph: {
      title: `${title} — ${dict.common.brand}`,
      description,
      url: `/${locale}/work/${slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const dict = getDictionary(l);

  const allProjects = getPublishedProjects();
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    allProjects[(currentIdx + 1) % allProjects.length] ?? allProjects[0];
  const projectNum = String(currentIdx + 1).padStart(2, "0");

  const tocItems = [
    { id: "section-problem", label: dict.common.labels.problem },
    { id: "section-solution", label: dict.common.labels.solution },
    { id: "section-contribution", label: dict.common.labels.contribution },
    { id: "section-outcome", label: dict.common.labels.outcome },
  ];

  return (
    <article>
      <section className="detail-hero">
        <GsapParallax y={64} className="detail-watermark">
          {projectNum}
        </GsapParallax>
        <div className="container-shell">
          <StudioReveal immediate delay={0.04} y={10}>
            <Link className="back-link" href={`/${l}/work`}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{dict.common.actions.backToWork}</span>
            </Link>
          </StudioReveal>

          <div>
            <StudioReveal immediate delay={0.1} y={10}>
              <p className="eyebrow">{project.category.replace("-", " ")}</p>
            </StudioReveal>
            <h1 className="detail-title">
              <MaskedReveal delay={0.16}>{project.title[l]}</MaskedReveal>
            </h1>
            <StudioReveal immediate delay={0.26} y={14}>
              <p className="detail-summary">{project.summary[l]}</p>
            </StudioReveal>
          </div>

          <StudioReveal immediate delay={0.34} y={14} className="detail-meta">
            <div>
              <span className="meta-label">{dict.common.labels.role}</span>
              <p className="detail-meta-value">{project.role[l]}</p>
            </div>
            <div>
              <span className="meta-label">{dict.common.labels.context}</span>
              <p className="detail-meta-value">{project.context[l]}</p>
            </div>
            {project.year ? (
              <div>
                <span className="meta-label">{dict.common.labels.year}</span>
                <p className="detail-meta-value">{project.year}</p>
              </div>
            ) : null}
            <div>
              <span className="meta-label">{dict.common.labels.stack}</span>
              <p className="detail-meta-value">{project.stack.slice(0, 4).join(", ")}</p>
            </div>
          </StudioReveal>

          {project.links.length > 0 ? (
            <StudioReveal immediate delay={0.42} y={12} className="detail-links">
              {project.links.map((link) => (
                <MagneticWrap key={link.href}>
                  <a
                    className={link.kind === "demo" ? "btn-primary" : "btn-secondary"}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{link.label[l]}</span>
                    <IconSwap direction="up-right" size={16} />
                  </a>
                </MagneticWrap>
              ))}
            </StudioReveal>
          ) : null}

          <StudioReveal immediate delay={0.46} y={18}>
            <ProjectCoverArt project={project} index={currentIdx} compact />
          </StudioReveal>
        </div>
      </section>

      <div className="container-shell">
        <EditorialRule immediate delay={0.48} />
      </div>

      <section className="detail-body">
        <div className="container-shell">
          <div className="detail-grid">
            <div>
              <DetailToc
                items={tocItems}
                title={l === "id" ? "Isi Studi Kasus" : "Case Study"}
              />
              <StudioReveal className="detail-section" y={16}>
                <h2 className="detail-section-title">{dict.common.labels.stack}</h2>
                <ul className="skill-pill-wrap" style={{ marginTop: "0.75rem" }}>
                  {project.stack.map((s) => (
                    <li key={s} className="skill-pill">
                      <TechIcon name={s} size={14} colored />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </StudioReveal>
            </div>

            <div>
              <StudioReveal className="detail-section" y={20}>
                <div id="section-problem" style={{ scrollMarginTop: 112 }}>
                  <h2 className="detail-section-title">{dict.common.labels.problem}</h2>
                  <p>{project.problem[l]}</p>
                </div>
              </StudioReveal>

              <StudioReveal className="detail-section" delay={0.05} y={20}>
                <div id="section-solution" style={{ scrollMarginTop: 112 }}>
                  <h2 className="detail-section-title">{dict.common.labels.solution}</h2>
                  <p>{project.solution[l]}</p>
                </div>
              </StudioReveal>

              <StudioReveal className="detail-section" delay={0.05} y={20}>
                <div id="section-contribution" style={{ scrollMarginTop: 112 }}>
                  <h2 className="detail-section-title">
                    {dict.common.labels.contribution}
                  </h2>
                  <p>{project.contribution[l]}</p>
                </div>
              </StudioReveal>

              <StudioReveal className="detail-section" delay={0.05} y={20}>
                <div id="section-outcome" style={{ scrollMarginTop: 112 }}>
                  <h2 className="detail-section-title">{dict.common.labels.outcome}</h2>
                  <p>{project.outcome[l]}</p>
                </div>
              </StudioReveal>

              <StudioReveal delay={0.08} y={14}>
                <p className="notice" role="note">
                  {dict.common.labels.evidenceNote}
                </p>
              </StudioReveal>
            </div>
          </div>
        </div>
      </section>

      {nextProject && nextProject.slug !== project.slug ? (
        <section
          className="next-project-band"
          aria-label={l === "id" ? "Proyek berikutnya" : "Next project"}
        >
          <div className="container-shell">
            <EditorialRule />
            <StudioReveal y={20}>
              <Link href={`/${l}/work/${nextProject.slug}`} className="next-project-link">
                <div>
                  <span className="meta-label">
                    {l === "id" ? "Proyek berikutnya" : "Next project"}
                  </span>
                  <p className="next-project-title">{nextProject.title[l]}</p>
                </div>
                <span className="project-cta" style={{ fontSize: "1rem" }}>
                  <span>{dict.common.actions.viewProject}</span>
                  <IconSwap direction="right" size={18} />
                </span>
              </Link>
            </StudioReveal>
          </div>
        </section>
      ) : null}
    </article>
  );
}
