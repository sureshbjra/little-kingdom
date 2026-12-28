import Link from "next/link";
import { site } from "@/lib/site";

export function Cta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-sun p-8 sm:p-12">
        <div aria-hidden="true" className="absolute -right-10 -top-10 size-48 rounded-full bg-white/30" />
        <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-brand-blue sm:text-4xl">Admissions are open</h2>
            <p className="mt-2 text-brand-ink">Apply online in two minutes, or call the school office.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admission/" className="inline-flex min-h-12 items-center rounded-full bg-brand-blue px-6 font-semibold text-white">Apply now</Link>
            <a href={site.phoneHref} className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-brand-blue">Call {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
