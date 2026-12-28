"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { gallery } from "@/lib/content";
import { cn } from "@/lib/utils";
import { PictureSlot } from "@/components/site/picture-slot";

const tags = ["All", ...Array.from(new Set(gallery.map((g) => g.tag)))];

export function GalleryGrid({ limit, filters = true }: { limit?: number; filters?: boolean }) {
  const [tag, setTag] = useState("All");
  const items = gallery.filter((g) => tag === "All" || g.tag === tag).slice(0, limit);

  return (
    <div className="space-y-6">
      {filters && (
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                "relative min-h-11 rounded-full px-5 text-sm font-semibold transition",
                tag === t ? "text-white" : "bg-muted text-brand-ink hover:bg-brand-sky",
              )}
            >
              {tag === t && <motion.span layoutId="gallery-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-blue" />}
              {t}
            </button>
          ))}
        </div>
      )}
      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((g) => (
            <motion.div
              key={g.label}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              className="transition hover:-translate-y-1"
            >
              <PictureSlot label={g.label} tone={g.tone} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
