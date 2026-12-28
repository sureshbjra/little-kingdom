import Link from "next/link";
import { Crown } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-brand-sun">
      <span className="grid size-11 place-items-center rounded-2xl bg-brand-sun text-brand-blue shadow-sm">
        <Crown className="size-6" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-extrabold ${light ? "text-white" : "text-brand-blue"}`}>Little Kingdom</span>
        <span className={`mt-1 text-[11px] font-medium tracking-[0.12em] ${light ? "text-blue-100" : "text-muted-foreground"}`}>
          MONTESSORI SCHOOL · NAGERCOIL
        </span>
      </span>
    </Link>
  );
}
