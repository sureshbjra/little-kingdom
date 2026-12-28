import { CalendarDays } from "lucide-react";

import { events } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

export function EventsList({ limit }: { limit?: number }) {
  const list = limit ? events.slice(0, limit) : events;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {list.map((e, i) => (
        <Reveal key={`${e.title}-${i}`} delay={i * 0.05}>
          <article className="flex h-full gap-4 rounded-3xl border border-border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-cream text-brand-amber">
              <CalendarDays className="size-5" aria-hidden="true" />
              <span className="mt-1 text-xs font-bold">{e.date}</span>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-brand-blue">{e.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{e.text}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
