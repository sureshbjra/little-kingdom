import { slides } from "@/lib/content";
import { Photo } from "@/components/site/photo";
import { Reveal } from "@/components/site/reveal";

// Photos from the lkms.in home page slider.
export function GalleryGrid({ limit }: { limit?: number }) {
  const items = limit ? slides.slice(0, limit) : slides;
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {items.map((s, i) => (
        <Reveal key={s.src} delay={Math.min(i, 6) * 0.04}>
          <Photo src={s.src} alt={s.alt} className="transition hover:-translate-y-1" />
        </Reveal>
      ))}
    </div>
  );
}
