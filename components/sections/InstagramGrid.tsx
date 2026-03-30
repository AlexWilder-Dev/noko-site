"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const posts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80&auto=format",
    alt: "Biang Biang noodles",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=500&q=80&auto=format",
    alt: "Tonkotsu ramen",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80&auto=format",
    alt: "Iberico pork belly",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80&auto=format",
    alt: "Cocktails",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&q=80&auto=format",
    alt: "Crispy wings",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=500&q=80&auto=format",
    alt: "Dim sum platter",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500&q=80&auto=format",
    alt: "Old fashioned cocktail",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=500&q=80&auto=format",
    alt: "Edamame",
  },
];

export function InstagramGrid() {
  return (
    <section className="bg-noko-black py-24 md:py-32">
      <div className="px-6 md:px-10 lg:px-16 mb-12">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">
                @noko_brixton
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,4rem)] text-noko-cream leading-none">
                The feed.
              </h2>
            </div>
            <a
              href="https://instagram.com/noko_brixton"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-noko-muted hover:text-noko-cream transition-colors underline-draw self-start md:self-auto"
            >
              Follow us →
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Masonry-style grid */}
      <div className="px-6 md:px-10 lg:px-16 grid grid-cols-2 md:grid-cols-4 gap-3">
        {posts.map((post, i) => (
          <motion.a
            key={post.id}
            href="https://instagram.com/noko_brixton"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? 0.5 : -0.5 }}
            className={`group relative overflow-hidden bg-noko-charcoal ${
              i === 0 ? "row-span-2" : ""
            }`}
            style={{ aspectRatio: i === 0 ? "1/2.05" : "1/1" }}
          >
            <Image
              src={post.image}
              alt={post.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-noko-black/0 group-hover:bg-noko-black/30 transition-colors duration-300 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-noko-cream text-xs tracking-widest uppercase">
                View post
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
