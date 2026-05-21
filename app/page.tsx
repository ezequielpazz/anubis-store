import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { InfiniteScroll } from "@/components/hero/InfiniteScroll";
import { PhilosophySection } from "@/components/hero/PhilosophySection";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getFeaturedProducts } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <HeroSection />

        {/* Gallery */}
        <section className="bg-black py-2">
          <InfiniteScroll />
        </section>

        {/* Philosophy */}
        <PhilosophySection />

        {/* Featured Products */}
        <section className="py-24 px-6 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="flex items-center gap-6 justify-center mb-6">
                <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-gold/50" />
                <span className="text-xs tracking-[0.3em] uppercase text-gold">Selección</span>
                <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-gold/50" />
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-[#f5f0e8]">
                Fragancias Destacadas
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-gold/70 hover:text-gold transition-colors border-b border-gold/20 hover:border-gold/60 pb-1"
              >
                Ver Colección Completa
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
