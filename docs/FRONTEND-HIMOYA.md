# FindBack — Frontend qismi (himoya uchun)

**Loyiha:** FindBack, universitet uchun yo'qolgan va topilgan buyumlar sayti
**Frontend:** men · **Backend:** Ganiyeva Malika
**Sayt:** https://findback-production-3bbff8dd.up.railway.app
**Kod:** https://github.com/hayotme1/findback (frontend `public/` papkasida)

---

## 1. Qisqacha (1 daqiqalik nutq)

> FindBack — talabalar yo'qotgan yoki topib olgan buyumlari haqida e'lon joylaydigan sayt.
> Men saytning foydalanuvchi ko'radigan qismini, ya'ni frontendni qildim. Unda 8 ta sahifa bor:
> bosh sahifa, e'lon sahifasi, e'lon joylash, kirish, ro'yxatdan o'tish, profil, xabarlar va admin panel.
> Frontend toza **HTML, CSS va JavaScript**da yozilgan, hech qanday framework ishlatilmagan.
> Sayt **o'zbek va ingliz tilida** ishlaydi, **telefonga moslashgan** va **tungi rejimni** qo'llaydi.
> Backend bilan **REST API** orqali JSON formatida ma'lumot almashadi.

---

## 2. Texnologiyalar

| Texnologiya | Nima uchun ishlatilgan |
|---|---|
| **HTML5** | Sahifalar tuzilishi (8 ta sahifa) |
| **CSS3** | Dizayn: o'zgaruvchilar (CSS variables), Flexbox, Grid, animatsiyalar, `@media` |
| **JavaScript (ES6+)** | Mantiq: `fetch`, `async/await`, modullar bo'yicha fayllar, DOM bilan ishlash |
| **Manrope shrifti** | Zamonaviy shrift, saytning o'zida saqlangan (`public/fonts/`) |
| **localStorage** | Kirgan foydalanuvchi tokeni va tanlangan tilni saqlash |

**Nega framework (React va boshqalar) emas?** Loyiha kichik, toza JS bilan tez yuklanadi, o'rnatish yoki build qilish kerak emas. Bu asosiy web texnologiyalarni yaxshi tushunishni ham ko'rsatadi.

---

## 3. Fayllar tuzilishi

```
public/
├── index.html        Bosh sahifa: e'lonlar ro'yxati, qidiruv va filtrlar
├── item.html         Bitta e'lon sahifasi va o'xshash e'lonlar
├── new.html          E'lon joylash yoki tahrirlash formasi (rasm bilan)
├── login.html        Kirish
├── register.html     Ro'yxatdan o'tish
├── profile.html      Mening e'lonlarim
├── messages.html     Chat (foydalanuvchilar o'rtasida xabar)
├── admin.html        Admin panel
├── css/style.css     Barcha dizayn (bitta fayl)
├── fonts/            Manrope shrifti
└── js/
    ├── api.js        Backend bilan aloqa: fetch va token
    ├── i18n.js       Tarjimalar (UZ/EN, ~150 ta kalit so'z)
    ├── ui.js         Umumiy narsalar: header, kartochka, toast, oyna
    └── pages/        Har bir sahifaning o'z skripti
```

Jami taxminan **2000 qator** kod: HTML ~290, CSS ~460, JS ~1200.

**Tuzilish g'oyasi:** umumiy kod (`api.js`, `i18n.js`, `ui.js`) hamma sahifada ishlatiladi, har bir sahifaning faqat o'ziga tegishli kodi esa `pages/` papkasida turadi. Shunda kod takrorlanmaydi.

---

## 4. Sahifalar va imkoniyatlar

### Bosh sahifa (`index.html`)
- Statistika: jami e'lonlar, yo'qolgan, topilgan, qaytarilgan. Raqamlar 0 dan sanab chiqadi (`countUp`).
- **Jonli qidiruv:** yozayotganda natija o'zi yangilanadi, tugma bosish shart emas.
- Filtrlar: tur (Hammasi / Yo'qolgan / Topilgan), kategoriya tugmalari, holat (faol / qaytarilgan).
- Filtrlar **manzil satrida (URL) saqlanadi**, shuning uchun sahifani yangilasa yoki havolani ulashsa ham filtr saqlanib qoladi.
- "6 ta e'lon" kabi natija soni ko'rsatiladi.

### E'lon sahifasi (`item.html`)
- Batafsil ma'lumot: rasm, joy, sana, kategoriya, tavsif.
- Bog'lanish ma'lumoti faqat tizimga kirganlarga ko'rinadi.
- **O'xshash e'lonlar:** topilgan buyum uchun o'xshash yo'qolgan e'lonlar chiqadi, yo'qolgani uchun esa aksincha.
- E'lon egasi uni "Qaytarildi" deb belgilashi, tahrirlashi yoki o'chirishi mumkin.

### E'lon joylash (`new.html`)
- Forma: nomi, tur, kategoriya, joy, sana, tavsif va rasm (5 MB gacha).
- Rasm `FormData` orqali yuboriladi.

### Kirish va ro'yxatdan o'tish
- Xatolar foydalanuvchi tilida chiqadi, masalan "Email band" yoki "Parol noto'g'ri".
- Kirgandan keyin "Xush kelibsiz, Ism!" degan bildirishnoma chiqadi.

### Xabarlar (`messages.html`)
- E'lon egasi bilan chat.
- Har 5 soniyada yangi xabarlar tekshiriladi (polling). Sahifa ko'rinmay turganda tekshiruv to'xtaydi.
- Menyuda o'qilmagan xabarlar soni ko'rsatiladi.

### Admin panel (`admin.html`)
- Admin barcha e'lonlarni va foydalanuvchilarni ko'radi, o'chiradi va rol beradi.

---

## 5. Muhim texnik yechimlar (ustoz so'rashi mumkin)

### 5.1. Backend bilan aloqa: `api.js`
Barcha so'rovlar bitta `api()` funksiyasi orqali o'tadi. U tokenni o'zi qo'shadi va xatolarni bir xil usulda qaytaradi:

```js
async function api(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  if (Auth.token) headers.Authorization = `Bearer ${Auth.token}`;
  ...
  res = await fetch(`/api${path}`, { method, headers, body: payload });
  const data = await res.json();
  if (!res.ok) throw new ApiError(data.error, res.status);
  return data;
}
```
Misol: `const items = await api('/items?type=lost');`

### 5.2. Kirish (autentifikatsiya)
- Kirganda backend **JWT token** beradi va u `localStorage`ga saqlanadi.
- Keyingi har bir so'rovda token `Authorization: Bearer ...` sarlavhasida yuboriladi.
- Token eskirsa (401 xatosi), u avtomatik o'chiriladi.

### 5.3. Ikki til (i18n)
- `i18n.js` ichida `uz` va `en` lug'atlari bor.
- HTML'da: `<h1 data-i18n="home.title"></h1>`. `applyTranslations()` funksiyasi matnni qo'yadi.
- JS'da: `t('toast.welcome', { name })` chaqiriladi.
- Tanlangan til `localStorage`da eslab qolinadi.

### 5.4. Jonli qidiruv
- **Debounce (300 ms):** har bir harf uchun so'rov yuborilmaydi, foydalanuvchi yozishni to'xtatgandan keyin bitta so'rov ketadi. Bu serverni ortiqcha yuklamaydi.
- **Eskirgan javobni tashlab yuborish:** har bir so'rovga raqam beriladi. Eski so'rov kech kelsa, uning natijasi ko'rsatilmaydi.

### 5.5. Xavfsizlik (XSS'dan himoya)
Foydalanuvchi yozgan matn sahifaga qo'yilishidan oldin `escapeHtml()` orqali tozalanadi. Shunda kimdir e'lon nomiga `<script>` yozsa ham, u ishlamaydi va oddiy matn bo'lib chiqadi.

### 5.6. Dizayn
- **CSS o'zgaruvchilari:** ranglar bir joyda turadi (`--primary`, `--lost`, `--found`). Tungi rejim uchun faqat shu o'zgaruvchilar almashtiriladi (`prefers-color-scheme: dark`).
- **Moslashuvchan (responsive):** kartochkalar `CSS Grid` bilan joylashadi. Telefonda menyu yig'iladi va kategoriya tugmalari yonga suriladi.
- **Rang ma'nosi:** qizil — yo'qolgan, yashil — topilgan, kulrang — qaytarilgan.
- **Ixcham kartochka:** rasmsiz e'lonlarda bo'sh joy bo'lmaydi, faqat matn chiqadi.

### 5.7. Interaktivlik
- **Toast:** "E'lon saqlandi" kabi pastdan chiqib yo'qoladigan xabarlar.
- **Tasdiqlash oynasi:** o'chirishdan oldin chiroyli oyna ochiladi (brauzerning oddiy `confirm()` o'rniga). U Esc tugmasi bilan yopiladi.
- **Animatsiyalar:** kartochkalar ketma-ket paydo bo'ladi.
- **Qulaylik:** kompyuterda harakatni kamaytirish sozlamasi yoqilgan bo'lsa (`prefers-reduced-motion`), animatsiyalar o'chadi.

---

## 6. Ko'rsatish rejasi (demo, 3–4 daqiqa)

1. Bosh sahifani oching: statistika va e'lonlarni ko'rsating.
2. Qidiruvga "hamyon" deb yozing: natija darhol chiqadi.
3. "Topilgan" filtrini va "Kalitlar" kategoriyasini bosing.
4. Til tugmasi bilan **EN** ga o'ting, keyin **UZ** ga qayting.
5. Ro'yxatdan o'ting yoki kiring: "Xush kelibsiz" bildirishnomasi chiqadi.
6. Rasm bilan yangi e'lon joylang.
7. E'lonni ochib, o'xshash e'lonlarni ko'rsating.
8. Xabar yuboring (chat).
9. Telefonda ochib ko'rsating (yoki brauzerda F12 → telefon rejimi).

---

## 7. Ehtimoliy savollar va javoblar

**Frontend va backend qanday bog'langan?**
Frontend `fetch` orqali `/api/...` manzillariga so'rov yuboradi, backend JSON qaytaradi. Masalan, `GET /api/items` e'lonlar ro'yxatini, `POST /api/items` esa yangi e'lonni yaratadi.

**Sahifa qanday qilib tilni almashtiradi, qayta yuklanmasdan?**
Har bir matnli elementda `data-i18n` kaliti bor. Til almashganda `applyTranslations()` hamma elementni aylanib chiqib, matnni yangi lug'atdan qo'yadi.

**Parol frontendda saqlanadimi?**
Yo'q. Parol faqat kirish paytida serverga yuboriladi. Frontendda faqat token saqlanadi, parolni backend shifrlab (bcrypt) saqlaydi.

**Nega har harfda so'rov ketmaydi?**
Debounce sababli: 300 ms kutiladi, shundan keyin bitta so'rov yuboriladi.

**Rasm qanday yuklanadi?**
`FormData` obyektiga fayl qo'shiladi va `multipart/form-data` sifatida yuboriladi. Backend uni saqlab, manzilini qaytaradi.

**Telefonga qanday moslashgan?**
`@media (max-width: ...)` qoidalari, `CSS Grid`ning `auto-fill` xususiyati va yig'iladigan menyu orqali.

**Chat real vaqtdami?**
Polling usuli ishlatilgan: har 5 soniyada yangi xabar so'raladi. Keyinchalik buni WebSocket bilan yaxshilash mumkin.

**Qanday qiyinchiliklar bo'ldi?**
- Filtrlar va qidiruv bir vaqtda ishlashi: buni URL'da saqlash orqali hal qildik.
- Eski so'rov javobi yangi natijani bosib ketishi: so'rov raqami bilan hal qildik.
- Rasmsiz e'lonlarda bo'sh joy qolishi: ixcham kartochka qildik.

**Keyin nimani yaxshilash mumkin?**
WebSocket bilan haqiqiy real-vaqt chat, sahifalash (pagination), PWA (telefonga o'rnatish), email orqali xabarnoma.
