import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";
import { Download } from "lucide-react";

import { site } from "@/lib/site";
import { applicationForm, slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { AdmissionForm } from "@/components/site/admission-form";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = pageMeta({ title: "New Admission 2026-27", description: "Admission open 2026-27 at Little Kingdom Montessori School, Nagercoil, for Montessori nursery and Standard I to V. Fill the form and send it on WhatsApp.", path: "/admission/" });

const steps = [
  { title: "Fill the form", text: "Fill this form on your phone. It takes about two minutes." },
  { title: "Send it on WhatsApp", text: `Tap Send on WhatsApp and it reaches the school office on ${site.mobile}. You can also email the Word form to ${site.email}.` },
  { title: "Talk to the office", text: `Admin office: ${site.phone} or ${site.mobile}.` },
];

export default function AdmissionPage() {
  return (
    <>
      <PageHero eyebrow="Admission" title="Admission open 2026 – 27" highlight="2026 – 27" text={`Three simple steps to join ${site.shortName}. Questions? Call the admin office on ${site.phone}.`} photo={slides[0]} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[1.35rem] before:top-6 before:w-0.5 before:bg-brand-sun/50">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <li className="relative flex gap-4">
                  <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-brand-sun font-display text-xl font-semibold text-brand-ink ring-4 ring-paper">{i + 1}</span>
                  <div className="flex-1 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-ink/5">
                    <p className="font-display text-xl font-medium text-brand-ink">{s.title}</p>
                    <p className="mt-1 break-words text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <a href={applicationForm} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-ink px-6 font-bold text-white transition hover:bg-brand-blue">
            <Download className="size-5" aria-hidden="true" /> Download application form (Word)
          </a>
        </div>
        <AdmissionForm />
      </section>
    </>
  );
}
