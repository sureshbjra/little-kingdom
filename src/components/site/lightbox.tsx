"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Pic = { src: string; alt: string };

const subscribe = () => () => {};

// Full-screen photo viewer: swipe, arrow keys or buttons to move, Esc to close.
export function Lightbox({ photos, index, onClose, onIndex }: { photos: Pic[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [dir, setDir] = useState(0);
  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setDir(d);
      onIndex((index + d + photos.length) % photos.length);
    },
    [index, onIndex, photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, go, onClose]);

  if (!mounted) return null;
  const pic = index === null ? null : photos[index];

  return createPortal(
    <AnimatePresence>
      {pic && index !== null && (
        <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex flex-col bg-brand-blue-dark/95 backdrop-blur-md" onClick={onClose}>
          <div className="flex items-center justify-between p-4 text-white/80" onClick={(e) => e.stopPropagation()}>
            <span className="font-hand text-2xl">{index + 1} / {photos.length}</span>
            <button type="button" autoFocus onClick={onClose} aria-label="Close photo" className="grid size-12 place-items-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20">
              <X className="size-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.img
                key={pic.src}
                src={pic.src}
                alt={pic.alt}
                custom={dir}
                variants={{ enter: (d: number) => ({ x: d * 120, opacity: 0, scale: 0.96 }), center: { x: 0, opacity: 1, scale: 1 }, exit: (d: number) => ({ x: d * -120, opacity: 0, scale: 0.96 }) }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                className="max-h-[78dvh] max-w-full cursor-grab touch-pan-y select-none rounded-2xl object-contain shadow-2xl active:cursor-grabbing"
                draggable={false}
              />
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
              <ChevronRight className="size-6" />
            </button>
          </div>
          <p className="px-6 pb-8 pt-4 text-center text-white/80" onClick={(e) => e.stopPropagation()}>
            {pic.alt}
            <span className="mt-1 block text-xs text-white/50 sm:hidden">Swipe left or right for more</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
