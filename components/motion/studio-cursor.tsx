"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "interactive" | "view" | "text";

export function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Outer reticle lags smoothly with tuned spring physics
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-studio-cursor", active);
    };

    updateCapability();
    finePointer.addEventListener("change", updateCapability);
    reducedMotion.addEventListener("change", updateCapability);

    return () => {
      finePointer.removeEventListener("change", updateCapability);
      reducedMotion.removeEventListener("change", updateCapability);
      document.documentElement.classList.remove("has-studio-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        return "text";
      }
      if (
        target.closest(
          ".flowing-item-link, .project-card, [data-cursor='view']"
        )
      ) {
        return "view";
      }
      if (
        target.closest(
          "a, button, [role='button'], [role='tab'], label, .stack-panel-item, .stack-tree-btn"
        )
      ) {
        return "interactive";
      }
      return "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      setMode(resolveMode(e.target));
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isView = mode === "view";
  const isInteractive = mode === "interactive";
  const isText = mode === "text";

  return (
    <>
      {/* Trailing editorial reticle / morphing ring */}
      <motion.div
        className={`studio-cursor-ring is-${mode} ${pressed ? "is-pressed" : ""}`}
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isView ? 74 : isInteractive ? 46 : isText ? 4 : 32,
          height: isView ? 32 : isInteractive ? 46 : isText ? 26 : 32,
          borderRadius: isView ? 999 : isText ? 999 : 999,
          scale: pressed ? 0.86 : 1,
        }}
        transition={{
          width: { type: "spring", stiffness: 420, damping: 30 },
          height: { type: "spring", stiffness: 420, damping: 30 },
          scale: { type: "spring", stiffness: 520, damping: 26 },
          opacity: { duration: 0.18 },
        }}
      >
        {mode === "default" ? (
          <>
            <span className="cursor-tick t" />
            <span className="cursor-tick r" />
            <span className="cursor-tick b" />
            <span className="cursor-tick l" />
          </>
        ) : null}

        <motion.span
          className="cursor-view-label"
          animate={{ opacity: isView ? 1 : 0, scale: isView ? 1 : 0.7 }}
          transition={{ duration: 0.16 }}
        >
          VIEW ↗
        </motion.span>
      </motion.div>

      {/* Instant precision center dot */}
      <motion.div
        className="studio-cursor-dot"
        aria-hidden="true"
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: visible && !isView && !isText ? 1 : 0,
          scale: pressed ? 1.5 : isInteractive ? 0.55 : 1,
        }}
        transition={{
          scale: { type: "spring", stiffness: 500, damping: 28 },
          opacity: { duration: 0.12 },
        }}
      />
    </>
  );
}
