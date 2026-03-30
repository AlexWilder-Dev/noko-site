"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  menuItems,
  categories,
  categoryLabels,
  type MenuCategory,
  type LocationId,
  type DietaryTag,
} from "@/lib/data/menu";

const LOCATIONS: { id: LocationId; label: string }[] = [
  { id: "all", label: "All Locations" },
  { id: "brixton", label: "Brixton Village" },
  { id: "elephant", label: "Elephant & Castle" },
  { id: "camberwell", label: "Camberwell" },
];

const DIETARY_FILTERS: { tag: DietaryTag; label: string }[] = [
  { tag: "V", label: "Vegetarian" },
  { tag: "VG", label: "Vegan" },
];

export default function MenuPage() {
  const [activeLocation, setActiveLocation] = useState<LocationId>("all");
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("snacks");
  const [activeDietary, setActiveDietary] = useState<DietaryTag[]>([]);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const filteredItems = menuItems.filter((item) => {
    const locationMatch =
      activeLocation === "all" ||
      item.locations.includes("all") ||
      item.locations.includes(activeLocation);
    const categoryMatch = item.category === activeCategory;
    const dietaryMatch =
      activeDietary.length === 0 ||
      activeDietary.every((tag) => item.dietary.includes(tag));
    return locationMatch && categoryMatch && dietaryMatch;
  });

  const toggleDietary = (tag: DietaryTag) => {
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-noko-black pt-20">
      {/* Hero strip */}
      <div className="border-b border-white/5 px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">The menu</p>
        <h1 className="font-display text-[clamp(3rem,7vw,7rem)] text-noko-cream leading-none">
          What we&apos;re
          <br />
          <span className="text-noko-amber">cooking.</span>
        </h1>
      </div>

      {/* Location tabs — sticky */}
      <div className="sticky top-16 md:top-20 z-30 bg-noko-black/95 backdrop-blur-md border-b border-white/5">
        <div className="px-6 md:px-10 lg:px-16 flex items-center justify-between gap-4 py-0 overflow-x-auto scrollbar-none">
          <div className="flex flex-none">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLocation(loc.id)}
                className={`px-4 md:px-6 py-4 text-xs tracking-widest uppercase whitespace-nowrap border-b-2 transition-all duration-300 ${
                  activeLocation === loc.id
                    ? "border-noko-pink text-noko-cream"
                    : "border-transparent text-noko-muted hover:text-noko-cream"
                }`}
              >
                {loc.label}
              </button>
            ))}
          </div>

          {/* Dietary filters */}
          <div className="flex items-center gap-2 flex-none py-3">
            {DIETARY_FILTERS.map((f) => (
              <button
                key={f.tag}
                onClick={() => toggleDietary(f.tag)}
                className={`px-3 py-1 text-xs tracking-widest uppercase transition-all duration-300 ${
                  activeDietary.includes(f.tag)
                    ? "bg-noko-green text-noko-cream"
                    : "border border-white/10 text-noko-muted hover:text-noko-cream"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex">
        {/* Category sidebar — desktop */}
        <aside
          ref={sidebarRef}
          className="hidden lg:flex flex-col w-52 shrink-0 sticky top-[112px] self-start h-[calc(100vh-112px)] overflow-y-auto border-r border-white/5 py-8"
        >
          {categories.map((cat) => {
            const count = menuItems.filter(
              (i) =>
                i.category === cat &&
                (activeLocation === "all" ||
                  i.locations.includes("all") ||
                  i.locations.includes(activeLocation))
            ).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center justify-between px-6 py-3 text-xs tracking-widest uppercase text-left transition-all duration-300 group ${
                  activeCategory === cat
                    ? "text-noko-amber"
                    : "text-noko-muted hover:text-noko-cream"
                }`}
              >
                <span>{categoryLabels[cat]}</span>
                <span
                  className={`text-[10px] transition-colors ${
                    activeCategory === cat ? "text-noko-amber" : "text-noko-muted/40"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {/* Download PDF */}
          <div className="mt-auto px-6 pb-4">
            <a
              href="#"
              className="text-xs tracking-widest uppercase text-noko-muted hover:text-noko-cream transition-colors underline-draw block"
            >
              Download PDF
            </a>
          </div>
        </aside>

        {/* Mobile category scroll */}
        <div className="lg:hidden sticky top-[105px] z-20 bg-noko-black/95 backdrop-blur-md border-b border-white/5 w-full">
          <div className="flex overflow-x-auto scrollbar-none px-6 py-3 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-none px-4 py-1.5 text-xs tracking-widest uppercase whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-noko-amber text-noko-black"
                    : "border border-white/10 text-noko-muted hover:text-noko-cream"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Menu content */}
        <div className="flex-1 px-6 md:px-10 lg:px-12 py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${activeLocation}-${activeDietary.join()}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            >
              {/* Category heading */}
              <h2 className="font-display text-[clamp(2rem,4vw,4rem)] text-noko-cream mb-10 leading-none">
                {categoryLabels[activeCategory]}
              </h2>

              {filteredItems.length === 0 ? (
                <p className="text-noko-muted text-sm py-12">
                  No items match these filters at this location.
                </p>
              ) : (
                <div className="space-y-3">
                  {/* Signature hero cards first */}
                  {filteredItems
                    .filter((i) => i.isSignature)
                    .map((item) => (
                      <SignatureCard key={item.id} item={item} />
                    ))}

                  {/* Regular grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 mt-2">
                    {filteredItems
                      .filter((i) => !i.isSignature)
                      .map((item, idx) => (
                        <MenuItem key={item.id} item={item} index={idx} />
                      ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SignatureCard({ item }: { item: (typeof menuItems)[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden mb-6"
    >
      <div className="flex flex-col md:flex-row gap-0 border border-white/5 hover:border-noko-amber/30 transition-colors duration-500">
        {item.image && (
          <div className="relative h-48 md:h-auto md:w-72 shrink-0 overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 288px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-noko-black/30" />
          </div>
        )}
        <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className="text-noko-amber text-xs tracking-widest uppercase block mb-1">
                  Signature
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-noko-cream">
                  {item.name}
                </h3>
              </div>
              <span className="font-display text-2xl text-noko-amber shrink-0">
                £{item.price.toFixed(1)}
              </span>
            </div>
            <p className="text-noko-muted text-sm leading-relaxed">{item.description}</p>
          </div>
          <div className="flex gap-2 mt-4">
            {item.dietary.map((tag) => (
              <DietaryBadge key={tag} tag={tag} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MenuItem({ item, index }: { item: (typeof menuItems)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      className="group flex items-start justify-between gap-4 py-5 border-b border-white/5 hover:border-white/10 transition-colors duration-300"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-medium text-noko-cream text-base group-hover:text-noko-amber transition-colors duration-300">
            {item.name}
          </h3>
          {item.dietary.map((tag) => (
            <DietaryBadge key={tag} tag={tag} />
          ))}
        </div>
        <p className="text-noko-muted text-sm leading-relaxed">{item.description}</p>
      </div>
      <span className="font-display text-xl text-noko-amber shrink-0">
        £{item.price.toFixed(1)}
      </span>
    </motion.div>
  );
}

function DietaryBadge({ tag }: { tag: DietaryTag }) {
  const styles: Record<DietaryTag, string> = {
    V: "bg-noko-green/30 text-noko-green border-noko-green/40",
    VG: "bg-noko-green/20 text-green-400 border-green-400/30",
    GF: "text-noko-muted/60 border-white/10",
    SPICY: "text-noko-red border-noko-red/30",
  };
  return (
    <span
      className={`text-[10px] tracking-widest uppercase px-1.5 py-0.5 border ${styles[tag]}`}
    >
      {tag}
    </span>
  );
}
