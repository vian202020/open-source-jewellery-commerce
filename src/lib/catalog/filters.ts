import type { CatalogueFilter, Locale } from "./types";

export const SUPPORTED_LOCALES: Locale[] = ["en", "ta", "hi"];
export const DEFAULT_LOCALE: Locale = "en";
export const DEFAULT_CURRENCY = "INR";

export function normalizeCatalogueFilter(input: Partial<CatalogueFilter>): CatalogueFilter {
  const locale = SUPPORTED_LOCALES.includes(input.locale as Locale)
    ? (input.locale as Locale)
    : DEFAULT_LOCALE;
  const currency = (input.currency || DEFAULT_CURRENCY).trim().toUpperCase();

  return {
    locale,
    currency,
    category: input.category?.trim() || undefined,
    query: input.query?.trim() || undefined,
    inStockOnly: input.inStockOnly ?? false,
  };
}
