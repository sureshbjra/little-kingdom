import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Space for a real school photo. Replace with <img> once the school sends photos.
export function PictureSlot({ label, className, tone = "bg-brand-sky text-brand-blue" }: { label: string; className?: string; tone?: string }) {
  return (
    <div className={cn("flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-3xl text-center font-semibold", tone, className)}>
      <ImageIcon className="size-7 opacity-60" aria-hidden="true" />
      <span className="px-4 text-sm">{label} photo</span>
    </div>
  );
}
