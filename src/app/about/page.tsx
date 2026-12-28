import type { Metadata } from "next";
import { Award, BookOpen, Landmark } from "lucide-react";

import { site } from "@/lib/site";
import { PageHero } from "@/components/site/page-hero";
import { PictureSlot } from "@/components/site/picture-slot";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "About Us" };

const people = [
  {
    icon: Landmark,
    role: "Trust",
    name: "St. John Foundation",
    text: "The school is managed and controlled by St. John Foundation, a charitable trust registered under the Trust Act.",
  },
  {
    icon: BookOpen,
    role: "Correspondent",
    name: "Dr. J. John Ohilvi",
    degrees: "M.Com., LLB., FCS, PhD",
    text: "A Secretarial Auditor by profession, he has made many studies and research in basic children's education.",
  },
  {
    icon: Award,
    role: "Principal",
    name: "Dr. J. R. Jaya Mary",
    degrees: "MSW., DME., PhD",
    text: "She has completed her Doctorate in child education.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A caring Montessori school in Nagercoil" text={`${site.fullName}, West of Medical College, Asaripallam.`} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
        <Reveal className="space-y-4">
          <h2 className="font-display text-3xl font-bold text-brand-blue">Our story</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">[A short paragraph about when the school started, its history and values, from the school.]</p>
          <p className="text-lg leading-relaxed text-muted-foreground">[Vision and mission, from the school.]</p>
        </Reveal>
        <Reveal delay={0.1}>
          <PictureSlot label="School building" />
        </Reveal>
      </section>

      <section className="bg-brand-sky">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-brand-blue">Who runs the school</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {people.map((p, i) => (
              <Reveal key={p.role} delay={i * 0.06}>
                <article className="flex h-full flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-sun text-brand-blue">
                    <p.icon className="size-6" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold tracking-[0.12em] text-brand-amber">{p.role.toUpperCase()}</p>
                  <h3 className="font-display text-2xl font-bold leading-tight text-brand-blue">{p.name}</h3>
                  {p.degrees && <p className="text-sm font-medium text-brand-ink">{p.degrees}</p>}
                  <p className="leading-relaxed text-muted-foreground">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
