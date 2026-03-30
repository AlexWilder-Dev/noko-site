import { locations } from "@/lib/data/locations";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      // Organisation
      {
        "@type": "Organization",
        "@id": "https://nokolondon.com/#organization",
        name: "NOKO",
        url: "https://nokolondon.com",
        logo: "https://nokolondon.com/images/noko-logo.png",
        sameAs: ["https://www.instagram.com/noko_brixton/"],
      },
      // Each location as a separate Restaurant entity
      ...locations.map((loc) => ({
        "@type": "Restaurant",
        "@id": `https://nokolondon.com/#${loc.id}`,
        name: `NOKO ${loc.name}`,
        description:
          "Pan-Asian fusion restaurant and bar. Hand-pulled noodles, binchotan robata, and cocktails with soul.",
        url: "https://nokolondon.com",
        telephone: loc.phone,
        email: loc.email,
        image: loc.heroImage,
        servesCuisine: ["Pan-Asian", "Japanese", "Chinese", "Korean", "Fusion"],
        priceRange: "££",
        currenciesAccepted: "GBP",
        paymentAccepted: "Credit Card, Debit Card, Cash",
        address: {
          "@type": "PostalAddress",
          streetAddress: loc.address.split(",").slice(0, 2).join(",").trim(),
          addressLocality: "London",
          addressCountry: "GB",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: loc.coordinates.lat,
          longitude: loc.coordinates.lng,
        },
        openingHoursSpecification: loc.hours
          .filter((h) => h.time !== "Closed")
          .map((h) => {
            const [open, close] = h.time.split(" – ");
            return {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: parseDays(h.days),
              opens: open,
              closes: close,
            };
          }),
        parentOrganization: { "@id": "https://nokolondon.com/#organization" },
        hasMenu: "https://nokolondon.com/menu",
        reservations: "https://nokolondon.com/reservations",
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function parseDays(days: string): string[] {
  const map: Record<string, string> = {
    Monday: "Monday",
    Tuesday: "Tuesday",
    Wednesday: "Wednesday",
    Thursday: "Thursday",
    Friday: "Friday",
    Saturday: "Saturday",
    Sunday: "Sunday",
  };
  // Handle ranges like "Wednesday – Thursday"
  if (days.includes("–")) {
    const [start, end] = days.split(" – ").map((d) => d.trim());
    const order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const startIdx = order.indexOf(start);
    const endIdx = order.indexOf(end);
    if (startIdx !== -1 && endIdx !== -1) {
      return order.slice(startIdx, endIdx + 1);
    }
  }
  return Object.keys(map).filter((d) => days.includes(d));
}
