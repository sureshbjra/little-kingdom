import type { Metadata } from "next";

import { pageMeta } from "@/lib/seo";

import { slides } from "@/lib/content";
import { PageHero } from "@/components/site/page-hero";
import { ContactBlock } from "@/components/site/contact-block";
import { Cta } from "@/components/site/cta";

export const metadata: Metadata = pageMeta({ title: "Contact Us", description: "Contact Little Kingdom Montessori School, West of Medical College, Asaripallam, Nagercoil 629201. Phone 04652-225699, mobile +91 99655 34894, principallkms@gmail.com.", path: "/contact/" });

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
