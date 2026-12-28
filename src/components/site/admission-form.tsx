"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { classes, site } from "@/lib/site";

const input =
  "w-full rounded-2xl border-2 border-brand-ink/10 bg-paper px-4 py-3 text-base text-brand-ink outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15";

// The school's WhatsApp number (its mobile from lkms.in).
const WHATSAPP = site.mobile.replace(/\D/g, "");

type Field = { name: string; label: string; type?: string; required?: boolean; full?: boolean; placeholder?: string; options?: string[]; auto?: string };

const sections: { title: string; fields: Field[] }[] = [
  {
    title: "About the child",
    fields: [
      { name: "child", label: "Child's full name", required: true, placeholder: "As in the birth certificate" },
      { name: "dob", label: "Date of birth", type: "date", required: true },
      { name: "gender", label: "Gender", options: ["Boy", "Girl"], required: true },
      { name: "class", label: "Class applying for", options: classes, required: true },
      { name: "prevSchool", label: "Previous school (if any)", full: true, placeholder: "School name and class studied" },
    ],
  },
  {
    title: "Parent details",
    fields: [
      { name: "father", label: "Father's name", required: true, auto: "name" },
      { name: "mother", label: "Mother's name", required: true },
      { name: "mobile", label: "Mobile number", type: "tel", required: true, placeholder: "10-digit mobile", auto: "tel" },
      { name: "email", label: "Email", type: "email", placeholder: "you@example.com", auto: "email" },
      { name: "address", label: "Home address", full: true, required: true, placeholder: "House, street, town, PIN" },
      { name: "note", label: "Anything the school should know?", full: true, placeholder: "Optional" },
    ],
  },
];


function buildMessage(data: FormData) {
  const lines = ["*Admission Application 2026 – 27*", `*${site.fullName}*`, ""];
  for (const s of sections) {
    lines.push(`*${s.title}*`);
    for (const f of s.fields) {
      let v = String(data.get(f.name) ?? "").trim();
      if (!v) continue;
      if (f.type === "date") v = new Date(v).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      lines.push(`${f.label}: ${v}`);
    }
    lines.push("");
  }
  lines.push("Sent from the school website.");
  return lines.join("\n");
}

// Nothing is stored: the details only go into a WhatsApp message that the parent sends.
export function AdmissionForm() {
  const [sent, setSent] = useState(false);

  return (
    <div className="rounded-[2rem] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(22,32,74,0.4)] ring-1 ring-brand-ink/5 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-3 py-12 text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}>
              <CheckCircle2 className="size-16 text-brand-mint" aria-hidden="true" />
            </motion.span>
            <p className="font-display text-2xl font-medium text-brand-ink">WhatsApp is opening</p>
            <p className="max-w-sm text-muted-foreground">Tap Send in WhatsApp to send the application to the school office. If WhatsApp didn&apos;t open, call {site.phone}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-2 min-h-11 rounded-full border-2 border-brand-ink px-6 font-semibold text-brand-ink">
              Back to the form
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
              const text = buildMessage(new FormData(e.currentTarget));
              window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
              setSent(true);
            }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-brand-sun px-3 py-1 text-sm font-bold text-brand-ink">2026 – 27</span>
              <p className="font-display text-2xl font-medium text-brand-ink">Application form</p>
            </div>
            {sections.map((s, si) => (
              <fieldset key={s.title} className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 flex items-center gap-2 font-hand text-2xl text-brand-coral">
                  <span className="grid size-7 place-items-center rounded-full bg-brand-ink font-sans text-sm font-bold text-white">{si + 1}</span>
                  {s.title}
                </legend>
                {s.fields.map((f) => (
                  <label key={f.name} className={`grid gap-1.5 ${f.full ? "sm:col-span-2" : ""}`}>
                    <span className="text-sm font-semibold text-brand-ink">{f.label}{f.required ? " *" : ""}</span>
                    {f.options ? (
                      f.options.length <= 2 ? (
                        <span className="flex gap-2">
                          {f.options.map((o, i) => (
                            <span key={o} className="flex-1">
                              <input type="radio" name={f.name} value={o} required={f.required} defaultChecked={i === 0} id={`${f.name}-${o}`} className="peer sr-only" />
                              <label htmlFor={`${f.name}-${o}`} className="flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-brand-ink/10 bg-paper font-semibold transition peer-checked:border-brand-blue peer-checked:bg-brand-sky peer-checked:text-brand-blue peer-focus-visible:ring-4 peer-focus-visible:ring-brand-blue/20">{o}</label>
                            </span>
                          ))}
                        </span>
                      ) : (
                        <select name={f.name} required={f.required} className={input} defaultValue="">
                          <option value="" disabled>Choose a class</option>
                          {f.options.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      )
                    ) : f.name === "address" || f.name === "note" ? (
                      <textarea name={f.name} required={f.required} rows={f.name === "address" ? 2 : 3} className={input} placeholder={f.placeholder} />
                    ) : (
                      <input name={f.name} type={f.type ?? "text"} required={f.required} inputMode={f.type === "tel" ? "tel" : undefined} pattern={f.type === "tel" ? "[0-9+ ]{10,14}" : undefined} autoComplete={f.auto} className={input} placeholder={f.placeholder} />
                    )}
                  </label>
                ))}
              </fieldset>
            ))}
            <button type="submit" className="flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 text-lg font-bold text-white shadow-[0_6px_0_-1px_#1a9e4b] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none">
              <MessageCircle className="size-6" aria-hidden="true" /> Send on WhatsApp
            </button>
            <p className="text-center text-xs text-muted-foreground">Your details go only into a WhatsApp message to the school office ({site.mobile}). Nothing is saved on this website.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
