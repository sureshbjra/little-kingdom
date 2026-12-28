import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { mariaMontessori, montessori } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { ArchPhoto } from "@/components/site/arch-photo";
import { Reveal } from "@/components/site/reveal";
import { SectionTitle } from "@/components/site/section-title";
import { TopicNav } from "@/components/site/topic-nav";
import { CompareToggle } from "@/components/site/compare-toggle";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "Montessori Education", description: "The Montessori method at Little Kingdom, Nagercoil: purpose, how children learn, sensitive periods, the right age to join and how it differs from other methods.", path: "/montessori/" });

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function MontessoriPage() {
  const topics = montessori.map((m) => ({ id: slug(m.title), title: m.title }));
  return (
    <>
      <PageHero eyebrow="Montessori" title="The method of Dr. Maria Montessori" highlight="Maria Montessori" text="Its purpose, how the children learn, its effect, sensitive periods, the right age and how it differs from other methods." photo={{ src: montessori[1].image, alt: montessori[1].title }} />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-[17rem_1fr]">
        <aside><TopicNav items={topics} /></aside>
        <div className="space-y-24 pt-4">
          {montessori.map((m, i) => (
            <article key={m.title} id={slug(m.title)} className="grid items-start gap-8 md:grid-cols-[0.75fr_1.25fr]">
              <Reveal className={i % 2 ? "md:order-2" : ""}>
                <ArchPhoto src={m.image} alt={m.title} className="mx-auto aspect-[4/5] w-full max-w-xs" />
              </Reveal>
              <Reveal className="space-y-5">
                <p className="font-hand text-2xl text-brand-coral">Idea {i + 1}</p>
                <h2 className="font-display text-4xl font-medium leading-tight text-brand-ink">{m.title}</h2>
                <p className="border-l-4 border-brand-sun pl-4 font-display text-xl leading-snug text-brand-blue">{m.summary}</p>
                {m.paragraphs.map((p) => <p key={p.slice(0, 24)} className="text-[17px] leading-relaxed text-muted-foreground">{p}</p>)}
                {m.list && (
                  <ol className="space-y-3">
                    {m.list.map((l, n) => (
                      <li key={l.slice(0, 24)} className="flex gap-3 rounded-2xl bg-white p-4 text-[16px] leading-relaxed text-brand-ink shadow-sm ring-1 ring-brand-ink/5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-sun font-bold">{n + 1}</span>
                        {l}
                      </li>
                    ))}
                  </ol>
                )}
                {m.closing && <p className="rounded-3xl bg-brand-cream p-6 text-[17px] leading-relaxed text-brand-ink">{m.closing}</p>}
              </Reveal>
            </article>
          ))}
        </div>
      </div>

      <section className="bg-paper-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <SectionTitle center eyebrow="Flip the switch" title="Montessori or other methods?" highlight="Montessori" />
          <CompareToggle />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-brand-blue-dark p-8 text-white sm:p-14 md:grid-cols-[0.6fr_1.4fr]">
          <div className="arch mx-auto aspect-[3/4] w-full max-w-60 overflow-hidden bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mariaMontessori.portrait} alt="Dr. Maria Montessori" loading="lazy" className="size-full object-contain" />
          </div>
          <div className="space-y-4">
            <p className="font-hand text-3xl text-brand-sun">About her</p>
            <h2 className="font-display text-5xl font-medium">Dr. Maria Montessori</h2>
            <p className="text-lg leading-relaxed text-white/75">{mariaMontessori.text}</p>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
