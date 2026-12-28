"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Crown } from "lucide-react";

import { site } from "@/lib/site";
import { heroPhoto, slides } from "@/lib/content";
import { Squiggle } from "@/components/site/squiggle";

const line1 = ["A", "little", "kingdom"];
const line2 = ["where", "children"];

function Words({ words, start }: { words: string[]; start: number }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={w + i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.1 + (start + i) * 0.07, type: "spring", stiffness: 120, damping: 18 }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}

// The home page opening: big words, the dance photo in a castle arch and a
// photo you can drag around.
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div aria-hidden="true" className="animate-drift absolute -left-32 top-24 -z-10 size-96 rounded-full bg-brand-sun/20 blur-3xl" />
      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(31,58,147,0.08),transparent_60%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24 lg:pt-10">
        <div className="relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-ink shadow-sm ring-1 ring-brand-ink/5">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-mint opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand-mint" />
            </span>
            Admissions are open
          </motion.p>

          <h1 className="mt-6 font-display text-[3.1rem] font-medium leading-[0.98] text-brand-ink sm:text-7xl xl:text-[5.5rem]">
            <Words words={line1} start={0} />
            <br className="hidden sm:block" />
            <Words words={line2} start={3} />
            <span className="relative inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span className="wonk inline-block text-brand-blue" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.5, type: "spring", stiffness: 120, damping: 18 }}>
                learn by doing.
              </motion.span>
            </span>
          </h1>
          <Squiggle className="-mt-1 ml-[0.2em] h-4 w-56 text-brand-sun sm:w-80" />

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {site.fullName} in Asaripallam, Nagercoil. Run by the {site.trust} and guided by the method of Dr. Maria Montessori.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/admission/" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-sun px-7 text-lg font-bold text-brand-ink shadow-[0_6px_0_-1px_#d99a12] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none">
              Apply for admission <span aria-hidden="true">→</span>
            </Link>
            <a href="#day" className="inline-flex min-h-14 items-center gap-2 rounded-full px-5 font-bold text-brand-ink underline decoration-brand-sun decoration-[3px] underline-offset-[6px] hover:decoration-brand-coral">
              See a day in class
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {slides.slice(0, 4).map((s) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={s.src} src={s.src} alt="" className="size-11 rounded-full object-cover ring-4 ring-paper" />
              ))}
            </div>
            <p className="text-sm leading-snug text-muted-foreground">
              <span className="block font-bold text-brand-ink">Montessori nursery and Std I to V</span>
              West of Medical College, Asaripallam
            </p>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <motion.div initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.2, type: "spring", stiffness: 70, damping: 16 }} className="relative ml-auto w-[88%] lg:w-[82%]">
            <div aria-hidden="true" className="arch absolute inset-0 -translate-x-5 translate-y-5 bg-brand-blue" />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-brand-sky shadow-2xl">
              <motion.div style={{ y: photoY }} className="absolute -inset-y-[8%] inset-x-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={heroPhoto.large} srcSet={`${heroPhoto.small} 1024w, ${heroPhoto.large} 2560w`} sizes="(min-width: 1024px) 40vw, 90vw" alt={heroPhoto.alt} fetchPriority="high" className="animate-kenburns size-full object-cover object-[60%_center]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Spinning badge */}
          <motion.div style={{ rotate: badgeRotate }} aria-hidden="true" className="absolute -top-4 left-0 size-28 sm:size-36">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: "spring" }} className="relative size-full rounded-full bg-brand-sun shadow-lg">
              <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full p-1.5 text-brand-ink">
                <defs><path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text className="fill-current text-[10.5px] font-bold tracking-[0.22em]"><textPath href="#circle">LITTLE KINGDOM · MONTESSORI · NAGERCOIL ·</textPath></text>
              </svg>
              <Crown className="absolute inset-0 m-auto size-9 text-brand-blue sm:size-11" />
            </motion.div>
          </motion.div>

          {/* A photo you can drag */}
          <motion.figure
            drag
            dragConstraints={ref}
            dragElastic={0.2}
            whileDrag={{ scale: 1.06, rotate: 0, cursor: "grabbing" }}
            whileHover={{ rotate: -2 }}
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 1, type: "spring", stiffness: 90, damping: 14 }}
            className="absolute -bottom-8 left-0 w-40 cursor-grab touch-none rounded-xl bg-white p-2 pb-3 shadow-xl sm:w-52"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slides[9].src} alt={slides[9].alt} draggable={false} className="aspect-[4/3] w-full rounded-lg object-cover" />
            <figcaption className="pt-2 text-center font-hand text-lg leading-none text-brand-ink">Literary Association</figcaption>
          </motion.figure>
          <p aria-hidden="true" className="absolute -bottom-16 left-44 hidden rotate-[-4deg] font-hand text-xl text-brand-coral sm:block lg:left-56">← drag me around!</p>
        </div>
      </div>
    </section>
  );
}
