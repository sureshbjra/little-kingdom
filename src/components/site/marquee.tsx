import { Crown } from "lucide-react";

import { cn } from "@/lib/utils";

// A slowly scrolling ribbon of words. Pauses when you hover it.
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("pause-on-hover relative overflow-hidden py-4", className)} aria-label={items.join(", ")}>
      <div className="animate-marquee flex w-max items-center gap-8" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-2xl font-medium sm:text-3xl">
            {t}
            <Crown className="size-5 shrink-0 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}
