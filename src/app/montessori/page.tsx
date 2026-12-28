import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { MontessoriGrid } from "@/components/site/montessori-grid";
import { PictureSlot } from "@/components/site/picture-slot";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "Montessori Education" };

export default function MontessoriPage() {
  return (
    <>
      <PageHero eyebrow="Montessori education" title="The method of Dr Maria Montessori" text="Children learn by doing, with materials made for small hands, in a calm and prepared classroom." />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <MontessoriGrid />
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 sm:px-6 md:grid-cols-2">
        <Reveal>
          <PictureSlot label="Montessori classroom" tone="bg-green-100 text-green-900" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-4">
          <h2 className="font-display text-3xl font-bold text-brand-blue">A day in a Montessori class</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">[A short description of a typical day at Little Kingdom, from the school.]</p>
        </Reveal>
      </section>
      <Cta />
    </>
  );
}
