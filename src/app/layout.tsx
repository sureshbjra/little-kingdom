import type { Metadata, Viewport } from "next";
import { Baloo_2, Inter } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SampleBanner } from "@/components/site/sample-banner";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: { default: "Little Kingdom Montessori School, Nagercoil – Sample design", template: "%s · Little Kingdom (sample design)" },
  description: "A sample website design for Little Kingdom Montessori School, Asaripallam, Nagercoil, by SB Dev Technologies.",
  // A sample for the school to review, so search engines should not list it.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1e3a8a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${baloo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SampleBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
