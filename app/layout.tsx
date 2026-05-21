import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ANUBIS | Perfumes Árabes de Lujo",
  description:
    "Descubre la colección exclusiva de perfumes árabes ANUBIS. Fragancias de oud, rosa de Damasco y especias orientales que dejan una impronta eterna.",
  keywords: "perfumes árabes, oud, fragancias de lujo, perfumería oriental",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-surface text-[#f5f0e8] antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
