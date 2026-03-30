import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — NOKO Pan-Asian Fusion & Bar",
  description:
    "Photography from the NOKO kitchens and bars — food, drinks, and the atmosphere of our South London restaurants.",
  openGraph: {
    title: "Gallery — NOKO",
    description: "The visual world of NOKO. Food. Drinks. Vibes.",
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
