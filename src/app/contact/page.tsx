import type { Metadata } from "next";

import { slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { ContactBlock } from "@/components/site/contact-block";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love to hear from you" highlight="hear from you" text="Call, email or visit the school office near the Medical College, Asaripallam." photo={slides[7]} />
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <ContactBlock />
      </section>
      <Cta />
    </>
  );
}
