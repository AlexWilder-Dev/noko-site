import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { JsonLd } from "@/components/JsonLd";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOKO — Pan-Asian Fusion & Bar | London",
    template: "%s | NOKO London",
  },
  description:
    "Three kitchens. One obsession. Pan-Asian fusion & bar in Brixton Village, Elephant & Castle, and Camberwell. Dumplings, noodles, robata, and cocktails with soul.",
  keywords:
    "NOKO, Pan-Asian, fusion restaurant, London, Brixton, Elephant Castle, Camberwell, ramen, dumplings, cocktails, robata",
  metadataBase: new URL("https://nokolondon.com"),
  openGraph: {
    title: "NOKO — Pan-Asian Fusion & Bar",
    description: "Fusion. But not as you know it.",
    type: "website",
    locale: "en_GB",
    siteName: "NOKO London",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOKO — Pan-Asian Fusion & Bar",
    description: "Fusion. But not as you know it.",
    site: "@noko_brixton",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${anton.variable} ${dmSans.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="bg-noko-black text-noko-cream">
        {/* Skip to main content — keyboard / screen reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-noko-pink focus:text-noko-black focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase"
        >
          Skip to content
        </a>

        {/* Film grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Custom cursor — pointer devices only */}
        <CustomCursor />

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
