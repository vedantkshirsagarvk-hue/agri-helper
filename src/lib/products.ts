export type Product = {
  id: string;
  name: string;
  category: "Pesticide" | "Fertilizer" | "Tool";
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  tags: string[];
};

export const allProducts: Product[] = [
  {
    id: "prod_001",
    name: "Neem Oil",
    category: "Pesticide",
    description: "An organic, broad-spectrum pesticide effective against aphids, mites, and fungi.",
    price: 750,
    imageUrl: "https://picsum.photos/seed/natural-pesticide/600/400",
    imageHint: "neem oil bottle",
    tags: ["neem oil", "organic", "aphids", "fungi"],
  },
  {
    id: "prod_002",
    name: "Urea Fertilizer",
    category: "Fertilizer",
    description: "High-nitrogen fertilizer to promote lush green foliage in various crops.",
    price: 1200,
    imageUrl: "https://picsum.photos/seed/fertilizer-bag/600/400",
    imageHint: "fertilizer bag",
    tags: ["urea", "nitrogen", "fertilizer"],
  },
  {
    id: "prod_003",
    name: "Spinosad",
    category: "Pesticide",
    description: "A natural substance made by a soil bacterium that is toxic to insects.",
    price: 980,
    imageUrl: "https://picsum.photos/seed/insect-spray/600/400",
    imageHint: "pesticide spray",
    tags: ["spinosad", "caterpillars", "thrips"],
  },
  {
    id: "prod_004",
    name: "Potash",
    category: "Fertilizer",
    description: "Improves overall plant health, root development, and stress resistance.",
    price: 1500,
    imageUrl: "https://picsum.photos/seed/potash-fertilizer/600/400",
    imageHint: "potash bag",
    tags: ["potash", "potassium", "fertilizer"],
  },
  {
    id: "prod_005",
    name: "Gardening Trowel",
    category: "Tool",
    description: "A sturdy, ergonomic trowel for planting, transplanting, and weeding.",
    price: 450,
    imageUrl: "https://picsum.photos/seed/garden-trowel/600/400",
    imageHint: "gardening trowel",
    tags: ["tool", "trowel", "gardening"],
  },
   {
    id: "prod_006",
    name: "Bacillus thuringiensis (Bt)",
    category: "Pesticide",
    description: "A microbial pesticide that is particularly effective against caterpillar pests.",
    price: 1100,
    imageUrl: "https://picsum.photos/seed/microbial-pesticide/600/400",
    imageHint: "pesticide container",
    tags: ["bt", "bacillus thuringiensis", "caterpillars", "organic"],
  },
];
