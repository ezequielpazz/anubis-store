import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { categoryLabels } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/producto/${product.id}`}
      className="group relative flex flex-col bg-surface-2 rounded-lg overflow-hidden border border-gold-muted/10 hover:border-gold/30 transition-all duration-500"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-surface-3">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-2 via-transparent to-transparent" />

        <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-2 py-1 rounded border border-gold/40 text-gold bg-black/60 backdrop-blur-sm">
          {categoryLabels[product.category]}
        </span>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
          <span className="text-xs tracking-widest uppercase px-5 py-2 bg-gold text-black font-semibold rounded">
            Ver Perfume
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl text-[#f5f0e8] mb-1 group-hover:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-[#f5f0e8]/40 text-xs mb-3 line-clamp-1">{product.tagline}</p>
        <div className="flex items-center justify-between">
          <p className="text-gold font-semibold text-lg">${product.price}</p>
          <p className="text-[#f5f0e8]/30 text-xs">
            desde {Math.min(...product.sizes)}ml
          </p>
        </div>
      </div>
    </Link>
  );
}
