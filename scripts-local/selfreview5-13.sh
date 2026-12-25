#!/bin/bash
# selfreview5-13.sh — ختام الجزء 2 من المراجعة الذاتية (الوكيل الرابع):
# أداة الجزء 13 محركين على الشاشات المصلحة التي لم تُعَد بعد إصلاحاتها:
#   marketCategory (بعد M-05/M-06/M-08/ورقة القسم) وmarketListing (بعد M-15)
#   وmyListings (بعد الشارة/اللوحة) وlistingEditor (كروميوم 109/0 موجود — تُعاد للاتحاد).
# dist موحد الشجرة (بناء محتم: صفر فرق عن المرافق).
set -u
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-standard
mkdir -p "$R"

for SCREEN in marketCategory marketListing myListings listingEditor; do
  for ENGINE in chromium webkit; do
    echo "=== $SCREEN / $ENGINE start $(date -u +%H:%M:%S) ==="
    timeout 540 .venv/bin/python ds/tools/design-standard-check.py \
      --mode sim --engine "$ENGINE" --screens "$SCREEN" \
      --out "$R/selfreview5-${SCREEN}-${ENGINE}.json" \
      > "logs/selfreview5-${SCREEN}-${ENGINE}.log" 2>&1
    echo "$SCREEN $ENGINE exit=$? $(date -u +%H:%M:%S)"
  done
done
echo "=== SELFREVIEW5 ROUND DONE $(date -u +%H:%M:%S) ==="
