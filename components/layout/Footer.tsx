import Link from "next/link";
import { locations } from "@/lib/data/locations";

export function Footer() {
  return (
    <footer className="bg-noko-charcoal border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/">
              <span className="font-display text-4xl text-noko-cream block mb-4">NOKO</span>
            </Link>
            <p className="text-noko-muted text-sm leading-relaxed max-w-xs">
              Pan-Asian fusion & bar. Three kitchens. One obsession.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/noko_brixton"
                target="_blank"
                rel="noopener noreferrer"
                className="text-noko-muted hover:text-noko-cream transition-colors text-xs tracking-widest uppercase underline-draw"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Locations */}
          {locations.map((loc) => (
            <div key={loc.id}>
              <h4 className="text-noko-cream text-xs tracking-widest uppercase mb-4 font-medium">
                {loc.name}
              </h4>
              <address className="not-italic text-noko-muted text-sm leading-relaxed space-y-1">
                <p>{loc.address.split(",").slice(0, 2).join(",")}</p>
                <p>{loc.address.split(",").slice(2).join(",").trim()}</p>
              </address>
              <a
                href={`tel:${loc.phone}`}
                className="block text-noko-muted hover:text-noko-cream text-sm mt-2 transition-colors underline-draw"
              >
                {loc.phone}
              </a>
              <a
                href={`mailto:${loc.email}`}
                className="block text-noko-muted hover:text-noko-cream text-sm mt-1 transition-colors underline-draw"
              >
                {loc.email}
              </a>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-noko-muted text-xs">
            &copy; {new Date().getFullYear()} NOKO London Ltd. All rights reserved.
          </p>
          <nav className="flex gap-6">
            {[
              { href: "/menu", label: "Menu" },
              { href: "/locations", label: "Locations" },
              { href: "/reservations", label: "Reservations" },
              { href: "/about", label: "About" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-noko-muted hover:text-noko-cream text-xs tracking-widest uppercase transition-colors underline-draw"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
