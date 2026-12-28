"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

// Words light up one by one as you scroll past the quote.
export function ScrollQuote({ text, by }: { text: string; by: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <figure ref={ref} className="mx-auto max-w-5xl">
      <blockquote className="font-display text-[2rem] font-medium leading-[1.15] sm:text-5xl lg:text-6xl">
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((w, i) => (
            <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </span>
      </blockquote>
      <figcaption className="mt-6 font-hand text-2xl text-brand-coral">— {by}</figcaption>
    </figure>
  );
}

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}
