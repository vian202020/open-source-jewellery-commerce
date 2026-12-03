export type ProductFinish = "gold-tone" | "silver-tone" | "other";

export interface ProductVariant {
  id: string;
  sku: string;
  finish: ProductFinish;
  attributes: Record<string, string>;
  priceMinor: number;
  currency: "INR";
  availableQuantity: number;
}

export interface CatalogueProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  categorySlug: string;
  imageUrl: string;
  imageAlt: string;
  status: "draft" | "active" | "archived";
  variants: ProductVariant[];
}
