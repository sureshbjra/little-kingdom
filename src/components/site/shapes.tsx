// Soft, playful shapes that float in the background of banners.
export function Shapes({ light = false }: { light?: boolean }) {
  const a = light ? "opacity-25" : "opacity-70";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className={`animate-float absolute left-[6%] top-[18%] size-6 rounded-full bg-brand-sun ${a}`} />
      <span className={`animate-float-slow absolute right-[10%] top-[12%] size-10 rotate-12 rounded-xl bg-brand-coral/70 ${a}`} />
      <span className={`animate-drift absolute bottom-[14%] left-[40%] size-4 rounded-full bg-brand-mint ${a}`} />
      <span className={`animate-float absolute bottom-[22%] right-[30%] size-5 rounded-md bg-brand-grape/60 ${a}`} style={{ animationDelay: "1.5s" }} />
      <svg className={`animate-float-slow absolute left-[55%] top-[10%] size-8 text-brand-rose ${a}`} viewBox="0 0 24 24" fill="currentColor" style={{ animationDelay: "0.8s" }}>
        <path d="M12 2l2.6 6.9L22 9.3l-5.6 4.9L18 22l-6-3.8L6 22l1.6-7.8L2 9.3l7.4-.4z" />
      </svg>
    </div>
  );
}
