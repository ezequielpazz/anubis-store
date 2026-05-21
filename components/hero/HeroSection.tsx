"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

/* AnubisDisintegrateLogo is canvas-based — load it client-only */
const AnubisLogo = dynamic(
  () =>
    import("./AnubisDisintegrateLogo").then((m) => ({
      default: m.AnubisDisintegrateLogo,
    })),
  {
    ssr: false,
    loading: () => (
      /* Placeholder while the canvas module loads */
      <div
        className="rounded-full border border-gold/30 flex items-center justify-center"
        style={{ width: 320, height: 320 }}
      >
        <span
          className="font-display font-semibold tracking-[0.35em] gold-gradient"
          style={{ fontSize: "3.5rem" }}
        >
          ANUBIS
        </span>
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Top & bottom gradient vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/90 z-10 pointer-events-none" />

      {/* Subtle radial glow behind the logo */}
      <div
        className="absolute z-0 pointer-events-none"
        style={{
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -58%)",
        }}
      />

      {/* ── Logo ───────────────────────────────────────────────────────────── */}
      <div className="relative z-20 flex items-center justify-center mb-8 mt-8">
        <AnubisLogo />
      </div>

      {/* ── Brand name ─────────────────────────────────────────────────────── */}
      <div className="relative z-20 text-center px-6">
        <p className="font-display text-xs tracking-[0.55em] uppercase text-gold/50 mb-3">
          Perfumería Árabe
        </p>
        <h1
          className="font-display font-semibold tracking-[0.35em] uppercase gold-gradient mb-2 leading-none"
          style={{ fontSize: "clamp(3rem, 9vw, 6rem)" }}
        >
          ANUBIS
        </h1>
        <p className="font-display italic text-[#f5f0e8]/45 text-lg md:text-xl tracking-wide mt-4 mb-10">
          La Impronta de Quien Eres
        </p>

        <Link
          href="/catalogo"
          className="inline-flex items-center gap-3 px-8 py-4 border border-gold text-gold text-xs tracking-[0.25em] uppercase hover:bg-gold hover:text-black transition-all duration-300 rounded"
        >
          Explorar Colección
        </Link>
      </div>

      {/* ── Scroll hint ─────────────────────────────────────────────────────── */}
      <div className="absolute bottom-8 z-20 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#f5f0e8]/60">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  );
}
