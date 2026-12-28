import type { Metadata } from "next";

import { albumYears, events2016 } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { EventsList } from "@/components/site/events-list";
import { Photo } from "@/components/site/photo";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "Events" };

const annual = albumYears.flatMap((y) => y.albums).find((a) => a.video);

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events" title="News from Little Kingdom" text="Every celebration and programme from the school's photo albums, newest first." />
      {annual?.video && (
        <section className="mx-auto max-w-6xl space-y-6 px-4 pt-16 sm:px-6">
          <SectionTitle eyebrow="Video" title={annual.title} />
          <div className="aspect-video overflow-hidden rounded-3xl bg-brand-sky shadow-sm">
            <iframe
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${annual.video}`}
              title={annual.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="All events" title="Celebrations and programmes" />
        <EventsList />
      </section>
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="2016" title="Earlier events" />
          {events2016.map((e) => (
            <div key={e.title} className="space-y-4">
              <h3 className="font-display text-xl font-bold capitalize text-brand-blue">{e.title}</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {e.photos.map((p, i) => <Photo key={p} src={p} alt={`${e.title}, photo ${i + 1}`} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
