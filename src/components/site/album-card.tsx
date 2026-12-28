import { ArrowUpRight } from "lucide-react";

import type { Album } from "@/lib/content";
import { cn } from "@/lib/utils";
import { albumLook } from "@/components/site/album-icon";

// A polaroid-style card for one photo album. Opens the album on lkms.in.
export function AlbumCard({ album, year, className }: { album: Album; year?: string; className?: string }) {
  const { Icon, bg, fg } = albumLook(album.title);
  const body = (
    <figure className={cn("group h-full rounded-[1.5rem] bg-white p-2.5 pb-4 shadow-sm ring-1 ring-brand-ink/5 transition duration-300 hover:-translate-y-1.5 hover:rotate-[-0.8deg] hover:shadow-xl", className)}>
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[1.1rem]", bg)}>
        {album.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={album.cover} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className={cn("grid size-full place-items-center", fg)}>
            <Icon className="size-12 transition duration-500 group-hover:-rotate-12 group-hover:scale-110" strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}
        {year && <span className="absolute left-2.5 top-2.5 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-bold text-brand-ink backdrop-blur">{year}</span>}
        {album.href && (
          <span className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-brand-ink text-white opacity-0 transition group-hover:opacity-100">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <figcaption className="px-1.5 pt-3">
        <p className="font-display text-lg font-medium leading-snug text-brand-ink">{album.title}</p>
        <p className="mt-1 text-xs font-semibold text-muted-foreground">{album.href ? "Open the album on lkms.in" : "Album coming soon"}</p>
      </figcaption>
    </figure>
  );
  return album.href ? (
    <a href={album.href} target="_blank" rel="noopener noreferrer" className="block h-full rounded-[1.5rem] focus-visible:outline-4 focus-visible:outline-brand-sun">
      {body}
    </a>
  ) : (
    body
  );
}
