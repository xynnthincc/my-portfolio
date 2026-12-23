import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getPublishedProjects } from "@/content/projects";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { InteractiveProjectList } from "@/components/work/interactive-project-list";
import {
  EditorialRule,
  MaskedReveal,
  StudioReveal,
} from "@/components/motion/studio-motion";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const title = dict.common.nav.work;
  const description =
    locale === "id"
      ? "Karya terpilih oleh Zakii Maulana Maalik. Proyek web, mobile, dan desktop yang dibangun dengan perhatian pada kualitas."
      : "Selected work by Zakii Maulana Maalik. Web, mobile, and desktop projects built with care.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/work`,
      languages: { en: "/en/work", id: "/id/work", "x-default": "/en/work" },
    },
    openGraph: {
      title: `${title} — ${dict.common.brand}`,
      description,
      url: `/${locale}/work`,
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);
  const projects = getPublishedProjects();

  return (
    <>
      <section className="page-hero">
        <div className="container-shell">
          <StudioReveal immediate delay={0.05} y={12}>
            <p className="eyebrow">{dict.common.nav.work}</p>
          </StudioReveal>
          <h1 className="page-title">
            <MaskedReveal delay={0.12}>
              {l === "id" ? (
                <>
                  Proyek dengan <span className="font-serif-accent">tujuan</span> jelas.
                </>
              ) : (
                <>
                  Projects built with <span className="font-serif-accent">intent</span>.
                </>
              )}
            </MaskedReveal>
          </h1>
          <StudioReveal immediate delay={0.24} y={14}>
            <p className="body-lead">{dict.home.selectedNote}</p>
          </StudioReveal>
        </div>
      </section>

      <div className="container-shell">
        <EditorialRule immediate delay={0.32} />
      </div>

      <section className="section-block-sm" aria-label={dict.common.labels.allWork}>
        <div className="container-shell">
          <InteractiveProjectList
            projects={projects}
            locale={l}
            dict={dict}
            enableFilter
            defaultView="list"
          />
        </div>
      </section>
    </>
  );
}
