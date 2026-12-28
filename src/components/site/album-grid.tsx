"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Images } from "lucide-react";

import { albumYears } from "@/lib/content";
import { cn } from "@/lib/utils";

export function AlbumGrid() {
  const [year, setYear] = useState(albumYears[0].year);
  const current = albumYears.find((y) => y.year === year) ?? albumYears[0];

  return (
    <div className="space-y-6">
      <div role="group" aria-label="Choose a school year" className="flex flex-wrap gap-2">
        {albumYears.map((y) => (
          <button
            key={y.year}
            type="button"
            aria-pressed={year === y.year}
            onClick={() => setYear(y.year)}
            className={cn("relative min-h-11 rounded-full px-5 text-sm font-semibold transition", year === y.year ? "text-white" : "bg-muted text-brand-ink hover:bg-brand-sky")}
          >
            {year === y.year && <motion.span layoutId="year-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-blue" />}
            {y.year}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {current.albums.map((a) => {
          const card = (
            <figure className="group h-full overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              {a.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.cover} alt="" loading="lazy" className="aspect-square w-full bg-brand-sky object-cover" />
              ) : (
                <div className="grid aspect-square w-full place-items-center bg-brand-sky text-brand-blue">
                  <Images className="size-9 opacity-60" aria-hidden="true" />
                </div>
              )}
              <figcaption className="space-y-1 p-3">
                <p className="font-display text-base font-bold leading-snug text-brand-blue">{a.title}</p>
                {a.href && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                    View album <ExternalLink className="size-3" aria-hidden="true" />
                  </span>
                )}
              </figcaption>
            </figure>
          );
          return (
            <div key={a.title}>
              {a.href ? <a href={a.href} target="_blank" rel="noopener noreferrer" className="block h-full">{card}</a> : card}
            </div>
          );
        })}
      </div>
    </div>
  );
}
