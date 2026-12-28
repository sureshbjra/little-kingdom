"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { slides } from "@/lib/content";

// The photos from the slider on lkms.in, changing every few seconds.
export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-brand-sky shadow-xl shadow-brand-blue/10">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={s.src}
          src={s.src}
          alt={s.alt}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 size-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
        {slides.map((x, n) => (
          <button
            key={x.src}
            type="button"
            aria-label={`Show photo ${n + 1}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-white" : "w-2 bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}
