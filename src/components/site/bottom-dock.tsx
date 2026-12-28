"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { CalendarDays, Home, Images, Phone } from "lucide-react";

import { isActive, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/time-table/", label: "Timetable", icon: CalendarDays },
  { href: "/admission/", label: "Apply", icon: null },
  { href: "/gallery/", label: "Gallery", icon: Images },
];

// Phones: one bar at the bottom of every page, so Apply and Call never move.
export function BottomDock() {
  const path = usePathname() ?? "/";
  return (
    <motion.nav
      aria-label="Quick links"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.4, type: "spring", stiffness: 160, damping: 22 }}
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 items-end rounded-[1.75rem] bg-brand-ink/95 px-2 pb-2 pt-2 text-white shadow-[0_18px_40px_-12px_rgba(17,26,69,0.6)] backdrop-blur-md">
        {items.map((it) =>
          it.icon ? (
            <li key={it.href}>
              <Link href={it.href} aria-current={isActive(path, it.href) ? "page" : undefined} className={cn("relative flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold", isActive(path, it.href) ? "text-brand-sun" : "text-white/75")}>
                {isActive(path, it.href) && <motion.span layoutId="dock-dot" className="absolute -top-1 size-1.5 rounded-full bg-brand-sun" />}
                <it.icon className="size-5" aria-hidden="true" />
                {it.label}
              </Link>
            </li>
          ) : (
            <li key={it.href} className="flex justify-center">
              <Link href={it.href} className="-mt-7 flex flex-col items-center gap-1 text-[11px] font-bold text-brand-sun">
                <span className="grid size-14 place-items-center rounded-full bg-brand-sun text-brand-ink shadow-[0_6px_0_-1px_#d99a12] ring-4 ring-paper">
                  <span className="font-display text-sm font-bold leading-none">Apply</span>
                </span>
                Admission
              </Link>
            </li>
          ),
        )}
        <li>
          <a href={site.phoneHref} className="flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold text-white/75">
            <Phone className="size-5" aria-hidden="true" />
            Call
          </a>
        </li>
      </ul>
    </motion.nav>
  );
}
