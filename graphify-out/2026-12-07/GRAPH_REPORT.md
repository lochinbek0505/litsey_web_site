# Graph Report - IVV_LITSEY_WEBSITE  (2026-12-07)

## Corpus Check
- 93 files · ~1,085,491 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 598 nodes · 607 edges · 71 communities (52 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- tg-sync.mjs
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
- news/index.vue
- HeroMain.vue
- library.vue
- CadetDay.vue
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
- AppHeader.vue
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
- rateLimit.ts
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

## God Nodes (most connected - your core abstractions)
1. `main()` - 12 edges
2. `IIV Samarqand akademik litseyi — web sayt` - 12 edges
3. `scripts` - 10 edges
4. `IIV Samarqand akademik litseyi — web sayt` - 6 edges
5. `NewsCat` - 5 edges
6. `LocalizedText` - 5 edges
7. `@vueuse/core` - 5 edges
8. `useA11y()` - 4 edges
9. `NewsItem` - 4 edges
10. `StaffMember` - 4 edges

## Surprising Connections (you probably didn't know these)
- `PrideItem` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts
- `StaffMember` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts
- `DocumentItem` --references--> `LocalizedText`  [EXTRACTED]
  composables/useData.ts → composables/useLocalized.ts

## Import Cycles
- None detected.

## Communities (71 total, 19 thin omitted)

### Community 0 - "tg-sync.mjs"
Cohesion: 0.11
Nodes (25): args, categorize(), CATEGORY_RULES, cleanText(), downloadImage(), exists(), fetchPage(), GALLERY_FILE (+17 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (36): dependencies, nuxt, @nuxt/image, @nuxtjs/i18n, @nuxtjs/tailwindcss, vue, vue-router, @vueuse/core (+28 more)

### Community 2 - "useData.ts"
Cohesion: 0.08
Nodes (16): admission, DEPTS, documents, gallery, GalleryImage, GalleryItem, library, news (+8 more)

### Community 3 - "NewsCard.vue"
Cohesion: 0.11
Nodes (16): date, localePath, props, { t }, { tx, locale }, date, localePath, props (+8 more)

### Community 4 - "contact.vue"
Cohesion: 0.12
Nodes (12): errors, form, formEl, { lt, tx }, qTopic, reqDoc, route, staffOptions (+4 more)

### Community 5 - "[slug].vue"
Cohesion: 0.13
Nodes (13): config, copied, date, images, item, lightbox, localePath, n (+5 more)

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
Cohesion: 0.18
Nodes (9): cat, items, lead, localePath, side, { t }, model, { t } (+1 more)

### Community 10 - "StaffBlock.vue"
Cohesion: 0.14
Nodes (13): dept, initialDept, list, { lt, tx }, props, query, route, selected (+5 more)

### Community 11 - "news/index.vue"
Cohesion: 0.18
Nodes (9): cat, filtered, query, route, router, shown, { t }, { tx } (+1 more)

### Community 12 - "HeroMain.vue"
Cohesion: 0.22
Nodes (6): frame, imgStyle, { t }, tilt, tiltStyle, videoOpen

### Community 13 - "library.vue"
Cohesion: 0.22
Nodes (8): LibraryItem, cat, CATS, ICONS, list, query, { t }, { tx }

### Community 14 - "CadetDay.vue"
Cohesion: 0.10
Nodes (18): clock, currentIdx, ICONS, minutes(), mounted, now, { objs }, routine (+10 more)

### Community 15 - "devDependencies"
Cohesion: 0.22
Nodes (9): devDependencies, cheerio, eslint, @nuxt/eslint, sharp, slugify, @types/node, typescript (+1 more)

### Community 16 - "SearchOverlay.vue"
Cohesion: 0.15
Nodes (15): active, flat, go(), Hit, index, input, localePath, { lt, tx, locale } (+7 more)

### Community 17 - "admission.vue"
Cohesion: 0.22
Nodes (8): activeStep, docs, faq, maxApplicants, openFaq, steps, { strs, objs }, { t, locale }

### Community 18 - "gallery.vue"
Cohesion: 0.22
Nodes (8): cat, filtered, images, lightbox, shown, { t }, { tx }, visible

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
Cohesion: 0.25
Nodes (7): history, leaders, { lt, tx }, mission, { objs }, structure, { t }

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

### Community 29 - "AppHeader.vue"
Cohesion: 0.13
Nodes (11): close(), compact, current, header, localePath, { mobileOpen, searchOpen, isActive, linkTo }, onKey(), open (+3 more)

### Community 30 - "documents/index.vue"
Cohesion: 0.15
Nodes (11): action(), Cat, CATS, ICON, list, localePath, { lt, locale }, query (+3 more)

### Community 31 - "TabsUnderline.vue"
Cohesion: 0.25
Nodes (5): bar, model, props, refs, TabItem

### Community 32 - "useA11y"
Cohesion: 0.53
Nodes (5): A11yState, defaults(), useA11y(), apply(), load()

### Community 33 - "useNav.ts"
Cohesion: 0.12
Nodes (14): localePath, { status, left, mounted }, { t }, { tx, lt, locale }, AUDIENCE, EXTRA_NAV, FeatureKind, MAIN_NAV (+6 more)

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
Cohesion: 0.40
Nodes (4): localePath, pages, { t }, { tx }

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
Cohesion: 0.29
Nodes (6): API (1-bosqich), Hujjatlar, IIV Samarqand akademik litseyi — web sayt, Ma'lumotlar, Tema, Xodimlar fotosurati

### Community 49 - "TopBar.vue"
Cohesion: 0.40
Nodes (4): { linkTo }, localePath, { panelOpen, inc, dec, canInc, canDec }, { t }

### Community 62 - "AdmissionWidget.vue"
Cohesion: 0.25
Nodes (5): { campaign, status, left, stepIndex, mounted, ratio, lastYear }, { locale }, localePath, { t }, units

### Community 63 - "locale-cyr.mjs"
Cohesion: 0.32
Nodes (6): out, PROTECT, src, tr(), walk(), word()

### Community 64 - "AchievementsTicker.vue"
Cohesion: 0.33
Nodes (5): items, localePath, paused, { t }, { tx }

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
Cohesion: 0.40
Nodes (3): localePath, { lt }, { t }

### Community 69 - "StaffPortrait.vue"
Cohesion: 0.50
Nodes (3): letters, props, uid

## Knowledge Gaps
- **373 isolated node(s):** `{ t, locale }`, `head`, `config`, `route`, `{ t }` (+368 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 445 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@vueuse/core` connect `CadetDay.vue` to `package.json`, `AppHeader.vue`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `cheerio` connect `package.json` to `tg-sync.mjs`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **What connects `{ t, locale }`, `head`, `config` to the rest of the system?**
  _373 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `tg-sync.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._
- **Should `useData.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `NewsCard.vue` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._