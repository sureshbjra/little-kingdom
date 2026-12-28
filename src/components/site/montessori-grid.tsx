import { Baby, Clock, Hand, Shuffle, Sparkles, Sprout } from "lucide-react";

import { montessori } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

const icons = { Baby, Clock, Hand, Shuffle, Sparkles, Sprout };

export function MontessoriGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {montessori.map((m, i) => {
        const Icon = icons[m.icon];
        return (
          <Reveal key={m.title} delay={i * 0.05}>
            <div
              className={
                dark
                  ? "group h-full rounded-3xl border border-white/15 bg-white/10 p-6 transition hover:-translate-y-1 hover:bg-white/15"
                  : "group h-full rounded-3xl border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              }
            >
              <span className={`grid size-12 place-items-center rounded-2xl transition group-hover:rotate-6 ${dark ? "bg-brand-sun text-brand-blue" : "bg-brand-sky text-brand-blue"}`}>
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className={`mt-4 font-display text-xl font-bold ${dark ? "text-brand-sun" : "text-brand-blue"}`}>{m.title}</h3>
              <p className={`mt-2 leading-relaxed ${dark ? "text-blue-100" : "text-muted-foreground"}`}>{m.summary}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
