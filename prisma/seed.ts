import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const currencies = [
    { code: "INR", name: "Indian Rupee", symbol: "₹", minorUnit: 2, isBase: true },
    { code: "USD", name: "US Dollar", symbol: "$", minorUnit: 2 },
    { code: "EUR", name: "Euro", symbol: "€", minorUnit: 2 },
    { code: "GBP", name: "Pound Sterling", symbol: "£", minorUnit: 2 },
    { code: "AED", name: "UAE Dirham", symbol: "د.إ", minorUnit: 2 },
    { code: "QAR", name: "Qatari Riyal", symbol: "ر.ق", minorUnit: 2 },
  ];

  for (const currency of currencies) {
    await prisma.currency.upsert({
      where: { code: currency.code },
      update: { name: currency.name, symbol: currency.symbol, minorUnit: currency.minorUnit, isEnabled: true, isBase: currency.isBase ?? false },
      create: { ...currency, isEnabled: true },
    });
  }

  await prisma.stockLocation.upsert({
    where: { code: "MAIN-WH" },
    update: { name: "Main Warehouse", isActive: true },
    create: { code: "MAIN-WH", name: "Main Warehouse", type: "WAREHOUSE" },
  });

  const categorySeeds = [
    { slug: "earrings", en: "Earrings", ta: "காதணிகள்", hi: "बालियाँ" },
    { slug: "necklaces", en: "Necklaces", ta: "கழுத்தணிகள்", hi: "हार" },
    { slug: "bracelets", en: "Bracelets", ta: "கைக்காப்புகள்", hi: "कंगन" },
    { slug: "rings", en: "Rings", ta: "மோதிரங்கள்", hi: "अंगूठियाँ" },
  ];

  for (const category of categorySeeds) {
    const saved = await prisma.category.upsert({
      where: { slug: category.slug },
      update: { isActive: true },
      create: { slug: category.slug },
    });
    for (const locale of ["en", "ta", "hi"] as const) {
      const name = locale === "en" ? category.en : locale === "ta" ? category.ta : category.hi;
      await prisma.categoryTranslation.upsert({
        where: { categoryId_locale: { categoryId: saved.id, locale } },
        update: { name },
        create: { categoryId: saved.id, locale, name },
      });
    }
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
