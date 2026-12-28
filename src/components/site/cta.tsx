import Link from "next/link";
import { Download, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { applicationForm } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

const steps = [
  { title: "Fill the form", text: "Fill the online form on your phone." },
  { title: "Send it on WhatsApp", text: `One tap sends it to the school office on ${site.mobile}.` },
  { title: "Meet the office", text: `Call ${site.phone} or visit us at Asaripallam.` },
];

// The same admissions block at the end of every page.
export function Cta() {
  return (
    <section className="px-3 py-16 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-brand-blue px-6 py-14 text-white sm:px-12 sm:py-20">
        <div aria-hidden="true" className="arch absolute -bottom-24 -right-10 h-80 w-56 bg-white/5 sm:h-[28rem] sm:w-80" />
        <div aria-hidden="true" className="arch absolute -bottom-24 right-40 hidden h-64 w-44 bg-brand-sun/10 sm:block" />
        <div aria-hidden="true" className="animate-spin-slow absolute -left-16 -top-16 size-48 rounded-full border-[14px] border-dashed border-brand-sun/20" />

        <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal className="space-y-6">
            <p className="font-hand text-3xl text-brand-sun">Admissions are open</p>
            <h2 className="font-display text-5xl font-medium leading-[1] sm:text-6xl">
              Give your child a <span className="wonk text-brand-sun">kingdom</span> of their own.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/admission/" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-sun px-7 text-lg font-bold text-brand-ink shadow-[0_6px_0_-1px_#d99a12] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none">
                Apply for admission <span aria-hidden="true">→</span>
              </Link>
              <a href={site.phoneHref} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-white/10 px-6 font-bold ring-1 ring-white/30 transition hover:bg-white/20">
                <Phone className="size-5" aria-hidden="true" /> {site.phone}
              </a>
            </div>
            <a href={applicationForm} className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 underline-offset-4 hover:underline">
              <Download className="size-4" aria-hidden="true" /> Download the application form (Word)
            </a>
          </Reveal>

          <ol className="space-y-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={0.1 + i * 0.08}>
                <li className="flex items-start gap-4 rounded-3xl bg-white/[0.07] p-5 ring-1 ring-white/10 backdrop-blur-sm">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-sun font-display text-xl font-semibold text-brand-ink">{i + 1}</span>
                  <span>
                    <span className="block font-display text-xl font-medium">{s.title}</span>
                    <span className="block break-words text-white/70">{s.text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
