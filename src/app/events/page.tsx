import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { EventsList } from "@/components/site/events-list";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "Events & Notice Board" };

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events & notice board" title="News from Little Kingdom" text="Celebrations, programmes and notices for parents, kept up to date by the school office." />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <EventsList />
      </section>
      <Cta />
    </>
  );
}
