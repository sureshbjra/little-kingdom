"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

import { classes } from "@/lib/site";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const input =
  "w-full rounded-2xl border-2 border-brand-ink/10 bg-paper px-4 py-3 text-base text-brand-ink outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15";

// Sample only: this design has no server yet, so the form sends nothing.
// Once the school agrees, it can post to their email or an admission dashboard.
export function AdmissionForm() {
  const [sent, setSent] = useState(false);
  const [cls, setCls] = useState(classes[0]);

  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(22,32,74,0.4)] ring-1 ring-brand-ink/5 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 py-12 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
              <CheckCircle2 className="size-16 text-green-600" aria-hidden="true" />
            </motion.span>
            <p className="font-display text-2xl font-bold text-brand-blue">Thank you!</p>
            <p className="text-muted-foreground">The school office will call you soon.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-2 min-h-11 rounded-full border-2 border-brand-blue px-6 font-semibold text-brand-blue">
              Fill another form
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold">Child&apos;s name *</span>
              <input required className={input} placeholder="Full name" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold">Date of birth *</span>
              <input required type="date" className={input} />
            </label>
            <div className="grid gap-1.5">
              <span id="class-label" className="text-sm font-semibold">Class applying for *</span>
              <Select value={cls} onValueChange={setCls}>
                <SelectTrigger aria-labelledby="class-label"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {classes.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold">Parent&apos;s name *</span>
              <input required className={input} placeholder="Full name" autoComplete="name" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold">Mobile number *</span>
              <input required type="tel" inputMode="tel" className={input} placeholder="10-digit mobile" autoComplete="tel" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-semibold">Email</span>
              <input type="email" className={input} placeholder="you@example.com" autoComplete="email" />
            </label>
            <label className="grid gap-1.5 sm:col-span-2">
              <span className="text-sm font-semibold">Anything we should know?</span>
              <textarea rows={3} className={input} placeholder="Optional" />
            </label>
            <button type="submit" className="min-h-14 rounded-full bg-brand-sun py-4 text-lg font-bold text-brand-ink shadow-[0_6px_0_-1px_#d99a12] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none sm:col-span-2">
              Send application
            </button>
            <p className="text-center text-xs text-muted-foreground sm:col-span-2">Sample form for this design. It does not send anything yet.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
