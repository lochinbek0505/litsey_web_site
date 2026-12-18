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

Kod serverga **faqat GitHub orqali** tushadi: SFTP/FTP/scp ishlatilmaydi, serverda qo'lda fayl
tahrirlanmaydi (faqat `.env`). Hamma narsa `root` foydalanuvchisi ostida ishlaydi.

## Arxitektura

Sayt, admin panel va backend — **bitta Nuxt (Nitro) ilova**. Serverda u bitta Node jarayoni
(`127.0.0.1:3000`, systemd servisi `samalivv`), oldida Nginx turadi va uchta domenni shu jarayonga yo'naltiradi:

| Domen | DNS yozuvi | Nima ochiladi |
|---|---|---|
| `samalivv.uz` | `@ A 189.74.101.80` | ommaviy sayt (`/admin` → admin subdomenga yo'naltiriladi) |
| `www.samalivv.uz` | `www CNAME samalivv.uz` | `samalivv.uz` ga 301 |
| `admin.samalivv.uz` | `admin A 189.74.101.80` | admin panel (`/` → `/admin`) |
| `api.samalivv.uz` | `api A 189.74.101.80` | faqat `/api/*` (tashqi mijozlar, Telegram webhook) |

```
Mac ──git push──▶ GitHub (main) ──▶ GitHub Actions: npm ci → lint
                                            │ ssh root@189.74.101.80
                                            ▼
VPS:  cd /var/www/samalivv/repo && git reset --hard <commit> && bash deploy/server-deploy.sh
        → npm ci → npm run build → releases/<sana>-<sha> → current → systemctl restart samalivv
        → sog'lik tekshiruvi (xato bo'lsa — oldingi relizga avtomatik qaytadi)

/var/www/samalivv/
  ├─ repo/       GitHub'dan clone (faqat o'qish uchun deploy key)
  ├─ current  →  releases/<sana>-<sha>     (ishlayotgan versiya)
  ├─ releases/   oxirgi 5 ta build
  └─ shared/
       ├─ .env   sirlar — repoda YO'Q
       └─ data/  litsey.db, uploads/, session.key   (ZAXIRA!)
```

Repodagi deploy fayllari:
- `.github/workflows/deploy.yml` — CI/CD (lint → serverda deploy)
- `deploy/server-deploy.sh` — serverda build + reliz almashtirish + rollback
- `deploy/samalivv.service` — systemd servisi
- `deploy/nginx/samalivv.uz.conf` — Nginx (3 domen)

## 1. DNS

Skrinshotdagi yozuvlar to'g'ri: `@`, `admin`, `api` → `189.74.101.80`, `www` → CNAME. Tekshirish:

```bash
dig +short samalivv.uz admin.samalivv.uz api.samalivv.uz www.samalivv.uz
# hammasi 189.74.101.80 qaytarishi kerak
```

> ⚠️ **Pochta:** `MX` va `mail` ham `samalivv.uz` → `189.74.101.80` ga qaraydi, SPF esa
> `ip4:185.196.212.52` ni ko'rsatadi. Pochta eski hostingda (185.196.212.52) bo'lsa — `mail` ni
> `A 185.196.212.52` ga, `MX` ni `mail.samalivv.uz` ga o'zgartiring, aks holda xatlar kelmay qoladi.

## 2. Serverni tayyorlash (bir marta, root)

Ubuntu 22.04/24.04 nazarda tutilgan.

```bash
apt update
# Node 22 (node:sqlite uchun ≥ 22.13) — o'rnatilgan bo'lsa o'tkazib yuboring
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs git curl nano nginx certbot python3-certbot-nginx sqlite3 ufw
node -v                      # v22.13+

ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable

mkdir -p /var/www/samalivv/{releases,shared/data}
```

**RAM 2 GB dan kam bo'lsa** — `npm run build` xotira yetmay to'xtashi mumkin, swap qo'shing:

```bash
free -h
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

**Agar oldin `deploy` foydalanuvchisi yaratilgan bo'lsa** — endi kerak emas:

```bash
rm -f /etc/sudoers.d/samalivv
deluser --remove-home deploy
chown -R root:root /var/www/samalivv
```

## 3. GitHub repozitoriya (Mac'da)

```bash
cd ~/projects/IVV_LITSEY_WEBSITE
git init -b main
git status        # .env, .data, .output, node_modules ko'rinmasligi kerak
```

> ⚠️ `.env.example` repoga tushadi — unda **haqiqiy parol/token bo'lmasin**, faqat bo'sh qiymatlar.
> Haqiqiy qiymatlar faqat serverdagi `/var/www/samalivv/shared/.env` da.

GitHub'da bo'sh **private** repo yarating (README'siz), keyin:

```bash
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:<user>/samalivv.git
git push -u origin main
```

> Birinchi push'da Actions ishga tushib, `deploy` bosqichida xato beradi (sozlamalar hali yo'q) — bu normal.

## 4. Server GitHub'dan kodni o'qiy olsin (deploy key)

Serverda:

```bash
ssh-keygen -t ed25519 -C "samalivv-server" -f /root/.ssh/github_samalivv -N ""
cat >> /root/.ssh/config <<'CFG'
Host github.com
  IdentityFile /root/.ssh/github_samalivv
  IdentitiesOnly yes
CFG
cat /root/.ssh/github_samalivv.pub
```

Chiqqan qatorni GitHub → repo → **Settings → Deploy keys → Add deploy key** ga qo'ying
(nomi: `server`, **Allow write access — belgilamang**). Keyin:

```bash
ssh -T git@github.com          # "successfully authenticated" — yes deb javob bering
git clone git@github.com:<user>/samalivv.git /var/www/samalivv/repo
```

## 5. `.env` (serverda)

```bash
nano /var/www/samalivv/shared/.env
```

```ini
NUXT_PUBLIC_SITE_URL=https://samalivv.uz
HOST=127.0.0.1
PORT=3000
DATA_DIR=/var/www/samalivv/shared/data
NUXT_SESSION_PASSWORD=<openssl rand -hex 32>

ADMIN_USERNAME=admin
ADMIN_PASSWORD=<kuchli parol — birinchi kirishdan keyin o'chiring>

TELEGRAM_CHANNEL=IIVsamAl
TELEGRAM_BOT_TOKEN=<BotFather tokeni>
TELEGRAM_WEBHOOK_URL=
TELEGRAM_WEBHOOK_SECRET=<openssl rand -hex 24>
TELEGRAM_POLL_SECONDS=30
```

```bash
chmod 600 /var/www/samalivv/shared/.env
```

`TELEGRAM_WEBHOOK_URL` HTTPS olingunga qadar bo'sh qoladi (long-polling ishlaydi), 8-qadamda to'ldiriladi.

## 6. systemd va Nginx (fayllar clone qilingan repodan olinadi)

```bash
cp /var/www/samalivv/repo/deploy/samalivv.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable samalivv

cp /var/www/samalivv/repo/deploy/nginx/samalivv.uz.conf /etc/nginx/sites-available/samalivv.uz
ln -sf /etc/nginx/sites-available/samalivv.uz /etc/nginx/sites-enabled/samalivv.uz
rm -f /etc/nginx/sites-enabled/default
nginx -t
```

Nginx'ni hali reload qilmang, agar eski sayt 80-portda ishlayotgan bo'lsa — 7-qadamda.

## 7. Birinchi deploy (serverda qo'lda)

**Eski saytni to'xtating** (`~/litsey_web_site` dan ishlayotgan nusxa):

```bash
ss -ltnp | grep -E ':(80|443|3000)\b'     # kim band qilganini ko'ring
pm2 delete all 2>/dev/null; pm2 unstartup 2>/dev/null   # pm2 bo'lsa
# pm2 bo'lmasa: ss chiqargan pid=<N> ni to'xtating:  kill <N>
```

Eski saytda admin orqali kiritilgan ma'lumot bo'lsa (bo'lmasa o'tkazib yuboring):

```bash
cp -a ~/litsey_web_site/.data/. /var/www/samalivv/shared/data/
```

Build va ishga tushirish:

```bash
bash /var/www/samalivv/repo/deploy/server-deploy.sh     # oxirida "OK: ..." chiqishi kerak
systemctl reload nginx
systemctl status samalivv
curl -I -H 'Host: samalivv.uz' http://127.0.0.1
```

Brauzerda `http://samalivv.uz` ochilsa — eski papkani arxivlab qo'ying:
`tar czf /root/litsey_web_site-old.tgz -C /root litsey_web_site && rm -rf /root/litsey_web_site`.

## 8. HTTPS, Telegram webhook, admin

```bash
certbot --nginx -d samalivv.uz -d www.samalivv.uz -d admin.samalivv.uz -d api.samalivv.uz \
  --redirect -m <email> --agree-tos
certbot renew --dry-run
```

- `.env` da `TELEGRAM_WEBHOOK_URL=https://api.samalivv.uz/api/telegram/webhook` → `systemctl restart samalivv`.
- `https://admin.samalivv.uz` → `ADMIN_USERNAME`/`ADMIN_PASSWORD` bilan kiring, keyin `.env` dan
  `ADMIN_PASSWORD` ni olib tashlab `systemctl restart samalivv`.
- Admin qo'shish / parolni almashtirish:
  ```bash
  set -a; . /var/www/samalivv/shared/.env; set +a
  node /var/www/samalivv/current/scripts/admin-user.mjs <login>
  ```

> Admin sessiya cookie'si `Secure` — admin panelga faqat HTTPS orqali kiriladi.

## 9. GitHub Actions → server (avtomatik deploy)

Mac'da Actions uchun alohida kalit yarating:

```bash
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/samalivv_actions -N ""
cat ~/.ssh/samalivv_actions.pub      # bitta qator — nusxalang
ssh-keyscan -t ed25519 189.74.101.80 # SSH_KNOWN_HOSTS qiymati
```

Serverda public kalitni qo'shing (o'rniga nusxalangan qatorni qo'ying):

```bash
echo 'ssh-ed25519 AAAA... github-actions' >> /root/.ssh/authorized_keys
chmod 600 /root/.ssh/authorized_keys
grep -i '^PermitRootLogin' /etc/ssh/sshd_config   # "yes" yoki "prohibit-password" bo'lishi kerak
```

GitHub → repo → **Settings → Environments → New environment `production`**:

| Turi | Nomi | Qiymati |
|---|---|---|
| Secret | `SSH_PRIVATE_KEY` | `~/.ssh/samalivv_actions` fayl mazmuni (BEGIN/END qatorlari bilan) |
| Secret | `SSH_KNOWN_HOSTS` | `ssh-keyscan` natijasi |
| Variable | `SSH_HOST` | `189.74.101.80` |

Tekshirish: **Actions → Deploy → Run workflow**. Yashil bo'lsa — tayyor, endi har `main` ga push avtomatik deploy.

## 10. Kundalik ish

```bash
git checkout -b feature/...
npm run lint && npm run build      # lokal tekshiruv
git push                           # → Pull Request → main ga merge → avtomatik deploy
```

- **Deploy jarayoni:** lint → serverda `git reset --hard <commit>` → `npm ci` → `build` → yangi reliz →
  restart → `/api/public/settings` tekshiruvi. Build yoki tekshiruv xato bo'lsa eski versiya ishlashda qoladi.
- **Rollback:** GitHub'da oldingi commit'ni `git revert` qilib push qiling; yoki serverda tezkor:
  `ls /var/www/samalivv/releases` → `ln -sfn /var/www/samalivv/releases/<oldingi> /var/www/samalivv/current && systemctl restart samalivv`.
- **Loglar:** `journalctl -u samalivv -f`, `/var/log/nginx/error.log`.
- `deploy/samalivv.service` yoki nginx konfiguratsiyasi o'zgarsa, deploydan keyin 6-qadamdagi `cp` buyrug'ini
  qayta bajaring (`systemctl daemon-reload` / `nginx -t && systemctl reload nginx`). Nginx faylini qayta
  ko'chirsangiz, certbot qo'shgan SSL qatorlari yo'qoladi — keyin `certbot --nginx ...` ni qayta ishga tushiring.
- Baza va yuklangan fayllar `shared/data` da — deploy ularga tegmaydi.

## 11. Zaxira nusxa (majburiy)

`shared/data` (SQLite baza + rasmlar + sessiya kaliti) — saytning yagona haqiqiy ma'lumoti.

```bash
mkdir -p /var/backups/samalivv
cat > /etc/cron.d/samalivv-backup <<'CRON'
30 3 * * * root sqlite3 /var/www/samalivv/shared/data/litsey.db ".backup /tmp/litsey.db" && tar czf /var/backups/samalivv/$(date +\%F).tgz -C /tmp litsey.db -C /var/www/samalivv/shared/data uploads session.key && rm -f /tmp/litsey.db && find /var/backups/samalivv -name '*.tgz' -mtime +14 -delete
CRON
```

Nusxalarni vaqti-vaqti bilan boshqa joyga (bulut, boshqa server) ham ko'chirib turing.
