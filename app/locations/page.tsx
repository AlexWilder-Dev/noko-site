"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { locations } from "@/lib/data/locations";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-noko-black pt-20">
      {/* Hero */}
      <div className="px-6 md:px-10 lg:px-16 py-12 md:py-20 border-b border-white/5">
        <ScrollReveal>
          <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">South London</p>
          <h1 className="font-display text-[clamp(3rem,8vw,8rem)] text-noko-cream leading-none">
            Three kitchens.
            <br />
            <span className="text-noko-amber">One soul.</span>
          </h1>
        </ScrollReveal>
      </div>

      {/* Location cards — stacked full-width */}
      <div>
        {locations.map((loc, i) => (
          <LocationSection key={loc.id} loc={loc} index={i} />
        ))}
      </div>
    </div>
  );
}

function LocationSection({ loc, index }: { loc: (typeof locations)[0]; index: number }) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const isEven = index % 2 === 0;

  return (
    <section
      className="relative border-b border-white/5 overflow-hidden"
      style={{ backgroundColor: index === 1 ? "#1a2420" : "#1A1A1A" }}
    >
      <div className={`grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]`}>
        {/* Image */}
        <motion.div
          className={`relative h-[50vh] lg:h-auto order-first ${
            !isEven ? "lg:order-last" : ""
          }`}
          initial={{ opacity: 0, x: isEven ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image
            src={loc.heroImage}
            alt={loc.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isEven
                ? "linear-gradient(to right, transparent 60%, #1A1A1A)"
                : "linear-gradient(to left, transparent 60%, #1a2420)",
            }}
          />
          {/* Location number watermark */}
          <span
            className="absolute bottom-4 left-4 font-display text-[8rem] leading-none select-none pointer-events-none"
            style={{ color: loc.color + "20" }}
          >
            0{index + 1}
          </span>
        </motion.div>

        {/* Info */}
        <motion.div
          className={`flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 lg:py-20 ${
            !isEven ? "lg:pr-12" : ""
          }`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Name & colour accent */}
          <div className="mb-8">
            <div
              className="w-8 h-0.5 mb-5"
              style={{ backgroundColor: loc.color }}
            />
            <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-noko-cream leading-none mb-2">
              {loc.name}
            </h2>
          </div>

          {/* Contact */}
          <div className="space-y-3 mb-8">
            {/* Address */}
            <button
              onClick={() => copyToClipboard(loc.address, "address")}
              className="group flex items-start gap-3 text-left w-full"
              title="Copy address"
            >
              <span className="text-noko-muted text-xs uppercase tracking-widest mt-0.5 w-12 shrink-0">
                Addr.
              </span>
              <span className="text-noko-cream/80 text-sm leading-relaxed group-hover:text-noko-cream transition-colors">
                {loc.address}
              </span>
              <AnimatePresence>
                {copied === "address" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-noko-green text-xs shrink-0 mt-0.5"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Phone */}
            <button
              onClick={() => copyToClipboard(loc.phone, "phone")}
              className="group flex items-center gap-3 w-full"
            >
              <span className="text-noko-muted text-xs uppercase tracking-widest w-12 shrink-0">Tel.</span>
              <a
                href={`tel:${loc.phone}`}
                className="text-noko-cream/80 text-sm group-hover:text-noko-cream transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                {loc.phone}
              </a>
              <AnimatePresence>
                {copied === "phone" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-noko-green text-xs"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Email */}
            <button
              onClick={() => copyToClipboard(loc.email, "email")}
              className="group flex items-center gap-3 w-full"
            >
              <span className="text-noko-muted text-xs uppercase tracking-widest w-12 shrink-0">
                Email
              </span>
              <a
                href={`mailto:${loc.email}`}
                className="text-noko-cream/80 text-sm group-hover:text-noko-cream transition-colors underline-draw"
                onClick={(e) => e.stopPropagation()}
              >
                {loc.email}
              </a>
              <AnimatePresence>
                {copied === "email" && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-noko-green text-xs"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Hours */}
          <div className="mb-8">
            <p className="text-noko-muted text-xs tracking-widest uppercase mb-4">Opening hours</p>
            <div className="space-y-2">
              {loc.hours.map((h) => (
                <div key={h.days} className="flex justify-between items-baseline gap-8">
                  <span className="text-noko-cream/60 text-sm">{h.days}</span>
                  <span
                    className={`text-sm font-medium ${
                      h.time === "Closed" ? "text-noko-muted" : "text-noko-cream"
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Transport */}
          <div className="mb-10">
            <p className="text-noko-muted text-xs tracking-widest uppercase mb-3">Getting here</p>
            <div className="space-y-2">
              {loc.transport.map((t) => (
                <div key={t.type} className="flex items-start gap-3">
                  <span
                    className={`text-xs uppercase tracking-wider px-2 py-0.5 shrink-0 ${
                      t.type === "tube"
                        ? "bg-noko-red/20 text-noko-red"
                        : t.type === "rail"
                        ? "bg-noko-amber/20 text-noko-amber"
                        : "bg-noko-green/20 text-green-400"
                    }`}
                  >
                    {t.type}
                  </span>
                  <span className="text-noko-cream/60 text-sm">
                    {t.lines.join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/reservations"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase border px-6 py-3 transition-all duration-300 self-start"
            style={{
              borderColor: loc.color + "60",
              color: loc.color,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = loc.color;
              (e.currentTarget as HTMLElement).style.color = "#1A1A1A";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
              (e.currentTarget as HTMLElement).style.color = loc.color;
            }}
          >
            Book {loc.shortName} →
          </Link>
        </motion.div>
      </div>

      {/* Embedded map placeholder */}
      <div className="relative h-48 md:h-64 bg-noko-charcoal/50 border-t border-white/5 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src={loc.interiorImage}
            alt=""
            fill
            className="object-cover blur-sm"
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 text-center">
          <p className="text-noko-muted text-xs tracking-widest uppercase mb-3">
            {loc.coordinates.lat.toFixed(4)}°N · {loc.coordinates.lng.toFixed(4)}°W
          </p>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-widest uppercase text-noko-cream/60 hover:text-noko-cream transition-colors underline-draw"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
