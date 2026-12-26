#!/bin/bash
# s7-screen.sh — الجزء 1 من S7 (الوكيل الرابع): أداة الجزء 13 على شاشة واحدة
# (قيمة --screens واحدة) محركين، تباعاً (كروميوم ثم ويبكِت).
# الاستعمال: bash scripts-local/s7-screen.sh <screen> <roles> [suffix]
#   مثال: bash scripts-local/s7-screen.sh market "owner supplier driver"
#         bash scripts-local/s7-screen.sh myListings "supplier"
# الأدلة: reports/ds-standard/s7[-suffix]-<screen>-<engine>.json
#         وlogs/s7[-suffix]-<screen>-<engine>.log
set -u
cd /home/z/my-project/micro-ui-design-system
SCREEN="$1"
ROLES="$2"
SUFFIX="${3:-}"
R=reports/ds-standard
mkdir -p "$R"

for ENGINE in chromium webkit; do
  echo "=== $SCREEN / $ENGINE / roles: $ROLES start $(date -u +%H:%M:%S) ==="
  timeout 1200 .venv/bin/python ds/tools/design-standard-check.py \
    --mode sim --engine "$ENGINE" --roles $ROLES --screens "$SCREEN" \
    --out "$R/s7${SUFFIX}-${SCREEN}-${ENGINE}.json" \
    > "logs/s7${SUFFIX}-${SCREEN}-${ENGINE}.log" 2>&1
  echo "$SCREEN $ENGINE exit=$? $(date -u +%H:%M:%S)"
done
echo "=== S7 SCREEN ROUND DONE: $SCREEN $(date -u +%H:%M:%S) ==="
