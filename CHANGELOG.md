# Release izohlari (CHANGELOG)

## v1.0.0 — Yakuniy versiya (17.12.2026)

Sayt: https://findback-production-3bbff8dd.up.railway.app

### Yangi (Sprint 2)
- **Interaktiv dizayn:** jonli qidiruv (300 ms debounce), "Hammasi / Yo'qolgan / Topilgan" tugmalari, kategoriya tugmalari, natijalar soni, filtrlar URL'da saqlanadi.
- **Bildirishnomalar (toast):** kirish, saqlash, o'chirish va holat o'zgarganda chiqadi.
- **Tasdiqlash oynasi:** brauzerning `confirm()` o'rniga ishlatiladi, Esc bilan yopiladi.
- **Animatsiyalar:** kartochkalar ketma-ket chiqadi, statistika raqamlari sanab chiqadi, harakatni kamaytirish sozlamasi hurmat qilinadi.
- **Manrope shrifti** sayt ichida saqlanadi (internetga bog'liq emas).
- **Ixcham kartochka:** rasmsiz e'lonlarda bo'sh joy qolmaydi.
- **Internetga joylash (US-12):** Railway, doimiy disk, `/api/health` tekshiruvi.
- **Avtomatik testlar (US-18):** 13 ta API testi (`npm test`) va har push'da ishlaydigan GitHub Actions.

### Tuzatishlar
- Rasm yo'q e'lon sahifasida bo'sh kulrang blok chiqmaydi.
- Kompyuterda kategoriya tugmalari kesilib qolmaydi.

### Keyingi bosqichga o'tkazildi
US-13 (universitet emaili), US-14 (parolni tiklash), US-15 (bildirishnoma), US-16 (shikoyat), US-17 (arxivlash).

## v0.1.0 — MVP (Sprint 1, 26–29.11.2026)
- Ro'yxatdan o'tish va kirish (JWT, bcrypt).
- E'lon joylash (rasm bilan), tahrirlash, o'chirish, "hal qilindi" holati.
- Qidiruv, filtrlar, sahifalash, statistika.
- E'lon sahifasi, o'xshash e'lonlar.
- Chat, shaxsiy kabinet, admin panel.
- O'zbek va ingliz tillari, mobil va tungi rejim.
- Tuzatishlar: Windows + Node 24'da o'rnatish xatosi (`node:sqlite`'ga o'tildi), JWT kaliti koddan olib tashlandi.
