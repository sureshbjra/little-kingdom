export function SectionTitle({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className={`text-sm font-semibold tracking-[0.12em] ${light ? "text-brand-sun" : "text-brand-amber"}`}>{eyebrow.toUpperCase()}</p>
      <h2 className={`font-display text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-white" : "text-brand-blue"}`}>{title}</h2>
      {text && <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-blue-100" : "text-muted-foreground"}`}>{text}</p>}
    </div>
  );
}
