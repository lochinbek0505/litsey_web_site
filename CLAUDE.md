# IIV Samarqand akademik litseyi — web sayt

## Stack
Nuxt 3 + Vue 3 (Composition API, `<script setup lang="ts">`), TailwindCSS, @nuxtjs/i18n, @nuxt/image, @vueuse/core.
1-bosqich: FAQAT UI. Backend yo'q, barcha ma'lumot `data/*.json` (mock). Backend keyin alohida.
Shablon/tayyor UI kit ishlatma (Vuetify, PrimeVue va h.k. yo'q). Dizayn quyidagi tokenlar bo'yicha.

## Dizayn tokenlari (tailwind.config → theme.extend)
colors:
  ink-950 #0B1520 (footer, top bar)
  ink-900 #0F1A27 (sahifa foni, Faxrimiz)
  ink-800 #13202E (header, hero, Xodimlar)
  ink-700 #1A2B3E (kartalar)
  ink-600 #22344A (chiziqlar, ichki karta)
  ink-500 #3A4D63 / ink-400 #4E627A (ramka, outline tugma)
  gold-500 #F2B705 (asosiy urg'u, CTA) / gold-700 #8A6400 (faqat och fonda matn)
  green-600 #1E7A3C (FAQAT logotip yonida, header ostidagi 3px chiziq)
  text: #FFFFFF, #E4E9EF, #C9D3DE, #9AA8B8, #6F7F93
Asosiy rang yashil EMAS. Hamma bo'lim to'q fonda, och oq bo'limlar yo'q.
Shrift: sarlavha `Playfair Display` 600; matn `Inter` 400/500/600 (Google Fonts, latin + cyrillic).
O'lcham: h1 62px, h2 40px, kichik ustki yozuv 13px uppercase letter-spacing .16em gold.
Radius: tugma 6-8px, karta 12-16px, chip 99px. Container max-w 1200px, px-8.
Effektlar: `.lift` hover → translateY(-4px)+soya; `.zoom` hover → rasm scale(1.05). Gradient faqat rasm ustidagi matn uchun.

## Global layout (layouts/default.vue)
1. TopBar (ink-950, 13px): ishonch telefoni, email, ish vaqti | "Ko'zi ojizlar uchun" tugma, A−/A+, til: O'z · Ўз · Ру · En
2. Header (ink-800, pastda 4px gold + 3px green chiziq): logo (`/public/logo.jpg`, dumaloq, oq fon) + "ICHKI ISHLAR VAZIRLIGI" (gold) + "Samarqand akademik litseyi" (Playfair); menyu: Litsey, Ta'lim, Qabul, Xodimlar, Yangiliklar, Aloqa; CTA "Hujjat topshirish" (gold). Mobil: burger + drawer.
3. Footer (ink-950): logo+nom+manzil | Bo'limlar | Aloqa | Ijtimoiy tarmoqlar; pastda © 2026 · Sayt xaritasi · "Xatoni belgilab Ctrl+Enter bosing".

## Bosh sahifa (pages/index.vue) — bo'limlar tartibi
1. Hero (ink-800): chapda "2004-YILDAN BUYON", h1 "Intizom. Bilim.<br>Vatanga sadoqat.", tavsif, 2 tugma (gold "Qabul shartlari", outline "Video sayohat"); o'ngda 4px gold ramkali rasm (`cadets-line.jpg`) + ustida oq "QABUL 2027 · 1-iyun — 15-iyul · Ariza → Tibbiy ko'rik → Sinov → Test" kartasi.
2. Stats (4 karta ink-700, tepada 4px gold): 1 240 kursant · 86 pedagog · 94% OTMga kirgan · 37 olimpiada g'olibi. Raqamlar ko'ringanda count-up animatsiya.
3. Yangiliklar: sarlavha + kategoriya chip filtr (Barchasi, Tadbirlar, Sport, Ta'lim, E'lonlar; faol = gold fon). Chapda katta karta (460px, rasm + pastdan to'q gradient, gold chip, sana · ko'rishlar, sarlavha, qisqa matn), o'ngda 3 ta kichik karta (120×92 rasm + kategoriya·sana + sarlavha) va "Barcha yangiliklar →". Filtr natijasi 1 ta bo'lsa, qolganlari bilan to'ldiriladi.
4. Xodimlar tarkibi (ink-800, minimalistik): yorliqlar underline uslubida (faol = 2px gold, yonida soni). Chapda ro'yxat-grid (minmax 240px): 52px dumaloq (rasm yoki bosh harflar) + ism + lavozim, pastida 1px chiziq. Bosilganda o'ngda profil paneli (1px ramka): 88px avatar, ism (Playfair), unvon · lavozim, bio, 2 ustunli "X yil tajriba | qabul kunlari", outline "Qabulga yozilish →". Yorliq almashganda birinchi xodim tanlanadi.
5. Faxrimiz (ink-900): "Bitiruvchilar va g'oliblar", ←/→ tugmalar. Chapda katta karta (ink-600): 220×260 rasm gold ramka, gold teg, ism, yo'li (gold), iqtibos (Playfair italic), yutuqlar. O'ngda 4 ta tanlov tugmasi (56px avatar + ism + teg; faol = gold fon). Ixtiyoriy autoplay 6s, hover'da to'xtaydi.

## Boshqa sahifalar (layout va tokenlar bir xil)
/about (tarix, maqsad, rahbariyat, tuzilma) · /education (yo'nalishlar, fanlar, dars jadvali) · /admission (hujjatlar, bosqichlar stepper, FAQ accordion, natijalar) · /staff (bosh sahifadagi Xodimlar bo'limi + qidiruv) · /news, /news/[slug] · /gallery (lightbox) · /library · /contact (xarita, forma + validatsiya)

## Komponentlar
components/layout: TopBar, AppHeader, MobileMenu, AppFooter
components/ui: BaseButton (gold|outline|ghost), Chip, TabsUnderline, SectionHeading (kicker+title), Avatar (img yoki bosh harflar), StatCard, Lightbox
components/sections: HeroMain, StatsRow, NewsBlock (NewsLeadCard, NewsSideCard), StaffBlock (StaffItem, StaffProfile), PrideCarousel
composables: useA11y (shrift kattaligi, yuqori kontrast, oq-qora; localStorage), useTypoReport (Ctrl+Enter modal)

## Mock data (data/*.json, `useFetch`/import orqali)
news.json: [{ id, slug, cat, date, views, img, title, excerpt, body }] — 6+ ta
staff.json: [{ id, dept: "Rahbariyat"|"Pedagoglar"|"Murabbiylar", name, rank, role, exp, days, bio, img? }] — 8 ta
pride.json: [{ id, name, tag, path, quote, ach, img }] — 4 ta
stats.json, site.json (tel +998 66 233-45-67, email info@samlitsey-iiv.uz, manzil "Universitet xiyoboni, 15-uy, Samarqand sh.", ish vaqti Du–Sha 08:00–18:00)
Barcha matnlar `locales/{uz-Latn,uz-Cyrl,ru,en}.json` da.

## Rasmlar (public/img/)
logo.jpg, cadets-line.jpg (hero), zakovat1-3.jpg, award.jpg, sport.jpg, meeting.jpg, lesson-profile.jpg, ceremony.jpg, classroom.jpg, museum.jpg, march8.jpg, march8-gate.jpg, hashar1-2.jpg.
Real rasmlar ishlatiladi; illyustratsiya/stok rasm ISHLATMA. Xodim rasmi bo'lmasa — Avatar bosh harflar bilan. `<NuxtImg>` lazy, webp, aniq width/height.

## Telegram kanaldan rasm va yangiliklar (https://t.me/IIVsamAl)
Maqsad: yangiliklar va rasmlarni qo'lda emas, rasmiy kanal postlaridan olish.
1-bosqich (UI, backendsiz) — build-time skript `scripts/tg-sync.mjs`, `npm run tg:sync`:
- Manba: ochiq web-preview `https://t.me/IIVsamAl` (kanal public bo'lishi shart). Eski postlar: `?before=<postId>` bilan sahifalash.
- Kutubxonalar: Node fetch, `cheerio` (HTML parse), `sharp` (rasm), `slugify`.
- Har post (`.tgme_widget_message`): id (`data-post`), sana (`time[datetime]`), matn (`.tgme_widget_message_text`, HTML tozalab), rasmlar (`.tgme_widget_message_photo_wrap` → `background-image:url(...)`), ko'rishlar (`.tgme_widget_message_views`).
- Rasmlarni yuklab `public/img/tg/<postId>-<n>.webp` qilib saqla (sharp: 1200px va 600px thumb, quality 80). Telegram CDN havolasini to'g'ridan-to'g'ri ishlatma — muddati tugaydi.
- `data/news.json` ga yoz: { id, slug, cat, date, views, img, thumb, gallery[], title (matnning 1-qatori, ≤90 belgi), excerpt (≤160), body, source: "https://t.me/IIVsamAl/<id>" }.
- Kategoriya: heshteg yoki kalit so'z bo'yicha (#sport, musobaqa → Sport; #tadbir, bayram → Tadbirlar; olimpiada, dars → Ta'lim; e'lon, uchrashuv → E'lonlar; aks holda Tadbirlar).
- Rasmsiz postlarni o'tkazib yubor; albom postlarni bitta yangilik + gallery qil; id bo'yicha takrorlanishni oldini ol; `--limit=30 --since=YYYY-MM-DD` parametrlari.
- Rasmli postlardan `data/gallery.json` ham yangila (Gallery sahifasi uchun).
- Xato bo'lsa (tarmoq, kanal yopiq) — mavjud `news.json` o'zgarmasin, konsolga sabab chiqsin.
- Har yangilikda "Telegram'da ko'rish" havolasi bo'lsin.
2-bosqich (backend bilan, keyin): Telegram Bot API — botni kanalga admin qilib, `channel_post` webhook orqali yangi postni avtomatik saqlash; `getFile` bilan rasmni yuklab olish. Token `.env` da, repoga tushmasin.

## Majburiy talablar
- A11y: semantik teglar, `alt`, `aria-label`, fokus halqasi (gold), klaviatura bilan ishlash, kontrast ≥4.5:1, zoom bloklanmasin.
- Responsive: 360 / 768 / 1024 / 1440. Mobilda bo'limlar ustma-ust, filtrlar gorizontal scroll.
- SEO: har sahifada `useSeoMeta`, OG rasm, sitemap.
- Kod: kichik qayta ishlatiladigan komponentlar, props typed, magic rang yo'q (faqat token).
- Har bosqichdan keyin `npm run build` va lint tekshir.

## Ish tartibi
1. Loyiha sozlamalari + tokenlar + fontlar
2. Layout (TopBar, Header, Footer, MobileMenu)
3. Bosh sahifa bo'limlari ketma-ket
4. Qolgan sahifalar
5. i18n, a11y rejimi, Ctrl+Enter