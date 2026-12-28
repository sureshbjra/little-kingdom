"use client";

import { motion } from "motion/react";

import { Shapes } from "@/components/site/shapes";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-cream via-white to-brand-sky">
      <Shapes />
      <div aria-hidden="true" className="animate-drift absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-brand-sun/30 blur-[2px]" />
      <div aria-hidden="true" className="animate-float-slow absolute -bottom-20 left-10 -z-10 size-48 rounded-full bg-brand-coral/15" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold tracking-[0.14em] text-brand-coral shadow-sm">
          {eyebrow.toUpperCase()}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, type: "spring", stiffness: 110, damping: 18 }} className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-brand-blue sm:text-5xl">
          {title}
        </motion.h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
