# FindBack — loyiha hujjatlari

"Loyihalarni boshqarish" fani bo'yicha amaliy topshiriq: maqsad, backlog, WBS, birinchi sprint, namoyish va retrospektiva.

**Jamoa:** frontend dasturchi va Ganiyeva Malika (backend) · **Qabul qildi:** Turg'unov Sh. Sh.

🌐 Sayt: https://findback-production-3bbff8dd.up.railway.app

Word versiyasi: [FindBack-loyiha-hujjatlari.docx](FindBack-loyiha-hujjatlari.docx)

## 1. Loyiha haqida umumiy ma’lumot

**Muammo.** Universitet hududida talabalar har kuni buyum yo’qotadi:
talaba guvohnomasi, kalit, telefon, sumka, naushnik. Hozir bunday
e’lonlar Telegram guruhlarida tarqoq yoziladi, tezda boshqa xabarlar
ostida qolib ketadi, ularni qidirish va filtrlash imkoni yo’q.

**Yechim.** FindBack — yo’qolgan va topilgan buyumlar uchun ikki tilli
(o’zbek va ingliz) veb-platforma. Talaba e’lonni rasm bilan joylaydi,
boshqalar uni qidiradi, tizim mos e’lonlarni avtomatik taklif qiladi,
tomonlar esa sayt ichidagi chat orqali bog’lanadi.

### 1.1. Jamoa va rollar

| **Ishtirokchi**                                     | **Rol**                           | **Asosiy vazifalari**                                                                                              |
|-----------------------------------------------------|-----------------------------------|--------------------------------------------------------------------------------------------------------------------|
| frontend dasturchi | Frontend dasturchi, Product Owner | Interfeys (HTML, CSS, JavaScript), ikki tillilik, mobil moslashuv, backlogni yuritish va ustuvorliklarni belgilash |
| **Ganiyeva Malika**                                 | Backend dasturchi, Scrum Master   | Server (Node.js, Express), ma’lumotlar bazasi (SQLite), API, xavfsizlik, sprint uchrashuvlarini tashkil qilish     |

### 1.2. Havolalar va vositalar

| **Nima**                    | **Havola / qiymat**                                                                                                           |
|-----------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| **Repozitoriy**             | [<u>https://github.com/hayotme1/findback</u>](https://github.com/hayotme1/findback)                                           |
| **Doska (Kanban)**          | [<u>https://github.com/hayotme1/findback/blob/main/docs/DOSKA.md</u>](https://github.com/hayotme1/findback/blob/main/docs/DOSKA.md)                           |
| **Backlog (GitHub Issues)** | [<u>https://github.com/hayotme1/findback/issues?q=is%3Aissue</u>](https://github.com/hayotme1/findback/issues?q=is%3Aissue)   |
| **Sprintlar (Milestones)**  | [<u>https://github.com/hayotme1/findback/milestones?state=all</u>](https://github.com/hayotme1/findback/milestones?state=all) |
| **Texnologiyalar**          | HTML, CSS, JavaScript; Node.js + Express; SQLite; Git va GitHub                                                               |
| **Metodologiya**            | Scrum: sprintlar, backlog, kunlik qisqa uchrashuv, review va retrospektiva                                                    |
| **Yordamchi vosita**        | Kod yozish va testlashda AI yordamchidan (Claude) foydalanildi; natijalar jamoa tomonidan tekshirildi                         |

## 2. Kontent-loyiha natijasi

Birinchi bosqich yakunida FindBack’ning ishlaydigan birinchi versiyasi
(MVP) tayyor bo’ldi va GitHub repozitoriysiga joylandi. Sayt lokal
kompyuterda to’liq ishlaydi.

### 2.1. Erishilgan natijalar

| **Ko’rsatkich**                     | **Natija**                                                                                         |
|-------------------------------------|----------------------------------------------------------------------------------------------------|
| Bajarilgan foydalanuvchi hikoyalari | 11 ta (backlogdagi 18 tadan), 49 story point                                                       |
| Sahifalar                           | 8 ta: bosh sahifa, e’lon, e’lon joylash, kirish, ro’yxatdan o’tish, kabinet, xabarlar, admin panel |
| API endpointlari                    | 23 ta                                                                                              |
| Ma’lumotlar bazasi                  | 3 ta jadval: users, items, messages                                                                |
| Tillar                              | 2 ta (o’zbek, ingliz), har birida 139 ta tarjima                                                   |
| Kod hajmi                           | ~2 300 qator: JavaScript 1 668, HTML 284, CSS 370                                                  |
| Hal qilingan nosozliklar            | 2 ta: Windows’da o’rnatish xatosi, maxfiy kalit xavfsizligi                                        |

Ishlaydigan funksiyalar:

- ro’yxatdan o’tish va kirish (parollar shifrlangan, JWT token);

- “Yo’qotdim” / “Topdim” e’lonlarini rasm bilan joylash, tahrirlash,
  o’chirish, “hal qilindi” deb belgilash;

- qidiruv, tur, kategoriya va holat bo’yicha filtrlar, statistika;

- o’xshash e’lonlarni avtomatik ko’rsatish (yo’qolgan ↔ topilgan);

- sayt ichidagi chat va o’qilmagan xabarlar hisoblagichi;

- admin panel: statistika, e’lon va foydalanuvchilarni boshqarish;

- o’zbek/ingliz tillari, telefon uchun moslashuv va qorong’i rejim.

### 2.2. Nimani yaxshilash kerak

| **Kamchilik**                                   | **Nima uchun muhim**                                    | **Yechim**                                       |
|-------------------------------------------------|---------------------------------------------------------|--------------------------------------------------|
| Sayt internetga joylanmagan                     | Hozir faqat lokal ishlaydi, talabalar foydalana olmaydi | Hosting va doimiy disk (US-12)                   |
| Universitet emaili tekshirilmaydi               | Begona odamlar ro’yxatdan o’tishi mumkin                | Universitet domeni va emailni tasdiqlash (US-13) |
| Parolni tiklash yo’q                            | Parolni unutgan foydalanuvchi akkauntini yo’qotadi      | Email orqali tiklash (US-14)                     |
| Yangi xabar haqida bildirishnoma yo’q           | Javob kechikadi, buyum egasiga kech qaytadi             | Email yoki Telegram bot (US-15)                  |
| Chat har 5 soniyada serverga so’rov yuboradi    | Foydalanuvchilar ko’payganda server yuklanadi           | WebSocket’ga o’tish                              |
| Avtomatik testlar repozitoriyda yo’q            | Yangi o’zgarish eski funksiyani buzishi mumkin          | API testlari va GitHub Actions (US-18)           |
| Rasmlar siqilmaydi                              | Disk tez to’ladi, sahifa sekin yuklanadi                | Yuklashda rasmni kichraytirish                   |
| Real foydalanuvchilar bilan sinov o’tkazilmagan | Interfeys qulayligi tekshirilmagan                      | 5–10 talaba bilan qulaylik sinovi                |

## 3. Loyiha maqsadi

**Maqsad (SMART):** 2026-yil 14-dekabrgacha universitet talabalari
yo’qolgan va topilgan buyumlar haqida e’lon joylashi, ularni qidirishi
va egasi bilan xavfsiz bog’lanishi mumkin bo’lgan ikki tilli
veb-platformani ishga tushirish.

| **Mezon**             | **Ushbu loyihada**                                                            |
|-----------------------|-------------------------------------------------------------------------------|
| **S — aniq**          | Universitet uchun Lost & Found veb-sayti: e’lon, qidiruv, chat, admin panel   |
| **M — o’lchanadigan** | Backlogdagi 18 ta hikoyaning kamida 15 tasi bajariladi; sayt internetda ochiq |
| **A — erishiladigan** | 2 kishilik jamoa, tanish texnologiyalar (JavaScript), 2 ta sprint             |
| **R — dolzarb**       | Buyumlar tez-tez yo’qoladi, hozirgi Telegram guruhlari qulay emas             |
| **T — muddatli**      | Sprint 1: 26–29 noyabr, Sprint 2: 1–14 dekabr 2026                            |

### 3.1. Muvaffaqiyat ko’rsatkichlari

Sayt ishga tushgandan keyingi birinchi oy uchun:

- kamida 100 ta talaba ro’yxatdan o’tadi;

- kamida 50 ta e’lon joylanadi, ularning 30% i “hal qilindi” holatiga
  o’tadi;

- e’lon joylash 2 daqiqadan kam vaqt oladi;

- sahifa 2 soniyadan tez ochiladi.

### 3.2. Loyiha doirasi

| **Doiraga kiradi**                       | **Doiraga kirmaydi**                                                |
|------------------------------------------|---------------------------------------------------------------------|
| Veb-sayt (kompyuter va telefon brauzeri) | Alohida mobil ilova (Android / iOS)                                 |
| E’lonlar, qidiruv, chat, admin panel     | To’lov yoki mukofot tizimi                                          |
| O’zbek va ingliz tillari                 | Rus tili (keyingi bosqichda)                                        |
| Bitta universitet uchun                  | Universitetning boshqa tizimlari (HEMIS va h.k.) bilan integratsiya |

## 4. Mahsulot backlogi

Backlog foydalanuvchi hikoyalari (user story) ko’rinishida yozilgan:
“\[Kim\] sifatida men \[nima\] qilmoqchiman, shunda \[nima uchun\]”. Har
bir hikoya story point (SP) bilan baholangan (Fibonacci: 1, 2, 3, 5, 8)
va ustuvorlik belgilangan. Backlog GitHub Issues’da yuritiladi, har bir
hikoya alohida vazifa (issue) sifatida doskada turadi.

| **ID** | **Foydalanuvchi hikoyasi**                  | **SP** | **Ustuvorlik** | **Mas’ul**         | **Sprint** | **Holat** |
|--------|---------------------------------------------|--------|----------------|--------------------|------------|-----------|
| US-01  | Ro'yxatdan o'tish va tizimga kirish         | 5      | Yuqori         | Frontend + Backend | 1          | Bajarildi |
| US-02  | Yo'qolgan / topilgan buyum e'lonini joylash | 8      | Yuqori         | Frontend + Backend | 1          | Bajarildi |
| US-03  | E'lonlar ro'yxati, qidiruv va filtrlar      | 5      | Yuqori         | Frontend + Backend | 1          | Bajarildi |
| US-04  | E'lon sahifasi va aloqa ma'lumotlari        | 3      | Yuqori         | Frontend           | 1          | Bajarildi |
| US-05  | O'z e'lonini boshqarish                     | 3      | O'rta          | Frontend + Backend | 1          | Bajarildi |
| US-06  | Shaxsiy kabinet                             | 2      | O'rta          | Frontend           | 1          | Bajarildi |
| US-07  | Ikki til: o'zbek va ingliz                  | 3      | O'rta          | Frontend           | 1          | Bajarildi |
| US-08  | Telefon uchun moslashuvchan dizayn          | 2      | O'rta          | Frontend           | 1          | Bajarildi |
| US-09  | Sayt ichida xabar yozish (chat)             | 8      | O'rta          | Frontend + Backend | 1          | Bajarildi |
| US-10  | O'xshash e'lonlarni avtomatik ko'rsatish    | 5      | Past           | Frontend + Backend | 1          | Bajarildi |
| US-11  | Admin panel                                 | 5      | O'rta          | Frontend + Backend | 1          | Bajarildi |
| US-12  | Saytni internetga joylash                   | 5      | Yuqori         | Backend            | 2          | Rejada    |
| US-13  | Universitet emaili bilan tasdiqlash         | 3      | Yuqori         | Frontend + Backend | 2          | Rejada    |
| US-14  | Parolni tiklash                             | 3      | O'rta          | Frontend + Backend | 2          | Rejada    |
| US-15  | Yangi xabar haqida bildirishnoma            | 5      | O'rta          | Backend            | 2          | Rejada    |
| US-16  | E'lon ustidan shikoyat qilish               | 3      | Past           | Frontend + Backend | 2          | Rejada    |
| US-17  | Eski e'lonlarni avtomatik arxivlash         | 2      | Past           | Backend            | 2          | Rejada    |
| US-18  | Avtomatik testlar va CI                     | 5      | O'rta          | Frontend + Backend | 2          | Rejada    |

Jami: Sprint 1 — 49 SP (11 ta hikoya), Sprint 2 — 26 SP (7 ta hikoya).
Bundan tashqari Sprint 1 davomida 2 ta texnik vazifa (T-01, T-02)
aniqlanib, hal qilindi.

### 4.1. Hikoya namunasi: US-09 “Sayt ichida xabar yozish”

<table>
<colgroup>
<col style="width: 27%" />
<col style="width: 72%" />
</colgroup>
<tbody>
<tr class="odd">
<td><strong>Hikoya</strong></td>
<td>Buyumini topgan talaba sifatida men telefon raqamimni bermasdan
e'lon egasi bilan yozishmoqchiman.</td>
</tr>
<tr class="even">
<td><strong>Qabul qilish mezonlari</strong></td>
<td><p>✓ E'lon sahifasida "Xabar yozish" tugmasi</p>
<p>✓ Suhbatlar ro'yxati va yozishmalar, 5 soniyada yangilanadi</p>
<p>✓ Menyuda o'qilmagan xabarlar soni</p>
<p>✓ Suhbat faqat e'lon egasi bilan bo'ladi (backendda
tekshiriladi)</p></td>
</tr>
<tr class="odd">
<td><strong>Baholash</strong></td>
<td>8 SP, ustuvorlik: O'rta</td>
</tr>
<tr class="even">
<td><strong>Mas’ul</strong></td>
<td>Backend: Ganiyeva Malika (xabarlar API); Frontend: chat
interfeysi</td>
</tr>
</tbody>
</table>

## 5. Ishlar tuzilmasi (WBS)

WBS (Work Breakdown Structure) loyihani 6 ta asosiy ish paketiga, ularni
esa aniq vazifalarga bo’ladi. Rang bo’yicha: yashil — backend (Ganiyeva
Malika), ko’k — frontend, kulrang — butun jamoa.

<img src="images/wbs.png"
title="FindBack loyihasining WBS diagrammasi"
style="width:6.25in;height:2.01042in"
alt="FindBack loyihasining WBS diagrammasi" />

*1-rasm. FindBack loyihasining WBS diagrammasi*

| **Ish paketi**             | **Natija (deliverable)**                            | **Mas’ul**         | **Holat**                       |
|----------------------------|-----------------------------------------------------|--------------------|---------------------------------|
| **1. Loyihani boshqarish** | Maqsad, backlog, WBS, doska, sprint hujjatlari      | Jamoa              | Bajarildi                       |
| **2. Tahlil va dizayn**    | Hikoyalar, baza sxemasi, API va interfeys tuzilmasi | Jamoa              | Bajarildi                       |
| **3. Backend**             | Server, baza, 23 ta API endpointi                   | Ganiyeva Malika    | Bajarildi                       |
| **4. Frontend**            | 8 ta sahifa, UZ/EN, mobil dizayn                    | Frontend dasturchi | Bajarildi                       |
| **5. Test va sifat**       | API va brauzer testlari, 2 ta nosozlik tuzatildi    | Jamoa              | Qisman (avtotestlar — Sprint 2) |
| **6. Joylashtirish**       | README; hosting va taqdimot                         | Jamoa              | Qisman (hosting — Sprint 2)     |

## 6. Birinchi sprint rejasi (Sprint Planning)

|                     |                                                                                                                               |
|---------------------|-------------------------------------------------------------------------------------------------------------------------------|
| **Sprint maqsadi**  | Ishlaydigan MVP: talaba e’lon joylay oladi, uni boshqalar topadi va egasi bilan sayt ichida bog’lanadi; admin nazorat qiladi. |
| **Muddati**         | 26–29 noyabr 2026 (4 kun)                                                                                                     |
| **Hajm**            | 11 ta foydalanuvchi hikoyasi, 49 SP                                                                                           |
| **Uchrashuvlar**    | Sprint planning — 26.11; kunlik qisqa uchrashuv (15 daqiqa) — 27–28.11; sprint review va retrospektiva — 29.11                |
| **Doska ustunlari** | Rejada (Todo) → Jarayonda (In Progress) → Bajarildi (Done)                                                                    |

### 6.1. Sprint vazifalari va taqsimot

| **Vazifa**                                                                    | **Hikoyalar**     | **Mas’ul**         |
|-------------------------------------------------------------------------------|-------------------|--------------------|
| Server, ma’lumotlar bazasi jadvallari                                         | US-01–11          | Ganiyeva Malika    |
| Ro’yxatdan o’tish va kirish API, parol shifrlash, JWT                         | US-01             | Ganiyeva Malika    |
| E’lonlar API: qo’shish, ro’yxat, qidiruv, tahrirlash, o’chirish, rasm yuklash | US-02, 03, 05     | Ganiyeva Malika    |
| Xabarlar API va ruxsatlarni tekshirish                                        | US-09             | Ganiyeva Malika    |
| Admin API va o’xshash e’lonlar algoritmi                                      | US-10, 11         | Ganiyeva Malika    |
| Umumiy dizayn, menyu, kartochkalar (CSS)                                      | US-03, 08         | Frontend dasturchi |
| Bosh sahifa, e’lon sahifasi, e’lon joylash formasi                            | US-02, 03, 04, 05 | Frontend dasturchi |
| Kirish, ro’yxatdan o’tish, kabinet sahifalari                                 | US-01, 06         | Frontend dasturchi |
| UZ/EN tarjimalar, til tugmasi                                                 | US-07             | Frontend dasturchi |
| Chat interfeysi, admin panel sahifasi                                         | US-09, 10, 11     | Frontend dasturchi |

### 6.2. “Bajarildi” mezoni (Definition of Done)

- qabul qilish mezonlarining barchasi bajarilgan;

- kod GitHub’ga yuklangan (commit), doskadagi vazifa “Bajarildi”
  ustunida;

- brauzerda kompyuter va telefon o’lchamida tekshirilgan, konsolda xato
  yo’q;

- matnlar ikkala tilda ham bor;

- ruxsatlar backendda tekshirilgan (masalan, begona e’lonni o’chirib
  bo’lmaydi).

## 7. Sprint natijasi va namoyish (Sprint Review)

| **Ko’rsatkich**                 | **Reja** | **Natija**                           |
|---------------------------------|----------|--------------------------------------|
| **Foydalanuvchi hikoyalari**    | 11       | 11 (100%)                            |
| **Story point**                 | 49       | 49 (100%)                            |
| **Qo’shimcha texnik vazifalar** | —        | 2 ta nosozlik aniqlandi va tuzatildi |
| **Jamoa tezligi (velocity)**    | —        | 49 SP / sprint                       |

### 7.1. Repozitoriydagi o’zgarishlar (commitlar)

| **Sana**   | **Commit** | **Mazmuni**                                                       |
|------------|------------|-------------------------------------------------------------------|
| 26.11.2026 | 8a753e8    | Asosiy sayt: ro’yxatdan o’tish, e’lonlar, qidiruv, kabinet, UZ/EN |
| 26.11.2026 | 9395341    | T-01: Windows/Node 24 o’rnatish xatosi tuzatildi                  |
| 26.11.2026 | c206e6c    | Chat, o’xshash e’lonlar, admin panel                              |
| 26.11.2026 | 9e74c5c    | T-02: maxfiy kalit xavfsizligi tuzatildi                          |

### 7.2. Namoyish ssenariysi

Namoyishda bitta real vaziyat boshidan oxirigacha ko’rsatiladi:

1.  Bosh sahifada faol e’lonlar, qidiruv va statistika ko’rinadi
    (2-rasm).

2.  Jasur hamyonini yo’qotib, e’lon joylaydi (3-rasm).

3.  Uning e’loni ostida tizim Malika joylagan “Hamyon topildi” e’lonini
    avtomatik taklif qiladi (4-rasm).

4.  Jasur Malikaga sayt ichida yozadi, Malika hamyon belgilarini
    so’raydi va uchrashuv belgilanadi (5-rasm).

5.  Admin barcha e’lonlar va foydalanuvchilarni ko’radi (6-rasm).

6.  Sayt ingliz tilida va telefonda ham ishlaydi (7, 8-rasmlar).

<img src="images/01-bosh-sahifa.png"
title="Bosh sahifa: statistika, qidiruv va filtrlar"
style="width:5.83333in;height:5.375in"
alt="Bosh sahifa: statistika, qidiruv va filtrlar" />

*2-rasm. Bosh sahifa: statistika, qidiruv va filtrlar*

<img src="images/02-elon-joylash.png"
title="Yangi e’lon joylash formasi"
style="width:5.83333in;height:3.64583in"
alt="Yangi e’lon joylash formasi" />

*3-rasm. Yangi e’lon joylash formasi*

<img src="images/03-elon-oxshash.png"
title="E’lon sahifasi va avtomatik topilgan o’xshash e’lon"
style="width:4.89583in;height:4.5625in"
alt="E’lon sahifasi va avtomatik topilgan o’xshash e’lon" />

*4-rasm. E’lon sahifasi va avtomatik topilgan o’xshash e’lon*

<img src="images/04-chat.png"
title="Sayt ichidagi chat: buyum egasi bilan yozishuv"
style="width:5.83333in;height:3.64583in"
alt="Sayt ichidagi chat: buyum egasi bilan yozishuv" />

*5-rasm. Sayt ichidagi chat: buyum egasi bilan yozishuv*

<img src="images/05-admin.png"
title="Admin panel" style="width:5.83333in;height:3.64583in"
alt="Admin panel" />

*6-rasm. Admin panel*

<img src="images/06-english.png"
title="Saytning inglizcha ko’rinishi (filtr: yo’qolganlar)"
style="width:5.83333in;height:3.64583in"
alt="Saytning inglizcha ko’rinishi (filtr: yo’qolganlar)" />

*7-rasm. Saytning inglizcha ko’rinishi (filtr: yo’qolganlar)*

<img src="images/07-mobil.png"
title="Telefon ekranidagi ko’rinish"
style="width:2.29167in;height:4.58333in"
alt="Telefon ekranidagi ko’rinish" />

*8-rasm. Telefon ekranidagi ko’rinish*

## 8. Sprint retrospektivasi

Retrospektiva “Davom ettiramiz — To’xtatamiz — Boshlaymiz” usulida
o’tkazildi.

<table>
<colgroup>
<col style="width: 34%" />
<col style="width: 33%" />
<col style="width: 32%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Davom ettiramiz (yaxshi bo’ldi)</strong></th>
<th><strong>To’xtatamiz (muammolar)</strong></th>
<th><strong>Boshlaymiz (yaxshilash)</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><p>• Sprint maqsadi to’liq bajarildi: 11/11 hikoya.</p>
<p>• Frontend va backend aniq bo’lingani parallel ishlashga yordam
berdi.</p>
<p>• Har bir funksiya brauzerda va telefon o’lchamida tekshirildi.</p>
<p>• Kod GitHub’da, har bir o’zgarish commit bilan saqlangan.</p></td>
<td><p>• Backlog sprint boshida emas, ish davomida yozildi.</p>
<p>• Faqat bitta kompyuterda sinaldi: Windows + Node 24’da o’rnatish
xatosi chiqdi.</p>
<p>• Xavfsizlik (maxfiy kalit) oxirida tekshirildi.</p>
<p>• Eski repozitoriyga kirish ruxsati yo’qligi sababli vaqt
yo’qotildi.</p></td>
<td><p>• Sprint boshida backlog va doskani to’ldirish.</p>
<p>• Ikkala jamoa a’zosining kompyuterida ishga tushirib ko’rish.</p>
<p>• Pull request orqali bir-birining kodini ko’rib chiqish.</p>
<p>• Avtomatik testlar va xavfsizlik ro’yxati (checklist).</p></td>
</tr>
</tbody>
</table>

### 8.1. Keyingi sprint uchun harakatlar

| **Harakat**                                                                | **Mas’ul**                             | **Muddat**        |
|----------------------------------------------------------------------------|----------------------------------------|-------------------|
| Sprint 2 backlogini doskada “Rejada” ustuniga joylash va baholash          | frontend dasturchi | 1.12.2026         |
| Har bir o’zgarishni pull request orqali kiritish va sherik ko’rib chiqishi | Ikkalasi                               | Sprint 2 davomida |
| API testlarini yozish va GitHub Actions’da ishga tushirish (US-18)         | Ganiyeva Malika                        | 7.12.2026         |
| Saytni internetga joylash (US-12)                                          | Ganiyeva Malika                        | 10.12.2026        |
| 5–10 talaba bilan qulaylik sinovi o’tkazish                                | frontend dasturchi | 12.12.2026        |

## 9. Xulosa

Birinchi sprint davomida FindBack loyihasining maqsadi aniqlandi, 18 ta
foydalanuvchi hikoyasidan iborat backlog va 6 ta ish paketidan iborat
WBS tuzildi. Sprint 1 rejasidagi 11 ta hikoya (49 SP) to’liq bajarilib,
ishlaydigan MVP tayyorlandi: talabalar e’lon joylaydi, qidiradi, tizim
mos e’lonlarni taklif qiladi va tomonlar sayt ichida bog’lanadi. Natija
GitHub repozitoriysida, vazifalar esa doskada kuzatilmoqda.

Retrospektiva shuni ko’rsatdiki, rejalashtirishni sprint boshida to’liq
qilish, turli kompyuterlarda sinash va xavfsizlikni erta tekshirish
kerak. Sprint 2 da (1–14 dekabr) sayt internetga joylanadi, universitet
emaili bilan tasdiqlash, parolni tiklash, bildirishnomalar va avtomatik
testlar qo’shiladi. Shundan so’ng platforma universitet talabalariga
taqdim etiladi.
