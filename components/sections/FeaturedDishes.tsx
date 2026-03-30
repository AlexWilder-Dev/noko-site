"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const dishes = [
  {
    name: "Biang Biang Noodles",
    tag: "Signature",
    price: "£14.5",
    desc: "Hand-pulled wide belts, complex chilli, minced pork",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80&auto=format",
    color: "#B33A3A",
  },
  {
    name: "Ibérico Pork Belly",
    tag: "Robata",
    price: "£19.5",
    desc: "Binchotan-grilled, white miso, pickled daikon, yuzu",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80&auto=format",
    color: "#C9A66B",
  },
  {
    name: "NOKO Tonkotsu",
    tag: "Noodles",
    price: "£16.0",
    desc: "72-hour broth, chashu belly, soft egg, mayu",
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600&q=80&auto=format",
    color: "#2D4739",
  },
  {
    name: "Truffle Wagyu Siu Mai",
    tag: "Dumplings",
    price: "£18.0",
    desc: "A5 wagyu, black truffle, quail egg, soy caramel",
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&q=80&auto=format",
    color: "#E8B4B8",
  },
];

export function FeaturedDishes() {
  return (
    <section className="bg-noko-black py-24 md:py-32 overflow-hidden">
      <div className="px-6 md:px-10 lg:px-16 mb-12">
        <ScrollReveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">Signature cuts</p>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-noko-cream leading-none">
                The dishes
                <br />
                <span className="text-noko-amber">people come back for.</span>
              </h2>
            </div>
            <Link
              href="/menu"
              className="hidden md:block text-xs tracking-widest uppercase text-noko-muted hover:text-noko-cream transition-colors underline-draw"
            >
              Full menu →
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Horizontal scroll cards */}
      <div
        className="flex gap-4 px-6 md:px-10 lg:px-16 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {dishes.map((dish, i) => (
          <DishCard key={dish.name} dish={dish} index={i} />
        ))}
      </div>

      <div className="px-6 md:px-10 lg:px-16 mt-8 md:hidden">
        <Link
          href="/menu"
          className="text-xs tracking-widest uppercase text-noko-muted hover:text-noko-cream transition-colors underline-draw"
        >
          Full menu →
        </Link>
      </div>
    </section>
  );
}

function DishCard({ dish, index }: { dish: (typeof dishes)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.76, 0, 0.24, 1] }}
      className="group flex-none w-[280px] md:w-[340px] snap-start"
    >
      <Link href="/menu" className="block">
        {/* Image container */}
        <div className="relative h-[380px] md:h-[440px] overflow-hidden bg-noko-charcoal mb-4">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="340px"
          />
          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-noko-black/80 via-transparent to-transparent" />
          {/* Tag */}
          <div
            className="absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase"
            style={{ backgroundColor: dish.color + "33", color: dish.color, border: `1px solid ${dish.color}44` }}
          >
            {dish.tag}
          </div>
          {/* Price */}
          <div className="absolute bottom-4 right-4 font-display text-2xl text-noko-amber">
            {dish.price}
          </div>
        </div>

        {/* Info */}
        <h3 className="font-display text-xl text-noko-cream group-hover:text-noko-amber transition-colors duration-300 mb-1">
          {dish.name}
        </h3>
        <p className="text-noko-muted text-sm leading-relaxed">{dish.desc}</p>
      </Link>
    </motion.div>
  );
}
