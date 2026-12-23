"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { STUDIO_EASE } from "@/components/motion/studio-motion";

export function FooterInteractiveStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(60);
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${spotX}% ${spotY}%, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 65%)`;

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <footer className="footer-creative" onPointerMove={onPointerMove}>
      <div className="footer-creative-bg" aria-hidden="true">
        <div className="footer-creative-dots" />
        <div className="footer-creative-lines" />
        <div className="footer-creative-glow-left" />
        <div className="footer-creative-glow-right" />
        <motion.div
          className="footer-creative-spotlight"
          style={{ background: spotlight }}
        />
      </div>
      {children}
    </footer>
  );
}

export function FooterKineticWordmark({ word = "zakii" }: { word?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const echoX = useTransform(scrollYProgress, [0, 1], [-24, 18]);
  const mainY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const mainOpacity = useTransform(scrollYProgress, [0, 0.55], [0.35, 1]);

  const letters = word.split("");

  return (
    <div ref={containerRef} className="footer-wordmark-stage" aria-hidden="true">
      {/* Subtle scroll-parallax outlined echo behind the main wordmark */}
      <motion.div className="footer-wordmark-echo" style={{ x: echoX }}>
        {word}.
      </motion.div>

      {/* Main interactive per-letter wordmark */}
      <motion.div
        className="footer-wordmark-main"
        style={{ y: mainY, opacity: mainOpacity }}
      >
        {letters.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            className="footer-letter"
            whileHover={{
              y: -22,
              rotate: idx % 2 === 0 ? -5 : 5,
              scale: 1.06,
              color: "var(--color-accent)",
            }}
            transition={{ type: "spring", stiffness: 420, damping: 16 }}
          >
            {char}
          </motion.span>
        ))}
        <motion.span
          className="footer-letter footer-letter-dot"
          whileHover={{ scale: 1.35, y: -28, rotate: 18 }}
          transition={{ type: "spring", stiffness: 460, damping: 14 }}
        >
          .
        </motion.span>
      </motion.div>
    </div>
  );
}

export function FooterLiveClock({ label }: { label: string }) {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="footer-telemetry-item">
      <span className="footer-telemetry-label">{label}</span>
      <span className="footer-telemetry-value">{time} WIB</span>
    </div>
  );
}

export function FooterBackToTopOrb({ label }: { label: string }) {
  return (
    <motion.button
      type="button"
      className="footer-orb-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.25, ease: STUDIO_EASE }}
    >
      <ArrowUp size={18} aria-hidden="true" />
      <span className="footer-orb-label">{label}</span>
    </motion.button>
  );
}
