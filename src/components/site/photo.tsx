import { cn } from "@/lib/utils";

// Photos are loaded straight from lkms.in, so a plain <img> is used.
// The photo zooms in a little when you hover over it.
export function Photo({ src, alt, className, imgClassName }: { src: string; alt: string; className?: string; imgClassName?: string }) {
  return (
    <div className={cn("group/photo aspect-[4/3] w-full overflow-hidden rounded-3xl bg-brand-sky shadow-sm ring-1 ring-black/5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("size-full object-cover transition duration-700 ease-out group-hover/photo:scale-105", imgClassName)} />
    </div>
  );
}
