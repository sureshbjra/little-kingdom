import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SampleBanner } from "@/components/site/sample-banner";
import { ScrollProgress } from "@/components/site/scroll-progress";

const nunito = Nunito({ variable: "--font-body", subsets: ["latin"] });
const fredoka = Fredoka({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Little Kingdom Montessori School, Nagercoil", template: "%s · Little Kingdom Montessori School" },
  description: "A preview of a new website design for Little Kingdom Montessori School, Asaripallam, Nagercoil.",
  // A sample for the school to review, so search engines should not list it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1f3a93", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ScrollProgress />
        <SampleBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
