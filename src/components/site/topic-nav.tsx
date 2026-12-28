"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

// Side list of topics that follows you down the page and marks where you are.
export function TopicNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="Topics" className="no-scrollbar sticky top-[4.5rem] z-30 -mx-4 flex gap-2 overflow-x-auto bg-paper/90 px-4 py-3 backdrop-blur lg:top-28 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      {items.map((it, n) => (
        <a key={it.id} href={`#${it.id}`} aria-current={active === it.id ? "true" : undefined} className={cn("relative flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-bold transition-colors lg:rounded-2xl lg:text-base", active === it.id ? "text-brand-ink" : "text-muted-foreground hover:text-brand-ink")}>
          {active === it.id && <motion.span layoutId="topic-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-sun lg:rounded-2xl" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
          <span className="hidden font-hand text-xl lg:inline">0{n + 1}</span>
          {it.title}
        </a>
      ))}
    </nav>
  );
}
