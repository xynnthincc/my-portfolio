"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileImage,
  Trophy,
  Users,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type {
  AchievementItem,
  EvidenceMedia,
  ExperienceItem,
} from "@/types/content";
import { IssuerBadge, SchoolEmblem } from "@/components/ui/school-emblem";
import { STUDIO_EASE } from "@/components/motion/studio-motion";
import { ScrollRevealItem, ScrollRevealText } from "@/components/reactbits/scroll-reveal";

export type StreamCategory = "all" | "leadership" | "competition";

interface StreamNode {
  id: string;
  category: Exclude<StreamCategory, "all">;
  title: string;
  subtitle: string;
  period: string;
  badge: string;
  description?: string;
  logo?: string;
  isSchool?: boolean;
  isAchievement?: boolean;
  achievementTitle?: string;
  certificate?: EvidenceMedia;
  gallery?: EvidenceMedia[];
}

function buildStreamNodes(
  education: ExperienceItem[],
  achievements: AchievementItem[],
  locale: Locale
): StreamNode[] {
  const orgNodes: StreamNode[] = education
    .filter((item) => item.type !== "education")
    .map((item, idx) => ({
      id: `org-${idx}-${item.role.en}`,
      category: "leadership",
      title: item.role[locale],
      subtitle: item.organization,
      period: item.period,
      badge: locale === "id" ? "Organisasi" : "Leadership",
      description: item.description[locale],
      logo: item.logo,
      isSchool: true,
      certificate: item.certificate,
      gallery: item.gallery,
    }));

  const compNodes: StreamNode[] = achievements.map((a, idx) => ({
    id: `comp-${idx}-${a.title.en}`,
    category: "competition",
    title: a.title[locale],
    subtitle: a.issuer,
    period: a.year || (locale === "id" ? "Pencapaian" : "Milestone"),
    badge: a.level[locale],
    logo: a.logo,
    isAchievement: true,
    achievementTitle: a.title[locale],
    certificate: a.certificate,
    gallery: a.gallery,
  }));

  const result: StreamNode[] = [];
  if (orgNodes[0]) result.push(orgNodes[0]);
  if (compNodes[0]) result.push(compNodes[0]);
  if (compNodes[1]) result.push(compNodes[1]);
  result.push(...orgNodes.slice(1));
  result.push(...compNodes.slice(2));
  return result;
}

function CategoryIcon({ category }: { category: Exclude<StreamCategory, "all"> }) {
  if (category === "leadership") return <Users size={12} aria-hidden="true" />;
  return <Trophy size={12} aria-hidden="true" />;
}

/** Smooth winding SVG stream path down the center spine */
function StreamWaveSpine({ progress }: { progress: ReturnType<typeof useSpring> }) {
  const pathD =
    "M50,0 C82,90 18,180 50,270 C82,360 18,450 50,540 C82,630 18,720 50,810 C82,900 18,990 50,1000";

  const orbTop = useTransform(progress, [0, 1], ["0%", "96%"]);
  const orbOpacity = useTransform(progress, [0, 0.04, 0.96, 1], [0.2, 1, 1, 0.5]);

  return (
    <div className="exp-wave-spine" aria-hidden="true">
      <svg
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        className="exp-wave-svg"
      >
        <defs>
          <linearGradient id="exp-stream-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="var(--color-success)" />
          </linearGradient>
        </defs>
        {/* Soft dashed background track */}
        <path
          d={pathD}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="2"
          strokeDasharray="6 8"
          vectorEffect="non-scaling-stroke"
        />
        {/* Live scroll-drawn flowing gradient path */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#exp-stream-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: progress }}
        />
      </svg>

      {/* Traveling glowing comet riding the tip of the stream */}
      <motion.div
        className="exp-stream-orb"
        style={{ top: orbTop, opacity: orbOpacity }}
      />
    </div>
  );
}

function StreamMilestone({
  node,
  idx,
  side,
  locale,
  onOpenEvidence,
}: {
  node: StreamNode;
  idx: number;
  side: "is-left" | "is-right";
  locale: Locale;
  onOpenEvidence: (node: StreamNode) => void;
}) {
  const hasCert = Boolean(node.certificate);
  const galleryCount = node.gallery?.length ?? 0;
  const hasEvidence = hasCert || galleryCount > 0;

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <motion.li
      layout
      className={`exp-stream-item ${side}`}
      exit={{ opacity: 0, scale: 0.92, y: -14 }}
      transition={{
        layout: { type: "spring", stiffness: 280, damping: 28 },
      }}
    >
      {/* Pulsing Node Anchor */}
      <motion.span
        className={`exp-stream-node is-${node.category}`}
        aria-hidden="true"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          type: "spring",
          stiffness: 340,
          damping: 18,
          delay: Math.min(idx * 0.04, 0.16),
        }}
      >
        <span className="exp-stream-node-ripple" />
        <span className="exp-stream-node-core" />
      </motion.span>

      {/* Animated Branch Line */}
      <motion.span
        className="exp-stream-branch"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.45,
          delay: Math.min(idx * 0.04 + 0.05, 0.2),
          ease: STUDIO_EASE,
        }}
      />

      {/* React Bits continuous ScrollReveal (blur + tilt + slide + scale) */}
      <ScrollRevealItem side={side === "is-left" ? "left" : "right"}>
        <motion.div
          className={`exp-stream-content is-${node.category}`}
          onPointerMove={handleMove}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
        >
          <span className="exp-stream-number" aria-hidden="true">
            {String(idx + 1).padStart(2, "0")}
          </span>

          <div className="exp-stream-meta">
            <span className={`exp-cat-chip is-${node.category}`}>
              <CategoryIcon category={node.category} />
              <span>{node.badge}</span>
            </span>
            <span className="exp-stream-period">{node.period}</span>
          </div>

          <div className="exp-stream-head">
            <motion.div
              className="exp-logo-motion"
              whileHover={{ rotate: [0, -6, 6, 0], scale: 1.08 }}
              transition={{ duration: 0.42 }}
            >
              {node.isSchool ? (
                <SchoolEmblem logo={node.logo} alt={node.subtitle} size="sm" />
              ) : (
                <IssuerBadge
                  issuer={node.subtitle}
                  title={node.achievementTitle ?? node.title}
                  logo={node.logo}
                />
              )}
            </motion.div>
            <div style={{ minWidth: 0 }}>
              <h3 className="exp-stream-title">
                <ScrollRevealText text={node.title} />
              </h3>
              <p className="exp-stream-sub">{node.subtitle}</p>
            </div>
          </div>

          {node.description ? (
            <p className="exp-stream-desc">{node.description}</p>
          ) : null}

          {hasEvidence ? (
            <div className="exp-stream-actions">
              <motion.button
                type="button"
                className="evidence-trigger"
                onClick={() => onOpenEvidence(node)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {hasCert ? (
                  <Award size={13} aria-hidden="true" />
                ) : (
                  <FileImage size={13} aria-hidden="true" />
                )}
                <span>
                  {hasCert && galleryCount > 0
                    ? locale === "id"
                      ? `Sertifikat & ${galleryCount} Foto`
                      : `Cert & ${galleryCount} Photos`
                    : hasCert
                    ? locale === "id"
                      ? "Lihat Sertifikat"
                      : "Certificate"
                    : locale === "id"
                    ? `${galleryCount} Foto`
                    : `${galleryCount} Photos`}
                </span>
              </motion.button>
            </div>
          ) : null}
        </motion.div>
      </ScrollRevealItem>
    </motion.li>
  );
}

export function ExperienceStream({
  education,
  achievements,
  locale,
  compact = false,
}: {
  education: ExperienceItem[];
  achievements: AchievementItem[];
  locale: Locale;
  compact?: boolean;
}) {
  const [filter, setFilter] = useState<StreamCategory>("all");
  const [selected, setSelected] = useState<{
    node: StreamNode;
    media: EvidenceMedia[];
    index: number;
  } | null>(null);

  const streamRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: streamRef,
    offset: ["start 82%", "end 66%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") {
        setSelected((s) =>
          s ? { ...s, index: (s.index + 1) % s.media.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setSelected((s) =>
          s
            ? { ...s, index: (s.index - 1 + s.media.length) % s.media.length }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const allNodes = buildStreamNodes(education, achievements, locale);
  const baseNodes = compact ? allNodes.slice(0, 6) : allNodes;
  const visibleNodes =
    filter === "all"
      ? baseNodes
      : baseNodes.filter((n) => n.category === filter);

  const filters: { id: StreamCategory; label: string }[] = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "leadership", label: locale === "id" ? "Organisasi" : "Leadership" },
    { id: "competition", label: locale === "id" ? "Kompetisi" : "Competitions" },
  ];

  function openEvidence(node: StreamNode) {
    const media: EvidenceMedia[] = [];
    if (node.certificate) media.push(node.certificate);
    if (node.gallery?.length) media.push(...node.gallery);
    if (media.length === 0) return;
    setSelected({ node, media, index: 0 });
  }

  return (
    <div className="exp-stream-wrap">
      {/* Minimal Filter Pills */}
      <div
        className="exp-stream-filters"
        role="tablist"
        aria-label={locale === "id" ? "Filter pengalaman" : "Filter experience"}
      >
        {filters.map((f) => {
          const isActive = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`exp-filter-btn ${isActive ? "is-active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {isActive ? (
                <motion.span
                  layoutId={compact ? "exp-filter-home" : "exp-filter-about"}
                  className="exp-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  aria-hidden="true"
                />
              ) : null}
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scroll-Driven Winding Flow Stream */}
      <div className="exp-stream" ref={streamRef}>
        <StreamWaveSpine progress={smoothProgress} />

        <ol className="exp-stream-list">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleNodes.map((node, idx) => (
              <StreamMilestone
                key={node.id}
                node={node}
                idx={idx}
                side={idx % 2 === 0 ? "is-left" : "is-right"}
                locale={locale}
                onOpenEvidence={openEvidence}
              />
            ))}
          </AnimatePresence>
        </ol>

        {/* Live Animated Continuation Terminal Node */}
        <motion.div
          className="exp-stream-tail"
          aria-hidden="true"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: STUDIO_EASE }}
        >
          <span className="exp-stream-tail-node is-spinning">
            <Compass size={15} />
          </span>
          <span className="exp-stream-tail-label">
            {locale === "id"
              ? "Perjalanan masih berlanjut..."
              : "Still building & learning..."}
          </span>
        </motion.div>
      </div>

      {/* Certificate & Documentation Lightbox */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            className="evidence-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selected.node.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="evidence-lightbox-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="evidence-lightbox-head">
                <div>
                  <p className="meta-label" style={{ marginBottom: "0.2rem" }}>
                    {selected.node.subtitle}
                  </p>
                  <h4 className="evidence-lightbox-title">{selected.node.title}</h4>
                </div>
                <button
                  type="button"
                  className="evidence-lightbox-close"
                  onClick={() => setSelected(null)}
                  aria-label={locale === "id" ? "Tutup" : "Close"}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="evidence-lightbox-stage">
                <Image
                  src={selected.media[selected.index].src}
                  alt={selected.media[selected.index].alt[locale]}
                  fill
                  className="evidence-lightbox-img"
                />
              </div>

              <div className="evidence-lightbox-foot">
                <p className="muted" style={{ fontSize: "0.85rem" }}>
                  {selected.media[selected.index].caption?.[locale] ??
                    selected.media[selected.index].alt[locale]}
                </p>
                {selected.media.length > 1 ? (
                  <div className="evidence-lightbox-nav">
                    <button
                      type="button"
                      onClick={() =>
                        setSelected((s) =>
                          s
                            ? {
                                ...s,
                                index:
                                  (s.index - 1 + s.media.length) %
                                  s.media.length,
                              }
                            : null
                        )
                      }
                      aria-label={locale === "id" ? "Sebelumnya" : "Previous"}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span>
                      {selected.index + 1} / {selected.media.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelected((s) =>
                          s
                            ? { ...s, index: (s.index + 1) % s.media.length }
                            : null
                        )
                      }
                      aria-label={locale === "id" ? "Berikutnya" : "Next"}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
