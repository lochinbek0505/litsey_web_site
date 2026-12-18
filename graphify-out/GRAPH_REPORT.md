# Graph Report - IVV_LITSEY_WEBSITE  (2026-12-08)

## Corpus Check
- 180 files · ~1,103,545 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .example 1, (none) 1, .css 1)

## Summary
- 1002 nodes · 1063 edges · 139 communities (67 shown, 72 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- useData.ts
- home.vue
- contact.vue
- [slug].vue
- texts.vue
- Lightbox.vue
- IIV Samarqand akademik litseyi — web sayt
- pride.vue
- StaffBlock.vue
- gallery.vue
- HeroMain.vue
- pages/library.vue
- AppHeader.vue
- devDependencies
- TextNode.vue
- admission.vue
- admin/admission.vue
- siteContent.ts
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
- schedule.vue
- Icon.vue
- useLocalized.ts
- A11yPanel.vue
- AppFooter.vue
- useTypoReport
- sitemap.xml.ts
- default.vue
- IIV Samarqand akademik litseyi — web sayt
- auth.ts
- texts.ts
- LangSwitch.vue
- TopBar.vue
- Avatar.vue
- PageHero.vue
- tsconfig.json
- pages/index.vue
- staff.vue
- AdmissionWidget.vue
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
- NewsCard
- LiveToasts.vue
- useAdmin.ts
- seed.ts
- admin.vue
- login.vue
- telegram.vue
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
1. `NewsCard` - 12 edges
2. `IIV Samarqand akademik litseyi — web sayt` - 12 edges
3. `scripts` - 11 edges
4. `patchTgStatus()` - 9 edges
5. `upsertPost()` - 8 edges
6. `IIV Samarqand akademik litseyi — web sayt` - 8 edges
7. `LocalizedText` - 7 edges
8. `tgConfig()` - 7 edges
9. `fail()` - 7 edges
10. `deriveText()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `load()` --calls--> `pick()`  [INFERRED]
  pages/admin/texts.vue → components/sections/PrideCarousel.vue
- `Stats` --references--> `NewsCard`  [EXTRACTED]
  pages/admin/index.vue → composables/useData.ts
- `cyr()` --calls--> `latinToCyrillic()`  [EXTRACTED]
  server/utils/texts.ts → utils/translit.ts
- `index` --calls--> `add()`  [INFERRED]
  components/layout/SearchOverlay.vue → components/admin/TextNode.vue
- `StaffMember` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts

## Import Cycles
- None detected.

## Communities (139 total, 72 thin omitted)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): engines, node, name, private, type, cheerio, eslint, nuxt (+8 more)

### Community 2 - "useData.ts"
Cohesion: 0.12
Nodes (18): admission, ContentPayload, DEPTS, DocumentItem, GalleryImage, GalleryItem, library, NEWS_CATS (+10 more)

### Community 3 - "home.vue"
Cohesion: 0.17
Nodes (8): SiteSettings, site, Stat, stats, { upload, notify }, uploading, { data, dirty, saving, save, reload }, mapUrl

### Community 4 - "contact.vue"
Cohesion: 0.12
Nodes (13): errors, form, formEl, { lt, tx }, qTopic, reqDoc, route, { staff, documents } (+5 more)

### Community 5 - "[slug].vue"
Cohesion: 0.07
Nodes (19): NewsItem, { api, upload, notify }, form, route, saving, uploading, config, copied (+11 more)

### Community 6 - "texts.vue"
Cohesion: 0.07
Nodes (31): autoplay, current, dir, go(), idx, { lt, tx }, onTouchEnd(), paused (+23 more)

### Community 7 - "Lightbox.vue"
Cohesion: 0.18
Nodes (12): close(), current, go(), index, LightboxImage, localePath, onKey(), onTouchEnd() (+4 more)

### Community 8 - "IIV Samarqand akademik litseyi — web sayt"
Cohesion: 0.15
Nodes (12): Bosh sahifa (pages/index.vue) — bo'limlar tartibi, Boshqa sahifalar (layout va tokenlar bir xil), Dizayn tokenlari (tailwind.config → theme.extend), Global layout (layouts/default.vue), IIV Samarqand akademik litseyi — web sayt, Ish tartibi, Komponentlar, Majburiy talablar (+4 more)

### Community 9 - "pride.vue"
Cohesion: 0.22
Nodes (6): { data, dirty, saving, save, reload }, Grad, L, openId, { upload }, uploading

### Community 10 - "StaffBlock.vue"
Cohesion: 0.13
Nodes (14): dept, initialDept, list, { lt, tx }, props, query, route, selected (+6 more)

### Community 11 - "gallery.vue"
Cohesion: 0.06
Nodes (30): cat, items, lead, localePath, { news }, side, { t }, model (+22 more)

### Community 12 - "HeroMain.vue"
Cohesion: 0.22
Nodes (6): frame, imgStyle, { t }, tilt, tiltStyle, videoOpen

### Community 13 - "pages/library.vue"
Cohesion: 0.15
Nodes (10): LibraryItem, CAT, { data, dirty, saving, save, reload }, cat, CATS, ICONS, list, query (+2 more)

### Community 14 - "AppHeader.vue"
Cohesion: 0.05
Nodes (30): close(), compact, current, header, localePath, { mobileOpen, searchOpen, isActive, linkTo }, onKey(), open (+22 more)

### Community 15 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, eslint, @nuxt/eslint, @types/node, typescript, vue-tsc

### Community 16 - "TextNode.vue"
Cohesion: 0.07
Nodes (31): add(), blank(), child(), id, kind, Lang, LANGS, LL (+23 more)

### Community 17 - "admission.vue"
Cohesion: 0.22
Nodes (8): activeStep, docs, faq, maxApplicants, openFaq, steps, { strs, objs }, { t, locale }

### Community 18 - "admin/admission.vue"
Cohesion: 0.29
Nodes (5): AdmissionData, { data, dirty, saving, save, reload }, fromDay(), setDate(), STEP

### Community 19 - "siteContent.ts"
Cohesion: 0.08
Nodes (12): allContent(), CONTENT_KEYS, ContentKey, getContent(), SANITIZE, SEED, CONTACT_TOPICS, ContactErrors (+4 more)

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

### Community 36 - "schedule.vue"
Cohesion: 0.25
Nodes (5): ScheduleData, { data, dirty, saving, save, reload }, days, subjects, { tm, rt }

### Community 37 - "Icon.vue"
Cohesion: 0.40
Nodes (4): d, filled, PATHS, props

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
Cohesion: 0.22
Nodes (8): Admin panel (`/admin`) — saytdagi hamma narsa tahrirlanadi, Backend, Hujjatlar, IIV Samarqand akademik litseyi — web sayt, Ma'lumotlar, Telegram → sayt (avtomatik), Tema, Xodimlar fotosurati

### Community 46 - "auth.ts"
Cohesion: 0.06
Nodes (30): sharp, db, dir, salt, out, PROTECT, src, tr() (+22 more)

### Community 47 - "texts.ts"
Cohesion: 0.16
Nodes (12): conform(), cyr(), getTextOverrides(), overridesFor(), resetSection(), saveSection(), TEXT_BASE, TEXT_LANGS (+4 more)

### Community 49 - "TopBar.vue"
Cohesion: 0.40
Nodes (4): { linkTo }, localePath, { panelOpen, inc, dec, canInc, canDec }, { t }

### Community 62 - "AdmissionWidget.vue"
Cohesion: 0.25
Nodes (5): { campaign, status, left, stepIndex, mounted, ratio, lastYear }, { locale }, localePath, { t }, units

### Community 64 - "AchievementsTicker.vue"
Cohesion: 0.29
Nodes (6): items, localePath, { news }, paused, { t }, { tx }

### Community 65 - "StaffSpotlight.vue"
Cohesion: 0.22
Nodes (8): { lt, tx }, { t }, bookTo, localePath, { lt, tx }, props, { t }, StaffMember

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

### Community 77 - "NewsCard"
Cohesion: 0.04
Nodes (37): date, localePath, props, { t }, { tx, locale }, date, localePath, props (+29 more)

### Community 78 - "LiveToasts.vue"
Cohesion: 0.29
Nodes (5): localePath, { t }, toasts, { tx }, LiveToast

### Community 80 - "useAdmin.ts"
Cohesion: 0.25
Nodes (8): AdminNotice, NEWS_CAT_LABEL, useAdmin(), api(), notify(), upload(), useContentEditor(), save()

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
- **539 isolated node(s):** `{ t, locale }`, `head`, `config`, `route`, `open` (+534 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 722 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **72 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `sharp` connect `auth.ts` to `package.json`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `@vueuse/core` connect `AppHeader.vue` to `package.json`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `slugify` connect `slugify` to `package.json`, `utils/telegram.ts`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **What connects `{ t, locale }`, `head`, `config` to the rest of the system?**
  _539 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `useData.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Should `contact.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._