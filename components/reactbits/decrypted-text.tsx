"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-✦";

export function DecryptedText({
  text,
  className,
  speed = 28,
  animateOnMount = true,
}: {
  text: string;
  className?: string;
  speed?: number;
  animateOnMount?: boolean;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    if (timerRef.current) window.clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "/" || char === "," || char === "·") return char;
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration += 0.65;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  }, [text, speed]);

  useEffect(() => {
    if (animateOnMount) {
      const id = window.setTimeout(runScramble, 120);
      return () => {
        window.clearTimeout(id);
        if (timerRef.current) window.clearInterval(timerRef.current);
      };
    }
    return undefined;
  }, [animateOnMount, runScramble]);

  return (
    <span className={className} onMouseEnter={runScramble}>
      {display}
    </span>
  );
}
