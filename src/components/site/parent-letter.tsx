"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { parents } from "@/lib/content";

// The parent's letter from lkms.in. Opens fully when you tap Read the full letter.
export function ParentLetter() {
  const p = parents[0];
  const [open, setOpen] = useState(false);
  const sentences = p.quote.split(/(?<=\.)\s+/);
  const short = sentences.slice(0, 2).join(" ");
  const rest = sentences.slice(2).join(" ");
  return (
    <motion.figure initial={{ opacity: 0, y: 30, rotate: -1.5 }} whileInView={{ opacity: 1, y: 0, rotate: -0.6 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 90, damping: 16 }} className="relative mx-auto max-w-3xl rounded-[2rem] bg-white p-7 shadow-[0_30px_60px_-30px_rgba(22,32,74,0.35)] ring-1 ring-brand-ink/5 sm:p-12">
      <span aria-hidden="true" className="absolute -top-8 left-6 font-display text-[7rem] leading-none text-brand-sun sm:left-10">&ldquo;</span>
      <span aria-hidden="true" className="absolute -right-3 -top-3 rotate-6 rounded-lg bg-brand-coral/90 px-3 py-1 font-hand text-xl text-white shadow">from a parent</span>
      <blockquote className="relative font-display text-xl font-normal leading-relaxed text-brand-ink sm:text-2xl">
        <p>
          {short}{" "}
          <AnimatePresence initial={false}>
            {open && (
              <motion.span key="rest" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-brand-ink/80">
                {rest}
              </motion.span>
            )}
          </AnimatePresence>
        </p>
      </blockquote>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-5 min-h-11 font-bold text-brand-blue underline decoration-brand-sun decoration-[3px] underline-offset-4">
        {open ? "Show less" : "Read the full letter"}
      </button>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-dashed border-border pt-6">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-blue font-display text-lg font-semibold text-white">RC</span>
        <span>
          <span className="block font-display text-lg font-semibold text-brand-ink">{p.name}</span>
          <span className="block text-sm text-muted-foreground">{p.role}</span>
        </span>
      </figcaption>
    </motion.figure>
  );
}
