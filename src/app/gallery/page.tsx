import type { Metadata } from "next";

import { events2016 } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { AlbumGrid } from "@/components/site/album-grid";
import { Photo } from "@/components/site/photo";

export const metadata: Metadata = { title: "Photo Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Photo gallery" title="Moments from our kingdom" text="Celebrations, competitions, Literary Association and everyday life at school, year by year." />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="Albums" title="Photo albums by school year" />
        <AlbumGrid />
      </section>
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
          <SectionTitle eyebrow="Highlights" title="Recent photos" />
          <GalleryGrid />
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="From the archive" title="2016 events" />
        {events2016.map((e) => (
          <div key={e.title} className="space-y-4">
            <h3 className="font-display text-xl font-bold text-brand-blue">{e.title}</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {e.photos.map((p, i) => <Photo key={p} src={p} alt={`${e.title}, photo ${i + 1}`} />)}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
