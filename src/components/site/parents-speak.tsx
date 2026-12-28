import { Quote } from "lucide-react";

import { parents } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

export function ParentsSpeak() {
  return (
    <div className="grid gap-4">
      {parents.map((p) => (
        <Reveal key={p.name}>
          <figure className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <Quote className="size-9 text-brand-sun" aria-hidden="true" />
            <blockquote className="text-lg leading-relaxed text-brand-ink">{p.quote}</blockquote>
            <figcaption>
              <p className="font-display text-lg font-bold text-brand-blue">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.role}</p>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
