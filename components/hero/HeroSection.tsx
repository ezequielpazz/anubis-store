"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

const BendText = dynamic(
  () => import("./BendText").then((m) => ({ default: m.BendText })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <p
          className="font-display font-semibold tracking-[0.3em]"
          style={{
            fontSize: "clamp(4rem, 12vw, 10rem)",
            background: "linear-gradient(135deg, #e8d48b 0%, #c9a84c 40%, #9b7a2a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ANUBIS
        </p>
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10 pointer-events-none" />
      <div className="flex-1 relative z-20">
        <BendText />
      </div>
      <div className="relative z-20 pb-16 text-center px-6">
        <p className="font-display italic text-[#f5f0e8]/60 text-xl md:text-2xl mb-8 tracking-wide">
          La Impronta de Quien Eres
        </p>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-3 px-8 py-4 border border-gold text-gold text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-black transition-all duration-300 rounded"
        >
          Explorar Colección
        </Link>
      </div>
    </section>
  );
}
