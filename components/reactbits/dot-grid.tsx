"use client";

import { useEffect, useRef } from "react";

export function DotGridCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const spacing = 34;
    const influence = 140;

    function getColors() {
      const styles = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.dataset.theme === "dark";
      const accent = styles.getPropertyValue("--color-accent").trim() || (isDark ? "#FF705B" : "#D94830");
      const base = isDark ? "rgba(241, 240, 234, 0.14)" : "rgba(23, 24, 21, 0.13)";
      return { accent, base };
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) draw();
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const { accent, base } = getColors();

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = offsetX + c * spacing;
          let y = offsetY + r * spacing;
          let radius = 1.15;
          let color = base;

          if (pointer.active && !prefersReduced) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < influence && dist > 0) {
              const t = 1 - dist / influence;
              const pull = t * t * 9;
              x += (dx / dist) * pull;
              y += (dy / dist) * pull;
              radius = 1.15 + t * 2.2;
              if (t > 0.35) {
                color = accent;
                ctx.globalAlpha = Math.min(0.95, 0.25 + t * 0.7);
              } else {
                ctx.globalAlpha = 1;
              }
            } else {
              ctx.globalAlpha = 1;
            }
          } else {
            ctx.globalAlpha = 1;
          }

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      draw();
      rafId = requestAnimationFrame(loop);
    }

    function onMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }

    function onLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    if (parent && !prefersReduced) {
      parent.addEventListener("pointermove", onMove, { passive: true });
      parent.addEventListener("pointerleave", onLeave);
      rafId = requestAnimationFrame(loop);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (parent) {
        parent.removeEventListener("pointermove", onMove);
        parent.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className={`dot-grid-canvas ${className ?? ""}`} aria-hidden="true" />;
}
