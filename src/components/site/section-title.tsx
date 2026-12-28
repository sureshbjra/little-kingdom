import { cn } from "@/lib/utils";
import { Squiggle } from "@/components/site/squiggle";

// The same heading style for every section on every page.
export function SectionTitle({
  eyebrow,
  title,
  highlight,
  text,
  light = false,
  center = false,
  className,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : null;
  return (
    <div className={cn("max-w-2xl space-y-4", center && "mx-auto text-center", className)}>
      <p className={cn("font-hand text-2xl leading-none", light ? "text-brand-sun" : "text-brand-coral")}>{eyebrow}</p>
      <h2 className={cn("font-display text-4xl font-medium leading-[1.05] sm:text-5xl", light ? "text-white" : "text-brand-ink")}>
        {parts ? (
          <>
            {parts[0]}
            <span className="relative inline-block whitespace-nowrap">
              <span className={cn("wonk relative z-10", light ? "text-brand-sun" : "text-brand-blue")}>{highlight}</span>
              <Squiggle className={cn("absolute -bottom-2 left-0 z-0 h-3 w-full", light ? "text-brand-sun/60" : "text-brand-sun")} />
            </span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {text && <p className={cn("text-lg leading-relaxed", light ? "text-white/75" : "text-muted-foreground")}>{text}</p>}
    </div>
  );
}
