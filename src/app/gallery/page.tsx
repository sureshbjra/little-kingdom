import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { events2016, slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { PhotoWall } from "@/components/site/photo-wall";
import { AlbumGrid } from "@/components/site/album-grid";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "Photo Gallery", description: "Photos and albums from Little Kingdom Montessori School, Asaripallam, Nagercoil, by school year.", path: "/gallery/" });

const archive = events2016.flatMap((e) => e.photos.map((p, i) => ({ src: p, alt: `${e.title}, photo ${i + 1}` })));

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments from our kingdom" highlight="kingdom" text="Celebrations, competitions, Literary Association and everyday life at school. Tap any photo to see it big." photo={slides[4]} />
      <section className="mx-auto max-w-7xl space-y-10 px-4 pb-16 sm:px-6 sm:pb-24">
        <SectionTitle eyebrow="Recent photos" title="Tap, then swipe" highlight="swipe" />
        <PhotoWall photos={slides} />
      </section>
      <section className="bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <SectionTitle eyebrow="Albums" title="Photo albums by school year" highlight="school year" />
          <AlbumGrid />
        </div>
      </section>
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 sm:py-24">
        <SectionTitle eyebrow="From the archive" title="2016 photos" />
        <PhotoWall photos={archive} layout="grid" />
      </section>
      <Cta />
    </>
  );
}
