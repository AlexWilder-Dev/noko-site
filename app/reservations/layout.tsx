import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reserve a Table — NOKO Pan-Asian Fusion & Bar",
  description:
    "Book a table at NOKO in Brixton Village, Elephant & Castle, or Camberwell. Walk-ins welcome subject to availability. Happy hour Tue–Sat 12–6pm.",
  openGraph: {
    title: "Reserve a Table — NOKO",
    description: "Book your table across any of our three South London locations.",
  },
};

export default function ReservationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
