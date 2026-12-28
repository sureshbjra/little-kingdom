"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";

import { isActive, nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/logo";

// One header on every page: the same "Apply now" spot and the same timings line.
export function Header() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Info line: the same timings and phone on every page */}
      <div className="bg-brand-ink text-[13px] text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="flex items-center gap-1.5 truncate md:hidden"><Clock className="size-3.5 shrink-0 text-brand-sun" aria-hidden="true" />Mon – Fri 9:30 am – 4:30 pm</p>
          <p className="hidden truncate font-semibold text-brand-sun md:block">{site.fullName}</p>
          <div className="hidden items-center gap-5 md:flex">
            <span className="flex items-center gap-1.5"><Clock className="size-3.5 text-brand-sun" aria-hidden="true" />{site.hours.map((h) => `${h.short} ${h.time}`).join("  ·  ")}</span>
            <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5 text-brand-sun" aria-hidden="true" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-white xl:flex"><Mail className="size-3.5 text-brand-sun" aria-hidden="true" />{site.email}</a>
          </div>
        </div>
      </div>

      <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled ? "bg-paper/85 shadow-[0_8px_30px_-12px_rgba(22,32,74,0.25)] backdrop-blur-xl" : "bg-paper")}>
        <div className={cn("mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6", scrolled ? "py-2.5" : "py-4")}>
          <Logo />

          <nav aria-label="Main" className="hidden items-center rounded-full bg-white/70 p-1 shadow-sm ring-1 ring-brand-ink/5 lg:flex">
            {nav.map((item) => {
              const active = isActive(path, item.href);
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("relative rounded-full px-4 py-2 text-[15px] font-semibold transition-colors", active ? "text-white" : "text-brand-ink/80 hover:text-brand-blue")}>
                  {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-blue" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/admission/" className="group hidden items-center gap-2 rounded-full bg-brand-sun px-5 py-3 text-[15px] font-bold text-brand-ink shadow-[0_6px_0_-1px_#d99a12] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none lg:inline-flex">
              Apply now
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid size-12 place-items-center rounded-full bg-brand-ink text-white lg:hidden">
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 5.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 5.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 5.5rem)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-brand-blue text-white lg:hidden"
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <Logo light />
              <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-12 place-items-center rounded-full bg-white/10 transition hover:rotate-90">
                <X className="size-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col px-6 pt-4">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, type: "spring", stiffness: 160, damping: 20 }}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 border-b border-white/10 py-3.5">
                    <span className="font-hand text-xl text-brand-sun">0{i + 1}</span>
                    <span className={cn("font-display text-4xl font-medium transition group-hover:translate-x-1", isActive(path, item.href) ? "text-brand-sun" : "text-white")}>{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} className="space-y-3 px-6 pb-10 pt-8">
              <Link href="/admission/" onClick={() => setOpen(false)} className="flex min-h-14 items-center justify-center rounded-full bg-brand-sun text-lg font-bold text-brand-ink">Apply for admission</Link>
              <p className="text-center text-sm text-white/70">{site.hours.map((h) => `${h.short} ${h.time}`).join(" · ")}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
