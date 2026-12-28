import type { Metadata } from "next";

import { PageHero } from "@/components/site/page-hero";
import { ContactBlock } from "@/components/site/contact-block";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you" text="Call, email or visit the school office near the Medical College, Asaripallam." />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ContactBlock />
      </section>
    </>
  );
}
