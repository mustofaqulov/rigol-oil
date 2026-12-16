# Tekshiruv — 2026-12-15

## Tillar va dark mode yangilanishi — 2026-12-16

- TypeScript va production build muvaffaqiyatli; 12/12 avtomatik test o‘tdi.
- Inglizcha va ruscha navigatsiya, mahsulot tavsifi, xususiyatlar, filtrlar, tanlash yordamchisi va taqqoslash jadvali brauzerda tekshirildi.
- Til almashtirilganda tanlangan tarkib filtri va taqqoslash mahsulotlari saqlanishi tasdiqlandi.
- Ruscha til va yorug‘ mavzu sahifa qayta yuklanganda saqlandi.
- Qorong‘i mavzuda desktop, 390px va 320px ko‘rinishlar tekshirildi; mobil katalogda gorizontal chiqib ketish yo‘q.
- Texnik TXT mazmunining tanlangan tilga mosligi va standartlarning o‘zgarmasligi avtomatik test bilan tekshirildi.

- `npm run build`: muvaffaqiyatli. TypeScript va Vite production build.
- `npm test`: 5/5 test o‘tdi. Katalog to‘liqligi, birgalikdagi filtrlar, ko‘p so‘zli qidiruv, bo‘sh natija va filtrlarni tozalash.
- `npm audit`: 0 zaiflik (yakuniy dependency o‘rnatilishida).
- Brauzer: Chrome, desktop va 390/320px mobil o‘lchamlar.
- `5w-30 API SP` qidiruvi: 2 ta mos mahsulot.
- Dizel + 10W-40: 1 ta mos mahsulot.
- 2 ta mahsulot taqqoslash jadvali: qovushqoqlik, tarkib, segment, qadoq va standartlar ko‘rsatildi.
- Tanlash yordamchisi: dizel + 15W-40 katalogda 1 ta mahsulotni ochdi.
- Mahsulot tafsiloti: 15W-40, 20L va qo‘shimcha ma’lumotlari tekshirildi.
- Texnik TXT tugmasi brauzer download hodisasini boshladi; brauzer vositasi lokal yuklangan fayl yo‘lini bermadi.
- Mobil navigatsiya ochilishi va bosh sahifaga o‘tish tekshirildi.
- 320px katalogda gorizontal chiqib ketish tuzatildi: document width 305px, viewport 320px (15px scrollbar).
- Bosh sahifa tasvirlari yuklangan; tekshiruv vaqtida console error yo‘q.

Tekshirilmagan yoki ulanmagan: tashqi hosting, domen, to‘lov, buyurtma qabul qilish, telefon/manzil va ishlab chiqaruvchi sertifikatlarini mustaqil tasdiqlash. Bular katalog funksiyasi sifatida taqdim etilmaydi.
