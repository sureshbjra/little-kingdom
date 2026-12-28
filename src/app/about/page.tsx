import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";
import { Landmark } from "lucide-react";

import { site } from "@/lib/site";
import { about, slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { ArchPhoto } from "@/components/site/arch-photo";
import { Reveal } from "@/components/site/reveal";
import { SectionTitle } from "@/components/site/section-title";
import { Leaders } from "@/components/site/leaders";
import { ParentLetter } from "@/components/site/parent-letter";
import { ScrollQuote } from "@/components/site/scroll-quote";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "About Us", description: "About Little Kingdom Montessori School, Asaripallam, Nagercoil: run by the St. John Foundation trust, with principal Dr. J. R. Jaya Mary and correspondent Dr. J. John Ohilvi.", path: "/about/" });

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A caring Montessori school in Nagercoil" highlight="caring" text={`${site.fullName}, West of Medical College, Asaripallam.`} photo={slides[2]} />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-24">
        <Reveal>
          <ArchPhoto src={slides[5].src} alt={slides[5].alt} className="mx-auto aspect-[4/5] w-full max-w-sm" />
        </Reveal>
        <Reveal className="space-y-6">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-sun text-brand-ink"><Landmark className="size-7" aria-hidden="true" /></span>
          <SectionTitle eyebrow="Our trust" title="St. John Foundation" />
          <p className="text-xl leading-relaxed text-muted-foreground">{about.foundation}.</p>
        </Reveal>
      </section>

      <section className="bg-paper-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <SectionTitle eyebrow="Who leads the school" title="Our correspondent and principal" highlight="principal" />
          <Leaders />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
        <ScrollQuote text="The goal is not to fill the child with facts, but to cultivate his own natural desire to learn." by="From our Montessori page" />
      </section>

      <section className="bg-brand-cream px-4 py-24 sm:px-6">
        <SectionTitle center eyebrow="Parents speak" title="In a parent's own words" highlight="own words" className="mb-16" />
        <ParentLetter />
      </section>

      <Cta />
    </>
  );
}
