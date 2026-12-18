#!/usr/bin/env bash
# Serverda ishlaydi (GitHub Actions chaqiradi): yangi relizni ochadi, `current`ni almashtiradi,
# servisni qayta ishga tushiradi; sog'lik tekshiruvidan o'tmasa — oldingi relizga qaytaradi.
set -euo pipefail

APP=/var/www/samalivv
TAG=${1:-manual}
REL="$APP/releases/$(date +%Y%m%d-%H%M%S)-$TAG"
PREV=$(readlink -f "$APP/current" || true)

mkdir -p "$REL"
tar xzf "$APP/tmp/release.tgz" -C "$REL"
ln -sfn "$REL" "$APP/current"
sudo /usr/bin/systemctl restart samalivv

for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null http://127.0.0.1:3000/api/public/settings; then
    echo "OK: $REL"
    # oxirgi 5 ta relizni qoldiramiz
    ls -1dt "$APP"/releases/* | tail -n +6 | xargs -r rm -rf
    exit 0
  fi
  sleep 1
done

echo "XATO: yangi reliz javob bermadi, orqaga qaytarilmoqda" >&2
if [ -n "$PREV" ] && [ -d "$PREV" ]; then
  ln -sfn "$PREV" "$APP/current"
  sudo /usr/bin/systemctl restart samalivv
fi
rm -rf "$REL"
exit 1
