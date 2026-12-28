import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";
import { Megaphone } from "lucide-react";

import { slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { SectionTitle } from "@/components/site/section-title";
import { Timetable, WeeklyTests } from "@/components/site/timetable";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "Time Table", description: "Class time tables for Standard I to V and the weekly test time table at Little Kingdom Montessori School, Asaripallam, Nagercoil.", path: "/time-table/" });

export default function TimeTablePage() {
  return (
    <>
      <PageHero eyebrow="Time Table" title="Class time tables" highlight="time tables" text="Standard I to V, six periods a day, Monday to Friday. Pick a class to see its week." photo={slides[8]} />

      <section className="bg-paper-deep py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6">
          <SectionTitle eyebrow="Class time table" title="Choose a class" highlight="class" />
          <Timetable />
        </div>
      </section>

      <section id="notice-board" className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-end gap-4">
          <span className="grid size-14 shrink-0 rotate-[-6deg] place-items-center rounded-2xl bg-brand-coral text-white shadow-md"><Megaphone className="size-7" aria-hidden="true" /></span>
          <SectionTitle eyebrow="Notice board" title="Weekly test time table" />
        </div>
        <WeeklyTests />
      </section>
      <Cta />
    </>
  );
}
