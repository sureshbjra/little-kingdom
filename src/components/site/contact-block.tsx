import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";

import { site } from "@/lib/site";

export function ContactBlock() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-5 rounded-[2rem] bg-brand-blue p-6 text-white sm:p-8">
        <h2 className="font-display text-3xl font-bold">Visit us</h2>
        <Row icon={MapPin} label="Address">{site.address}</Row>
        <Row icon={Phone} label="Phone">
          <a href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a> ·{" "}
          <a href={site.mobileHref} className="underline-offset-4 hover:underline">{site.mobile}</a>
        </Row>
        <Row icon={Mail} label="Email"><a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">{site.email}</a></Row>
        <Row icon={Clock} label="Office hours">
          {site.hours.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}
        </Row>
      </div>
      <div className="flex flex-col gap-3">
        <iframe
          title="Map to Little Kingdom Montessori School"
          src={site.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full flex-1 rounded-[2rem] border-0 bg-brand-sky lg:aspect-auto lg:min-h-80"
        />
        <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-brand-sun px-6 font-semibold text-brand-ink transition hover:-translate-y-0.5">
          <Navigation className="size-4" aria-hidden="true" /> Get directions
        </a>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-1 size-5 shrink-0 text-brand-sun" aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold tracking-[0.12em] text-brand-sun">{label.toUpperCase()}</p>
        <p className="mt-1 leading-relaxed">{children}</p>
      </div>
    </div>
  );
}
