export const messages = {
  en: {
    brand: "Premium Lavender",
    tagline: "Everyday elegance, thoughtfully chosen.",
    searchPlaceholder: "Search jewellery, styles or SKU",
    shopCollection: "Explore the collection",
    featured: "Featured pieces",
    viewAll: "View all",
    categories: "Shop by category",
    newArrivals: "New arrivals",
    language: "Language",
    comingSoon: "Your collection is being prepared. Products will appear here soon.",
  },
  ta: {
    brand: "பிரீமியம் லாவெண்டர்",
    tagline: "ஒவ்வொரு நாளுக்கும் அழகான தேர்வு.",
    searchPlaceholder: "நகைகள், வடிவங்கள் அல்லது SKU-ஐத் தேடுங்கள்",
    shopCollection: "தொகுப்பைப் பாருங்கள்",
    featured: "சிறப்புத் தேர்வுகள்",
    viewAll: "அனைத்தையும் காண்க",
    categories: "வகை வாரியாக வாங்குங்கள்",
    newArrivals: "புதிய வரவுகள்",
    language: "மொழி",
    comingSoon: "உங்கள் தயாரிப்புத் தொகுப்பு தயாராகிறது. விரைவில் இங்கே காணலாம்.",
  },
  hi: {
    brand: "प्रीमियम लैवेंडर",
    tagline: "हर दिन के लिए सोच-समझकर चुनी गई सुंदरता।",
    searchPlaceholder: "आभूषण, स्टाइल या SKU खोजें",
    shopCollection: "कलेक्शन देखें",
    featured: "चुनिंदा उत्पाद",
    viewAll: "सभी देखें",
    categories: "श्रेणी के अनुसार खरीदें",
    newArrivals: "नए उत्पाद",
    language: "भाषा",
    comingSoon: "आपका कलेक्शन तैयार किया जा रहा है। उत्पाद जल्द ही यहाँ दिखाई देंगे।",
  },
} as const;

export type Locale = keyof typeof messages;
export type MessageKey = keyof typeof messages.en;

export function getMessages(locale: Locale) {
  return messages[locale] ?? messages.en;
}
