"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { days, timetables } from "@/lib/content";
import { cn } from "@/lib/utils";
import { subjectStyle } from "@/components/site/timetable";

const full = { MON: "Monday", TUE: "Tuesday", WED: "Wednesday", THU: "Thursday", FRI: "Friday" } as const;

// Pick a class and a day to see the six periods.
export function DayPeek() {
  const [std, setStd] = useState(0);
  const [day, setDay] = useState(0);
  useEffect(() => {
    const d = new Date().getDay();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once after load, so the static page and the first render match
    if (d >= 1 && d <= 5) setDay(d - 1);
  }, []);
  const periods = timetables[std].rows[day];

  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(22,32,74,0.4)] ring-1 ring-brand-ink/5 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Class" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {timetables.map((t, n) => (
            <button key={t.standard} role="tab" type="button" aria-selected={std === n} onClick={() => setStd(n)} className={cn("relative min-h-11 shrink-0 rounded-full px-4 text-sm font-bold transition-colors", std === n ? "text-white" : "bg-paper text-brand-ink hover:text-brand-blue")}>
              {std === n && <motion.span layoutId="peek-std" className="absolute inset-0 -z-10 rounded-full bg-brand-blue" />}
              {t.standard.replace("Standard", "Std")}
            </button>
          ))}
        </div>
        <div role="tablist" aria-label="Day" className="flex gap-1 rounded-full bg-paper p-1">
          {days.map((d, n) => (
            <button key={d} role="tab" type="button" aria-selected={day === n} onClick={() => setDay(n)} className={cn("relative min-h-10 flex-1 rounded-full px-3 text-xs font-bold tracking-wider transition-colors", day === n ? "text-brand-ink" : "text-brand-ink/60")}>
              {day === n && <motion.span layoutId="peek-day" className="absolute inset-0 -z-10 rounded-full bg-brand-sun" />}
              {d}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 font-hand text-2xl text-brand-coral">{timetables[std].standard} on {full[days[day]]}</p>
      <ol className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {periods.map((s, n) => {
            const { chip, Icon } = subjectStyle(s);
            return (
              <motion.li
                key={`${std}-${day}-${n}`}
                initial={{ opacity: 0, y: 20, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: n * 0.05 }}
                className={cn("flex flex-col gap-3 rounded-2xl p-4", chip)}
              >
                <span className="flex items-center justify-between text-xs font-bold opacity-70">
                  Period {n + 1}
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="font-display text-xl font-semibold leading-tight">{s}</span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
      <Link href="/time-table/" className="mt-6 inline-flex items-center gap-2 font-bold text-brand-blue underline decoration-brand-sun decoration-[3px] underline-offset-4">
        See the full week and test days <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
