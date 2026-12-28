import Link from "next/link";

import { logo } from "@/lib/content";

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label="Little Kingdom Montessori School, home" className="group flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-brand-sun">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={48} height={48} className="size-11 rounded-full bg-white object-contain p-0.5 shadow-sm ring-2 ring-brand-sun/60 transition duration-500 group-hover:rotate-[-8deg] sm:size-12" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] font-semibold ${light ? "text-white" : "text-brand-ink"}`}>Little Kingdom</span>
        {!compact && (
          <span className={`mt-1 text-[10px] font-bold tracking-[0.2em] ${light ? "text-white/70" : "text-brand-coral"}`}>MONTESSORI · NAGERCOIL</span>
        )}
      </span>
    </Link>
  );
}
