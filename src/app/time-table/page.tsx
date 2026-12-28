import type { Metadata } from "next";
import { Clock, Megaphone } from "lucide-react";

import { site } from "@/lib/site";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { Reveal } from "@/components/site/reveal";
import { Timetable, WeeklyTests } from "@/components/site/timetable";

export const metadata: Metadata = { title: "Time Table" };

export default function TimeTablePage() {
  return (
    <>
      <PageHero eyebrow="Time table" title="Class time tables" text="Standard I to V, six periods a day, Monday to Friday. Pick a class to see its week." />

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
          <SectionTitle eyebrow="Class time table" title="Choose a class" />
          <Timetable />
        </div>
      </section>

      <section id="notice-board" className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-sun text-brand-blue shadow-sm"><Megaphone className="size-7" aria-hidden="true" /></span>
          <SectionTitle eyebrow="Notice board" title="Weekly test time table" />
        </div>
        <WeeklyTests />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blue-dark p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-3">
              <Clock className="size-8 text-brand-sun" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold">Office hours</h2>
            </div>
            <ul className="space-y-1 text-lg">
              {site.hours.map((h) => <li key={h.days}><strong className="text-brand-sun">{h.days}:</strong> {h.time}</li>)}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
