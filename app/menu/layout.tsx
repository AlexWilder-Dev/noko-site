import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu — NOKO Pan-Asian Fusion & Bar",
  description:
    "Snacks, dumplings, hand-pulled noodles, robata grill, wings, cocktails, sake and wine. Available across our Brixton, Elephant & Castle and Camberwell locations.",
  openGraph: {
    title: "Menu — NOKO",
    description: "Hand-pulled noodles. Binchotan robata. Cocktails with soul.",
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
