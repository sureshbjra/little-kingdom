"use client";

import { motion, type HTMLMotionProps } from "motion/react";

// Starts a little before the block scrolls into view, so fast scrolling on a
// phone never shows empty space while cards fade in.
export function Reveal({ delay = 0, y = 24, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 160px 0px" }}
      transition={{ duration: 0.45, delay: Math.min(delay, 0.2), ease: [0.22, 1, 0.36, 1] }}
      {...props}
    />
  );
}
