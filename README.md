# Rigol Oil

## Tillar va mavzular

Sayt o‘zbek, ingliz va rus tillarida ishlaydi. Yuqoridagi til tanlagichi sahifalar, mahsulot tavsiflari, filtrlar, taqqoslash va yuklab olinadigan texnik ma’lumotlar tilini o‘zgartiradi. Til almashtirilganda joriy filtrlar va taqqoslash tanlovi saqlanadi.

Quyosh/oy tugmasi yorug‘ va qorong‘i mavzularni almashtiradi. Birinchi tashrifda qurilmaning mavzusi olinadi; keyingi til va mavzu tanlovlari `localStorage` orqali saqlanadi. Saqlashga ruxsat bo‘lmagan brauzerlarda boshqaruvlar joriy seans davomida ishlaydi.

Tarjimalar: `src/i18n/messages.ts`. Mavzu uslublari: `src/theme.css`. Avtomatik tekshiruvlar: 12 ta test, jumladan tarjima qamrovi, ruscha son shakllari, filtrlarning barqarorligi va tarjima qilingan TXT fayllari.

O‘zbek tilidagi motor moylari sayti. React, TypeScript va Vite asosida qurilgan. REGOL manbasidagi 12 ta mahsulot haqiqiy texnik ma’lumotlari va qadoq rasmlari bilan kiritilgan.

## Ishga tushirish

Node.js 22.18+ yoki yangi LTS versiyasi talab etiladi.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

## Imkoniyatlar

- O‘zbekcha bosh sahifa, katalog, 12 ta mahsulot sahifasi, texnologiya va brend sahifalari.
- Nomi, SAE qovushqoqligi va standart bo‘yicha qidiruv.
- Dvigatel turi, qovushqoqlik va tarkib bo‘yicha birgalikda ishlaydigan filtrlar.
- 2–3 ta mahsulotni yonma-yon taqqoslash.
- Dvigatel turi va qovushqoqlik bo‘yicha tanlash yordamchisi.
- Har bir mahsulot uchun UTF-8 TXT texnik ma’lumotini yuklab olish.
- Mobil menyu, klaviatura bilan boshqarish, fokus indikatorlari, native dialog va reduced-motion qo‘llovi.
- Siqilgan lokal WebP rasmlar; mobil va planshet ko‘rinishlari.
- Har bir sahifa uchun sarlavha, asosiy meta ma’lumotlar va favicon.

## Tuzilishi

`src/App.tsx` — sahifalar va interaksiyalar. `src/styles.css` — dizayn va responsive holatlar. `src/data/products.ts` — o‘zbekcha tavsiflar. `src/data/source-products.json` — manbada ko‘rsatilgan asl texnik qiymatlar. `src/catalog.ts` — filtr mexanizmi. `public/images/` — optimallashtirilgan rasmlar.

## Ma’lumot manbalari

2026-12-15 kuni https://www.regol-oil.com/home, `/about`, `/products` va mahsulot ma’lumotlari o‘rganildi. Har bir mahsulot sahifasida o‘zining asl manbasiga havola bor. Batafsil manba xaritasi: [docs/SOURCES.md](docs/SOURCES.md).

Sayt brendi buyurtma bo‘yicha **Rigol Oil**. Mahsulotlarning haqiqiy **REGOL** nomi va qadoqlari o‘zgartirilmagan. Rasmlar asl katalogning Cloudinary manbalaridan olingan, faqat o‘lcham va WebP siqish orqali optimallashtirilgan. Bu repozitoriy uchinchi tomon tasvirlari yoki savdo belgilariga egalik huquqini da’vo qilmaydi.

Mahsulot standartlari asl katalogdagi holicha berilgan. Ular mustaqil tekshirilgan OEM tasdig‘i yoki sertifikat sifatida ko‘rsatilmaydi. 20W-50 va 25W-50 dizel mahsulotlarining bazaviy tarkibi manbada aniq berilmagani uchun “Ko‘rsatilmagan” deb belgilangan. Mahsulot rasmlari bilan katalog standartlari orasida farq bo‘lishi mumkin; haqiqiy xarid uchun ishlab chiqaruvchining amaldagi TDS hujjatini tekshirish kerak.

Narxlar, telefon, manzil, ombor qoldig‘i va distribyutorlik maqomi berilmagan. Ular o‘ylab topilmadi. Sayt katalog sifatida ishlaydi; savat, to‘lov, buyurtma yuborish yoki serverga bog‘langan forma mavjud emas. Tanlash yordamchisi avtomobil modeli bo‘yicha moslikni kafolatlamaydi.

## Joylashtirish

`npm run build` natijasidagi `dist/` papkasini statik hostingga joylashtiring. `base: './'` va hash-marshrutlar GitHub Pages kabi ichki papkada ham ishlaydi; server rewrite talab qilinmaydi. Masalan: `/#/katalog`, `/#/mahsulot/5w-30-passenger`. Vercel yoki Netlify uchun build: `npm run build`, output: `dist`.

GitHub Actions har push va pull requestda test hamda buildni ishga tushiradi. Hosting avtomatik faollashtirilmaydi.

Asl rasmlardan WebP fayllarini qayta yaratish: `node scripts/optimize-images.mjs`.
