import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";

import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

// The same footer, with map, timings and contact, on every page.
export function Footer() {
  return (
    <footer className="mt-auto bg-brand-ink text-white/75">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <Logo light />
            <p className="max-w-lg font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
              Come and see our <span className="wonk text-brand-sun">little kingdom</span> at Asaripallam.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              <Item icon={MapPin} label="Visit">
                {site.address}
                <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1.5 font-bold text-brand-sun hover:underline">
                  <Navigation className="size-4" aria-hidden="true" /> Get directions
                </a>
              </Item>
              <Item icon={Clock} label="Office hours">
                {site.hours.map((h) => (
                  <span key={h.days} className="block"><span className="text-white">{h.days}</span><br />{h.time}</span>
                ))}
              </Item>
              <Item icon={Phone} label="Call">
                <a href={site.phoneHref} className="block hover:text-brand-sun">{site.phone}</a>
                <a href={site.mobileHref} className="block hover:text-brand-sun">{site.mobile}</a>
              </Item>
              <Item icon={Mail} label="Email">
                <a href={`mailto:${site.email}`} className="break-all hover:text-brand-sun">{site.email}</a>
              </Item>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10">
            <iframe title="Map to Little Kingdom Montessori School" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-72 w-full border-0 grayscale-[30%] lg:h-full lg:min-h-96" />
          </div>
        </div>

        <nav aria-label="Footer" className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-8 text-sm font-semibold">
          {nav.map((n) => <Link key={n.href} href={n.href} className="hover:text-brand-sun">{n.label}</Link>)}
          <Link href="/admission/" className="text-brand-sun hover:underline">Admission</Link>
        </nav>
        <div className="flex flex-col gap-2 py-8 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>© 2026 {site.fullName}, run by the {site.trust}.</span>
          <span>Design preview. The official website is lkms.in.</span>
        </div>
      </div>
    </footer>
  );
}

function Item({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-brand-sun"><Icon className="size-5" aria-hidden="true" /></span>
      <div className="text-[15px] leading-relaxed">
        <p className="mb-1 font-hand text-xl text-brand-sun">{label}</p>
        {children}
      </div>
    </div>
  );
}
