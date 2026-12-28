"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Expand } from "lucide-react";

import { cn } from "@/lib/utils";
import { Lightbox, type Pic } from "@/components/site/lightbox";

const bento = ["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2", "", ""];

// Photos in a mosaic. Tap any photo to open it full screen.
export function PhotoWall({ photos, layout = "masonry" }: { photos: Pic[]; layout?: "masonry" | "bento" | "grid" }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div
        className={cn(
          layout === "masonry" && "columns-2 gap-3 sm:gap-4 md:columns-3",
          layout === "bento" && "grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-4",
          layout === "grid" && "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",
        )}
      >
        {photos.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 24, rotate: i % 2 ? 1.5 : -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px 80px 0px" }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: Math.min(i, 6) * 0.05 }}
            className={cn(
              "group relative block w-full overflow-hidden rounded-[1.4rem] bg-brand-sky text-left shadow-sm ring-1 ring-brand-ink/5 focus-visible:outline-4 focus-visible:outline-brand-sun",
              layout === "masonry" && "mb-3 break-inside-avoid sm:mb-4",
              layout === "bento" && (bento[i % bento.length] || ""),
              layout === "grid" && "aspect-[4/3]",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading="lazy" className={cn("w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]", layout === "masonry" ? "h-auto" : "h-full")} />
            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="flex items-center gap-2 text-sm font-semibold text-white"><Expand className="size-4" aria-hidden="true" />{p.alt}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
