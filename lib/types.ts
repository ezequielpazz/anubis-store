export type ProductCategory = "oriental" | "floral" | "amaderado" | "citrico" | "especiado";

export interface ProductNote {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: ProductCategory;
  notes: ProductNote;
  sizes: number[];
  image: string;
  gallery: string[];
  featured: boolean;
  stock: number;
}

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
}
