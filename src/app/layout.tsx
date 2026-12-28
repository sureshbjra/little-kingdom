import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/site/header";
import { AdmissionBar } from "@/components/site/admission-bar";
import { Footer } from "@/components/site/footer";
import { BottomDock } from "@/components/site/bottom-dock";
import { ScrollProgress } from "@/components/site/scroll-progress";

const body = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const heading = Fraunces({ variable: "--font-heading", subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"] });
const hand = Caveat({ variable: "--font-handwriting", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Little Kingdom Montessori School, Nagercoil", template: "%s · Little Kingdom Montessori School" },
  description: "A preview of a new website design for Little Kingdom Montessori School, Asaripallam, Nagercoil.",
  // A sample for the school to review, so search engines should not list it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#fbf6ec", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable} ${hand.variable} h-full antialiased`}>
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
