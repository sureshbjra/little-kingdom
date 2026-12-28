import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { about, allAlbums, slides, events2016 } from "@/lib/content";
import { HomeHero } from "@/components/site/home-hero";
import { Marquee } from "@/components/site/marquee";
import { ScrollQuote } from "@/components/site/scroll-quote";
import { CountUp } from "@/components/site/count-up";
import { SectionTitle } from "@/components/site/section-title";
import { MontessoriExplorer } from "@/components/site/montessori-explorer";
import { CompareToggle } from "@/components/site/compare-toggle";
import { DayPeek } from "@/components/site/day-peek";
import { PhotoWall } from "@/components/site/photo-wall";
import { EventRail } from "@/components/site/event-rail";
import { Leaders } from "@/components/site/leaders";
import { ParentLetter } from "@/components/site/parent-letter";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

const ribbon = ["Learning by doing", "The absorbent mind", "Sensitive periods", "The hand is the chief teacher", "Montessori nursery", "Standard I to V", "Asaripallam, Nagercoil"];

const facts = [
  { big: <>2½–4</>, label: "years", text: "The age when a child usually starts in a Montessori classroom." },
  { big: <CountUp to={5} />, label: "standards", text: "Primary classes from Standard I to Standard V." },
  { big: <CountUp to={6} />, label: "periods a day", text: "Monday to Friday, from English and Maths to Tamil and Hindi." },
  { big: <CountUp to={allAlbums.length} suffix="+" />, label: "photo albums", text: "Celebrations, Sports Day, Literary Association and more." },
];

const wall = [slides[0], slides[3], slides[1], slides[6], slides[4], { src: events2016[0].photos[0], alt: events2016[0].title }, slides[8]];

export default function Home() {
  return (
    <>
      <HomeHero />

      <div className="-rotate-[1.5deg] bg-brand-sun text-brand-ink shadow-[0_10px_30px_-15px_rgba(22,32,74,0.4)]">
        <Marquee items={ribbon} />
      </div>

      {/* Story: the idea behind the school */}
      <section id="story" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
        <p className="mb-8 font-hand text-2xl text-brand-coral">The idea behind every classroom</p>
        <ScrollQuote text="No human being is educated by another person. He must do it himself or it will never be done." by="Dr. Maria Montessori" />

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <div className="group h-full rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-brand-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                <p className="font-display text-6xl font-medium leading-none text-brand-blue transition group-hover:text-brand-coral">{f.big}</p>
                <p className="mt-2 font-hand text-2xl text-brand-coral">{f.label}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The six ideas, interactive */}
      <section className="relative overflow-hidden rounded-t-[3rem] bg-brand-blue-dark py-20 text-white sm:rounded-t-[4rem] sm:py-28">
        <div aria-hidden="true" className="absolute -right-20 top-20 size-80 rounded-full bg-brand-blue blur-3xl" />
        <div className="relative mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <SectionTitle light eyebrow="The Montessori method" title="Six ideas that shape every day" highlight="every day" text="Tap an idea to read it, or let them play one by one." />
          <MontessoriExplorer />
        </div>
      </section>

      {/* Montessori vs other methods */}
      <section className="bg-paper-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <SectionTitle center eyebrow="Flip the switch" title="How is Montessori different?" highlight="different?" text="Switch between the two to see how a Montessori classroom works compared with other methods." />
          <CompareToggle />
        </div>
      </section>

      {/* A day in class */}
      <section id="day" className="mx-auto max-w-7xl space-y-10 px-4 py-20 sm:px-6 sm:py-28">
        <SectionTitle eyebrow="A day in class" title="What's on today?" highlight="today?" text="Choose a class and a day to see all six periods from the school time table." />
        <DayPeek />
      </section>

      {/* Photos */}
      <section className="mx-auto max-w-7xl space-y-10 px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow="Gallery" title="Moments from our kingdom" highlight="kingdom" text="Tap a photo to see it big, then swipe through." />
          <Link href="/gallery/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-ink px-6 font-bold text-white transition hover:bg-brand-blue">
            Open the gallery <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <PhotoWall photos={wall} layout="bento" />
      </section>

      {/* Events */}
      <section className="overflow-hidden bg-brand-sage py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="News and events" title="Always something to celebrate" highlight="celebrate" text="The newest albums from school life. Swipe to see more." />
            <Link href="/events/" className="inline-flex min-h-12 items-center gap-2 font-bold text-brand-ink underline decoration-brand-mint decoration-[3px] underline-offset-[6px]">
              All events <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <EventRail />
        </div>
      </section>

      {/* People */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <SectionTitle eyebrow="Who leads the school" title="Run with care by the St. John Foundation" highlight="with care" />
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">{about.foundation}.</p>
          </Reveal>
        </div>
        <Leaders />
      </section>

      {/* Parent */}
      <section className="bg-brand-cream px-4 py-24 sm:px-6 sm:py-32">
        <SectionTitle center eyebrow="Parents speak" title="In a parent's own words" highlight="own words" className="mb-16" />
        <ParentLetter />
      </section>

      <Cta />
    </>
  );
}
