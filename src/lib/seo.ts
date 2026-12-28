import type { Metadata } from "next";

import { site } from "@/lib/site";

// Where the site lives. Set NEXT_PUBLIC_SITE_URL to the school's own domain when it moves there.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sureshbjra.github.io/little-kingdom").replace(/\/$/, "");

// Search engines may list the site only once NEXT_PUBLIC_INDEXABLE=true (after the school approves it).
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

// Places near the school, used only in page metadata and structured data (never as hidden text).
export const areas = ["Asaripallam", "Nagercoil", "Vellamadi", "Vellichanthai", "Kanyakumari District", "Tamil Nadu"];

export const keywords = [
  "Montessori school Nagercoil",
  "Montessori school Kanyakumari",
  "Montessori school Asaripallam",
  "Montessori nursery Nagercoil",
  "nursery and primary school Nagercoil",
  "best Montessori school near me",
  "school near Asaripallam Medical College",
  "Montessori school near Vellamadi",
  "Montessori school near Vellichanthai",
  "primary school Kanyakumari district",
  "Little Kingdom Montessori School",
  "LKMS Nagercoil",
  "St. John Foundation school",
  "school admission 2026-27 Nagercoil",
];

const ogImage = "https://lkms.in/wp-content/uploads/2025/06/JES_6232-1024x683.jpg";

export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: title ? `${title} · ${site.name}` : `${site.name}, Nagercoil`,
      description,
      locale: "en_IN",
      images: [{ url: ogImage, width: 1024, height: 683, alt: "Little Kingdom students performing a Bharatanatyam dance" }],
    },
    twitter: { card: "summary_large_image", title: title ?? site.name, description, images: [ogImage] },
  };
}

// Structured data for Google: the school, its trust, address, phones, hours and the areas it serves.
export const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": ["School", "Preschool", "LocalBusiness"],
  "@id": `${SITE_URL}/#school`,
  name: site.name,
  alternateName: [site.fullName, "LKMS"],
  url: `${SITE_URL}/`,
  logo: "https://lkms.in/wp-content/uploads/2024/05/cropped-lkms-270x270.png",
  image: ogImage,
  description: `${site.fullName} in Asaripallam, Nagercoil, run by the ${site.trust}. Montessori nursery and Standard I to V, following the method of Dr. Maria Montessori.`,
  telephone: ["+91-4652-225699", "+91-99655-34894"],
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "West of Medical College, Asaripallam",
    addressLocality: "Nagercoil",
    addressRegion: "Tamil Nadu",
    postalCode: "629201",
    addressCountry: "IN",
  },
  areaServed: areas.map((name) => ({ "@type": "Place", name })),
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "16:30" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:30", closes: "13:00" },
  ],
  parentOrganization: { "@type": "Organization", name: site.trust },
  employee: [
    { "@type": "Person", name: "Dr. J. R. Jaya Mary", jobTitle: "Principal" },
    { "@type": "Person", name: "Dr. J. John Ohilvi", jobTitle: "Correspondent" },
  ],
  hasMap: site.mapsLink,
  sameAs: ["https://lkms.in/"],
};
