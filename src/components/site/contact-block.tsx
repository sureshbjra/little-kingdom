"use client";

import { motion } from "motion/react";
import { Clock, Mail, MapPin, Navigation, Phone, Smartphone } from "lucide-react";

import { site } from "@/lib/site";

const cards = [
  { icon: Phone, label: "Call the office", value: site.phone, href: site.phoneHref, tone: "bg-brand-sun text-brand-ink" },
  { icon: Smartphone, label: "Call the mobile", value: site.mobile, href: site.mobileHref, tone: "bg-brand-blue text-white" },
  { icon: Mail, label: "Send an email", value: site.email, href: `mailto:${site.email}`, tone: "bg-brand-coral text-white" },
  { icon: Navigation, label: "Get directions", value: "Open in Google Maps", href: site.mapsLink, tone: "bg-brand-mint text-white", external: true },
];

export function ContactBlock() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 120, damping: 18 }}
            whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
            className={`flex min-h-44 flex-col justify-between rounded-[2rem] p-6 shadow-sm ${c.tone}`}
          >
            <c.icon className="size-8" aria-hidden="true" />
            <span>
              <span className="block font-hand text-2xl opacity-80">{c.label}</span>
              <span className="block break-all font-display text-xl font-medium">{c.value}</span>
            </span>
          </motion.a>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6 rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-brand-ink/5">
          <div className="flex gap-4">
            <MapPin className="mt-1 size-6 shrink-0 text-brand-coral" aria-hidden="true" />
            <div>
              <p className="font-hand text-2xl text-brand-coral">Address</p>
              <p className="text-lg leading-relaxed text-brand-ink">{site.address}</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-1 size-6 shrink-0 text-brand-coral" aria-hidden="true" />
            <div className="w-full">
              <p className="font-hand text-2xl text-brand-coral">Office hours</p>
              <dl className="mt-1 divide-y divide-dashed divide-border">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 py-2 text-brand-ink">
                    <dt className="font-semibold">{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <iframe title="Map to Little Kingdom Montessori School" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[4/3] w-full rounded-[2rem] border-0 bg-brand-sky shadow-sm lg:aspect-auto lg:min-h-96" />
      </div>
    </div>
  );
}
