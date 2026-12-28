import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { GalleryGrid } from "@/components/site/gallery-grid";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Moments from our kingdom" text="Educational Day, Literary Association and everyday life at school." />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <GalleryGrid />
      </section>
    </>
  );
}
