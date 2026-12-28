"use client";

import { motion, type HTMLMotionProps } from "motion/react";

// Starts a little before the block scrolls into view, so fast scrolling on a
// phone never shows empty space while cards fade in.
export function Reveal({ delay = 0, y = 28, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 120px 0px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: Math.min(delay, 0.3) }}
      {...props}
    />
  );
}
