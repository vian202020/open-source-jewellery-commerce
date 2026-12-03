import { Prisma, PublicationStatus } from "@prisma/client";
import { prisma } from "@/src/lib/db/prisma";
import type { CatalogueFilter } from "./types";
import { normalizeCatalogueFilter } from "./filters";

export async function listPublishedProducts(input: Partial<CatalogueFilter>) {
  const filter = normalizeCatalogueFilter(input);
  const where: Prisma.ProductWhereInput = {
    status: PublicationStatus.ACTIVE,
    ...(filter.category ? { category: { slug: filter.category } } : {}),
    ...(filter.query
      ? {
          translations: {
            some: {
              locale: filter.locale,
              OR: [
                { name: { contains: filter.query, mode: "insensitive" } },
                { description: { contains: filter.query, mode: "insensitive" } },
              ],
            },
          },
        }
      : {}),
    variants: {
      some: {
        isActive: true,
        prices: { some: { currency: filter.currency, isActive: true } },
        ...(filter.inStockOnly
          ? { inventory: { some: { onHand: { gt: 0 } } } }
          : {}),
      },
    },
  };

  return prisma.product.findMany({
    where,
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    include: {
      translations: { where: { locale: filter.locale } },
      media: { orderBy: [{ isPrimary: "desc" }, { sortOrder: "asc" }] },
      variants: {
        where: { isActive: true },
        include: {
          prices: { where: { currency: filter.currency, isActive: true } },
          inventory: true,
        },
      },
    },
  });
}
