import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getProductById, products } from "@/lib/data";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return {};
  return {
    title: `${product.name} | ANUBIS Perfumes`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-surface pt-28 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="mb-10 flex items-center gap-3 text-[#f5f0e8]/40 text-xs tracking-wider">
            <Link href="/" className="hover:text-gold transition-colors">Inicio</Link>
            <ChevronLeft size={12} className="rotate-180" />
            <Link href="/catalogo" className="hover:text-gold transition-colors">Catálogo</Link>
            <ChevronLeft size={12} className="rotate-180" />
            <span className="text-[#f5f0e8]/70">{product.name}</span>
          </nav>

          <ProductDetail product={product} />

          {related.length > 0 && (
            <section className="mt-24">
              <div className="flex items-center gap-6 mb-10">
                <div className="h-px flex-1 bg-gold-muted/20" />
                <span className="text-xs tracking-[0.25em] uppercase text-gold/60">
                  También te puede interesar
                </span>
                <div className="h-px flex-1 bg-gold-muted/20" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
