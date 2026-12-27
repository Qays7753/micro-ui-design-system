#!/bin/bash
# round-127-13.sh — البند 127 (الجزء 2، المحطة): أداة الجزء 13 على المحركين
# لشاشات الزائر الفرعية الثلاث (marketListing وmarketCategory وmarketResults)،
# قيمة --screens واحدة لكل جولة — المطلوب: الفحص 13.35 صفر للزائر.
set -u
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-standard
mkdir -p "$R"

for SCREEN in marketListing marketCategory marketResults; do
  for ENGINE in chromium webkit; do
    echo "=== $SCREEN / $ENGINE $(date -u +%H:%M:%S) ==="
    uv run python ds/tools/design-standard-check.py \
      --mode sim --engine "$ENGINE" --roles guest --screens "$SCREEN" \
      --out "$R/item127-${SCREEN}-${ENGINE}.json" \
      > "logs/item127-13-${SCREEN}-${ENGINE}.log" 2>&1
    echo "$SCREEN $ENGINE exit=$? $(date -u +%H:%M:%S)"
  done
done
echo "=== ROUND DONE $(date -u +%H:%M:%S) ==="
