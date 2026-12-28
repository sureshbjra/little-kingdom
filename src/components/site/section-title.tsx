export function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className={`flex items-center gap-2 text-xs font-bold tracking-[0.16em] ${light ? "text-brand-sun" : "text-brand-coral"}`}><span aria-hidden="true" className={`h-1 w-8 rounded-full ${light ? "bg-brand-sun" : "bg-brand-coral"}`} />{eyebrow.toUpperCase()}</p>
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${light ? "text-white" : "text-brand-blue"}`}>{title}</h2>
      {text && <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-blue-100" : "text-muted-foreground"}`}>{text}</p>}
    </div>
  );
}
