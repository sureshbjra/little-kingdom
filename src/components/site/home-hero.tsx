"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Clock } from "lucide-react";

import { site } from "@/lib/site";
import { PictureSlot } from "@/components/site/picture-slot";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-brand-cream">
      <div aria-hidden="true" className="absolute -left-24 top-10 size-72 rounded-full bg-brand-sun/25" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="space-y-6">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full border border-brand-sun bg-white px-4 py-1.5 text-sm font-semibold text-brand-blue">
            Admissions are open
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="font-display text-4xl font-extrabold leading-[1.05] text-brand-blue sm:text-5xl lg:text-6xl">
            Where every child learns at their own pace
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            {site.name}, Asaripallam, {site.place}, follows the method of Dr Maria Montessori: hands-on learning, freedom within limits, and respect for each child.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="flex flex-wrap gap-3">
            <Link href="/admission/" className="inline-flex min-h-12 items-center rounded-full bg-brand-blue px-7 font-semibold text-white shadow-md transition hover:-translate-y-0.5">Apply for admission</Link>
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center rounded-full border-2 border-brand-blue bg-white px-7 font-semibold text-brand-blue">Call {site.phone}</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="relative">
          <PictureSlot label="Children in class" tone="bg-amber-200 text-amber-900" className="rounded-[2rem]" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-brand-blue/15 sm:-left-6"
          >
            <Clock className="size-6 text-brand-blue" aria-hidden="true" />
            <span className="text-sm leading-snug">
              {site.hours.map((h) => (
                <span key={h.days} className="block"><strong className="text-brand-blue">{h.days.replace("Monday to Friday", "Mon–Fri")}</strong> {h.time}</span>
              ))}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
