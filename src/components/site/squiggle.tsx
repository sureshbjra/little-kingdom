"use client";

import { motion } from "motion/react";

// A hand-drawn underline that draws itself when it scrolls into view.
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <motion.path
        d="M2 8 C 30 2, 50 2, 70 7 S 110 12, 130 6 S 175 2, 198 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: "easeInOut" }}
      />
    </svg>
  );
}
