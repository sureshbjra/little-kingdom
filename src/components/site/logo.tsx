import Link from "next/link";

import { logo } from "@/lib/content";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-brand-sun">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="" width={44} height={44} className="size-11 rounded-2xl bg-white object-contain p-0.5 shadow-sm" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-extrabold ${light ? "text-white" : "text-brand-blue"}`}>Little Kingdom</span>
        <span className={`mt-1 text-[11px] font-medium tracking-[0.12em] ${light ? "text-blue-100" : "text-muted-foreground"}`}>
          MONTESSORI SCHOOL · NAGERCOIL
        </span>
      </span>
    </Link>
  );
}
