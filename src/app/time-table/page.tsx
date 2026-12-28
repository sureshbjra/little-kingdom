import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Megaphone } from "lucide-react";

import { site } from "@/lib/site";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Time Table" };

const standards = ["Standard I", "Standard II", "Standard III", "Standard IV", "Standard V"];

export default function TimeTablePage() {
  return (
    <>
      <PageHero eyebrow="Time table" title="Class time tables" text="Each class has its own time table. The school office can share the latest one." />
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {standards.map((s, i) => (
            <Reveal key={s} delay={i * 0.05}>
              <div className="flex h-full items-start gap-4 rounded-3xl border border-border bg-white p-6 shadow-sm">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-sky text-brand-blue">
                  <CalendarClock className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-brand-blue">{s}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">[Time table for {s}, from the school]</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <Link href="/events/" className="flex h-full items-start gap-4 rounded-3xl bg-brand-sun p-6 transition hover:-translate-y-1">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand-blue">
                <Megaphone className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-brand-blue">Notice board</h2>
                <p className="mt-1 text-sm text-brand-ink">News and notices for parents.</p>
              </div>
            </Link>
          </Reveal>
        </div>
        <div className="rounded-3xl bg-brand-cream p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-brand-blue">Office hours</h2>
          <ul className="mt-3 space-y-1 text-lg">
            {site.hours.map((h) => <li key={h.days}><strong className="text-brand-blue">{h.days}:</strong> {h.time}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
