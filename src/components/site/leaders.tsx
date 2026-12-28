import { about } from "@/lib/content";
import { Reveal } from "@/components/site/reveal";

const people = [
  { role: "Principal", name: "Dr. J. R. Jaya Mary", degrees: "MSW., DME., Phd.", text: about.principal, photo: about.principalPhoto, initials: "JM" },
  { role: "Correspondent", name: "Dr. J. John Ohilvi", degrees: "M.Com., LLB., FCS, Phd.", text: about.correspondent, initials: "JO" },
];

// The people who lead the school, from the lkms.in About Us page.
export function Leaders() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {people.map((p, i) => (
        <Reveal key={p.role} delay={i * 0.1}>
          <article className="group flex h-full flex-col gap-6 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-brand-ink/5 sm:flex-row sm:p-8">
            <div className="arch relative h-48 w-36 shrink-0 overflow-hidden bg-brand-sky sm:h-52">
              {p.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.photo} alt={p.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
              ) : (
                <span className="grid size-full place-items-center bg-brand-blue font-display text-5xl font-medium text-brand-sun">{p.initials}</span>
              )}
            </div>
            <div className="space-y-2">
              <p className="font-hand text-2xl text-brand-coral">{p.role}</p>
              <h3 className="font-display text-3xl font-medium leading-tight text-brand-ink">{p.name}</h3>
              <p className="text-sm font-bold text-brand-blue">{p.degrees}</p>
              <p className="leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
