import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Locations — NOKO Pan-Asian Fusion & Bar",
  description:
    "Find NOKO in Brixton Village Market, Elephant & Castle, and Camberwell. Opening hours, directions, and contact details for all three South London restaurants.",
  openGraph: {
    title: "Locations — NOKO",
    description: "Three kitchens across South London. Brixton · Elephant & Castle · Camberwell.",
  },
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
