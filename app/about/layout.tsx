import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — NOKO Pan-Asian Fusion & Bar",
  description:
    "Born in Brixton Village in 2018. NOKO is South London's pan-Asian fusion restaurant built on hand-pulled noodles, binchotan fire, and cocktails that mean something.",
  openGraph: {
    title: "About NOKO",
    description: "Asian soul food for the bold. Three kitchens. One obsession.",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
