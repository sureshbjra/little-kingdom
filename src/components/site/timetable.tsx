"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Calculator, Globe, Languages, Laptop, Leaf, Music, Sparkles } from "lucide-react";

import { days, timetables, weeklyTests } from "@/lib/content";
import { cn } from "@/lib/utils";

const dayNames: Record<(typeof days)[number], string> = { MON: "Monday", TUE: "Tuesday", WED: "Wednesday", THU: "Thursday", FRI: "Friday" };

// One colour per subject, so each class's week is easy to scan.
export function subjectStyle(raw: string) {
  const s = raw.toUpperCase();
  if (s.startsWith("ENGLISH")) return { chip: "bg-blue-100 text-blue-800", dot: "bg-blue-500", Icon: BookOpen };
  if (s.startsWith("MATHS")) return { chip: "bg-orange-100 text-orange-800", dot: "bg-orange-500", Icon: Calculator };
  if (s.startsWith("TAMIL")) return { chip: "bg-rose-100 text-rose-800", dot: "bg-rose-500", Icon: Languages };
  if (s.startsWith("HINDI")) return { chip: "bg-violet-100 text-violet-800", dot: "bg-violet-500", Icon: Languages };
  if (s.startsWith("EVS") || s.startsWith("SCIENCE")) return { chip: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500", Icon: Leaf };
  if (s.startsWith("SOCIAL") || s.startsWith("G.K")) return { chip: "bg-teal-100 text-teal-800", dot: "bg-teal-500", Icon: Globe };
  if (s.startsWith("COMPUTER")) return { chip: "bg-cyan-100 text-cyan-800", dot: "bg-cyan-500", Icon: Laptop };
  if (s.startsWith("ACTION") || s.startsWith("M A") || s === "MA") return { chip: "bg-pink-100 text-pink-800", dot: "bg-pink-500", Icon: Music };
  return { chip: "bg-amber-100 text-amber-800", dot: "bg-amber-500", Icon: Sparkles };
}

function Chip({ name, className }: { name: string; className?: string }) {
  const { chip } = subjectStyle(name);
  return <span className={cn("inline-flex w-full items-center justify-center rounded-xl px-2 py-2 text-xs font-bold tracking-wide", chip, className)}>{name}</span>;
}

function Pills<T extends string>({ items, value, onChange, id, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; id: string; label: (v: T) => string }) {
  return (
    <div role="tablist" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      {items.map((it) => (
        <button
          key={it}
          role="tab"
          type="button"
          aria-selected={value === it}
          onClick={() => onChange(it)}
          className={cn("relative min-h-11 shrink-0 rounded-full px-5 text-sm font-bold transition-colors", value === it ? "text-white" : "bg-white text-brand-ink shadow-sm ring-1 ring-black/5 hover:text-brand-blue")}
        >
          {value === it && <motion.span layoutId={id} className="absolute inset-0 -z-10 rounded-full bg-brand-blue shadow-md" transition={{ type: "spring", bounce: 0.25, duration: 0.5 }} />}
          {label(it)}
        </button>
      ))}
    </div>
  );
}

export function Timetable() {
  const names = timetables.map((t) => t.standard);
  const [std, setStd] = useState(names[0]);
  const [day, setDay] = useState<(typeof days)[number]>("MON");

  // Open on today's day (Monday to Friday) for parents checking on a phone.
  useEffect(() => {
    const d = new Date().getDay();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once after load, so the static page and the first render match
    if (d >= 1 && d <= 5) setDay(days[d - 1]);
  }, []);

  const t = timetables.find((x) => x.standard === std) ?? timetables[0];
  const today = t.rows[days.indexOf(day)];

  return (
    <div className="space-y-6">
      <Pills items={names} value={std} onChange={setStd} id="std-pill" label={(v) => v.replace("Standard", "Std")} />

      <AnimatePresence mode="wait">
        <motion.div key={std} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
          {/* Phones: pick a day, then see its six periods. */}
          <div className="space-y-4 md:hidden">
            <Pills items={days} value={day} onChange={setDay} id="day-pill" label={(v) => v} />
            <ol className="space-y-2">
              {today.map((s, i) => {
                const { dot, Icon } = subjectStyle(s);
                return (
                  <motion.li
                    key={`${day}-${i}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, type: "spring", stiffness: 160, damping: 20 }}
                    className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-sky font-display text-lg font-semibold text-brand-blue">{i + 1}</span>
                    <span className={cn("size-2.5 shrink-0 rounded-full", dot)} aria-hidden="true" />
                    <span className="flex-1 font-bold text-brand-ink">{s}</span>
                    <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
                  </motion.li>
                );
              })}
            </ol>
            <p className="text-center text-sm text-muted-foreground">{dayNames[day]} · {t.standard}</p>
          </div>

          {/* Bigger screens: the whole week as a colourful grid. */}
          <div className="hidden overflow-hidden rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 md:block lg:p-6">
            <table className="w-full border-separate border-spacing-1.5 text-center">
              <caption className="sr-only">{t.standard} time table</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-24 text-xs font-bold tracking-widest text-muted-foreground">DAY</th>
                  {[1, 2, 3, 4, 5, 6].map((p) => (
                    <th key={p} scope="col" className="text-xs font-bold tracking-widest text-muted-foreground">PERIOD {p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map((r, d) => (
                  <motion.tr key={days[d]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d * 0.06 }}>
                    <th scope="row" className="rounded-xl bg-brand-blue px-2 py-2 font-display text-sm font-semibold text-white">{days[d]}</th>
                    {r.map((c, i) => (
                      <td key={i}><Chip name={c} className="transition hover:-translate-y-0.5 hover:shadow-md" /></td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function WeeklyTests() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {weeklyTests.map((w, n) => (
        <motion.div
          key={w.standard}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 100px 0px" }}
          transition={{ delay: n * 0.06, type: "spring", stiffness: 120, damping: 18 }}
          className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="font-display text-xl font-semibold text-brand-blue">{w.standard}</h3>
          <ul className="mt-3 space-y-2">
            {w.tests.map((c, i) => (
              <li key={days[i]} className="flex items-center gap-3">
                <span className="w-10 shrink-0 text-xs font-bold tracking-wider text-muted-foreground">{days[i]}</span>
                <span className="flex flex-1 flex-wrap gap-1.5">
                  {c.split(",").map((x) => <Chip key={x} name={x.trim()} className="w-auto px-3 py-1.5" />)}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
