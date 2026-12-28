"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { albumYears } from "@/lib/content";
import { cn } from "@/lib/utils";
import { AlbumCard } from "@/components/site/album-card";

// Albums by school year, with a year switch.
export function AlbumGrid() {
  const [year, setYear] = useState(albumYears[0].year);
  const current = albumYears.find((y) => y.year === year) ?? albumYears[0];
  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="School year" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
        {albumYears.map((y) => (
          <button key={y.year} role="tab" type="button" aria-selected={year === y.year} onClick={() => setYear(y.year)} className={cn("relative min-h-12 shrink-0 rounded-full px-5 font-bold transition-colors", year === y.year ? "text-white" : "bg-white text-brand-ink ring-1 ring-brand-ink/10 hover:text-brand-blue")}>
            {year === y.year && <motion.span layoutId="year-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-ink" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            {y.year}
            <span className={cn("ml-2 rounded-full px-2 py-0.5 text-xs", year === y.year ? "bg-white/20" : "bg-paper")}>{y.albums.length}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={year} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {current.albums.map((a, i) => (
            <motion.div key={a.title} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i, 8) * 0.04 }}>
              <AlbumCard album={a} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
