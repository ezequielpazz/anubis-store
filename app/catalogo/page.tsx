import { Suspense } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FilterBar } from "@/components/catalog/FilterBar";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getProductsByCategory } from "@/lib/data";

export const metadata = {
  title: "Catálogo | ANUBIS Perfumes Árabes",
  description: "Explora la colección completa de perfumes árabes ANUBIS.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const products = getProductsByCategory(categoria ?? "todos");

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-surface pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center gap-6 justify-center mb-6">
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-gold/50" />
              <span className="text-xs tracking-[0.3em] uppercase text-gold">Perfumería Árabe</span>
              <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-gold/50" />
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-[#f5f0e8] mb-4">
              Colección ANUBIS
            </h1>
            <p className="text-[#f5f0e8]/50 text-base max-w-lg mx-auto">
              Fragancias elaboradas con los ingredientes más nobles de Oriente.
              Cada aroma, una historia.
            </p>
          </div>

          <div className="mb-12">
            <Suspense>
              <FilterBar />
            </Suspense>
          </div>

          {products.length > 0 ? (
            <>
              <p className="text-xs text-[#f5f0e8]/30 tracking-wider mb-8">
                {products.length} {products.length === 1 ? "fragancia" : "fragancias"}
                {categoria && categoria !== "todos" ? ` en ${categoria}` : ""}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-24">
              <p className="font-display text-2xl text-[#f5f0e8]/30 italic">
                No hay fragancias en esta categoría aún.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
