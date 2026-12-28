import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { albumYears, events2016, slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { AlbumCard } from "@/components/site/album-card";
import { PhotoWall } from "@/components/site/photo-wall";
import { Reveal } from "@/components/site/reveal";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "Events", description: "Events and celebrations at Little Kingdom Montessori School, Nagercoil: Annual Day, Sports Day, Onam, Christmas, Literary Association and more.", path: "/events/" });

const annual = albumYears.flatMap((y) => y.albums).find((a) => a.video);

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="Always something to celebrate" highlight="celebrate" text="Every celebration and programme from the school's photo albums, newest first." photo={slides[1]} />

      {annual?.video && (
        <section id="video" className="mx-auto max-w-7xl space-y-8 px-4 pb-16 sm:px-6">
          <SectionTitle eyebrow="Watch" title={annual.title} />
          <Reveal>
            <div className="relative rounded-[2rem] bg-brand-ink p-2 shadow-2xl sm:p-3">
              <div className="aspect-video overflow-hidden rounded-[1.5rem]">
                <iframe className="size-full" src={`https://www.youtube-nocookie.com/embed/${annual.video}`} title={annual.title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Timeline by school year */}
      <section className="bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle eyebrow="Timeline" title="School year by school year" highlight="year by year" className="mb-14" />
          <div className="relative space-y-16 border-l-2 border-dashed border-brand-ink/20 pl-6 sm:pl-10">
            {albumYears.map((y) => (
              <div key={y.year} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.05rem] top-1 size-4 rounded-full bg-brand-sun ring-4 ring-paper-deep sm:-left-[3.05rem]" />
                <h3 className="sticky top-24 z-10 mb-6 inline-block rounded-full bg-brand-ink px-5 py-2 font-display text-2xl font-medium text-white">{y.year}</h3>
                <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                  {y.albums.map((a, i) => (
                    <Reveal key={a.title} delay={Math.min(i, 4) * 0.05}>
                      <AlbumCard album={a} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-16 sm:px-6 sm:py-24">
        <SectionTitle eyebrow="From the archive" title="Earlier events, 2016" />
        {events2016.map((e) => (
          <div key={e.title} className="space-y-5">
            <h3 className="font-display text-2xl font-medium first-letter:uppercase text-brand-ink">{e.title}</h3>
            <PhotoWall layout="grid" photos={e.photos.map((p, i) => ({ src: p, alt: `${e.title}, photo ${i + 1}` }))} />
          </div>
        ))}
      </section>
      <Cta />
    </>
  );
}
