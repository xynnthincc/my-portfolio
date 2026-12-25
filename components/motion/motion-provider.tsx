"use client";

import { MotionConfig } from "motion/react";
import { LenisProvider } from "@/components/motion/lenis-provider";
import { StudioCursor } from "@/components/motion/studio-cursor";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider />
      <StudioCursor />
      {children}
    </MotionConfig>
  );
}
