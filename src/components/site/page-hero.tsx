"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { ArchPhoto } from "@/components/site/arch-photo";
import { Squiggle } from "@/components/site/squiggle";

// The same opening for every inner page: where you are, a big title and a photo.
export function PageHero({ eyebrow, title, highlight, text, photo }: { eyebrow: string; title: string; highlight?: string; text?: string; photo?: { src: string; alt: string } }) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : null;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="animate-drift absolute -right-24 top-10 -z-10 size-72 rounded-full bg-brand-sun/25 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 md:grid-cols-[1.25fr_0.75fr] md:pb-20 md:pt-12">
        <div>
          <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Link href="/" className="hover:text-brand-blue">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-coral">{eyebrow}</span>
          </motion.nav>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, type: "spring", stiffness: 100, damping: 18 }} className="mt-5 font-display text-5xl font-medium leading-[1] text-brand-ink sm:text-6xl lg:text-7xl">
            {parts ? (
              <>
                {parts[0]}
                <span className="relative inline-block">
                  <span className="wonk relative z-10 text-brand-blue">{highlight}</span>
                  <Squiggle className="absolute -bottom-1 left-0 h-4 w-full text-brand-sun" />
                </span>
                {parts[1]}
              </>
            ) : (
              title
            )}
          </motion.h1>
          {text && (
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {text}
            </motion.p>
          )}
        </div>
        {photo && (
          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.15, type: "spring", stiffness: 80, damping: 16 }} className="relative mx-auto w-full max-w-sm">
            <div aria-hidden="true" className="arch absolute inset-0 translate-x-4 translate-y-4 bg-brand-sun" />
            <ArchPhoto src={photo.src} alt={photo.alt} priority className="relative aspect-[4/5] max-md:aspect-[5/4]" />
          </motion.div>
        )}
      </div>
    </section>
  );
}
