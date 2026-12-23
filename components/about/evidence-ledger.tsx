"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, ChevronLeft, ChevronRight, FileImage, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { AchievementItem, EvidenceMedia } from "@/types/content";
import { IssuerBadge } from "@/components/ui/school-emblem";
import { STUDIO_EASE } from "@/components/motion/studio-motion";

export function EvidenceLedger({
  items,
  locale,
}: {
  items: AchievementItem[];
  locale: Locale;
}) {
  const [selected, setSelected] = useState<{
    item: AchievementItem;
    media: EvidenceMedia[];
    index: number;
  } | null>(null);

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
          s ? { ...s, index: (s.index - 1 + s.media.length) % s.media.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  function openEvidence(item: AchievementItem) {
    const media: EvidenceMedia[] = [];
    if (item.certificate) media.push(item.certificate);
    if (item.gallery?.length) media.push(...item.gallery);
    if (media.length === 0) return;
    setSelected({ item, media, index: 0 });
  }

  return (
    <>
      <div className="open-ledger">
        {items.map((a, idx) => {
          const hasCert = Boolean(a.certificate);
          const galleryCount = a.gallery?.length ?? 0;
          const hasEvidence = hasCert || galleryCount > 0;

          return (
            <motion.div
              key={a.title.en}
              className={`open-ledger-row ${hasEvidence ? "has-evidence" : ""}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: idx * 0.04, ease: STUDIO_EASE }}
            >
              <IssuerBadge issuer={a.issuer} title={a.title[locale]} logo={a.logo} />
              <div style={{ minWidth: 0 }}>
                <h3 className="open-ledger-title">{a.title[locale]}</h3>
                <p className="open-ledger-sub">
                  {a.issuer}
                  {a.year ? ` · ${a.year}` : ""}
                </p>
              </div>
              <div className="open-ledger-right">
                {hasEvidence ? (
                  <button
                    type="button"
                    className="evidence-trigger"
                    onClick={() => openEvidence(a)}
                  >
                    {hasCert ? <Award size={13} aria-hidden="true" /> : <FileImage size={13} aria-hidden="true" />}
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
                  </button>
                ) : null}
                <span className="open-ledger-tag">{a.level[locale]}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="evidence-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selected.item.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="evidence-lightbox-card"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="evidence-lightbox-head">
                <div>
                  <p className="meta-label" style={{ marginBottom: "0.2rem" }}>
                    {selected.item.issuer}
                  </p>
                  <h4 className="evidence-lightbox-title">{selected.item.title[locale]}</h4>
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
                                index: (s.index - 1 + s.media.length) % s.media.length,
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
                          s ? { ...s, index: (s.index + 1) % s.media.length } : null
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
    </>
  );
}
