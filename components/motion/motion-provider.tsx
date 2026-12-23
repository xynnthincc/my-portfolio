"use client";

import { MotionConfig } from "motion/react";
import { StudioCursor } from "@/components/motion/studio-cursor";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StudioCursor />
      {children}
    </MotionConfig>
  );
}
