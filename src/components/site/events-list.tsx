import { CalendarDays, ExternalLink } from "lucide-react";

import { albumYears } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

// The newest albums on lkms.in, shown as events.
const latest = albumYears.flatMap((y) => y.albums.map((a) => ({ ...a, year: y.year })));

export function EventsList({ limit }: { limit?: number }) {
  const list = limit ? latest.slice(0, limit) : latest;
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {list.map((e, i) => {
        const body = (
          <article className="flex h-full items-center gap-4 rounded-3xl border border-border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            {e.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={e.cover} alt="" loading="lazy" className="size-20 shrink-0 rounded-2xl bg-brand-sky object-cover" />
            ) : (
              <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand-cream text-brand-amber">
                <CalendarDays className="size-7" aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.12em] text-brand-amber">{e.year}</p>
              <h3 className="font-display text-lg font-bold leading-snug text-brand-blue">{e.title}</h3>
              {e.href && (
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
                  View photos <ExternalLink className="size-3.5" aria-hidden="true" />
                </span>
              )}
            </div>
          </article>
        );
        return (
          <Reveal key={`${e.title}-${i}`} delay={Math.min(i, 6) * 0.04}>
            {e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="block h-full">{body}</a> : body}
          </Reveal>
        );
      })}
    </div>
  );
}
