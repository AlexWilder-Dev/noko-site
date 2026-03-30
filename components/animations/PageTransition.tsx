"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function PageWipe() {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      <motion.div
        key={`wipe-${pathname}`}
        className="fixed inset-0 z-[9997] pointer-events-none bg-noko-pink"
        initial={{ scaleY: 0, transformOrigin: "top" }}
        animate={{ scaleY: [0, 1, 1, 0], transformOrigin: ["top", "top", "bottom", "bottom"] }}
        transition={{ duration: 0.7, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }}
      />
    </AnimatePresence>
  );
}
