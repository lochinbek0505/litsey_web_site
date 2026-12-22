#!/usr/bin/env bash
# Serverda root sifatida ishlaydi (GitHub Actions ssh orqali chaqiradi, yoki qo'lda).
# /root/litsey_web_site dagi kodni build qiladi → releases/<sana>-<sha> ga ko'chiradi → `current`ni almashtiradi →
# servisni qayta ishga tushiradi; sog'lik tekshiruvidan o'tmasa — oldingi relizga qaytaradi.
set -euo pipefail

APP=/var/www/samalivv
REPO=/root/litsey_web_site

cd "$REPO"
SHA=$(git rev-parse --short HEAD)

# NUXT_PUBLIC_SITE_URL build vaqtida kerak (i18n baseUrl, sitemap)
set -a; . "$APP/shared/.env"; set +a

npm ci --legacy-peer-deps --no-audit --no-fund
# 1 GB RAM'li serverda build xotira yetmay o'lmasligi uchun (swap bilan birga)
NODE_OPTIONS=--max-old-space-size=1536 npm run build

REL="$APP/releases/$(date +%Y%m%d-%H%M%S)-$SHA"
mkdir -p "$REL/scripts"
cp -a .output/. "$REL/"
cp scripts/admin-user.mjs "$REL/scripts/"

# Faqat haqiqiy oldingi reliz (birinchi deployda `current` yo'q — readlink -f yo'lning o'zini qaytaradi)
PREV=""
if [ -L "$APP/current" ] && [ -d "$(readlink -f "$APP/current")" ]; then
  PREV=$(readlink -f "$APP/current")
fi
# Buzilgan (o'ziga ishora qiluvchi) symlink qolgan bo'lsa — tozalaymiz
[ -L "$APP/current" ] && [ -z "$PREV" ] && rm -f "$APP/current"
ln -sfn "$REL" "$APP/current"
systemctl restart samalivv

for _ in $(seq 1 60); do
  if curl -fsS -o /dev/null http://127.0.0.1:3000/api/public/settings; then
    echo "OK: $REL"
    # oxirgi 5 ta relizni qoldiramiz
    ls -1dt "$APP"/releases/* | tail -n +6 | xargs -r rm -rf
    exit 0
  fi
  sleep 1
done

echo "XATO: yangi reliz javob bermadi (journalctl -u samalivv -n 100)" >&2
if [ -n "$PREV" ] && [ -d "$PREV" ] && [ "$PREV" != "$REL" ]; then
  echo "Oldingi relizga qaytarilmoqda: $PREV" >&2
  ln -sfn "$PREV" "$APP/current"
  systemctl restart samalivv
fi
rm -rf "$REL"
exit 1
