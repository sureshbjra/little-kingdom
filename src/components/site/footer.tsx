import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-brand-blue text-blue-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="space-y-4">
          <Logo light />
          <p className="max-w-sm text-sm leading-relaxed">
            {site.fullName}, run by the {site.trust}.
          </p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-white">Pages</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-brand-sun">{n.label}</Link></li>
            ))}
            <li><Link href="/admission/" className="hover:text-brand-sun">Admission</Link></li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <h2 className="font-display text-lg font-bold text-white">Contact</h2>
          <p className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-brand-sun" aria-hidden="true" />{site.address}</p>
          <p className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-brand-sun" aria-hidden="true" />
            <span><a href={site.phoneHref} className="hover:text-brand-sun">{site.phone}</a> · <a href={site.mobileHref} className="hover:text-brand-sun">{site.mobile}</a></span>
          </p>
          <p className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-brand-sun" aria-hidden="true" /><a href={`mailto:${site.email}`} className="break-all hover:text-brand-sun">{site.email}</a></p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-5 text-xs sm:px-6">
          <span>© 2026 {site.name}, {site.place}</span>
          <span>Sample redesign by SB Dev Technologies</span>
        </div>
      </div>
    </footer>
  );
}
