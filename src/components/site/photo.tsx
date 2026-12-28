import { cn } from "@/lib/utils";

// Photos are loaded straight from lkms.in, so a plain <img> is used.
export function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("aspect-[4/3] w-full rounded-3xl bg-brand-sky object-cover", className)} />
  );
}
