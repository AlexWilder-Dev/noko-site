"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { locations } from "@/lib/data/locations";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function LocationsPreview() {
  return (
    <section className="bg-noko-green py-24 md:py-32">
      <div className="px-6 md:px-10 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
            <div>
              <p className="text-noko-cream/40 text-xs tracking-[0.3em] uppercase mb-3">
                South London
              </p>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-noko-cream leading-none">
                Find us.
              </h2>
            </div>
            <Link
              href="/locations"
              className="text-xs tracking-widest uppercase text-noko-cream/50 hover:text-noko-cream transition-colors underline-draw self-start md:self-auto"
            >
              All locations →
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
            >
              <Link href="/locations" className="group block">
                {/* Image */}
                <div className="relative h-[320px] overflow-hidden mb-5">
                  <Image
                    src={loc.heroImage}
                    alt={loc.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noko-black/70 to-transparent" />
                  {/* Number */}
                  <span className="absolute top-4 right-4 font-display text-6xl text-noko-cream/10 select-none">
                    0{i + 1}
                  </span>
                </div>

                {/* Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-noko-cream group-hover:text-noko-amber transition-colors duration-300 mb-1">
                      {loc.name}
                    </h3>
                    <p className="text-noko-cream/50 text-sm">
                      {loc.address.split(",").slice(0, 2).join(",")}
                    </p>
                  </div>
                  <motion.span
                    className="text-noko-amber text-xl mt-1"
                    animate={{ x: 0 }}
                    whileHover={{ x: 4 }}
                  >
                    →
                  </motion.span>
                </div>

                {/* Hours snippet */}
                <div className="mt-3 pt-3 border-t border-noko-cream/10">
                  <p className="text-noko-cream/40 text-xs">
                    {loc.hours.find((h) => !h.time.includes("Closed"))?.days} ·{" "}
                    {loc.hours.find((h) => !h.time.includes("Closed"))?.time}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
