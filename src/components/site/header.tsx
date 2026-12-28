"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { Menu, Phone } from "lucide-react";

import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/logo";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

function isActive(path: string, href: string) {
  if (href === "/") return path === "/";
  return path.startsWith(href.replace(/\/$/, ""));
}

export function Header() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = isActive(path, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[15px] font-medium transition-colors",
                  active ? "text-brand-blue" : "text-brand-ink hover:text-brand-blue",
                )}
              >
                {active && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-brand-sky" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                {item.label}
              </Link>
            );
          })}
          <Link href="/admission/" className="ml-2 rounded-full bg-brand-blue px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            Apply now
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={site.mobileHref} aria-label={`Call ${site.mobile}`} className="grid size-11 place-items-center rounded-full bg-brand-cream text-brand-blue">
            <Phone className="size-5" />
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className="grid size-11 place-items-center rounded-full bg-brand-blue text-white">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="px-6 pt-6 text-brand-blue">Menu</SheetTitle>
              <SheetDescription className="sr-only">Pages of the Little Kingdom website</SheetDescription>
              <nav aria-label="Mobile" className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto px-4 pb-6">
                {nav.map((item, i) => (
                  <motion.div key={item.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                    <SheetClose asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-2xl px-4 py-3.5 text-lg font-semibold",
                          isActive(path, item.href) ? "bg-brand-sky text-brand-blue" : "text-brand-ink hover:bg-muted",
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  </motion.div>
                ))}
                <SheetClose asChild>
                  <Link href="/admission/" className="mt-4 rounded-full bg-brand-blue px-5 py-4 text-center text-lg font-semibold text-white">
                    Apply for admission
                  </Link>
                </SheetClose>
                <a href={site.phoneHref} className="mt-2 rounded-full border-2 border-brand-blue px-5 py-3.5 text-center font-semibold text-brand-blue">
                  Call {site.phone}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
