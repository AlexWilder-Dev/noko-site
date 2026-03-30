export type DietaryTag = "V" | "VG" | "GF" | "SPICY";
export type LocationId = "brixton" | "elephant" | "camberwell" | "all";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  locations: LocationId[];
  dietary: DietaryTag[];
  isSignature: boolean;
  image?: string;
};

export type MenuCategory =
  | "snacks"
  | "dumplings"
  | "noodles"
  | "robata"
  | "plates"
  | "wings"
  | "cocktails"
  | "sake"
  | "wine";

export const categoryLabels: Record<MenuCategory, string> = {
  snacks: "Snacks",
  dumplings: "Dumplings",
  noodles: "Noodles",
  robata: "Robata",
  plates: "Plates",
  wings: "Wings",
  cocktails: "Cocktails",
  sake: "Sake",
  wine: "Wine",
};

export const menuItems: MenuItem[] = [
  // SNACKS
  {
    id: "edamame",
    name: "Truffle Edamame",
    description: "Steamed edamame, black truffle oil, flaked sea salt",
    price: 5.5,
    category: "snacks",
    locations: ["all"],
    dietary: ["V", "VG", "GF"],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80",
  },
  {
    id: "gyoza-veg",
    name: "Crispy Vegetable Gyoza",
    description: "Pan-fried with shiitake, cabbage & ginger. Ponzu dipping sauce",
    price: 8.5,
    category: "snacks",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
  {
    id: "karaage",
    name: "Chicken Karaage",
    description: "Double-fried thigh meat, kewpie mayo, pickled ginger, togarashi",
    price: 9.0,
    category: "snacks",
    locations: ["all"],
    dietary: [],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
  },
  {
    id: "bao-pork",
    name: "Braised Pork Bao",
    description: "Slow-braised belly, hoisin glaze, quick-pickled cucumber, crispy shallots",
    price: 7.5,
    category: "snacks",
    locations: ["all"],
    dietary: [],
    isSignature: false,
  },
  {
    id: "bao-tofu",
    name: "Crispy Tofu Bao",
    description: "Agedashi tofu, spicy miso, spring onion, sesame",
    price: 7.0,
    category: "snacks",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
  {
    id: "shishito",
    name: "Blistered Shishito",
    description: "Padron-style, miso butter, bonito flakes, yuzu kosho",
    price: 6.5,
    category: "snacks",
    locations: ["brixton", "elephant"],
    dietary: ["GF"],
    isSignature: false,
  },

  // DUMPLINGS
  {
    id: "xo-prawn",
    name: "XO Prawn Har Gow",
    description: "Crystal-skin dumplings, tiger prawn & bamboo shoot, XO chilli sauce",
    price: 12.0,
    category: "dumplings",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80",
  },
  {
    id: "siu-mai",
    name: "Pork & Prawn Siu Mai",
    description: "Open-top dumplings, shiitake mushroom, tobiko, dashi broth",
    price: 11.5,
    category: "dumplings",
    locations: ["all"],
    dietary: [],
    isSignature: false,
  },
  {
    id: "truffle-siu-mai",
    name: "Truffle Wagyu Siu Mai",
    description: "A5 wagyu, black truffle, quail egg, soy caramel",
    price: 18.0,
    category: "dumplings",
    locations: ["brixton", "elephant"],
    dietary: ["GF"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
  },
  {
    id: "chilli-wontons",
    name: "Chilli Oil Wontons",
    description: "Pork & chive wontons in house chilli oil, garlic, Sichuan pepper",
    price: 10.5,
    category: "dumplings",
    locations: ["all"],
    dietary: ["SPICY"],
    isSignature: false,
  },
  {
    id: "mushroom-dumpling",
    name: "Wild Mushroom Dumpling",
    description: "Foraged mushrooms, truffle cream, chive oil, crispy garlic",
    price: 10.0,
    category: "dumplings",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },

  // NOODLES
  {
    id: "biang-biang",
    name: "Biang Biang Noodles",
    description: "Hand-pulled wide belts in a complex chilli sauce, minced pork, black vinegar, Sichuan peppercorn. A signature dish.",
    price: 14.5,
    category: "noodles",
    locations: ["all"],
    dietary: ["SPICY"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
  },
  {
    id: "dan-dan",
    name: "Dan Dan Noodles",
    description: "Thin wheat noodles, Sichuan sesame paste, chilli crisp, preserved vegetables, minced pork",
    price: 13.5,
    category: "noodles",
    locations: ["all"],
    dietary: ["SPICY"],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80",
  },
  {
    id: "ramen-tonkotsu",
    name: "NOKO Tonkotsu Ramen",
    description: "72-hour pork bone broth, chashu belly, soft egg, nori, bamboo, mayu",
    price: 16.0,
    category: "noodles",
    locations: ["all"],
    dietary: [],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&q=80",
  },
  {
    id: "cold-soba",
    name: "Cold Sesame Soba",
    description: "Buckwheat noodles, tahini-miso dressing, cucumber, toasted sesame, chilli threads",
    price: 13.0,
    category: "noodles",
    locations: ["all"],
    dietary: ["V", "VG", "GF"],
    isSignature: false,
  },
  {
    id: "udon-wagyu",
    name: "Wagyu Sukiyaki Udon",
    description: "Fat udon, thinly sliced A4 wagyu, sukiyaki broth, soft egg, spring onion",
    price: 22.0,
    category: "noodles",
    locations: ["brixton", "camberwell"],
    dietary: [],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
  },

  // ROBATA
  {
    id: "iberico-belly",
    name: "Ibérico Pork Belly",
    description: "Glazed over binchotan, white miso, mirin, pickled daikon, yuzu. The dish that started it all.",
    price: 19.5,
    category: "robata",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
  },
  {
    id: "chicken-skewer",
    name: "Yakitori Thigh",
    description: "Binchotan-grilled free-range chicken, tare glaze, shichimi, lemon",
    price: 9.0,
    category: "robata",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: false,
  },
  {
    id: "wagyu-skewer",
    name: "A5 Wagyu Tataki",
    description: "Lightly seared over charcoal, ponzu, wasabi cream, pickled shallot",
    price: 28.0,
    category: "robata",
    locations: ["brixton", "elephant"],
    dietary: ["GF"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1590577976322-3d2d6a2130f8?w=400&q=80",
  },
  {
    id: "king-prawn",
    name: "King Prawn Robata",
    description: "Whole tiger prawns, yuzu butter, tobanjan, spring onion oil",
    price: 16.5,
    category: "robata",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: false,
  },
  {
    id: "aubergine-robata",
    name: "Charred Aubergine",
    description: "Whole aubergine over coals, den miso, tofu cream, walnut, crispy buckwheat",
    price: 11.5,
    category: "robata",
    locations: ["all"],
    dietary: ["V", "VG", "GF"],
    isSignature: false,
  },

  // PLATES
  {
    id: "mapo-tofu",
    name: "Mapo Tofu",
    description: "Silken tofu in piquant doubanjiang & black bean sauce, minced pork, Sichuan pepper, chilli oil",
    price: 14.0,
    category: "plates",
    locations: ["all"],
    dietary: ["SPICY"],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",
  },
  {
    id: "ox-cheek",
    name: "Red-Braised Ox Cheek",
    description: "Slow-braised in Shaoxing wine & soy, steamed rice, gremolata, spring onion",
    price: 22.0,
    category: "plates",
    locations: ["brixton", "camberwell"],
    dietary: ["GF"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1608835291093-394b0c943a75?w=400&q=80",
  },
  {
    id: "tofu-steak",
    name: "Tofu Steak",
    description: "Pressed tofu, black garlic butter, king oyster mushroom, crispy capers, kombu dashi",
    price: 15.0,
    category: "plates",
    locations: ["all"],
    dietary: ["V", "GF"],
    isSignature: false,
  },

  // WINGS
  {
    id: "wings-gochujang",
    name: "Gochujang Sticky Wings",
    description: "Double-fried, Korean chilli paste glaze, sesame, spring onion, cooling cucumber",
    price: 12.5,
    category: "wings",
    locations: ["all"],
    dietary: ["SPICY"],
    isSignature: false,
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80",
  },
  {
    id: "wings-miso",
    name: "White Miso Butter Wings",
    description: "Oven-finished, white miso & brown butter glaze, lemon zest, togarashi",
    price: 12.5,
    category: "wings",
    locations: ["all"],
    dietary: [],
    isSignature: false,
  },
  {
    id: "wings-yuzu",
    name: "Yuzu & Honey Crispy Wings",
    description: "Crispy skin, yuzu honey glaze, pickled red onion, sesame crumble",
    price: 12.5,
    category: "wings",
    locations: ["all"],
    dietary: [],
    isSignature: false,
  },

  // COCKTAILS
  {
    id: "noko-sour",
    name: "NOKO Sour",
    description: "Roku gin, yuzu juice, egg white, house sugar, Peychaud's bitters",
    price: 12.0,
    category: "cocktails",
    locations: ["all"],
    dietary: [],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80",
  },
  {
    id: "lychee-martini",
    name: "Lychee Martini",
    description: "Ketel One vodka, lychee liqueur, fresh lychee purée, rose water mist",
    price: 13.0,
    category: "cocktails",
    locations: ["all"],
    dietary: [],
    isSignature: false,
  },
  {
    id: "shiso-spritz",
    name: "Shiso Spritz",
    description: "Aperol, white rum, shiso syrup, prosecco, cucumber",
    price: 11.5,
    category: "cocktails",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
  {
    id: "brixton-mule",
    name: "Brixton Mule",
    description: "Ginger vodka, yuzu, ginger beer, Sichuan pepper tincture, lime",
    price: 11.5,
    category: "cocktails",
    locations: ["brixton"],
    dietary: ["V", "VG", "GF"],
    isSignature: false,
  },
  {
    id: "umami-old-fashioned",
    name: "Umami Old Fashioned",
    description: "Suntory Toki whisky, miso-washed, shiitake bitters, cherry, orange",
    price: 14.0,
    category: "cocktails",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: true,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80",
  },
  {
    id: "non-alc-yuzu",
    name: "Yuzu Highball (0%)",
    description: "Seedlip Spice, yuzu, ginger, soda, mint — zero proof, full flavour",
    price: 8.5,
    category: "cocktails",
    locations: ["all"],
    dietary: ["V", "VG", "GF"],
    isSignature: false,
  },

  // SAKE
  {
    id: "sake-junmai",
    name: "Hakutsuru Junmai",
    description: "Clean, dry, medium body. Works with everything.",
    price: 8.5,
    category: "sake",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: false,
  },
  {
    id: "sake-daiginjo",
    name: "Dassai 45 Daiginjo",
    description: "Fruity, floral, silky finish. Sip slowly.",
    price: 13.0,
    category: "sake",
    locations: ["brixton", "elephant"],
    dietary: ["GF"],
    isSignature: false,
  },
  {
    id: "sake-sparkling",
    name: "Mio Sparkling Sake",
    description: "Light, effervescent, slightly sweet. The aperitif.",
    price: 10.0,
    category: "sake",
    locations: ["all"],
    dietary: ["GF"],
    isSignature: false,
  },

  // WINE
  {
    id: "wine-orange",
    name: "Ramato Orange, Friuli",
    description: "Pinot Grigio on skin. Amber, textural, a bit wild.",
    price: 9.5,
    category: "wine",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
  {
    id: "wine-white",
    name: "Grüner Veltliner, Wachau",
    description: "Dry, peppery, mineral. Classic with robata.",
    price: 9.0,
    category: "wine",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
  {
    id: "wine-red",
    name: "Xinomavro, Naoussa",
    description: "Greek red, earthy, structured. Built for slow-braised.",
    price: 10.5,
    category: "wine",
    locations: ["all"],
    dietary: ["V", "VG"],
    isSignature: false,
  },
];

export const getMenuByCategory = (category: MenuCategory, location?: LocationId) =>
  menuItems.filter(
    (item) =>
      item.category === category &&
      (!location ||
        location === "all" ||
        item.locations.includes("all") ||
        item.locations.includes(location))
  );

export const categories: MenuCategory[] = [
  "snacks",
  "dumplings",
  "noodles",
  "robata",
  "plates",
  "wings",
  "cocktails",
  "sake",
  "wine",
];
