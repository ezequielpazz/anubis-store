import Link from "next/link";
import { Globe, Heart } from "lucide-react";

const socialLinks = [
  { icon: Globe, label: "Instagram", href: "#" },
  { icon: Heart, label: "Facebook", href: "#" },
];

const coleccionLinks = [
  { text: "Oriental", href: "/catalogo?categoria=oriental" },
  { text: "Floral", href: "/catalogo?categoria=floral" },
  { text: "Amaderado", href: "/catalogo?categoria=amaderado" },
  { text: "Cítrico", href: "/catalogo?categoria=citrico" },
  { text: "Especiado", href: "/catalogo?categoria=especiado" },
];

const marcaLinks = [
  { text: "Nuestra Historia", href: "#" },
  { text: "Filosofía", href: "#filosofia" },
  { text: "Sostenibilidad", href: "#" },
];

const ayudaLinks = [
  { text: "Envíos y Devoluciones", href: "#" },
  { text: "Preguntas Frecuentes", href: "#" },
  { text: "Guía de Fragancias", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-surface-2 mt-0 border-t border-gold-muted/20">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl tracking-[0.25em] gold-gradient font-semibold mb-4">
              ANUBIS
            </p>
            <p className="text-[#f5f0e8]/50 text-sm leading-relaxed max-w-xs">
              Perfumería árabe de alta gama. Cada fragancia es un viaje al corazón
              de Oriente, una impronta que permanece.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-gold/60 hover:text-gold transition-colors duration-300"
                  aria-label={label}
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Colección</p>
            <ul className="space-y-3">
              {coleccionLinks.map(({ text, href }) => (
                <li key={text}>
                  <Link href={href} className="text-sm text-[#f5f0e8]/50 hover:text-[#f5f0e8] transition-colors">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold mb-6">La Marca</p>
            <ul className="space-y-3">
              {marcaLinks.map(({ text, href }) => (
                <li key={text}>
                  <Link href={href} className="text-sm text-[#f5f0e8]/50 hover:text-[#f5f0e8] transition-colors">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Ayuda</p>
            <ul className="space-y-3">
              {ayudaLinks.map(({ text, href }) => (
                <li key={text}>
                  <Link href={href} className="text-sm text-[#f5f0e8]/50 hover:text-[#f5f0e8] transition-colors">
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold-muted/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#f5f0e8]/30 tracking-wider">
            &copy; 2025 ANUBIS. Todos los derechos reservados.
          </p>
          <p className="text-xs text-[#f5f0e8]/20 tracking-wider font-display italic">
            La Impronta de Quien Eres
          </p>
        </div>
      </div>
    </footer>
  );
}
