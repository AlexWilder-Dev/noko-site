"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type Category = "all" | "food" | "drinks" | "vibes";

const gallery: { id: number; src: string; alt: string; category: Exclude<Category, "all">; wide?: boolean }[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80&auto=format",
    alt: "Biang Biang Noodles",
    category: "food",
    wide: true,
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&q=80&auto=format",
    alt: "Tonkotsu Ramen",
    category: "food",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80&auto=format",
    alt: "NOKO Sour cocktail",
    category: "drinks",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80&auto=format",
    alt: "Brixton Village interior",
    category: "vibes",
    wide: true,
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format",
    alt: "Ibérico Pork Belly",
    category: "food",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80&auto=format",
    alt: "Umami Old Fashioned",
    category: "drinks",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800&q=80&auto=format",
    alt: "Dim sum platter",
    category: "food",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format",
    alt: "Atmospheric dining room",
    category: "vibes",
    wide: true,
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80&auto=format",
    alt: "Gochujang Wings",
    category: "food",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80&auto=format",
    alt: "Camberwell exterior",
    category: "vibes",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1590577976322-3d2d6a2130f8?w=800&q=80&auto=format",
    alt: "Wagyu Tataki",
    category: "food",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=800&q=80&auto=format",
    alt: "Bar setup",
    category: "drinks",
    wide: true,
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "food", label: "Food" },
  { id: "drinks", label: "Drinks" },
  { id: "vibes", label: "Vibes" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [lightbox, setLightbox] = useState<(typeof gallery)[0] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = gallery.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const openLightbox = useCallback(
    (item: (typeof gallery)[0]) => {
      setLightbox(item);
      setLightboxIndex(filtered.findIndex((i) => i.id === item.id));
    },
    [filtered]
  );

  const navigate = useCallback(
    (dir: 1 | -1) => {
      const next = (lightboxIndex + dir + filtered.length) % filtered.length;
      setLightboxIndex(next);
      setLightbox(filtered[next]);
    },
    [lightboxIndex, filtered]
  );

  return (
    <div className="min-h-screen bg-noko-black pt-20">
      {/* Header */}
      <div className="px-6 md:px-10 lg:px-16 py-12 md:py-16 border-b border-white/5">
        <ScrollReveal>
          <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">Gallery</p>
          <h1 className="font-display text-[clamp(3rem,7vw,7rem)] text-noko-cream leading-none">
            The visual.
          </h1>
        </ScrollReveal>
      </div>

      {/* Category filter */}
      <div className="px-6 md:px-10 lg:px-16 py-6 flex gap-2 border-b border-white/5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-1.5 text-xs tracking-widest uppercase transition-all duration-300 ${
              activeCategory === cat.id
                ? "bg-noko-cream text-noko-black"
                : "border border-white/10 text-noko-muted hover:text-noko-cream"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <div className="px-6 md:px-10 lg:px-16 py-10">
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer break-inside-avoid overflow-hidden"
                style={{ aspectRatio: item.wide ? "16/9" : "4/5" }}
                onClick={() => openLightbox(item)}
                data-cursor-hover
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-noko-black/0 group-hover:bg-noko-black/40 transition-all duration-400 flex items-end p-4">
                  <p className="text-noko-cream text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform">
                    {item.alt}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9990] flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-noko-black/95 backdrop-blur-md" />

            {/* Image */}
            <motion.div
              key={lightbox.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 max-w-5xl max-h-[85vh] w-full mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: lightbox.wide ? "16/9" : "4/5", maxHeight: "85vh" }}
              >
                <Image
                  src={lightbox.src}
                  alt={lightbox.alt}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>
              <p className="text-noko-muted text-xs tracking-widest uppercase text-center mt-4">
                {lightbox.alt}
              </p>
            </motion.div>

            {/* Nav buttons */}
            <button
              className="absolute left-4 md:left-8 z-10 text-noko-cream/60 hover:text-noko-cream transition-colors text-3xl"
              onClick={(e) => { e.stopPropagation(); navigate(-1); }}
            >
              ←
            </button>
            <button
              className="absolute right-4 md:right-8 z-10 text-noko-cream/60 hover:text-noko-cream transition-colors text-3xl"
              onClick={(e) => { e.stopPropagation(); navigate(1); }}
            >
              →
            </button>

            {/* Close */}
            <button
              className="absolute top-6 right-6 z-10 text-noko-cream/60 hover:text-noko-cream transition-colors text-2xl"
              onClick={() => setLightbox(null)}
            >
              ✕
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-noko-muted text-xs">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
