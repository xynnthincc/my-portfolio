"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const STUDIO_EASE = [0.19, 1, 0.22, 1] as const;

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-rail" style={{ scaleX }} aria-hidden="true" />;
}

export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.85,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <span className={`mask-line ${className ?? ""}`}>
      <motion.span
        style={{ display: "block" }}
        initial={{ y: "108%", opacity: 0.001 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StudioReveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.72,
  className,
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: STUDIO_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: Math.max(y, 26), scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function EditorialRule({
  delay = 0,
  className,
  immediate = false,
}: {
  delay?: number;
  className?: string;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <motion.hr
        className={`rule ${className ?? ""}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay, ease: STUDIO_EASE }}
      />
    );
  }

  return (
    <motion.hr
      className={`rule ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: STUDIO_EASE }}
    />
  );
}

export function PortraitParallax({
  src,
  alt,
  captionLeft,
  captionRight,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  captionLeft: string;
  captionRight: string;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-10, 14]);

  return (
    <motion.figure
      ref={ref}
      className={`portrait-showcase ${className ?? ""}`}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.2, ease: STUDIO_EASE }}
      style={{ margin: 0 }}
    >
      {/* Offset editorial backing frame for depth */}
      <div className="portrait-backplate" aria-hidden="true" />
      <div className="portrait-accent-corner tr" aria-hidden="true" />
      <div className="portrait-accent-corner bl" aria-hidden="true" />

      <div className="portrait-card-shell">
        <div className="portrait-top-meta">
          <span className="portrait-meta-left">
            <span className="status-dot" aria-hidden="true" />
            <span>{captionLeft}</span>
          </span>
          <span className="portrait-meta-code">06°52&apos;S · IDN</span>
        </div>

        <div className="portrait-clean-viewport">
          <motion.div style={{ y, width: "100%", height: "108%", marginTop: "-4%" }}>
            <Image
              src={src}
              alt={alt}
              width={720}
              height={900}
              priority={priority}
              className="portrait-clean-img"
            />
          </motion.div>
          <div className="portrait-clean-shade" aria-hidden="true" />
          <figcaption className="portrait-bottom-overlay">
            <span className="portrait-overlay-name">{alt}</span>
            <span className="portrait-overlay-sub">{captionRight}</span>
          </figcaption>
        </div>

        <div className="portrait-foot-strip">
          <span>FIG. 01</span>
          <span className="portrait-foot-rule" aria-hidden="true" />
          <span>FULL-STACK · RPL</span>
        </div>
      </div>
    </motion.figure>
  );
}

export function MagneticWrap({
  children,
  strength = 0.18,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }

  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}
