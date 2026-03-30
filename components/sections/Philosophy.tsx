"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const lines = [
  "Three kitchens.",
  "One obsession.",
  "Asian soul food",
  "for the bold.",
];

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative bg-noko-charcoal overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[700px]">
        {/* Image side */}
        <div className="relative h-[400px] lg:h-auto overflow-hidden">
          <motion.div style={{ y: imageY }} className="absolute inset-0 h-[120%] -top-[10%]">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85&auto=format&fit=crop"
              alt="NOKO interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-noko-black/30" />
          </motion.div>

          {/* Vertical label */}
          <div className="absolute top-1/2 right-6 -translate-y-1/2 vertical-text text-noko-cream/30 text-xs tracking-[0.4em] uppercase select-none">
            Est. London
          </div>
        </div>

        {/* Text side */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-16 lg:py-24">
          {/* Eyebrow */}
          <ScrollReveal>
            <p className="text-noko-amber text-xs tracking-[0.4em] uppercase mb-10">
              Our philosophy
            </p>
          </ScrollReveal>

          {/* Staggered manifesto lines */}
          <div className="mb-12">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
                className="font-display text-[clamp(2rem,4vw,3.5rem)] text-noko-cream leading-none"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <ScrollReveal delay={0.5}>
            <div className="space-y-4 text-noko-muted text-sm leading-relaxed max-w-md border-l border-noko-amber/30 pl-6">
              <p>
                We don&apos;t do fusion for fusion&apos;s sake. We&apos;re obsessed with the
                source — hand-pulled noodles, binchotan heat, ferments that take weeks.
                Then we bring London&apos;s energy to it.
              </p>
              <p>
                Born in Brixton Village, grown across South London. Real kitchens. Real
                heat. Cocktails with actual soul.
              </p>
            </div>
          </ScrollReveal>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-6 mt-12">
            {[
              { icon: "⊕", label: "Hand-Pulled Daily" },
              { icon: "◈", label: "Flame-Kissed" },
              { icon: "◉", label: "Cocktails with Soul" },
            ].map((pillar) => (
              <ScrollReveal key={pillar.label} delay={0.1}>
                <div className="text-center">
                  <span className="block text-2xl text-noko-amber mb-2">{pillar.icon}</span>
                  <span className="text-xs tracking-widest uppercase text-noko-muted">
                    {pillar.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
