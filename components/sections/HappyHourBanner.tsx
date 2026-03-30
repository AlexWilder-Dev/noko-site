"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const marqueeText = "2 FOR £15 COCKTAILS · TUE–SAT · 12–6PM · HAPPY HOUR · ";

export function HappyHourBanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #B33A3A 0%, #E8B4B8 30%, #C9A66B 60%, #B33A3A 100%)",
          backgroundSize: "300% 300%",
          animation: "gradient-shift 6s ease infinite",
        }}
      />
      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-6">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-noko-black/60 text-xs tracking-[0.4em] uppercase mb-6"
        >
          Underground Social
        </motion.p>

        {/* Main headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <h2 className="font-display text-[clamp(3.5rem,10vw,10rem)] text-noko-black leading-none tracking-tight">
            2 FOR £15
          </h2>
          <h2 className="font-display text-[clamp(3.5rem,10vw,10rem)] text-noko-black leading-none tracking-tight">
            COCKTAILS
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="font-display text-[clamp(1.2rem,3vw,2.5rem)] text-noko-black/70 mt-2 mb-10 tracking-widest"
        >
          TUE—SAT · 12–6PM
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
        >
          <Link
            href="/reservations"
            className="inline-block bg-noko-black text-noko-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-noko-charcoal transition-colors duration-300"
          >
            Book your spot
          </Link>
        </motion.div>
      </div>

      {/* Scrolling ticker below */}
      <div className="relative z-10 mt-16 overflow-hidden border-t border-noko-black/20 pt-4">
        <div className="marquee-track">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-display text-sm tracking-[0.3em] text-noko-black/50 whitespace-nowrap pr-8"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
