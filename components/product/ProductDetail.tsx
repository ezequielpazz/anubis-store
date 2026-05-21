"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { categoryLabels } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [mainImage, setMainImage] = useState(product.image);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const allImages = [product.image, ...product.gallery].slice(0, 4);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
      <div className="flex gap-4">
        <div className="flex flex-col gap-3 w-20">
          {allImages.map((src, i) => (
            <button
              key={i}
              onClick={() => setMainImage(src)}
              className={`relative aspect-square rounded overflow-hidden border-2 transition-all duration-300 ${
                mainImage === src ? "border-gold" : "border-transparent opacity-50 hover:opacity-80"
              }`}
            >
              <Image src={src} alt="" fill className="object-cover" sizes="80px" />
            </button>
          ))}
        </div>

        <div className="relative flex-1 aspect-[3/4] rounded-lg overflow-hidden bg-surface-3">
          <Image
            src={mainImage}
            alt={product.name}
            fill
            className="object-cover transition-all duration-500"
            sizes="(min-width: 1024px) 40vw, 90vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span className="text-xs tracking-[0.25em] uppercase text-gold mb-3">
          {categoryLabels[product.category]}
        </span>

        <h1 className="font-display text-5xl lg:text-6xl text-[#f5f0e8] mb-3 leading-none">
          {product.name}
        </h1>
        <p className="font-display italic text-[#f5f0e8]/50 text-xl mb-8">
          {product.tagline}
        </p>

        <p className="text-[#f5f0e8]/70 leading-relaxed mb-10 text-base">
          {product.description}
        </p>

        <div className="mb-8">
          <p className="text-xs tracking-widest uppercase text-gold/60 mb-4">Pirámide Olfativa</p>
          <div className="grid grid-cols-3 gap-4">
            {(["top", "heart", "base"] as const).map((key) => (
              <div key={key} className="bg-surface-3 rounded-lg p-4 border border-gold-muted/10">
                <p className="text-[10px] tracking-widest uppercase text-gold mb-2">
                  {key === "top" ? "Salida" : key === "heart" ? "Corazón" : "Fondo"}
                </p>
                <ul className="space-y-1">
                  {product.notes[key].map((note) => (
                    <li key={note} className="text-xs text-[#f5f0e8]/60">{note}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <p className="text-xs tracking-widest uppercase text-gold/60 mb-4">Tamaño</p>
          <div className="flex gap-3">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2.5 rounded border text-sm transition-all duration-300 ${
                  selectedSize === size
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-gold-muted/30 text-[#f5f0e8]/50 hover:border-gold/40"
                }`}
              >
                {size}ml
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 mb-8">
          <p className="font-display text-4xl text-[#f5f0e8]">
            ${product.price}
          </p>
          <p className="text-[#f5f0e8]/30 text-sm">IVA incluido</p>
        </div>

        <button
          onClick={handleAddToCart}
          className={`flex items-center justify-center gap-3 w-full py-4 rounded text-sm tracking-widest uppercase font-semibold transition-all duration-300 ${
            added
              ? "bg-green-600/20 border border-green-500/40 text-green-400"
              : "bg-gold hover:bg-gold-light text-black"
          }`}
        >
          {added ? (
            <>
              <Check size={16} />
              Añadido al Carrito
            </>
          ) : (
            <>
              <ShoppingBag size={16} />
              Añadir al Carrito
            </>
          )}
        </button>

        {product.stock <= 5 && (
          <p className="text-center text-xs text-amber-400/70 mt-3 tracking-wider">
            Solo quedan {product.stock} unidades
          </p>
        )}
      </div>
    </div>
  );
}
