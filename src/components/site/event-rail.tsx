"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { allAlbums } from "@/lib/content";
import { AlbumCard } from "@/components/site/album-card";

// The newest albums in a row you can swipe, or move with the arrows.
export function EventRail({ limit = 10 }: { limit?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <div className="relative">
      <div className="mb-5 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => move(-1)} aria-label="Earlier events" className="grid size-12 place-items-center rounded-full bg-white text-brand-ink shadow-sm ring-1 ring-brand-ink/10 transition hover:bg-brand-ink hover:text-white"><ChevronLeft className="size-5" /></button>
        <button type="button" onClick={() => move(1)} aria-label="More events" className="grid size-12 place-items-center rounded-full bg-white text-brand-ink shadow-sm ring-1 ring-brand-ink/10 transition hover:bg-brand-ink hover:text-white"><ChevronRight className="size-5" /></button>
      </div>
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
        {allAlbums.slice(0, limit).map((a, i) => (
          <motion.div key={a.title} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(i, 5) * 0.06, type: "spring", stiffness: 120, damping: 18 }} className="w-[72%] shrink-0 snap-start sm:w-[17rem]">
            <AlbumCard album={a} year={a.year} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
