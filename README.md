# IIV Samarqand akademik litseyi — web sayt

Nuxt 3 + Tailwind + @nuxtjs/i18n (O'z · Ўз · Ру · En).

```bash
npm install --legacy-peer-deps
cp .env.example .env          # ADMIN_USERNAME / ADMIN_PASSWORD va Telegram sozlamalarini to'ldiring
npm run dev                   # http://localhost:3000   (admin: /admin)
npm run build && npm start    # production (Node ≥ 22.13)
npm run lint
npm run i18n:cyr              # uz-Latn.json → uz-Cyrl.json (avtomatik kirill)
npm run admin:user -- <login> # admin qo'shish / parolni almashtirish
```

## Backend
- Nuxt (Nitro) server + SQLite (Node 22 ichki `node:sqlite`). Fayllar: `DATA_DIR` (standart `.data/`): `litsey.db`, `uploads/`, `session.key` — **muntazam zaxira nusxa oling**.
- Birinchi ishga tushishda `data/news.json`, `staff.json`, `documents.json` bazaga ko'chiriladi; keyin manba — baza.
- Ommaviy API: `/api/public/content`, `/api/public/news`, `/api/public/news/:slug`, `/api/public/gallery`, `/api/public/events` (SSE).
- Admin API: `/api/admin/*` — sessiya (httpOnly cookie), scrypt parol, login urinishlari cheklangan, o'zgartiruvchi so'rovlarda Origin tekshiriladi.

## Admin panel (`/admin`) — saytdagi hamma narsa tahrirlanadi
| Bo'lim | Nima tahrirlanadi |
|---|---|
| Yangiliklar | Telegram'dan kelgan va qo'lda qo'shilgan yangiliklar, e'lonlar, rasmlar |
| Xodimlar, Hujjatlar | ro'yxat, foto, PDF |
| Bitiruvchilar, Hamkorlar, Kutubxona | bosh sahifa bloklari va resurslar |
| Bosh sahifa | hero rasmi, video sayohat, statistika kartalari |
| Qabul | kampaniya sanalari (teskari sanoq), o'rinlar, natijalar jadvali |
| Dars jadvali | haftalik jadval, fanlar bo'yicha soatlar |
| Matnlar | saytdagi **barcha** yozuvlar va ro'yxatlar (tarix, maqsadlar, fanlar, FAQ, footer…) — o'z/ru/en, kirill avtomatik |
| Sayt sozlamalari | telefon, email, havolalar, xaritadagi joylashuv |

Tuzilmali kontent bazada `content:*`, matn o'zgarishlari `texts:*` sifatida saqlanadi; `data/*.json` va `locales/*.json` — boshlang'ich qiymatlar. O'zgarishlar qayta ishga tushirmasdan darhol saytda ko'rinadi.

## Telegram → sayt (avtomatik)
1. **Bot (darhol):** @BotFather'da bot yarating, kanalga admin qiling, `.env` ga `TELEGRAM_BOT_TOKEN` yozing.
   Domen bo'lsa `TELEGRAM_WEBHOOK_URL=https://<domen>/api/telegram/webhook` va `TELEGRAM_WEBHOOK_SECRET`; bo'lmasa long-polling ishlaydi.
2. **Zaxira:** kanalning ochiq sahifasi har `TELEGRAM_POLL_SECONDS` (30) soniyada tekshiriladi, ko'rishlar soni yangilanadi.
- Albomlar bitta yangilik bo'ladi; kategoriya heshteg/kalit so'z bo'yicha (`#elon` → E'lonlar). Admin tahrirlagan post sinxronda qayta yozilmaydi.
- Yangi post kelganda ochiq sahifalar SSE orqali o'zi yangilanadi va bildirishnoma chiqadi.

## Ma'lumotlar
- `data/news.json`, `data/staff.json`, `data/documents.json` — faqat bo'sh bazani to'ldirish uchun (seed). Yangiliklar, xodimlar, hujjatlar admin paneldan boshqariladi.
- Xodimlar, bitiruvchilar, statistika va qabul raqamlari hozircha **namuna (mock)** — admin paneldan haqiqiylariga almashtiring.
- UI matnlari: `locales/*.json`. Kirill (`oz`) versiyadagi yangilik/ism matnlari avtomatik transliteratsiya qilinadi (`utils/translit.ts`).

## Xodimlar fotosurati
Admin panel → Xodimlar → «Fotosurat yuklash» (3:4 ga avtomatik kesiladi).
Foto bo'lmasa — forma kiygan siluet (placeholder) ko'rsatiladi. Faqat xodimning roziligi bilan joylang.

## Hujjatlar
`data/documents.json`: `kind` — `lex` (lex.uz havola), `page` (sayt ichidagi sahifa), `print` (to'ldiriladigan blanka), `request` (aloqa formasi orqali so'rov).
PDF hujjatlar: Admin panel → Hujjatlar → «PDF yuklash» (`kind: file`).

## Tema
Ranglar `assets/css/main.css` dagi CSS o'zgaruvchilarida. `html[data-theme=light]` — kunduzgi tema; `.scope-dark` — har doim to'q qoladigan hudud.

---

# Serverga deploy (GitHub → VPS)

## Arxitektura

Sayt, admin panel va backend — **bitta Nuxt (Nitro) ilova**. Serverda u bitta Node jarayoni sifatida
`127.0.0.1:3000` da ishlaydi, oldida Nginx turadi va uchta domenni shu jarayonga yo'naltiradi:

| Domen | DNS yozuvi | Nima ochiladi |
|---|---|---|
| `samalivv.uz` | `@ A 189.74.101.80` | ommaviy sayt (`/admin` → admin subdomenga yo'naltiriladi) |
| `www.samalivv.uz` | `www CNAME samalivv.uz` | `samalivv.uz` ga 301 |
| `admin.samalivv.uz` | `admin A 189.74.101.80` | admin panel (`/` → `/admin`) |
| `api.samalivv.uz` | `api A 189.74.101.80` | faqat `/api/*` (tashqi mijozlar, Telegram webhook) |

```
GitHub (main) ──push──▶ GitHub Actions: npm ci → lint → build → release.tgz
                                   │ scp + ssh
                                   ▼
VPS 189.74.101.80:  Nginx :80/:443 ──▶ systemd "samalivv" ──▶ node server/index.mjs :3000
                    /var/www/samalivv/
                      ├─ current  → releases/<sana>-<sha>   (har deployda yangi papka)
                      ├─ releases/                           (oxirgi 5 tasi saqlanadi)
                      ├─ shared/.env                         (sirlar — repoda YO'Q)
                      ├─ shared/data/  litsey.db, uploads/, session.key   (ZAXIRA!)
                      └─ tmp/
```

Repodagi tayyor fayllar:
- `.github/workflows/deploy.yml` — CI/CD
- `deploy/server-deploy.sh` — serverda relizni almashtirish + sog'lik tekshiruvi + avtomatik rollback
- `deploy/samalivv.service` — systemd servisi
- `deploy/nginx/samalivv.uz.conf` — Nginx (3 domen)

## 0. DNS tekshiruvi

Skrinshotdagi yozuvlar to'g'ri: `@`, `admin`, `api` → `189.74.101.80`, `www` → CNAME. Tekshirish:

```bash
dig +short samalivv.uz admin.samalivv.uz api.samalivv.uz www.samalivv.uz
# hammasi 189.74.101.80 qaytarishi kerak
```

> ⚠️ **Pochta:** `MX` va `mail` ham `samalivv.uz` → `189.74.101.80` ga qaraydi, SPF esa `ip4:185.196.212.52`
> ni ko'rsatadi. Agar pochta eski hostingda (185.196.212.52) qolsa — `mail` ni `A 185.196.212.52` ga,
> `MX` ni `mail.samalivv.uz` ga o'zgartiring, aks holda `@` ko'chgandan keyin xatlar kelmay qoladi.
> `admin`/`api` dagi TTL `14440` — `14400` ning xato yozilishi, zarari yo'q.

## 1. Serverni tayyorlash (bir marta, root sifatida)

Ubuntu 22.04/24.04 nazarda tutilgan.

```bash
# Node 22 (node:sqlite uchun ≥ 22.13), Nginx, certbot
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs nginx certbot python3-certbot-nginx ufw
node -v   # v22.13+ bo'lishi shart

# Firewall
ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable

# Deploy foydalanuvchisi va papkalar
adduser --disabled-password --gecos "" deploy
mkdir -p /var/www/samalivv/{releases,shared/data,tmp}
chown -R deploy:deploy /var/www/samalivv

# deploy faqat shu servisni qayta ishga tushira olsin
echo 'deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart samalivv' > /etc/sudoers.d/samalivv
chmod 440 /etc/sudoers.d/samalivv
```

### `.env` (serverda, repoga tushmaydi)

```bash
sudo -u deploy nano /var/www/samalivv/shared/.env
chmod 600 /var/www/samalivv/shared/.env
```

```ini
NUXT_PUBLIC_SITE_URL=https://samalivv.uz
DATA_DIR=/var/www/samalivv/shared/data
NUXT_SESSION_PASSWORD=<openssl rand -hex 32 natijasi>

ADMIN_USERNAME=admin
ADMIN_PASSWORD=<kuchli parol — birinchi ishga tushishdan keyin o'chirib qo'ying>

TELEGRAM_CHANNEL=IIVsamAl
TELEGRAM_BOT_TOKEN=<BotFather tokeni>
TELEGRAM_WEBHOOK_URL=https://api.samalivv.uz/api/telegram/webhook
TELEGRAM_WEBHOOK_SECRET=<openssl rand -hex 24 natijasi>
TELEGRAM_POLL_SECONDS=30
```

> Webhook'ni HTTPS sertifikat olinganidan **keyin** yoqing (4-qadam). Ungacha `TELEGRAM_WEBHOOK_URL`
> ni bo'sh qoldirsangiz long-polling ishlaydi.

### systemd va Nginx

Repodagi fayllarni serverga ko'chiring (masalan `scp deploy/samalivv.service deploy/nginx/samalivv.uz.conf root@189.74.101.80:/root/`):

```bash
cp /root/samalivv.service /etc/systemd/system/samalivv.service
systemctl daemon-reload
systemctl enable samalivv          # birinchi deploydan keyin ishga tushadi

cp /root/samalivv.uz.conf /etc/nginx/sites-available/samalivv.uz
ln -s /etc/nginx/sites-available/samalivv.uz /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

## 2. GitHub repozitoriya

Loyiha hozircha git'da emas. Lokal kompyuterda:

```bash
git init -b main
git add .
git commit -m "Initial commit"
# GitHub'da bo'sh private repo yarating (README'siz), keyin:
git remote add origin git@github.com:<user>/samalivv.git
git push -u origin main
```

`.gitignore` da `.env`, `.data`, `.output`, `node_modules` bor — sirlar va baza repoga tushmaydi.
Push qilishdan oldin `git status` da `.env` ko'rinmasligini tekshiring.

## 3. GitHub Actions ↔ server ulash

**SSH kalit** (lokalda, faqat deploy uchun alohida kalit):

```bash
ssh-keygen -t ed25519 -C "github-deploy" -f ~/.ssh/samalivv_deploy -N ""
# public qismini serverga:
ssh-copy-id -i ~/.ssh/samalivv_deploy.pub deploy@189.74.101.80
# known_hosts qiymati:
ssh-keyscan -t ed25519 189.74.101.80
```

GitHub → repo → **Settings → Environments → New environment `production`**, ichida:

| Turi | Nomi | Qiymati |
|---|---|---|
| Secret | `SSH_PRIVATE_KEY` | `~/.ssh/samalivv_deploy` fayl mazmuni (to'liq, BEGIN/END qatorlari bilan) |
| Secret | `SSH_KNOWN_HOSTS` | `ssh-keyscan` natijasi |
| Variable | `SSH_HOST` | `189.74.101.80` |
| Variable | `SSH_USER` | `deploy` |
| Variable | `SITE_URL` | `https://samalivv.uz` |

Ixtiyoriy: environment'da **Required reviewers** yoqilsa, har deploy qo'lda tasdiqlanadi.

## 4. Birinchi deploy va HTTPS

1. GitHub → **Actions → Deploy → Run workflow** (yoki `main` ga push).
2. Workflow: `npm ci` → `lint` → `build` → `release.tgz` serverga → `server-deploy.sh`
   (yangi reliz, `current` almashadi, servis qayta ishga tushadi, `/api/public/settings` javob bermasa — oldingi relizga qaytadi).
3. Serverda tekshirish:
   ```bash
   systemctl status samalivv
   journalctl -u samalivv -f
   curl -I http://samalivv.uz
   ```
4. SSL sertifikat (DNS server IP'ga qaragandan keyin):
   ```bash
   certbot --nginx -d samalivv.uz -d www.samalivv.uz -d admin.samalivv.uz -d api.samalivv.uz \
     --redirect -m <email> --agree-tos
   certbot renew --dry-run      # avtomatik yangilanish tekshiruvi
   ```
5. HTTPS ishlagach `.env` dagi `TELEGRAM_WEBHOOK_URL` ni to'ldirib `sudo systemctl restart samalivv`.
6. `https://admin.samalivv.uz` → kirish. Keyin `.env` dan `ADMIN_PASSWORD` ni olib tashlang.
   Admin qo'shish / parolni almashtirish (serverda):
   ```bash
   sudo -u deploy bash -c 'set -a; . /var/www/samalivv/shared/.env; cd /var/www/samalivv/current && node scripts/admin-user.mjs <login>'
   ```

> Admin sessiya cookie'si `Secure` — admin panel faqat HTTPS orqali kiradi. HTTPS'dan oldin sinash
> kerak bo'lsa vaqtincha `.env` ga `COOKIE_SECURE=false` qo'shing va keyin albatta olib tashlang.

## 5. Kundalik ish

```bash
git checkout -b feature/...      # o'zgartirish
npm run lint && npm run build    # lokal tekshiruv
git push → Pull Request → main ga merge   # avtomatik deploy
```

- **Rollback:** GitHub → Actions → oldingi muvaffaqiyatli run → *Re-run jobs*; yoki serverda
  `ln -sfn /var/www/samalivv/releases/<oldingi> /var/www/samalivv/current && sudo systemctl restart samalivv`.
- **Loglar:** `journalctl -u samalivv -n 200`, `/var/log/nginx/error.log`.
- Baza va yuklangan fayllar `shared/data` da — deploy ularga tegmaydi.

## 6. Zaxira nusxa (majburiy)

`shared/data` (SQLite baza + rasmlar + sessiya kaliti) yagona haqiqiy ma'lumot manbai. Har kuni:

```bash
# /etc/cron.d/samalivv-backup
30 3 * * * deploy sqlite3 /var/www/samalivv/shared/data/litsey.db ".backup /var/www/samalivv/tmp/litsey.db" && tar czf /var/backups/samalivv-$(date +\%F).tgz -C /var/www/samalivv/tmp litsey.db -C /var/www/samalivv/shared/data uploads session.key && find /var/backups -name 'samalivv-*.tgz' -mtime +14 -delete
```

(`apt install sqlite3`, `/var/backups` ga `deploy` yozish huquqini bering.) Nusxalarni boshqa
serverga/bulutga ham ko'chirib turing.
