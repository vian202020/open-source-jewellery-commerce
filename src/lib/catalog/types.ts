export type Locale = "en" | "ta" | "hi";
export type ProductFinish = "gold-tone" | "silver-tone" | "other";
export type PublicationStatus = "DRAFT" | "ACTIVE" | "ARCHIVED";

export interface Money {
  amountMinor: string;
  currency: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  finish: ProductFinish;
  attributes: Record<string, string>;
  prices: Money[];
  availableQuantity: number;
}

export interface CatalogueProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  categorySlug: string;
  imageUrl?: string;
  imageAlt?: string;
  status: PublicationStatus;
  variants: ProductVariant[];
}

export interface CatalogueFilter {
  category?: string;
  query?: string;
  locale: Locale;
  currency: string;
  inStockOnly?: boolean;
}
