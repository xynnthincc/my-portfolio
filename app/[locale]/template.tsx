"use client";

import { motion } from "motion/react";
import { STUDIO_EASE } from "@/components/motion/studio-motion";

export default function LocaleTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
}
