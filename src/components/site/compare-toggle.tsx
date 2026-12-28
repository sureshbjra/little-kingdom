"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus } from "lucide-react";

import { compare } from "@/lib/content";
import { cn } from "@/lib/utils";

// Flip between the Montessori way and other methods, point by point.
export function CompareToggle() {
  const [side, setSide] = useState<"montessori" | "other">("montessori");
  const isM = side === "montessori";
  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Compare methods" className="relative mx-auto grid w-full max-w-md grid-cols-2 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-brand-ink/10">
        {(["montessori", "other"] as const).map((s) => (
          <button key={s} role="tab" type="button" aria-selected={side === s} onClick={() => setSide(s)} className={cn("relative z-10 min-h-12 rounded-full text-[15px] font-bold transition-colors", side === s ? "text-white" : "text-brand-ink/70")}>
            {side === s && <motion.span layoutId="cmp-pill" className={cn("absolute inset-0 -z-10 rounded-full", s === "montessori" ? "bg-brand-mint" : "bg-brand-ink/70")} transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />}
            {s === "montessori" ? "Montessori way" : "Other methods"}
          </button>
        ))}
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {compare.map((c, n) => (
          <motion.li key={n} layout className={cn("flex gap-4 rounded-3xl p-5 transition-colors duration-500", isM ? "bg-white shadow-sm ring-1 ring-brand-mint/20" : "bg-white/50 ring-1 ring-brand-ink/5")}>
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500", isM ? "bg-brand-sage text-brand-mint" : "bg-brand-ink/10 text-brand-ink/50")}>
              {isM ? <Check className="size-5" aria-hidden="true" /> : <Minus className="size-5" aria-hidden="true" />}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={side} initial={{ opacity: 0, rotateX: -70 }} animate={{ opacity: 1, rotateX: 0 }} exit={{ opacity: 0, rotateX: 70 }} transition={{ duration: 0.3, delay: n * 0.04 }} className={cn("leading-relaxed", isM ? "text-brand-ink" : "text-muted-foreground")}>
                {isM ? c.montessori : c.other}
              </motion.p>
            </AnimatePresence>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
