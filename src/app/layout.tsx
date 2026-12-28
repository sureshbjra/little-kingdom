import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/site/header";
import { AdmissionBar } from "@/components/site/admission-bar";
import { Footer } from "@/components/site/footer";
import { BottomDock } from "@/components/site/bottom-dock";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { INDEXABLE, SITE_URL, keywords, pageMeta, schoolJsonLd } from "@/lib/seo";

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const heading = Fraunces({ variable: "--font-heading", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"] });
const hand = Caveat({ variable: "--font-handwriting", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: "Little Kingdom Montessori School, Asaripallam, Nagercoil", template: "%s · Little Kingdom Montessori School, Nagercoil" },
  applicationName: "Little Kingdom Montessori School",
  keywords,
  ...pageMeta({
    description: "Little Kingdom Montessori Nursery and Primary School, West of Medical College, Asaripallam, Nagercoil, Kanyakumari District. Montessori nursery and Standard I to V, run by the St. John Foundation. Admission open 2026-27.",
    path: "/",
  }),
  // Kept out of search results until the school approves the site (set NEXT_PUBLIC_INDEXABLE=true).
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  other: { "geo.region": "IN-TN", "geo.placename": "Asaripallam, Nagercoil" },
};

export const viewport: Viewport = { themeColor: "#fbf6ec", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${hand.variable} h-full antialiased`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd) }} />
      </head>
      <body className="flex min-h-full flex-col pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <ScrollProgress />
        <AdmissionBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BottomDock />
      </body>
    </html>
  );
}
