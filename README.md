# Rigol Oil

## Tillar va mavzular

Sayt o‘zbek, ingliz va rus tillarida ishlaydi. Yuqoridagi til tanlagichi sahifalar, mahsulot tavsiflari, filtrlar, taqqoslash va yuklab olinadigan texnik ma’lumotlar tilini o‘zgartiradi. Til almashtirilganda joriy filtrlar va taqqoslash tanlovi saqlanadi.

Quyosh/oy tugmasi yorug‘ va qorong‘i mavzularni almashtiradi. Birinchi tashrifda qurilmaning mavzusi olinadi; keyingi til va mavzu tanlovlari `localStorage` orqali saqlanadi. Saqlashga ruxsat bo‘lmagan brauzerlarda boshqaruvlar joriy seans davomida ishlaydi.

Tarjimalar: `src/i18n/messages.ts`. Mavzu uslublari: `src/theme.css`. Avtomatik tekshiruvlar: 12 ta test, jumladan tarjima qamrovi, ruscha son shakllari, filtrlarning barqarorligi va tarjima qilingan TXT fayllari.

O‘zbek tilidagi motor moylari sayti. React, TypeScript va Vite asosida qurilgan. Katalogda 8 ta 4L yengil avtomobil moyi va foydalanuvchi taqdim etgan rasmlar asosidagi 4 ta 20L dizel moyi bor.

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
- Qovushqoqlik va tarkib bo‘yicha birgalikda ishlaydigan filtrlar.
- 2–3 ta mahsulotni yonma-yon taqqoslash.
- Qovushqoqlik bo‘yicha tanlash yordamchisi.
- Har bir mahsulot uchun UTF-8 TXT texnik ma’lumotini yuklab olish.
- Mobil menyu, klaviatura bilan boshqarish, fokus indikatorlari, native dialog va reduced-motion qo‘llovi.
- Siqilgan lokal WebP rasmlar; mobil va planshet ko‘rinishlari.
- Har bir sahifa uchun sarlavha, asosiy meta ma’lumotlar va favicon.

## Tuzilishi

`src/App.tsx` — sahifalar va interaksiyalar. `src/styles.css` — dizayn va responsive holatlar. `src/data/products.ts` — mahsulotlarni birlashtirish. `src/data/source-products.json` — dastlabki 8 ta mahsulot katalogi. `src/data/supplied-diesel-products.json` — yangi 20L mahsulotlarning yorliqdan olingan ma’lumotlari. `src/catalog.ts` — filtr mexanizmi. `public/images/` — optimallashtirilgan rasmlar.

## Ma’lumot manbalari

2026-12-15 kuni REGOL brendi, katalogi va mahsulot ma’lumotlari o‘rganildi. Manbalar tavsifi: [docs/SOURCES.md](docs/SOURCES.md).

Sayt brendi buyurtma bo‘yicha **Rigol Oil**. Mahsulotlarning **REGOL** nomi saqlangan. Foydalanuvchi bergan qadoq rasmlari WebP formatida optimallashtirilgan; har bir 20L mahsulotda yangi kanistra rasmi, avvalgi fonsiz va fonli rasmlar galereyada ko‘rsatiladi. Bu repozitoriy uchinchi tomon tasvirlari yoki savdo belgilariga egalik huquqini da’vo qilmaydi.

4L mahsulot standartlari dastlabki katalogdagi holicha berilgan. 20L dizel mahsulotlaridagi API CI-4 va ACEA E7 yozuvlari foydalanuvchi taqdim etgan rasmlardan olindi; ular mustaqil tekshirilgan sertifikat yoki OEM tasdig‘i sifatida ko‘rsatilmaydi. Bir xil qovushqoqlikdagi 4L va 20L mahsulotlar katalogda alohida ko‘rsatiladi.

Rigol Oil savdo aloqa ma’lumotlari, narxlar, ombor qoldig‘i va distribyutorlik maqomi tasdiqlanmagan. Sayt katalog sifatida ishlaydi; savat, to‘lov, buyurtma yuborish yoki serverga bog‘langan forma mavjud emas. Tanlash yordamchisi texnika modeli bo‘yicha moslikni kafolatlamaydi.

## Joylashtirish

`npm run build` natijasidagi `dist/` papkasini statik hostingga joylashtiring. `base: './'` va hash-marshrutlar GitHub Pages kabi ichki papkada ham ishlaydi; server rewrite talab qilinmaydi. Masalan: `/#/katalog`, `/#/mahsulot/5w-30-passenger`. Vercel yoki Netlify uchun build: `npm run build`, output: `dist`.

GitHub Actions har push va pull requestda test hamda buildni ishga tushiradi. Hosting avtomatik faollashtirilmaydi.

Asl rasmlardan WebP fayllarini qayta yaratish: `node scripts/optimize-images.mjs`.
