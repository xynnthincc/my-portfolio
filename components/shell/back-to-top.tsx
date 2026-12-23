"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="footer-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span>{label}</span>
      <ArrowUp size={13} aria-hidden="true" />
    </button>
  );
}
