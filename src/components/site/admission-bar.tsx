import Link from "next/link";
import { Sparkles } from "lucide-react";

// Scrolling "Admission Open 2026-27" bar at the very top of every page.
export function AdmissionBar() {
  const msg = ["Admission Open 2026 – 27", "Montessori nursery and Standard I to V", "Apply online and send on WhatsApp", "Asaripallam, Nagercoil"];
  const row = [...msg, ...msg, ...msg, ...msg];
  return (
    <Link href="/admission/" className="pause-on-hover group relative block overflow-hidden bg-brand-sun text-brand-ink" aria-label="Admission open 2026 to 27. Apply now">
      <div className="animate-marquee flex w-max items-center gap-6 py-2" style={{ animationDuration: "45s" }} aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap text-sm font-bold sm:text-[15px]">
            {i % msg.length === 0 ? <span className="rounded-full bg-brand-ink px-2.5 py-0.5 text-xs uppercase tracking-wider text-brand-sun">New</span> : null}
            {t}
            <Sparkles className="size-4 shrink-0 text-brand-coral" />
          </span>
        ))}
      </div>
      <span className="absolute inset-y-0 right-0 hidden items-center bg-gradient-to-l from-brand-sun via-brand-sun to-transparent pl-10 pr-4 text-sm font-bold underline decoration-2 underline-offset-4 sm:flex">Apply now →</span>
    </Link>
  );
}
