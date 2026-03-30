"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const LOCATIONS = [
  { id: "brixton", label: "Brixton" },
  { id: "elephant", label: "E&C" },
  { id: "camberwell", label: "Camberwell" },
];

export function Hero() {
  const [activeLocation, setActiveLocation] = useState("brixton");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const heroImages: Record<string, string> = {
    brixton:
      "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=2000&q=85&auto=format&fit=crop",
    elephant:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=2000&q=85&auto=format&fit=crop",
    camberwell:
      "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=2000&q=85&auto=format&fit=crop",
  };

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-[115%] -top-[7.5%]"
      >
        {Object.entries(heroImages).map(([id, src]) => (
          <motion.div
            key={id}
            className="absolute inset-0"
            animate={{ opacity: activeLocation === id ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <Image
              src={src}
              alt={`NOKO ${id}`}
              fill
              className="object-cover"
              priority={id === "brixton"}
              sizes="100vw"
            />
          </motion.div>
        ))}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-noko-black via-noko-black/50 to-noko-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-noko-black/60 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative h-full flex flex-col justify-end pb-20 px-6 md:px-10 lg:px-16"
      >
        {/* Huge NOKO wordmark — partially cropped */}
        <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none select-none">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-[clamp(7rem,22vw,22rem)] leading-none tracking-tight text-noko-cream/10 select-none"
            style={{ lineHeight: 0.82 }}
          >
            NOKO
          </motion.h1>
        </div>

        {/* Bottom content */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-4"
            >
              Pan-Asian Fusion & Bar
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="font-display text-[clamp(2.5rem,6vw,5.5rem)] text-noko-cream leading-none mb-6"
            >
              Fusion.
              <br />
              But not as you<br />
              <em className="not-italic text-noko-amber">know</em> it.
            </motion.h2>

            {/* Location pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => setActiveLocation(loc.id)}
                  className={`px-4 py-1.5 text-xs tracking-widest uppercase transition-all duration-300 ${
                    activeLocation === loc.id
                      ? "bg-noko-cream text-noko-black"
                      : "border border-noko-cream/30 text-noko-cream/70 hover:border-noko-cream/60 hover:text-noko-cream"
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: [0.76, 0, 0.24, 1] }}
              className="flex gap-4"
            >
              <Link
                href="/reservations"
                className="inline-block bg-noko-pink text-noko-black text-xs tracking-widest uppercase px-6 py-3 hover:bg-noko-pink-dark transition-colors duration-300"
              >
                Reserve a table
              </Link>
              <Link
                href="/menu"
                className="inline-block border border-noko-cream/30 text-noko-cream text-xs tracking-widest uppercase px-6 py-3 hover:border-noko-cream/70 transition-colors duration-300"
              >
                View menu
              </Link>
            </motion.div>
          </div>

          {/* Happy Hour pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.76, 0, 0.24, 1] }}
            className="glass px-5 py-4 max-w-xs"
          >
            <p className="text-noko-pink text-xs tracking-widest uppercase mb-1">Happy Hour</p>
            <p className="font-display text-2xl text-noko-cream">2 for £15 Cocktails</p>
            <p className="text-noko-muted text-xs mt-1">Tue–Sat · 12–6pm</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-noko-cream/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
