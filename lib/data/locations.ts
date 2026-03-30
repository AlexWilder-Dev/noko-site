export type Location = {
  id: "brixton" | "elephant" | "camberwell";
  name: string;
  shortName: string;
  address: string;
  phone: string;
  email: string;
  hours: { days: string; time: string }[];
  coordinates: { lat: number; lng: number };
  transport: { type: "tube" | "bus" | "rail"; lines: string[] }[];
  heroImage: string;
  interiorImage: string;
  color: string;
};

export const locations: Location[] = [
  {
    id: "brixton",
    name: "Brixton Village",
    shortName: "Brixton",
    address: "Unit 4, Brixton Village Market, Coldharbour Lane, London SW9 8PS",
    phone: "+44 20 7733 7778",
    email: "brixton@nokolondon.com",
    hours: [
      { days: "Monday – Tuesday", time: "Closed" },
      { days: "Wednesday – Thursday", time: "12:00 – 22:00" },
      { days: "Friday – Saturday", time: "12:00 – 23:00" },
      { days: "Sunday", time: "12:00 – 21:00" },
    ],
    coordinates: { lat: 51.4627, lng: -0.1145 },
    transport: [
      { type: "tube", lines: ["Victoria line → Brixton"] },
      { type: "bus", lines: ["3", "35", "37", "45", "109", "118", "133"] },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80&auto=format&fit=crop",
    interiorImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop",
    color: "#C9A66B",
  },
  {
    id: "elephant",
    name: "Elephant & Castle",
    shortName: "E&C",
    address: "12 Walworth Road, Elephant & Castle, London SE1 6SP",
    phone: "+44 20 7703 4421",
    email: "ec@nokolondon.com",
    hours: [
      { days: "Monday", time: "Closed" },
      { days: "Tuesday – Thursday", time: "12:00 – 22:30" },
      { days: "Friday – Saturday", time: "12:00 – 23:30" },
      { days: "Sunday", time: "12:00 – 21:30" },
    ],
    coordinates: { lat: 51.4952, lng: -0.1004 },
    transport: [
      { type: "tube", lines: ["Bakerloo line", "Northern line → Elephant & Castle"] },
      { type: "bus", lines: ["12", "35", "40", "45", "68", "171", "176"] },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80&auto=format&fit=crop",
    interiorImage:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=80&auto=format&fit=crop",
    color: "#2D4739",
  },
  {
    id: "camberwell",
    name: "Camberwell",
    shortName: "Camberwell",
    address: "68 Denmark Hill, Camberwell, London SE5 8RZ",
    phone: "+44 20 7703 9912",
    email: "camberwell@nokolondon.com",
    hours: [
      { days: "Monday – Tuesday", time: "Closed" },
      { days: "Wednesday – Thursday", time: "17:00 – 22:00" },
      { days: "Friday", time: "12:00 – 23:00" },
      { days: "Saturday", time: "11:00 – 23:00" },
      { days: "Sunday", time: "11:00 – 21:00" },
    ],
    coordinates: { lat: 51.4714, lng: -0.0888 },
    transport: [
      { type: "rail", lines: ["Denmark Hill (Overground / Thameslink)"] },
      { type: "bus", lines: ["36", "42", "68", "171", "185", "484"] },
    ],
    heroImage:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80&auto=format&fit=crop",
    interiorImage:
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80&auto=format&fit=crop",
    color: "#B33A3A",
  },
];

export const getLocation = (id: string) =>
  locations.find((l) => l.id === id) ?? locations[0];
