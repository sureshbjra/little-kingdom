import type { Metadata } from "next";

import { mariaMontessori, montessori } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "Montessori Education" };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function MontessoriPage() {
  return (
    <>
      <PageHero eyebrow="Montessori education" title="The method of Dr. Maria Montessori" text="Its purpose, how the children learn, its effect, sensitive periods, the right age and how it differs from other methods." />

      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <nav aria-label="Topics" className="flex flex-wrap gap-2">
          {montessori.map((m) => (
            <a key={m.title} href={`#${slug(m.title)}`} className="inline-flex min-h-11 items-center rounded-full bg-brand-sky px-5 text-sm font-semibold text-brand-blue hover:bg-brand-sun">{m.title}</a>
          ))}
        </nav>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        {montessori.map((m, i) => (
          <Reveal key={m.title}>
            <article id={slug(m.title)} className="grid scroll-mt-24 items-start gap-8 md:grid-cols-[0.9fr_1.1fr]">
              <Photo src={m.image} alt={m.title} className={i % 2 ? "md:order-2" : ""} />
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-bold text-brand-blue">{m.title}</h2>
                {m.paragraphs.map((p) => <p key={p.slice(0, 24)} className="leading-relaxed text-muted-foreground">{p}</p>)}
                {m.list && (
                  <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground marker:font-bold marker:text-brand-amber">
                    {m.list.map((l) => <li key={l.slice(0, 24)}>{l}</li>)}
                  </ol>
                )}
                {m.closing && <p className="rounded-2xl bg-brand-cream p-4 leading-relaxed text-brand-ink">{m.closing}</p>}
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="bg-brand-blue">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.6fr_1.4fr]">
          <Photo src={mariaMontessori.portrait} alt="Dr. Maria Montessori" className="aspect-[3/4] bg-white" imgClassName="object-contain" />
          <div className="space-y-3">
            <p className="text-sm font-semibold tracking-[0.12em] text-brand-sun">ABOUT HER</p>
            <h2 className="font-display text-3xl font-bold text-white">Dr. Maria Montessori</h2>
            <p className="text-lg leading-relaxed text-blue-100">{mariaMontessori.text}</p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
