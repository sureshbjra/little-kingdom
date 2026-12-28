"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Baby, Clock, Hand, Shuffle, Sparkles, Sprout } from "lucide-react";

import { montessori } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = { Sprout, Hand, Sparkles, Clock, Baby, Shuffle };
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");
const SECONDS = 7;

// The six ideas of the method. Plays on its own until you tap one.
export function MontessoriExplorer() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % montessori.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [i, auto]);

  const pick = (n: number) => {
    setAuto(false);
    setI((n + montessori.length) % montessori.length);
  };
  const m = montessori[i];
  const Icon = icons[m.icon];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
      <ol className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {montessori.map((t, n) => {
          const TIcon = icons[t.icon];
          const on = n === i;
          return (
            <li key={t.title} className="snap-start">
              <button
                type="button"
                onClick={() => pick(n)}
                aria-pressed={on}
                className={cn("group relative flex w-max items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-left transition lg:w-full lg:py-4", on ? "bg-white text-brand-ink" : "bg-white/10 text-white hover:bg-white/15")}
              >
                <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl transition", on ? "bg-brand-sun text-brand-ink" : "bg-white/10 text-brand-sun")}>
                  <TIcon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-medium lg:text-xl">{t.title}</span>
                <span className={cn("ml-auto hidden font-hand text-2xl lg:block", on ? "text-brand-coral" : "text-white/40")}>0{n + 1}</span>
                {on && auto && (
                  <motion.span key={`bar-${i}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SECONDS, ease: "linear" }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-brand-sun" />
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative min-h-[34rem] sm:min-h-[30rem]">
        <AnimatePresence mode="wait">
          <motion.article
            key={m.title}
            initial={{ opacity: 0, y: 30, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -20, rotate: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) pick(i + 1);
              else if (info.offset.x > 70) pick(i - 1);
            }}
            className="overflow-hidden rounded-[2rem] bg-paper text-brand-ink shadow-2xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-brand-sky">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.image} alt={m.title} draggable={false} className="animate-kenburns size-full object-cover" />
              <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-paper/90 px-3 py-1.5 text-sm font-bold backdrop-blur">
                <Icon className="size-4 text-brand-coral" aria-hidden="true" /> Idea {i + 1} of {montessori.length}
              </span>
            </div>
            <div className="space-y-4 p-6 sm:p-8">
              <h3 className="font-display text-3xl font-medium">{m.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{m.summary}</p>
              <Link href={`/montessori/#${slug(m.title)}`} className="inline-flex items-center gap-1.5 font-bold text-brand-blue underline decoration-brand-sun decoration-[3px] underline-offset-4 hover:decoration-brand-coral">
                Read the full idea <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
        <p className="mt-3 text-center text-sm text-white/60 lg:hidden">Swipe the card or tap an idea above</p>
      </div>
    </div>
  );
}
