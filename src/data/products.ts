import sourceProducts from "./source-products.json";

export type Product = {
  id: string;
  name: string;
  type: string;
  volume: string;
  description: string;
  image: string;
  viscosity: string;
  additive: string;
  standards: string[];
  features: string[];
  formulation: string;
  series: string;
  slug: string;
  sourceUrl: string;
};
const descriptions = [
  "Benzin va dizel dvigatellari uchun yarim sintetik moy. Yoshi katta va ko‘p masofa bosib o‘tgan avtomobillar uchun.",
  "Dvigatelni kundalik foydalanishda himoya qilish uchun yarim sintetik motor moyi.",
  "Kundalik haydashda barqaror ishlash va dvigatel xizmat muddatini qo‘llab-quvvatlash uchun yarim sintetik moy.",
  "Zamonaviy, yuqori unumdorlikdagi dvigatellar uchun to‘liq sintetik motor moyi.",
  "Zamonaviy dvigatellarda yonilg‘i tejamkorligi va toza ishlash uchun to‘liq sintetik moy.",
  "Samaradorlikka yo‘naltirilgan, juda past qovushqoqlikdagi sintetik motor moyi.",
  "Yuk avtomobillari va tijorat dizel dvigatellari uchun yarim sintetik moy.",
  "Og‘ir yuklama ostida ishlaydigan dizel dvigatellari uchun mineral asosli moy.",
  "Yuqori yuklama ostidagi dizel dvigatellari uchun yuqori qovushqoqlikdagi moy.",
  "Murakkab ish sharoitidagi dizel dvigatellari uchun juda yuqori qovushqoqlikdagi moy.",
  "API SP va ACEA C5 standartlari ko‘rsatilgan premium sintetik motor moyi.",
  "Zamonaviy dvigatellar uchun past qovushqoqlikdagi premium sintetik motor moyi.",
];
const featureTranslations: Record<string, string> = {
  "High viscosity": "Yuqori qovushqoqlik",
  "Thermal stability": "Haroratga barqarorlik",
  "Sludge protection": "Cho‘kindidan himoya",
  "Gasoline & Diesel": "Benzin va dizel",
  "Wear resistance": "Yeyilishga qarshilik",
  "Clean engine": "Dvigatel tozaligi",
  "Smooth cold start": "Sovuqda ravon ishga tushish",
  "Deposit control": "Cho‘kindilarni nazorat qilish",
  "Thermal resistance": "Issiqlikka chidamlilik",
  "Smooth start": "Ravon ishga tushish",
  "Low friction": "Kam ishqalanish",
  "Fully synthetic": "To‘liq sintetik tarkib",
  "Fuel economy": "Yonilg‘i tejamkorligi",
  "Cold start": "Sovuqda ishga tushish",
  "High temperature stability": "Yuqori haroratda barqarorlik",
  "Low fuel consumption": "Kam yonilg‘i sarfi",
  "Low emissions": "Chiqindilarni kamaytirish",
  "Engine cleanliness": "Dvigatel tozaligi",
  "Best fuel economy": "Yonilg‘i tejamkorligi",
  "Fast lubrication": "Tez moylanish",
  "Low temperature flow": "Past haroratda oquvchanlik",
  "Heavy duty": "Og‘ir yuklamalar uchun",
  "High thermal stability": "Issiqlikka yuqori barqarorlik",
  "Fuel efficiency": "Yonilg‘i samaradorligi",
  "Long drain intervals": "Uzoq almashtirish oralig‘i",
  "Extreme condition resistance": "Murakkab sharoitga chidamlilik",
  "Extreme heat protection": "Yuqori issiqlikdan himoya",
  "Sludge control": "Cho‘kindilarni nazorat qilish",
  "Maximum engine protection": "Dvigatel himoyasi",
  "Low oil consumption": "Kam moy sarfi",
  "Fuel saving": "Yonilg‘i tejamkorligi",
  "Modern engine compatible": "Zamonaviy dvigatellar uchun",
};
export const products: Product[] = sourceProducts.map((p, i) => ({
  ...p,
  description: descriptions[i],
  image: `images/${p.id}.webp`,
  features: p.features.map((f) => featureTranslations[f] || f),
  formulation:
    i < 3 || i === 6
      ? "Yarim sintetik"
      : i === 7
        ? "Mineral"
        : i === 8 || i === 9
          ? "Ko‘rsatilmagan"
          : "To‘liq sintetik",
  series: i > 9 ? "Premium" : p.type === "diesel" ? "Diesel" : "Motor oil",
  slug: `${p.viscosity.toLowerCase()}-${i > 9 ? "premium" : p.type}`,
  sourceUrl: `https://www.regol-oil.com/product/${p.id}`,
}));
export const featured = [products[4], products[3], products[2], products[6]];
