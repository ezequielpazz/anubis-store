import type { Product } from "./types";

const u = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const products: Product[] = [
  {
    id: "oud-imperial",
    name: "Oud Imperial",
    tagline: "La esencia del poder eterno",
    description:
      "Una composición profunda que evoca los palacios de Arabia. El oud de Camboya se funde con la resina de benjuí y el ambar gris en una sinfonía oscura e inmortal.",
    price: 220,
    category: "oriental",
    notes: {
      top: ["Azafrán", "Cardamomo"],
      heart: ["Oud de Camboya", "Rosa de Taif"],
      base: ["Ambar Gris", "Benjuí", "Sándalo"],
    },
    sizes: [50, 100],
    image: u("photo-1640869116016-93c00ba94b28"),
    gallery: [
      u("photo-1705936119495-574eeecde4e3"),
      u("photo-1702882239258-ab876240f95c"),
      u("photo-1705936119990-169dd53ac02a"),
    ],
    featured: true,
    stock: 12,
  },
  {
    id: "desierto-dorado",
    name: "Desierto Dorado",
    tagline: "Arena, sol y misterio",
    description:
      "Inspirado en las dunas al atardecer. El cedro del Atlas se eleva sobre una base de vainilla tostada y ámbar, mientras el incienso envuelve cada movimiento.",
    price: 185,
    category: "amaderado",
    notes: {
      top: ["Bergamota", "Pimienta Negra"],
      heart: ["Cedro del Atlas", "Incienso"],
      base: ["Vainilla Tostada", "Ámbar", "Pachulí"],
    },
    sizes: [50, 100, 200],
    image: u("photo-1719175936556-dbd05e415913"),
    gallery: [
      u("photo-1772191399367-91ed8d95664b"),
      u("photo-1737920459846-2d0318700658"),
      u("photo-1774682060997-f8959850a7d4"),
    ],
    featured: true,
    stock: 8,
  },
  {
    id: "rosa-damasco",
    name: "Rosa de Damasco",
    tagline: "La flor que nunca perece",
    description:
      "La legendaria rosa de Damasco destilada en su forma más pura. Pétalos frescos sobre un corazón de oud blanco y musgo, dejando una estela de seducción atemporal.",
    price: 165,
    category: "floral",
    notes: {
      top: ["Rosa de Damasco", "Litchi"],
      heart: ["Oud Blanco", "Iris"],
      base: ["Musgo de Roble", "Almizcle Blanco"],
    },
    sizes: [30, 50, 100],
    image: u("photo-1773527142304-58116364b8a1"),
    gallery: [
      u("photo-1705936119725-f893c63ce939"),
      u("photo-1774682060967-15d73fd5e1b5"),
      u("photo-1774682061055-3bfe402e5a12"),
    ],
    featured: true,
    stock: 15,
  },
  {
    id: "bakhour-negro",
    name: "Bakhour Negro",
    tagline: "Humo sagrado y secretos ancestrales",
    description:
      "Una interpretación contemporánea del bakhour árabe. El humo de incienso etíope se mezcla con cuero curtido y madera de oud ahumado en una fragancia de profundidad sin igual.",
    price: 195,
    category: "especiado",
    notes: {
      top: ["Incienso Etíope", "Clavo"],
      heart: ["Cuero", "Oud Ahumado"],
      base: ["Vetiver", "Musgo", "Castóreo"],
    },
    sizes: [50, 100],
    image: u("photo-1719176010035-17729577d496"),
    gallery: [
      u("photo-1709090844277-f737b3d6ffcf"),
      u("photo-1709100648536-8c2c36068eb2"),
      u("photo-1765031089460-0909ddc3835a"),
    ],
    featured: true,
    stock: 6,
  },
  {
    id: "noche-de-oriente",
    name: "Noche de Oriente",
    tagline: "Cuando cae el velo del sol",
    description:
      "La oscuridad fragante del Oriente Medio. Una mezcla hipnótica de jazmín nocturno, especias cálidas y la profundidad inimitable del oud puro.",
    price: 240,
    category: "oriental",
    notes: {
      top: ["Jazmín Nocturno", "Azafrán"],
      heart: ["Oud Puro", "Miel"],
      base: ["Ámbar Negro", "Sándalo", "Almizcle"],
    },
    sizes: [50, 100],
    image: u("photo-1771606470781-27d25df18860"),
    gallery: [
      u("photo-1765572354938-b88b9d7244cb"),
      u("photo-1759794108525-94ff060da692"),
      u("photo-1774682060992-4ae4fb77e73f"),
    ],
    featured: false,
    stock: 5,
  },
  {
    id: "citrus-du-nil",
    name: "Citrus du Nil",
    tagline: "La frescura del Nilo eterno",
    description:
      "Una oda al Mediterráneo árabe. Bergamota italiana y neroli se abrazan con agua de azahar y un sutil hilo de oud claro, fresco y sofisticado.",
    price: 145,
    category: "citrico",
    notes: {
      top: ["Bergamota", "Neroli", "Limón"],
      heart: ["Agua de Azahar", "Oud Claro"],
      base: ["Musgo Blanco", "Cedro"],
    },
    sizes: [50, 100, 200],
    image: u("photo-1774280347934-9c74dff6ab2e"),
    gallery: [
      u("photo-1719176010239-389baa89f350"),
      u("photo-1770301410072-f6ef6dad65b2"),
      u("photo-1774682060992-4ae4fb77e73f"),
    ],
    featured: false,
    stock: 20,
  },
  {
    id: "sultana-blanca",
    name: "Sultana Blanca",
    tagline: "Elegancia que trasciende épocas",
    description:
      "Un floral amaderado de extraordinaria delicadeza. Peonía y rosa blanca sobre una base de sándalo cremoso y oud de Laos, con un toque de polvo de iris.",
    price: 175,
    category: "floral",
    notes: {
      top: ["Peonía", "Rosa Blanca"],
      heart: ["Oud de Laos", "Iris"],
      base: ["Sándalo Cremoso", "Almizcle", "Vainilla"],
    },
    sizes: [50, 100],
    image: u("photo-1719176010239-389baa89f350"),
    gallery: [
      u("photo-1773527142304-58116364b8a1"),
      u("photo-1774280347934-9c74dff6ab2e"),
      u("photo-1770301410072-f6ef6dad65b2"),
    ],
    featured: false,
    stock: 10,
  },
  {
    id: "especias-de-bagdad",
    name: "Especias de Bagdad",
    tagline: "El mercado donde el tiempo se detiene",
    description:
      "Un viaje sensorial por el gran bazar. Canela de Ceilán y cardamomo se fusionan con rosa y oud especiado, enmarcados en una base cálida y adictiva.",
    price: 155,
    category: "especiado",
    notes: {
      top: ["Cardamomo", "Canela"],
      heart: ["Rosa Especiada", "Oud"],
      base: ["Benjuí", "Ámbar", "Musgo"],
    },
    sizes: [50, 100],
    image: u("photo-1770301410072-f6ef6dad65b2"),
    gallery: [
      u("photo-1705936119349-749d35ac815c"),
      u("photo-1717605384116-ac60434a65b0"),
      u("photo-1702882239258-ab876240f95c"),
    ],
    featured: false,
    stock: 14,
  },
];

export const categoryLabels: Record<string, string> = {
  oriental: "Oriental",
  floral: "Floral",
  amaderado: "Amaderado",
  citrico: "Cítrico",
  especiado: "Especiado",
};

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "todos") return products;
  return products.filter((p) => p.category === category);
}
