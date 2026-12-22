# Ubuntu serverga deploy (root, GitHub orqali)

Bu hujjat yangi Ubuntu 22.04 / 24.04 serverga tizimni **root** foydalanuvchisidan turib, **faqat GitHub
orqali** (FTP/SFTP/scp yo'q) o'rnatishni qadamma-qadam ko'rsatadi. Alohida foydalanuvchi ochilmaydi.

| Qism | Domen | Nima ochiladi |
|---|---|---|
| Front-end (sayt) | `samalivv.uz` (+ `www` → 301) | ommaviy sayt |
| Admin panel | `admin.samalivv.uz` | `/admin` (boshqaruv paneli) |
| Back-end (API) | `api.samalivv.uz` | faqat `/api/*` (Telegram webhook, tashqi mijozlar) |

> **Muhim:** uchala qism — **bitta Nuxt (Nitro) ilova**. Serverda bitta Node jarayoni
> (`127.0.0.1:3000`) ishlaydi, Nginx uchta domenni shu jarayonga yo'naltiradi va har domenda faqat
> kerakli yo'llarni ochadi. Shu sabab bitta build, bitta servis, bitta `.env`.

```
Mac ──git push──▶ GitHub (main) ──▶ GitHub Actions: npm ci → lint
                                         │ ssh root@SERVER
                                         ▼
Server: /root/litsey_web_site → git reset --hard <commit> → deploy/server-deploy.sh
        → npm ci → npm run build → releases/<sana>-<sha> → current → systemctl restart samalivv
        → sog'lik tekshiruvi (xato bo'lsa — oldingi relizga avtomatik qaytadi)

/root/litsey_web_site/   GitHub'dan clone (manba kod, faqat git orqali yangilanadi)

/var/www/samalivv/
  ├─ current  →  releases/<sana>-<sha>   (ishlayotgan versiya, symlink)
  ├─ releases/   oxirgi 5 ta build
  └─ shared/
       ├─ .env   sirlar — repoda YO'Q
       └─ data/  litsey.db, uploads/, session.key   (ZAXIRA!)
```

Quyida `SERVER_IP` o'rniga serveringiz IP manzilini (masalan `189.74.101.80`),
`GH_REPO` o'rniga `lochinbek0505/litsey_web_site` ni qo'ying.

---

## 0. Oldindan (Mac'da)

Repodagi o'zgarishlar GitHub'da bo'lishi kerak — server kodni faqat GitHub'dan oladi:

```bash
cd ~/projects/IVV_LITSEY_WEBSITE
git add -A && git commit -m "deploy sozlamalari" && git push origin main
```

## 1. DNS

Domen panelida (hammasi bitta serverga):

| Nom | Turi | Qiymat |
|---|---|---|
| `@` | A | `SERVER_IP` |
| `www` | CNAME | `samalivv.uz` |
| `admin` | A | `SERVER_IP` |
| `api` | A | `SERVER_IP` |

Tekshirish (tarqalishi bir necha daqiqa–soat olishi mumkin):

```bash
dig +short samalivv.uz www.samalivv.uz admin.samalivv.uz api.samalivv.uz
```

## 2. Serverni tayyorlash (bir marta)

```bash
ssh root@SERVER_IP

apt update && apt upgrade -y
# Node 22 (node:sqlite uchun ≥ 22.13 kerak)
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt install -y nodejs git curl nano nginx certbot python3-certbot-nginx sqlite3 ufw
node -v        # v22.13+ bo'lishi shart
nginx -v

# Firewall: faqat SSH, 80, 443. 3000-port tashqariga OCHILMAYDI
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
ufw status

# Papkalar
mkdir -p /var/www/samalivv/{releases,shared/data}
```

**RAM 2 GB dan kam bo'lsa** — build xotira yetmay to'xtamasligi uchun swap:

```bash
free -h
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

## 3. Repo: `/root/litsey_web_site`

Kod serverda allaqachon clone qilingan (`/root/litsey_web_site`). Avval tekshiramiz:

```bash
cd /root/litsey_web_site
git remote -v          # origin → GH_REPO bo'lishi kerak
git status
git branch --show-current     # main
```

Bu papka faqat **manba kod** — undan to'g'ridan-to'g'ri ishga tushirilmaydi. Build natijasi
`/var/www/samalivv/releases/` ga, baza `/var/www/samalivv/shared/data/` ga tushadi. Shu papkada
qo'lda fayl tahrirlamang: har deployda `git reset --hard` bajariladi.

**Repo public bo'lsa** — `git fetch` HTTPS orqali parolsiz ishlaydi, qolgan qismini o'tkazib
4-qadamga o'ting:

```bash
git fetch origin main && echo OK
```

**Repo private bo'lsa** — serverga read-only deploy key beramiz:

```bash
ssh-keygen -t ed25519 -C "samalivv-server" -f /root/.ssh/github_samalivv -N ""
cat >> /root/.ssh/config <<'CFG'
Host github.com
  IdentityFile /root/.ssh/github_samalivv
  IdentitiesOnly yes
CFG
chmod 600 /root/.ssh/config
cat /root/.ssh/github_samalivv.pub
```

Chiqqan qatorni GitHub → repo → **Settings → Deploy keys → Add deploy key** ga qo'ying
(nomi `server`, **Allow write access belgilanmaydi**). Keyin:

```bash
ssh -T git@github.com            # "yes" → "successfully authenticated"
cd /root/litsey_web_site
git remote set-url origin git@github.com:GH_REPO.git
git fetch origin main && echo OK
```

## 4. `.env` (faqat serverda)

```bash
openssl rand -hex 32     # NUXT_SESSION_PASSWORD uchun
openssl rand -hex 24     # TELEGRAM_WEBHOOK_SECRET uchun
nano /var/www/samalivv/shared/.env
```

```ini
NUXT_PUBLIC_SITE_URL=https://samalivv.uz
HOST=127.0.0.1
PORT=3000
DATA_DIR=/var/www/samalivv/shared/data

NUXT_SESSION_PASSWORD=<openssl rand -hex 32>

# Birinchi admin (adminlar jadvali bo'sh bo'lganda yaratiladi). Kirgandan keyin ADMIN_PASSWORD ni o'chiring
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<kuchli parol>

TELEGRAM_CHANNEL=IIVsamAl
TELEGRAM_BOT_TOKEN=<BotFather tokeni>
# HTTPS olingunga qadar BO'SH qoladi (long-polling ishlaydi), 9-qadamda to'ldiriladi
TELEGRAM_WEBHOOK_URL=
TELEGRAM_WEBHOOK_SECRET=<openssl rand -hex 24>
TELEGRAM_POLL_SECONDS=30

# HTTPS'gacha admin panelni sinamoqchi bo'lsangiz vaqtincha oching, keyin o'chiring:
# COOKIE_SECURE=false
```

```bash
chmod 600 /var/www/samalivv/shared/.env
```

## 5. Jarayon menejeri — systemd (tavsiya etiladi)

Repoda tayyor fayl bor (`deploy/samalivv.service`) — nusxalaymiz:

```bash
cp /root/litsey_web_site/deploy/samalivv.service /etc/systemd/system/samalivv.service
systemctl daemon-reload
systemctl enable samalivv
```

Fayl mazmuni (`/etc/systemd/system/samalivv.service`):

```ini
[Unit]
Description=IIV Samarqand akademik litseyi (Nuxt)
After=network.target

[Service]
WorkingDirectory=/var/www/samalivv/current
EnvironmentFile=/var/www/samalivv/shared/.env
Environment=NODE_ENV=production
Environment=HOST=127.0.0.1
Environment=PORT=3000
ExecStart=/usr/bin/node /var/www/samalivv/current/server/index.mjs
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

> `which node` → `/usr/bin/node` bo'lishi kerak (NodeSource shunday o'rnatadi). Boshqa joyda bo'lsa
> `ExecStart` ni moslang.

Servisni hali ishga tushirmaymiz — `current` 7-qadamda paydo bo'ladi. PM2 kerak bo'lsa — **Ilova A**.

## 6. Nginx (3 domen)

```bash
cp /root/litsey_web_site/deploy/nginx/samalivv.uz.conf /etc/nginx/sites-available/samalivv.uz
ln -sf /etc/nginx/sites-available/samalivv.uz /etc/nginx/sites-enabled/samalivv.uz
rm -f /etc/nginx/sites-enabled/default
nginx -t
```

> `nginx -t` **"server_names_hash_bucket_size" directive is duplicate** desa — `/etc/nginx/nginx.conf`
> ichida bu qator ochilgan; konfiguratsiyamizdagi shu qatorni o'chiring.

Fayl mazmuni (`/etc/nginx/sites-available/samalivv.uz`):

```nginx
# Bitta Nuxt jarayoni (127.0.0.1:3000) uchta domenga xizmat qiladi:
#   samalivv.uz        — sayt
#   admin.samalivv.uz  — admin panel (/admin)
#   api.samalivv.uz    — faqat /api/*
# HTTPS bloklarini certbot (--nginx) o'zi qo'shadi.

server_names_hash_bucket_size 64;

upstream samalivv_app {
    server 127.0.0.1:3000;
    keepalive 16;
}

map $http_upgrade $connection_upgrade {
    default upgrade;
    ''      '';
}

# Host o'zgarmasdan uzatiladi — admin API Origin == Host tekshiruvi shunga tayanadi
proxy_http_version 1.1;
proxy_set_header Host              $host;
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Upgrade           $http_upgrade;
proxy_set_header Connection        $connection_upgrade;

# www → asosiy domen
server {
    listen 80;
    server_name www.samalivv.uz;
    return 301 https://samalivv.uz$request_uri;
}

# --- Front-end: sayt ---
server {
    listen 80;
    server_name samalivv.uz;
    client_max_body_size 25m;

    # Admin panel faqat o'z subdomenida
    location ^~ /admin {
        return 301 https://admin.samalivv.uz$request_uri;
    }

    # SSE (yangi post bildirishnomasi) — buferlashsiz
    location = /api/public/events {
        proxy_pass http://samalivv_app;
        proxy_buffering off;
        proxy_read_timeout 1h;
    }

    location / {
        proxy_pass http://samalivv_app;
    }
}

# --- Admin panel ---
server {
    listen 80;
    server_name admin.samalivv.uz;
    client_max_body_size 25m;   # rasm / PDF yuklash

    add_header X-Robots-Tag "noindex, nofollow" always;

    location = / {
        return 302 /admin;
    }

    location = /api/public/events {
        proxy_pass http://samalivv_app;
        proxy_buffering off;
        proxy_read_timeout 1h;
    }

    location / {
        proxy_pass http://samalivv_app;
    }
}

# --- Back-end: API ---
server {
    listen 80;
    server_name api.samalivv.uz;
    client_max_body_size 25m;

    location = /api/public/events {
        proxy_pass http://samalivv_app;
        proxy_buffering off;
        proxy_read_timeout 1h;
    }

    location /api/ {
        proxy_pass http://samalivv_app;
    }

    location / {
        return 404;
    }
}
```

## 7. Birinchi deploy (serverda qo'lda)

80/443/3000 portlarini eski sayt band qilmaganini tekshiring:

```bash
ss -ltnp | grep -E ':(80|443|3000)\b'
# eski pm2 jarayonlari bo'lsa:  pm2 delete all; pm2 unstartup
# boshqa jarayon bo'lsa:        kill <pid>   (nginx'dan tashqari)
```

Agar oldin sayt `/root/litsey_web_site` dan ishlagan bo'lsa va admin orqali ma'lumot kiritilgan bo'lsa
(`.data` papkasi bor) — uni `shared/data` ga ko'chiring (bo'lmasa o'tkazib yuboring):

```bash
ls -la /root/litsey_web_site/.data
cp -a /root/litsey_web_site/.data/. /var/www/samalivv/shared/data/
```

Repo'ni GitHub'dagi oxirgi `main` holatiga keltirib, build va ishga tushirish:

```bash
cd /root/litsey_web_site
git fetch origin main && git reset --hard origin/main
bash deploy/server-deploy.sh    # oxirida "OK: /var/www/samalivv/releases/..."
systemctl status samalivv --no-pager
systemctl reload nginx
```

`server-deploy.sh` nima qiladi: `/root/litsey_web_site` da `.env` ni yuklaydi → `npm ci` → `npm run build` →
`.output` ni `releases/<sana>-<sha>` ga ko'chiradi → `current` symlinkini almashtiradi →
`systemctl restart samalivv` → 30 soniya ichida `http://127.0.0.1:3000/api/public/settings` javob
bermasa — oldingi relizga qaytaradi. Oxirgi 5 ta reliz saqlanadi.

Tekshirish (HTTP):

```bash
curl -I  -H 'Host: samalivv.uz'       http://127.0.0.1/
curl -I  -H 'Host: admin.samalivv.uz' http://127.0.0.1/          # 302 → /admin
curl -s  -H 'Host: api.samalivv.uz'   http://127.0.0.1/api/public/settings | head -c 200
curl -I  -H 'Host: api.samalivv.uz'   http://127.0.0.1/             # 404
```

## 8. HTTPS (Let's Encrypt)

DNS hamma 4 nom uchun serverga qarab turgan bo'lishi shart (1-qadam).

```bash
certbot --nginx \
  -d samalivv.uz -d www.samalivv.uz -d admin.samalivv.uz -d api.samalivv.uz \
  --redirect -m <email> --agree-tos --no-eff-email
nginx -t && systemctl reload nginx
certbot renew --dry-run                 # avtomatik yangilanish (systemd timer) ishlashini tekshirish
systemctl list-timers | grep certbot
```

Certbot har `server` blokiga `listen 443 ssl` va sertifikat qatorlarini o'zi qo'shadi, 80 → 443 redirect qiladi.

## 9. Telegram webhook va admin

```bash
nano /var/www/samalivv/shared/.env
#   TELEGRAM_WEBHOOK_URL=https://api.samalivv.uz/api/telegram/webhook
#   (COOKIE_SECURE=false qo'ygan bo'lsangiz — o'chiring)
systemctl restart samalivv
journalctl -u samalivv -n 50 --no-pager
```

Admin:

1. `https://admin.samalivv.uz` → `ADMIN_USERNAME` / `ADMIN_PASSWORD` bilan kiring.
2. `.env` dan `ADMIN_PASSWORD` qatorini o'chiring → `systemctl restart samalivv`.
3. Yangi admin qo'shish / parol almashtirish:

```bash
set -a; . /var/www/samalivv/shared/.env; set +a
node /var/www/samalivv/current/scripts/admin-user.mjs <login>
```

> Admin sessiya cookie'si `Secure` — admin panel faqat HTTPS orqali ishlaydi.

## 10. GitHub Actions → avtomatik deploy

Workflow repoda tayyor: `.github/workflows/deploy.yml` (`main` ga push → lint → ssh root@server →
`cd /root/litsey_web_site` → `git reset --hard <commit>` → `deploy/server-deploy.sh`).

**Mac'da** Actions uchun alohida SSH kalit:

```bash
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/samalivv_actions -N ""
cat ~/.ssh/samalivv_actions.pub          # bitta qator — nusxalang
ssh-keyscan -t ed25519 SERVER_IP          # SSH_KNOWN_HOSTS qiymati
```

**Serverda** public kalitni qo'shing:

```bash
echo 'ssh-ed25519 AAAA... github-actions' >> /root/.ssh/authorized_keys
chmod 600 /root/.ssh/authorized_keys
grep -i '^PermitRootLogin' /etc/ssh/sshd_config   # "yes" yoki "prohibit-password" bo'lishi kerak
```

**GitHub** → repo → **Settings → Environments → New environment** `production`:

| Turi | Nomi | Qiymati |
|---|---|---|
| Secret | `SSH_PRIVATE_KEY` | `~/.ssh/samalivv_actions` mazmuni (BEGIN/END qatorlari bilan) |
| Secret | `SSH_KNOWN_HOSTS` | `ssh-keyscan` natijasi |
| Variable | `SSH_HOST` | `SERVER_IP` |

Tekshirish: **Actions → Deploy → Run workflow**. Yashil bo'lsa — endi har `main` ga push avtomatik deploy.

## 11. Zaxira nusxa (majburiy)

`shared/data` — saytning yagona haqiqiy ma'lumoti (SQLite baza, rasmlar, sessiya kaliti):

```bash
mkdir -p /var/backups/samalivv
cat > /etc/cron.d/samalivv-backup <<'CRON'
30 3 * * * root sqlite3 /var/www/samalivv/shared/data/litsey.db ".backup /tmp/litsey.db" && tar czf /var/backups/samalivv/$(date +\%F).tgz -C /tmp litsey.db -C /var/www/samalivv/shared/data uploads session.key && rm -f /tmp/litsey.db && find /var/backups/samalivv -name '*.tgz' -mtime +14 -delete
CRON
```

Nusxalarni vaqti-vaqti bilan boshqa joyga ham ko'chirib turing.

## 12. Kundalik ish va texnik xizmat

| Vazifa | Buyruq |
|---|---|
| Yangi versiya | Mac'da `git push origin main` → avtomatik deploy |
| Qo'lda deploy | `cd /root/litsey_web_site && git fetch origin main && git reset --hard origin/main && bash deploy/server-deploy.sh` |
| Holat | `systemctl status samalivv` |
| Loglar | `journalctl -u samalivv -f` · `tail -f /var/log/nginx/error.log` |
| Restart | `systemctl restart samalivv` |
| Tezkor rollback | `ls /var/www/samalivv/releases` → `ln -sfn /var/www/samalivv/releases/<oldingi> /var/www/samalivv/current && systemctl restart samalivv` |
| Doimiy rollback | GitHub'da `git revert <commit>` → push |

**Repodagi `deploy/samalivv.service` yoki nginx fayli o'zgarsa** (deploy ularni avtomatik ko'chirmaydi):

```bash
# systemd
cp /root/litsey_web_site/deploy/samalivv.service /etc/systemd/system/
systemctl daemon-reload && systemctl restart samalivv

# nginx — fayl qayta ko'chirilsa certbot qo'shgan SSL qatorlari yo'qoladi, shuning uchun:
cp /root/litsey_web_site/deploy/nginx/samalivv.uz.conf /etc/nginx/sites-available/samalivv.uz
certbot --nginx -d samalivv.uz -d www.samalivv.uz -d admin.samalivv.uz -d api.samalivv.uz --redirect
nginx -t && systemctl reload nginx
```

## 13. Muammolar

| Belgi | Sabab / yechim |
|---|---|
| `502 Bad Gateway` | Node ishlamayapti: `systemctl status samalivv`, `journalctl -u samalivv -n 100` |
| Build `JavaScript heap out of memory` / `Killed` | RAM kam — swap qo'shing (2-qadam) |
| `sharp` ... `require v2 microarchitecture` | VPS protsessorida SSE4.2 yo'q — `sharp` 0.32.6 ga qotirilgan (0.33+ ga ko'tarmang). Yoki hosting'dan CPU turini `host` qilishni so'rang |
| `Too many levels of symbolic links` | Buzilgan `current`: `rm -f /var/www/samalivv/current` va deployni qayta ishga tushiring |
| `node:sqlite` xatosi | Node < 22.13 — `node -v`, NodeSource 22 ni qayta o'rnating |
| Admin'ga kirib bo'lmaydi | HTTPS yo'q (cookie `Secure`) yoki `Host` noto'g'ri uzatilgan — nginx `proxy_set_header Host $host` |
| Rasm yuklashda `413` | nginx `client_max_body_size` ni oshiring |
| Certbot `unauthorized` | DNS hali serverga qaramayapti yoki 80-port yopiq (`ufw status`) |
| Actions `Permission denied (publickey)` | `authorized_keys` yoki `SSH_PRIVATE_KEY` noto'g'ri; `PermitRootLogin` |
| Actions `Host key verification failed` | `SSH_KNOWN_HOSTS` ni qayta `ssh-keyscan` qiling |
| Serverda `git fetch` xatosi | `cd /root/litsey_web_site && git remote -v`; private repo bo'lsa deploy key: `ssh -T git@github.com` |

---

## Ilova A. systemd o'rniga PM2

**Faqat bittasini ishlating** — ikkalasi birga 3000-portga talashadi. PM2 ga o'tsangiz:

```bash
systemctl disable --now samalivv
npm install -g pm2
```

`/var/www/samalivv/shared/ecosystem.config.cjs`:

```js
module.exports = {
  apps: [{
    name: 'samalivv',
    cwd: '/var/www/samalivv/current',
    script: '/var/www/samalivv/current/server/index.mjs',
    node_args: '--env-file=/var/www/samalivv/shared/.env',
    exec_mode: 'fork',          // SQLite — bitta jarayon (cluster EMAS)
    instances: 1,
    autorestart: true,
    max_memory_restart: '700M',
    env: { NODE_ENV: 'production', HOST: '127.0.0.1', PORT: 3000 },
  }],
}
```

```bash
pm2 start /var/www/samalivv/shared/ecosystem.config.cjs
pm2 save
pm2 startup systemd -u root --hp /root      # server qayta yonganda avtomatik ko'tariladi
pm2 install pm2-logrotate
```

`deploy/server-deploy.sh` dagi ikkala `systemctl restart samalivv` qatorini repoda
`pm2 restart samalivv --update-env` ga almashtirib, GitHub'ga push qiling.
Loglar: `pm2 logs samalivv`, holat: `pm2 status`.
