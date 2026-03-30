"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const timeline = [
  {
    year: "2018",
    text: "A single unit in Brixton Village Market. Six seats, a wok, and a lot of ambition. Biang Biang Noodles on the menu from day one.",
  },
  {
    year: "2020",
    text: "The world shut down. We pivoted to takeaway, obsessed over the ramen broth, and figured out what NOKO actually was.",
  },
  {
    year: "2021",
    text: "Elephant & Castle opened. The robata grill arrived. The Ibérico Pork Belly became the dish people wouldn't stop talking about.",
  },
  {
    year: "2023",
    text: "Camberwell. A bigger kitchen, a proper bar. The cocktail menu got serious. Happy Hour was born.",
  },
];

const values = [
  {
    icon: "⊕",
    title: "Hand-Pulled Daily",
    description:
      "Our noodles are made every morning. Not because it's trendy — because the texture of fresh-pulled dough is genuinely different. You can taste the work.",
  },
  {
    icon: "◈",
    title: "Flame-Kissed",
    description:
      "Binchotan charcoal burns hotter and cleaner than anything else. It's why the robata has that particular edge — a char that goes deep without bitterness.",
  },
  {
    icon: "◉",
    title: "Cocktails with Soul",
    description:
      "Not an afterthought. Our bar programme takes Asian ingredients seriously — shiso, yuzu, miso, umami — and builds cocktails that actually belong with the food.",
  },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-noko-black">
      {/* Hero — full viewport cinematic */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div style={{ y: imageY }} className="absolute inset-0 h-[120%] -top-[10%]">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=85&auto=format&fit=crop"
            alt="NOKO kitchen"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noko-black via-noko-black/40 to-noko-black/20" />
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative h-full flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-4"
          >
            Our story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-[clamp(3.5rem,9vw,10rem)] text-noko-cream leading-none max-w-5xl"
          >
            Asian soul food
            <br />
            <span className="text-noko-amber">for the bold.</span>
          </motion.h1>
        </motion.div>
      </section>

      {/* Origin story — pinned scroll */}
      <section className="bg-noko-black py-24 md:py-32 px-6 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — sticky image */}
          <div className="lg:sticky lg:top-24">
            <ScrollReveal>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&q=85&auto=format&fit=crop"
                  alt="NOKO Brixton Village"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-noko-black/80 to-transparent">
                  <p className="text-noko-cream/60 text-xs tracking-widest uppercase">
                    Brixton Village Market · Unit 4
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — timeline */}
          <div className="space-y-16">
            <ScrollReveal>
              <p className="text-noko-muted text-sm leading-relaxed max-w-md">
                NOKO didn&apos;t start with a concept. It started with a craving — for food
                that felt honest, that took from wherever it needed to take from, and didn&apos;t
                apologise for any of it.
              </p>
            </ScrollReveal>

            {timeline.map((item) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
                className="flex gap-8"
              >
                <div className="shrink-0">
                  <span className="font-display text-4xl text-noko-amber/40">{item.year}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex-1">
                  <p className="text-noko-cream/80 text-sm leading-relaxed mt-3">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="bg-noko-charcoal py-24 md:py-32 px-6 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16">
              <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-4">How we cook</p>
              <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] text-noko-cream leading-none">
                The things we
                <br />
                won&apos;t compromise on.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className="bg-noko-charcoal p-8 md:p-10"
              >
                <span className="block text-3xl text-noko-amber mb-6">{val.icon}</span>
                <h3 className="font-display text-2xl text-noko-cream mb-4">{val.title}</h3>
                <p className="text-noko-muted text-sm leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width image break */}
      <section className="relative h-[60vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=2000&q=85&auto=format&fit=crop"
          alt="NOKO robata grill"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-noko-black/50 flex items-center justify-center">
          <ScrollReveal>
            <blockquote className="text-center px-6">
              <p className="font-display text-[clamp(1.5rem,4vw,4rem)] text-noko-cream max-w-3xl leading-tight">
                &ldquo;The kind of place you go once and spend the next week telling everyone about.&rdquo;
              </p>
              <cite className="text-noko-muted text-xs tracking-widest uppercase mt-4 block not-italic">
                — Time Out London
              </cite>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-noko-black py-24 md:py-32 px-6 md:px-10 lg:px-16 text-center">
        <ScrollReveal>
          <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-6">
            Come and see for yourself
          </p>
          <h2 className="font-display text-[clamp(3rem,7vw,7rem)] text-noko-cream leading-none mb-10">
            Book a table.
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/reservations"
              className="bg-noko-pink text-noko-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-noko-pink-dark transition-colors duration-300"
            >
              Reserve a table
            </Link>
            <Link
              href="/menu"
              className="border border-white/20 text-noko-cream text-xs tracking-widest uppercase px-8 py-4 hover:border-white/50 transition-colors duration-300"
            >
              View the menu
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
