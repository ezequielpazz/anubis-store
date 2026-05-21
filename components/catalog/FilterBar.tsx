"use client";

import { useRouter, useSearchParams } from "next/navigation";

const filters = [
  { value: "todos", label: "Todos" },
  { value: "oriental", label: "Oriental" },
  { value: "floral", label: "Floral" },
  { value: "amaderado", label: "Amaderado" },
  { value: "citrico", label: "Cítrico" },
  { value: "especiado", label: "Especiado" },
];

export function FilterBar() {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("categoria") ?? "todos";

  function setFilter(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "todos") {
      next.delete("categoria");
    } else {
      next.set("categoria", value);
    }
    router.push(`/catalogo?${next.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`text-xs tracking-[0.18em] uppercase px-5 py-2.5 rounded border transition-all duration-300 ${
            active === f.value
              ? "border-gold bg-gold/10 text-gold"
              : "border-gold-muted/30 text-[#f5f0e8]/50 hover:border-gold/40 hover:text-[#f5f0e8]"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
