"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getGsap } from "@/lib/motion/gsap";

export function LenisProvider() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const { gsap, ScrollTrigger } = getGsap();

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis", "lenis-smooth");

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const handleMotionChange = () => {
      if (mq.matches) {
        gsap.ticker.remove(update);
        lenis.destroy();
        lenisRef.current = null;
        document.documentElement.classList.remove("lenis", "lenis-smooth");
      }
    };

    mq.addEventListener("change", handleMotionChange);

    return () => {
      mq.removeEventListener("change", handleMotionChange);
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target instanceof HTMLElement) {
        lenisRef.current.scrollTo(target, { offset: -88 });
        return;
      }
    }
    lenisRef.current.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
