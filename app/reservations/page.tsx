"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const LOCATIONS = [
  { id: "brixton", label: "Brixton Village" },
  { id: "elephant", label: "Elephant & Castle" },
  { id: "camberwell", label: "Camberwell" },
];

const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30",
];

type FormState = {
  location: string;
  date: string;
  time: string;
  partySize: number;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

type Status = "idle" | "submitting" | "success" | "error";

export default function ReservationsPage() {
  const [form, setForm] = useState<FormState>({
    location: "",
    date: "",
    time: "",
    partySize: 2,
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "partySize" ? Number(value) : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulated submission — replace with actual API/TheFork integration
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  };

  const inputClass =
    "w-full bg-transparent border-b border-white/10 focus:border-noko-amber text-noko-cream text-sm py-3 outline-none transition-colors duration-300 placeholder:text-noko-muted";

  const labelClass = "text-noko-muted text-xs tracking-widest uppercase block mb-2";

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-noko-black pt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-5rem)]">
        {/* Left — atmospheric */}
        <div className="hidden lg:flex flex-col justify-between bg-noko-charcoal border-r border-white/5 p-16">
          <ScrollReveal>
            <div>
              <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-6">
                Reserve a table
              </p>
              <h1 className="font-display text-[clamp(3rem,5vw,6rem)] text-noko-cream leading-none mb-8">
                Come eat
                <br />
                with us.
              </h1>
              <p className="text-noko-muted text-sm leading-relaxed max-w-sm">
                We hold tables for 15 minutes past the booking time. Walk-ins welcome
                subject to availability. For parties of 8+, please email us directly.
              </p>
            </div>
          </ScrollReveal>

          {/* Location hours summary */}
          <div className="space-y-8">
            {LOCATIONS.map((loc, i) => (
              <ScrollReveal key={loc.id} delay={i * 0.1}>
                <div className="border-l-2 border-white/10 pl-4">
                  <p className="text-noko-cream text-sm font-medium mb-1">{loc.label}</p>
                  <p className="text-noko-muted text-xs">Wed–Sat · 12pm–late</p>
                </div>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.4}>
              <div className="pt-4 border-t border-white/5">
                <p className="text-noko-muted text-xs leading-relaxed">
                  For The Fork bookings, visit{" "}
                  <a
                    href="https://www.thefork.co.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-noko-cream underline-draw"
                  >
                    thefork.co.uk
                  </a>
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Right — form */}
        <div className="px-6 md:px-12 lg:px-16 py-12 lg:py-20 flex items-center">
          <div className="w-full max-w-lg">
            {/* Mobile heading */}
            <div className="lg:hidden mb-10">
              <p className="text-noko-muted text-xs tracking-[0.3em] uppercase mb-3">
                Reserve a table
              </p>
              <h1 className="font-display text-5xl text-noko-cream leading-none">
                Come eat with us.
              </h1>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <SuccessState name={form.name} location={form.location} />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {/* Location */}
                  <div>
                    <label className={labelClass}>Location</label>
                    <div className="grid grid-cols-3 gap-2">
                      {LOCATIONS.map((loc) => (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, location: loc.id }))}
                          className={`py-2.5 text-xs tracking-widest uppercase transition-all duration-300 ${
                            form.location === loc.id
                              ? "bg-noko-cream text-noko-black"
                              : "border border-white/10 text-noko-muted hover:border-white/30 hover:text-noko-cream"
                          }`}
                        >
                          {loc.label.split(" ")[0]}
                          {loc.id === "elephant" ? " & C" : ""}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & party size */}
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className={labelClass}>Date</label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={today}
                        required
                        value={form.date}
                        onChange={handleChange}
                        className={inputClass + " [color-scheme:dark]"}
                      />
                    </div>
                    <div>
                      <label htmlFor="partySize" className={labelClass}>Guests</label>
                      <select
                        id="partySize"
                        name="partySize"
                        value={form.partySize}
                        onChange={handleChange}
                        className={inputClass + " bg-noko-black"}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n} className="bg-noko-black">
                            {n} {n === 1 ? "guest" : "guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Time slots */}
                  <div>
                    <label className={labelClass}>Time</label>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, time: slot }))}
                          className={`py-2 text-xs tracking-wider transition-all duration-300 ${
                            form.time === slot
                              ? "bg-noko-amber text-noko-black"
                              : "border border-white/10 text-noko-muted hover:border-white/30 hover:text-noko-cream"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Personal details */}
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@email.com"
                          value={form.email}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className={labelClass}>Phone</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="+44 ..."
                          value={form.phone}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="notes" className={labelClass}>Special requests</label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={2}
                        placeholder="Allergies, celebrations, anything..."
                        value={form.notes}
                        onChange={handleChange}
                        className={inputClass + " resize-none"}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={
                      status === "submitting" ||
                      !form.location ||
                      !form.date ||
                      !form.time ||
                      !form.name ||
                      !form.email
                    }
                    className="w-full bg-noko-pink text-noko-black text-xs tracking-widest uppercase py-4 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-noko-pink-dark transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    {status === "submitting" ? (
                      <>
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="block w-4 h-4 border-2 border-noko-black/30 border-t-noko-black rounded-full"
                        />
                        Confirming…
                      </>
                    ) : (
                      "Confirm reservation"
                    )}
                  </button>

                  <p className="text-noko-muted text-xs text-center">
                    Or book via{" "}
                    <a
                      href="https://www.thefork.co.uk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-noko-cream underline-draw"
                    >
                      The Fork
                    </a>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessState({ name, location }: { name: string; location: string }) {
  const loc = LOCATIONS.find((l) => l.id === location);
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      className="text-center py-12"
    >
      {/* Animated circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="w-20 h-20 rounded-full bg-noko-pink/20 border-2 border-noko-pink flex items-center justify-center mx-auto mb-8"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="text-3xl"
        >
          ✓
        </motion.span>
      </motion.div>

      <h2 className="font-display text-4xl text-noko-cream mb-4">
        See you soon,
        <br />
        <span className="text-noko-amber">{name.split(" ")[0]}.</span>
      </h2>
      <p className="text-noko-muted text-sm leading-relaxed max-w-sm mx-auto">
        Your table at <span className="text-noko-cream">{loc?.label ?? location}</span> is
        reserved. A confirmation will be in your inbox shortly.
      </p>
      <p className="text-noko-muted/50 text-xs mt-6">
        We&apos;ll hold your table for 15 minutes — please let us know if plans change.
      </p>
    </motion.div>
  );
}
