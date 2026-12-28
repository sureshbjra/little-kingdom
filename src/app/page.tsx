import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, Heart, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { HomeHero } from "@/components/site/home-hero";
import { SectionTitle } from "@/components/site/section-title";
import { MontessoriGrid } from "@/components/site/montessori-grid";
import { EventsList } from "@/components/site/events-list";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { ParentsSpeak } from "@/components/site/parents-speak";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

const highlights = [
  { icon: GraduationCap, title: "Nursery & Primary", text: "Montessori nursery and Standard I to V." },
  { icon: Heart, title: "St. John Foundation", text: "A school run by a caring trust." },
  { icon: Clock, title: "Mon–Sat", text: "Mon–Fri 9:30 am – 4:30 pm, Sat 9:30 am – 1 pm." },
  { icon: Phone, title: site.phone, text: "Call the office for admission help." },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.05}>
              <div className="h-full rounded-3xl bg-brand-sky p-5">
                <h.icon className="size-7 text-brand-blue" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-brand-blue">{h.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brand-blue">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
          <SectionTitle light eyebrow="The Montessori way" title="Learning by doing, not by memorising" text="Inspired by Dr Maria Montessori, children learn with their hands, at their own pace." />
          <MontessoriGrid dark />
          <Link href="/montessori/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-sun px-6 font-semibold text-brand-ink">
            Read about our method <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="News & events" title="What's happening at school" text="The latest celebrations and programmes, with photos on the school's albums." />
          <Link href="/events/" className="inline-flex items-center gap-1 font-semibold text-brand-blue">All events <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <EventsList limit={4} />
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 pb-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Gallery" title="Moments from our kingdom" />
          <Link href="/gallery/" className="inline-flex items-center gap-1 font-semibold text-brand-blue">See all photos <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <GalleryGrid limit={6} />
      </section>

      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Parents speak" title="What a parent says" />
          <ParentsSpeak />
        </div>
      </section>

      <Cta />
    </>
  );
}
