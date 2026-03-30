"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "bg-noko-black/95 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 lg:px-16 h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="group">
            <span className="font-display text-2xl md:text-3xl tracking-wider text-noko-cream group-hover:text-noko-amber transition-colors duration-300">
              NOKO
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-widest uppercase underline-draw transition-colors duration-300 ${
                  pathname === link.href
                    ? "text-noko-amber"
                    : "text-noko-cream/70 hover:text-noko-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Reserve CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/reservations"
              className="btn-fill text-xs tracking-widest uppercase border border-noko-cream/30 px-5 py-2.5 text-noko-cream hover:border-noko-cream transition-colors duration-300"
            >
              <span>Reserve</span>
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-noko-cream transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-px bg-noko-cream transition-all"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-px bg-noko-cream transition-all"
            />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-noko-black flex flex-col justify-between px-8 py-24"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="font-display text-5xl text-noko-cream hover:text-noko-amber transition-colors duration-300 block py-2"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + navLinks.length * 0.07 + 0.05, duration: 0.4 }}
              >
                <Link
                  href="/reservations"
                  className="font-display text-5xl text-noko-pink hover:text-noko-pink-dark transition-colors duration-300 block py-2"
                >
                  Reserve
                </Link>
              </motion.div>
            </nav>

            {/* Location pills at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex flex-col gap-3"
            >
              <p className="text-noko-muted text-xs tracking-widest uppercase mb-2">Our locations</p>
              {["Brixton Village", "Elephant & Castle", "Camberwell"].map((loc) => (
                <span key={loc} className="text-noko-cream/60 text-sm">{loc}</span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating reserve button */}
      <FloatingReserve />
    </>
  );
}

function FloatingReserve() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/reservations") return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Link
            href="/reservations"
            className="glass flex items-center gap-2 px-5 py-3 text-xs tracking-widest uppercase text-noko-cream hover:text-noko-amber transition-colors duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-noko-pink animate-pulse-slow" />
            Reserve a table
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
