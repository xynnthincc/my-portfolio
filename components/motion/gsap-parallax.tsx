"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/motion/gsap";

export function GsapParallax({
  children,
  y = 40,
  className,
}: {
  children?: React.ReactNode;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.to(el, {
        y,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [y]);

  return (
    <div ref={ref} className={className} aria-hidden={children ? undefined : "true"}>
      {children}
    </div>
  );
}
