import type { Metadata } from "next";
import { Megaphone } from "lucide-react";

import { site } from "@/lib/site";
import { days, timetables, weeklyTests } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = { title: "Time Table" };

const periods = [1, 2, 3, 4, 5, 6];
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

export default function TimeTablePage() {
  return (
    <>
      <PageHero eyebrow="Time table" title="Class time tables" text="Standard I to V, six periods a day, Monday to Friday. The weekly test time table is on the notice board below." />
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-16 sm:px-6">
        <nav aria-label="Jump to a class" className="flex flex-wrap gap-2">
          {timetables.map((t) => (
            <a key={t.standard} href={`#${slug(t.standard)}`} className="inline-flex min-h-11 items-center rounded-full bg-brand-sky px-5 text-sm font-semibold text-brand-blue hover:bg-brand-sun">{t.standard}</a>
          ))}
          <a href="#notice-board" className="inline-flex min-h-11 items-center rounded-full bg-brand-sun px-5 text-sm font-semibold text-brand-blue">Notice board</a>
        </nav>

        {timetables.map((t) => (
          <Reveal key={t.standard}>
            <div id={slug(t.standard)} className="scroll-mt-24 rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-6">
              <h2 className="font-display text-2xl font-bold text-brand-blue">{t.standard}</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-separate border-spacing-1 text-center text-sm">
                  <caption className="sr-only">{t.standard} time table</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="rounded-xl bg-brand-blue px-2 py-2 text-white">Day</th>
                      {periods.map((p) => <th key={p} scope="col" className="rounded-xl bg-brand-blue px-2 py-2 text-white">{p}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map((r, d) => (
                      <tr key={days[d]}>
                        <th scope="row" className="rounded-xl bg-brand-sun px-2 py-2 font-bold text-brand-blue">{days[d]}</th>
                        {r.map((c, i) => <td key={i} className="rounded-xl bg-brand-sky/60 px-2 py-2 font-medium text-brand-ink">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div id="notice-board" className="scroll-mt-24 rounded-3xl bg-brand-cream p-4 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand-sun text-brand-blue"><Megaphone className="size-6" aria-hidden="true" /></span>
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-blue">Notice board</h2>
                <p className="text-sm text-muted-foreground">Weekly test time table</p>
              </div>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-separate border-spacing-1 text-center text-sm">
                <caption className="sr-only">Weekly test time table</caption>
                <thead>
                  <tr>
                    <th scope="col" className="rounded-xl bg-brand-blue px-2 py-2 text-white">Class</th>
                    {days.map((d) => <th key={d} scope="col" className="rounded-xl bg-brand-blue px-2 py-2 text-white">{d}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {weeklyTests.map((w) => (
                    <tr key={w.standard}>
                      <th scope="row" className="rounded-xl bg-brand-sun px-2 py-2 font-bold text-brand-blue">{w.standard}</th>
                      {w.tests.map((c, i) => <td key={i} className="rounded-xl bg-white px-2 py-2 font-medium text-brand-ink">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <div className="rounded-3xl bg-brand-sky p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-brand-blue">Office hours</h2>
          <ul className="mt-3 space-y-1 text-lg">
            {site.hours.map((h) => <li key={h.days}><strong className="text-brand-blue">{h.days}:</strong> {h.time}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
