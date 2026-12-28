import { Quote } from "lucide-react";

import { parents } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

export function ParentsSpeak() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {parents.map((p, i) => (
        <Reveal key={i} delay={i * 0.06}>
          <figure className="flex h-full flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
            <Quote className="size-8 text-brand-sun" aria-hidden="true" />
            <blockquote className="flex-1 leading-relaxed text-brand-ink">{p.quote}</blockquote>
            <figcaption className="text-sm font-semibold text-brand-blue">{p.name}, parent of {p.child}</figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
