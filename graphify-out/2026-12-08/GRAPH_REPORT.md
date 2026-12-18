# Graph Report - IVV_LITSEY_WEBSITE  (2026-12-07)

## Corpus Check
- 159 files · ~1,098,051 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .example 1, (none) 1, .css 1)

## Summary
- 872 nodes · 903 edges · 136 communities (72 shown, 64 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- useData.ts
- NewsCard.vue
- contact.vue
- [slug].vue
- PrideCarousel.vue
- Lightbox.vue
- IIV Samarqand akademik litseyi — web sayt
- NewsBlock.vue
- StaffBlock.vue
- pages/news/index.vue
- HeroMain.vue
- library.vue
- AppHeader.vue
- devDependencies
- SearchOverlay.vue
- admission.vue
- gallery.vue
- validation.ts
- BackToTop.vue
- BaseButton.vue
- Modal.vue
- about.vue
- MobileMenu.vue
- TypoModal.vue
- StatCard.vue
- error.vue
- education.vue
- utils/telegram.ts
- documents/index.vue
- TabsUnderline.vue
- useA11y
- useNav.ts
- format.ts
- app.vue
- LocalizedText
- Icon.vue
- useLocalized.ts
- sitemap.vue
- A11yPanel.vue
- AppFooter.vue
- useTypoReport
- sitemap.xml.ts
- default.vue
- IIV Samarqand akademik litseyi — web sayt
- auth.ts
- translit.ts
- LangSwitch.vue
- TopBar.vue
- Avatar.vue
- PageHero.vue
- tsconfig.json
- pages/index.vue
- staff.vue
- AdmissionWidget.vue
- locale-cyr.mjs
- AchievementsTicker.vue
- StaffSpotlight.vue
- useTheme.ts
- ariza.vue
- PartnersStrip.vue
- StaffPortrait.vue
- ThemeToggle.vue
- repo.ts
- documents.vue
- admin/staff.vue
- dependencies
- messages.vue
- scripts
- admin/news/index.vue
- LiveToasts.vue
- NewsCat
- useAdmin.ts
- NewsCard
- seed.ts
- admin.vue
- login.vue
- telegram.vue
- NewsLeadCard.vue
- NewsSideCard.vue
- typos.vue
- bus.ts
- AdminConfirm.vue
- account.vue
- reveal.ts
- LocalizedInput.vue
- slugify
- docInput.ts
- SmartImg.vue
- staffInput.ts

## God Nodes (most connected - your core abstractions)
1. `IIV Samarqand akademik litseyi — web sayt` - 12 edges
2. `NewsCard` - 11 edges
3. `scripts` - 11 edges
4. `patchTgStatus()` - 9 edges
5. `upsertPost()` - 8 edges
6. `tgConfig()` - 7 edges
7. `fail()` - 7 edges
8. `deriveText()` - 7 edges
9. `handleUpdate()` - 7 edges
10. `IIV Samarqand akademik litseyi — web sayt` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Stats` --references--> `NewsCard`  [EXTRACTED]
  pages/admin/index.vue → composables/useData.ts
- `PrideItem` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts
- `StaffMember` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts
- `DocumentItem` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts

## Import Cycles
- None detected.

## Communities (136 total, 64 thin omitted)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): engines, node, name, private, type, cheerio, eslint, nuxt (+8 more)

### Community 2 - "useData.ts"
Cohesion: 0.10
Nodes (13): admission, ContentPayload, DEPTS, GalleryImage, GalleryItem, library, NEWS_CATS, partners (+5 more)

### Community 3 - "NewsCard.vue"
Cohesion: 0.33
Nodes (5): date, localePath, props, { t }, { tx, locale }

### Community 4 - "contact.vue"
Cohesion: 0.12
Nodes (13): errors, form, formEl, { lt, tx }, qTopic, reqDoc, route, { staff, documents } (+5 more)

### Community 5 - "[slug].vue"
Cohesion: 0.07
Nodes (19): NewsItem, { api, upload, notify }, form, route, saving, uploading, config, copied (+11 more)

### Community 6 - "PrideCarousel.vue"
Cohesion: 0.18
Nodes (12): autoplay, current, dir, go(), idx, { lt, tx }, onTouchEnd(), paused (+4 more)

### Community 7 - "Lightbox.vue"
Cohesion: 0.18
Nodes (12): close(), current, go(), index, LightboxImage, localePath, onKey(), onTouchEnd() (+4 more)

### Community 8 - "IIV Samarqand akademik litseyi — web sayt"
Cohesion: 0.15
Nodes (12): Bosh sahifa (pages/index.vue) — bo'limlar tartibi, Boshqa sahifalar (layout va tokenlar bir xil), Dizayn tokenlari (tailwind.config → theme.extend), Global layout (layouts/default.vue), IIV Samarqand akademik litseyi — web sayt, Ish tartibi, Komponentlar, Majburiy talablar (+4 more)

### Community 9 - "NewsBlock.vue"
Cohesion: 0.25
Nodes (7): cat, items, lead, localePath, { news }, side, { t }

### Community 10 - "StaffBlock.vue"
Cohesion: 0.13
Nodes (14): dept, initialDept, list, { lt, tx }, props, query, route, selected (+6 more)

### Community 11 - "pages/news/index.vue"
Cohesion: 0.20
Nodes (8): cat, { data, pending }, debounced, query, route, router, shown, { t }

### Community 12 - "HeroMain.vue"
Cohesion: 0.22
Nodes (6): frame, imgStyle, { t }, tilt, tiltStyle, videoOpen

### Community 13 - "library.vue"
Cohesion: 0.22
Nodes (8): LibraryItem, cat, CATS, ICONS, list, query, { t }, { tx }

### Community 14 - "AppHeader.vue"
Cohesion: 0.06
Nodes (29): close(), compact, current, header, localePath, { mobileOpen, searchOpen, isActive, linkTo }, onKey(), open (+21 more)

### Community 15 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, eslint, @nuxt/eslint, @types/node, typescript, vue-tsc

### Community 16 - "SearchOverlay.vue"
Cohesion: 0.14
Nodes (16): active, flat, go(), Hit, index, input, localePath, { lt, tx, locale } (+8 more)

### Community 17 - "admission.vue"
Cohesion: 0.22
Nodes (8): activeStep, docs, faq, maxApplicants, openFaq, steps, { strs, objs }, { t, locale }

### Community 18 - "gallery.vue"
Cohesion: 0.20
Nodes (9): cat, { data: gallery }, filtered, images, lightbox, shown, { t }, { tx } (+1 more)

### Community 19 - "validation.ts"
Cohesion: 0.28
Nodes (6): CONTACT_TOPICS, ContactErrors, ContactPayload, EMAIL_RE, PHONE_RE, validateContact()

### Community 20 - "BackToTop.vue"
Cohesion: 0.25
Nodes (6): docH, { height }, progress, { t }, visible, { y }

### Community 21 - "BaseButton.vue"
Cohesion: 0.29
Nodes (7): classes, external, localePath, props, target, Variant, vue-router

### Community 22 - "Modal.vue"
Cohesion: 0.32
Nodes (7): close(), focusables(), onKey(), open, panel, { t }, titleId

### Community 23 - "about.vue"
Cohesion: 0.20
Nodes (9): history, leaders, { lt, tx }, mission, { objs }, photo, { staff, news }, structure (+1 more)

### Community 24 - "MobileMenu.vue"
Cohesion: 0.25
Nodes (6): expanded, localePath, { mobileOpen, isActive, linkTo }, panel, route, { t }

### Community 25 - "TypoModal.vue"
Cohesion: 0.29
Nodes (5): comment, { open, selected, context }, route, status, { t }

### Community 26 - "StatCard.vue"
Cohesion: 0.29
Nodes (5): armed, current, { locale }, props, shown

### Community 27 - "error.vue"
Cohesion: 0.33
Nodes (4): handle(), localePath, props, { t }

### Community 28 - "education.vue"
Cohesion: 0.29
Nodes (6): days, routine, { strs, objs }, subjects, { t }, tracks

### Community 29 - "utils/telegram.ts"
Cohesion: 0.13
Nodes (33): backfill(), botApi(), categorize(), CATEGORY_RULES, deriveText(), downloadFile(), fail(), fetchBuffer() (+25 more)

### Community 30 - "documents/index.vue"
Cohesion: 0.14
Nodes (12): action(), Cat, CATS, { documents }, ICON, list, localePath, { lt, locale } (+4 more)

### Community 31 - "TabsUnderline.vue"
Cohesion: 0.25
Nodes (5): bar, model, props, refs, TabItem

### Community 32 - "useA11y"
Cohesion: 0.53
Nodes (5): A11yState, defaults(), useA11y(), apply(), load()

### Community 33 - "useNav.ts"
Cohesion: 0.10
Nodes (18): eduPhoto, latest, leader, localePath, { news, staff }, { status, left, mounted }, { t }, { tx, lt, locale } (+10 more)

### Community 35 - "app.vue"
Cohesion: 0.40
Nodes (4): config, head, route, { t, locale }

### Community 36 - "LocalizedText"
Cohesion: 0.29
Nodes (6): { lt, tx }, { t }, DocumentItem, PrideItem, StaffMember, LocalizedText

### Community 37 - "Icon.vue"
Cohesion: 0.40
Nodes (4): d, filled, PATHS, props

### Community 39 - "sitemap.vue"
Cohesion: 0.33
Nodes (5): { data }, localePath, pages, { t }, { tx }

### Community 40 - "A11yPanel.vue"
Cohesion: 0.50
Nodes (3): { state, panelOpen, inc, dec, toggle, reset, canInc, canDec, percent }, { t }, toggles

### Community 41 - "AppFooter.vue"
Cohesion: 0.50
Nodes (3): { capture }, localePath, { t }

### Community 42 - "useTypoReport"
Cohesion: 0.67
Nodes (3): useTypoReport(), capture(), listen()

### Community 44 - "default.vue"
Cohesion: 0.40
Nodes (4): { init: initTheme }, { listen }, { load }, { t }

### Community 45 - "IIV Samarqand akademik litseyi — web sayt"
Cohesion: 0.25
Nodes (7): Backend, Hujjatlar, IIV Samarqand akademik litseyi — web sayt, Ma'lumotlar, Telegram → sayt (avtomatik), Tema, Xodimlar fotosurati

### Community 46 - "auth.ts"
Cohesion: 0.08
Nodes (24): sharp, db, dir, salt, TYPES, adminSession, ensureBootstrapAdmin(), hashPassword() (+16 more)

### Community 49 - "TopBar.vue"
Cohesion: 0.40
Nodes (4): { linkTo }, localePath, { panelOpen, inc, dec, canInc, canDec }, { t }

### Community 62 - "AdmissionWidget.vue"
Cohesion: 0.25
Nodes (5): { campaign, status, left, stepIndex, mounted, ratio, lastYear }, { locale }, localePath, { t }, units

### Community 63 - "locale-cyr.mjs"
Cohesion: 0.38
Nodes (6): out, PROTECT, src, tr(), walk(), word()

### Community 64 - "AchievementsTicker.vue"
Cohesion: 0.29
Nodes (6): items, localePath, { news }, paused, { t }, { tx }

### Community 65 - "StaffSpotlight.vue"
Cohesion: 0.40
Nodes (5): bookTo, localePath, { lt, tx }, props, { t }

### Community 66 - "useTheme.ts"
Cohesion: 0.33
Nodes (3): Theme, THEME_BOOT_SCRIPT, useTheme()

### Community 67 - "ariza.vue"
Cohesion: 0.33
Nodes (4): docs, { strs }, { t }, track

### Community 68 - "PartnersStrip.vue"
Cohesion: 0.50
Nodes (3): localePath, { lt }, { t }

### Community 69 - "StaffPortrait.vue"
Cohesion: 0.50
Nodes (3): letters, props, uid

### Community 71 - "repo.ts"
Cohesion: 0.16
Nodes (13): docOut(), DocRow, GalleryImage, galleryImages(), json(), listDocuments(), listStaff(), NEWS_CATS (+5 more)

### Community 72 - "documents.vue"
Cohesion: 0.13
Nodes (12): { api, upload, notify }, blank(), CAT, confirmOpen, edit, KIND, L, open (+4 more)

### Community 73 - "admin/staff.vue"
Cohesion: 0.14
Nodes (11): { api, upload, notify }, blank(), confirmOpen, edit, L, open, Row, saving (+3 more)

### Community 74 - "dependencies"
Cohesion: 0.17
Nodes (12): dependencies, cheerio, nuxt, @nuxt/image, @nuxtjs/i18n, @nuxtjs/tailwindcss, sharp, slugify (+4 more)

### Community 75 - "messages.vue"
Cohesion: 0.18
Nodes (9): { api, notify }, confirmOpen, Msg, openId, setStatus(), STATUS, toDelete, toggle() (+1 more)

### Community 76 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, admin:user, build, dev, generate, i18n:cyr, lint, postinstall (+3 more)

### Community 77 - "admin/news/index.vue"
Cohesion: 0.18
Nodes (8): { api, notify }, confirmOpen, f, page, pages, q, Row, toDelete

### Community 78 - "LiveToasts.vue"
Cohesion: 0.29
Nodes (5): localePath, { t }, toasts, { tx }, LiveToast

### Community 79 - "NewsCat"
Cohesion: 0.25
Nodes (6): model, { t }, ICON, props, { t }, NewsCat

### Community 80 - "useAdmin.ts"
Cohesion: 0.32
Nodes (6): AdminNotice, NEWS_CAT_LABEL, useAdmin(), api(), notify(), upload()

### Community 81 - "NewsCard"
Cohesion: 0.29
Nodes (6): NewsCard, { api, notify }, cards, MODE, Stats, syncing

### Community 82 - "seed.ts"
Cohesion: 0.25
Nodes (4): SeedDoc, seedDocs, seedNews, seedStaff

### Community 83 - "admin.vue"
Cohesion: 0.25
Nodes (5): { api, notices, me }, { init: initTheme, theme, toggle }, NAV, open, route

### Community 84 - "login.vue"
Cohesion: 0.29
Nodes (5): busy, error, form, { init }, route

### Community 85 - "telegram.vue"
Cohesion: 0.29
Nodes (5): { api, notify }, busy, instant, limit, Tg

### Community 86 - "NewsLeadCard.vue"
Cohesion: 0.33
Nodes (5): date, localePath, props, { t }, { tx, locale }

### Community 87 - "NewsSideCard.vue"
Cohesion: 0.33
Nodes (5): date, localePath, props, { t }, { tx, locale }

### Community 91 - "AdminConfirm.vue"
Cohesion: 0.50
Nodes (4): busy, emit, ok(), open

### Community 92 - "account.vue"
Cohesion: 0.40
Nodes (3): { api, notify, me }, err, f

### Community 94 - "LocalizedInput.vue"
Cohesion: 0.50
Nodes (3): id, LANGS, model

## Knowledge Gaps
- **484 isolated node(s):** `{ t, locale }`, `head`, `config`, `route`, `open` (+479 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 637 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **64 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sharp` connect `auth.ts` to `package.json`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `@vueuse/core` connect `AppHeader.vue` to `package.json`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `slugify` connect `slugify` to `package.json`, `utils/telegram.ts`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **What connects `{ t, locale }`, `head`, `config` to the rest of the system?**
  _484 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `useData.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `contact.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._