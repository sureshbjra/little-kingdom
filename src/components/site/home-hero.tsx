"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Clock } from "lucide-react";

import { site } from "@/lib/site";
import { heroPhoto } from "@/lib/content";
import { Shapes } from "@/components/site/shapes";

// Banner with the Bharatanatyam dance photo from lkms.in.
export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark">
      <Shapes light />
      {/* Photo: on top on phones, the right half on bigger screens. */}
      <div className="relative aspect-[4/3] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[58%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroPhoto.large}
          srcSet={`${heroPhoto.small} 1024w, ${heroPhoto.large} 2560w`}
          sizes="(min-width: 768px) 58vw, 100vw"
          alt={heroPhoto.alt}
          fetchPriority="high"
          className="animate-kenburns size-full object-cover object-[50%_45%]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-blue to-transparent md:inset-y-0 md:left-0 md:h-auto md:w-40 md:bg-gradient-to-r" />
      </div>

      <div className="relative mx-auto flex max-w-6xl px-4 pb-14 pt-4 sm:px-6 md:min-h-[600px] md:items-center md:py-20">
        <div className="max-w-xl space-y-6 md:max-w-[40%] lg:max-w-md">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-block rounded-full bg-brand-sun px-4 py-1.5 text-sm font-semibold text-brand-blue shadow">
            Admissions are open
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Where every child learns at their own pace
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="text-lg leading-relaxed text-blue-50">
            {site.fullName}, Asaripallam, {site.place}, run by the {site.trust}.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="flex flex-wrap gap-3">
            <Link href="/admission/" className="inline-flex min-h-12 items-center rounded-full bg-brand-sun px-7 font-semibold text-brand-blue shadow-md transition hover:-translate-y-0.5">Apply for admission</Link>
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center rounded-full border-2 border-white/80 px-7 font-semibold text-white hover:bg-white/10">Call {site.phone}</a>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-start gap-2 text-sm text-blue-100">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand-sun" aria-hidden="true" />
            <span>{site.hours.map((h) => `${h.days.replace("Monday to Friday", "Mon–Fri")} ${h.time}`).join(" · ")}</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
