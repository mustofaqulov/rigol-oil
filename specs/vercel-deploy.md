# Rigol Oil Vercel joylashtirilishi

## Joriy holat

- GitHub repozitoriy: `mustofaqulov/rigol-oil`, asosiy branch: `main`.
- Vercel loyihasi: `rigol-oil`. `main` ga push qilinganda production deploy avtomatik boshlanadi.
- `rigol-oil.com`, `www.rigol-oil.com` va `rigol-oil.vercel.app` shu loyihaga ulangan.
- Vite build buyrug‘i: `npm run build`; statik fayllar `dist/` ga yoziladi.
- `vercel.json` SPA ichki manzillari uchun `/index.html` ga fallback rewrite beradi.
- Sahifa navigatsiyasi hash-marshrutlardan foydalanadi, masalan `/#/katalog`.

## Tekshirish

```sh
npm ci
npm test
npm run build
```

Deploydan keyin `https://rigol-oil.com` va `https://www.rigol-oil.com` ochilishini, shuningdek katalog va mahsulot sahifalarini brauzerda tekshiring. Vercel’dagi eng so‘nggi production deploy holati `READY` bo‘lishi kerak.

`.vercel/` lokal loyiha bog‘lanishini saqlaydi va Git’ga qo‘shilmaydi. Maxfiy `.env` fayllari ham Git’dan chiqarilgan; `.env.example` namunasi saqlanishi mumkin.
