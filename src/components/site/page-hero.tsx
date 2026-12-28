"use client";

import { motion } from "motion/react";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-cream">
      <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-brand-sun/30" />
      <div aria-hidden="true" className="absolute -bottom-20 left-10 size-48 rounded-full bg-brand-sky" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-semibold tracking-[0.12em] text-brand-amber">
          {eyebrow.toUpperCase()}
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight text-brand-blue sm:text-5xl">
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
