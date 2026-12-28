import type { Metadata } from "next";
import { Download, FileText, Mail, Phone } from "lucide-react";

import { site } from "@/lib/site";
import { applicationForm } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { AdmissionForm } from "@/components/site/admission-form";

export const metadata: Metadata = { title: "New Admission" };

const steps = [
  { icon: FileText, title: "Fill the form", text: "Fill this online form on your phone, or download the application form below." },
  { icon: Mail, title: "Send it to the school", text: `Send the filled application form to ${site.email}.` },
  { icon: Phone, title: "Talk to the office", text: `Admin office: ${site.phone} / ${site.mobile}.` },
];

export default function AdmissionPage() {
  return (
    <>
      <PageHero eyebrow="Admissions are open" title="New admission" text={`Admissions open. Questions? Call the admin office on ${site.phone} or ${site.mobile}.`} />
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
          <a href={applicationForm} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-sun px-6 font-semibold text-brand-blue">
            <Download className="size-5" aria-hidden="true" /> Download application form (Word)
          </a>
          <p className="text-sm text-muted-foreground">{site.address}</p>
        </div>
        <AdmissionForm />
      </section>
    </>
  );
}
