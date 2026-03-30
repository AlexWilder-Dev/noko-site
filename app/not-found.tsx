import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-noko-black flex flex-col items-center justify-center px-6 text-center">
      <p className="text-noko-muted text-xs tracking-[0.4em] uppercase mb-6">Lost?</p>
      <h1 className="font-display text-[clamp(6rem,20vw,18rem)] text-noko-cream/10 leading-none select-none mb-2">
        404
      </h1>
      <p className="text-noko-cream text-lg mb-10 max-w-sm">
        This page doesn&apos;t exist. But the noodles do.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="bg-noko-pink text-noko-black text-xs tracking-widest uppercase px-6 py-3 hover:bg-noko-pink-dark transition-colors duration-300"
        >
          Back home
        </Link>
        <Link
          href="/menu"
          className="border border-white/20 text-noko-cream text-xs tracking-widest uppercase px-6 py-3 hover:border-white/50 transition-colors duration-300"
        >
          View menu
        </Link>
      </div>
    </div>
  );
}
