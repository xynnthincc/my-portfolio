"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/motion/gsap";

export type TickerStyle = "solid" | "outline" | "serif-italic" | "muted-italic" | "mono-accent";
export type TickerSeparator = "spark" | "arrow" | "diamond" | "slash";

export interface TickerSegment {
  text: string;
  style: TickerStyle;
  sep?: TickerSeparator;
}

function SeparatorGlyph({ type = "spark" }: { type?: TickerSeparator }) {
  if (type === "arrow") {
    return (
      <span className="ticker-sep is-arrow" aria-hidden="true">
        →
      </span>
    );
  }
  if (type === "diamond") {
    return (
      <span className="ticker-sep is-diamond" aria-hidden="true">
        ◆
      </span>
    );
  }
  if (type === "slash") {
    return (
      <span className="ticker-sep is-slash" aria-hidden="true">
        /
      </span>
    );
  }
  return (
    <span className="ticker-sep is-spark" aria-hidden="true">
      ✦
    </span>
  );
}

export function StudioTicker({ items }: { items: TickerSegment[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap, ScrollTrigger } = getGsap();
    const setSkew = gsap.quickTo(track, "skewX", { duration: 0.45, ease: "power3.out" });
    let resetTimer = 0;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const skew = gsap.utils.clamp(-4.5, 4.5, velocity / -420);
          setSkew(skew);
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => setSkew(0), 140);
        },
      });
    }, wrapRef);

    return () => {
      window.clearTimeout(resetTimer);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapRef} className="studio-ticker-v2" aria-hidden="true">
      <div ref={trackRef} className="studio-ticker-v2-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="studio-ticker-v2-group">
            {items.map((item, idx) => (
              <span key={`${dup}-${idx}-${item.text}`} className="ticker-seg">
                <span className={`ticker-word is-${item.style}`}>{item.text}</span>
                <SeparatorGlyph type={item.sep} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
