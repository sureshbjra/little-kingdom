import type { Metadata } from "next";
import { Award, BookOpen, Landmark } from "lucide-react";

import { site } from "@/lib/site";
import { about, slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { Photo } from "@/components/site/photo";
import { Reveal } from "@/components/site/reveal";
import { SectionTitle } from "@/components/site/section-title";
import { ParentsSpeak } from "@/components/site/parents-speak";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "About Us" };

const people = [
  { icon: BookOpen, role: "Correspondent", name: "Dr. J. John Ohilvi", degrees: "M.Com., LLB., FCS, Phd.", text: about.correspondent },
  { icon: Award, role: "Principal", name: "Dr. J. R. Jaya Mary", degrees: "MSW., DME., Phd.", text: about.principal, photo: about.principalPhoto },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A caring Montessori school in Nagercoil" text={`${site.fullName}, West of Medical College, Asaripallam.`} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <Reveal className="space-y-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-sun text-brand-blue"><Landmark className="size-6" aria-hidden="true" /></span>
          <h2 className="font-display text-3xl font-bold text-brand-blue">St. John Foundation</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{about.foundation}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Photo src={slides[2].src} alt={slides[2].alt} />
        </Reveal>
      </section>

      <section className="bg-brand-sky">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-brand-blue">Who runs the school</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {people.map((p, i) => (
              <Reveal key={p.role} delay={i * 0.06}>
                <article className="flex h-full flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm sm:flex-row">
                  {p.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.photo} alt={p.name} loading="lazy" className="h-40 w-32 shrink-0 rounded-2xl bg-brand-sky object-cover" />
                  ) : (
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-sun text-brand-blue"><p.icon className="size-7" aria-hidden="true" /></span>
                  )}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-[0.12em] text-brand-amber">{p.role.toUpperCase()}</p>
                    <h3 className="font-display text-2xl font-bold leading-tight text-brand-blue">{p.name}</h3>
                    <p className="text-sm font-medium text-brand-ink">{p.degrees}</p>
                    <p className="leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="Parents speak" title="What a parent says" />
        <ParentsSpeak />
      </section>

      <Cta />
    </>
  );
}
