"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

import { cn } from "@/lib/utils";

// A photo in a castle-window arch that drifts gently as you scroll.
export function ArchPhoto({ src, alt, className, priority = false, parallax = true }: { src: string; alt: string; className?: string; priority?: boolean; parallax?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-8%", "8%"] : ["0%", "0%"]);
  return (
    <div ref={ref} className={cn("arch relative overflow-hidden bg-brand-sky shadow-[0_30px_60px_-30px_rgba(22,32,74,0.45)]", className)}>
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="size-full object-cover" />
      </motion.div>
    </div>
  );
}
