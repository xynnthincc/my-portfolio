"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * React Bits-style continuous scroll-scrubbed reveal.
 * Smoothly unblurs, straightens, scales, and slides content in
 * as it travels into the viewport — not a flat one-shot fade.
 */
export function ScrollRevealItem({
  children,
  side = "left",
  className,
}: {
  children: React.ReactNode;
  side?: "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 58%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const dir = side === "left" ? -1 : 1;

  const opacity = useTransform(smooth, [0, 0.75, 1], [0.12, 0.9, 1]);
  const x = useTransform(smooth, [0, 1], [dir * 42, 0]);
  const y = useTransform(smooth, [0, 1], [28, 0]);
  const scale = useTransform(smooth, [0, 1], [0.92, 1]);
  const rotate = useTransform(smooth, [0, 1], [dir * 2.2, 0]);
  const filter = useTransform(smooth, [0, 0.85, 1], [
    "blur(7px)",
    "blur(1px)",
    "blur(0px)",
  ]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        opacity,
        x,
        y,
        scale,
        rotate,
        filter,
        willChange: "transform, opacity, filter",
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * React Bits-style word-by-word ScrollReveal for titles.
 * Each word unblurs and rises sequentially with scroll progress.
 */
export function ScrollRevealText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 62%"],
  });

  const words = text.split(" ");

  return (
    <span ref={ref} className={`rb-scroll-text ${className ?? ""}`}>
      {words.map((word, idx) => (
        <ScrollRevealWord
          key={`${word}-${idx}`}
          word={word}
          progress={scrollYProgress}
          index={idx}
          total={words.length}
        />
      ))}
    </span>
  );
}

function ScrollRevealWord({
  word,
  progress,
  index,
  total,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  index: number;
  total: number;
}) {
  const start = (index / Math.max(total, 1)) * 0.55;
  const end = Math.min(start + 0.45, 1);

  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const filter = useTransform(progress, [start, end], ["blur(4px)", "blur(0px)"]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      style={{
        display: "inline-block",
        marginRight: "0.26em",
        opacity,
        filter,
        y,
        willChange: "transform, opacity, filter",
      }}
    >
      {word}
    </motion.span>
  );
}
