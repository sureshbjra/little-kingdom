import type { Metadata } from "next";
import { CheckCircle2, FileText, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { PageHero } from "@/components/site/page-hero";
import { AdmissionForm } from "@/components/site/admission-form";

export const metadata: Metadata = { title: "New Admission" };

const steps = [
  { icon: FileText, title: "Fill the form", text: "Fill this online form on your phone. No Word file to download." },
  { icon: Phone, title: "School calls you", text: "The office calls you to fix a visit." },
  { icon: CheckCircle2, title: "Visit and join", text: "[Documents and next steps, from the school]" },
];

export default function AdmissionPage() {
  return (
    <>
      <PageHero eyebrow="Admissions are open" title="Apply online in two minutes" text={`Nursery and Standard I to V. Questions? Call ${site.phone} or ${site.mobile}.`} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <h2 className="font-display text-3xl font-bold text-brand-blue">How it works</h2>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-3xl bg-brand-sky p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-blue font-display text-lg font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-display text-lg font-bold text-brand-blue">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-muted-foreground">[Age rules for each class, from the school]</p>
        </div>
        <AdmissionForm />
      </section>
    </>
  );
}
