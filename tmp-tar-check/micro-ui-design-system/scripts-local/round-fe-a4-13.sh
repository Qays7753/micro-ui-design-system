#!/bin/bash
# round-fe-a4-13.sh — جولة الوكيل الرابع للجزء 3: أداة الجزء 13 --mode sim،
# شاشة شاشة، لأدوار owner/supplier/guest، على المحركين تباعاً.
# market+chromium أُنجزت قبل السكربت (13-market-chromium) — تُكمل البقية.
cd /home/z/my-project/micro-ui-design-system
R=reports/fe-a4
mkdir -p "$R"

SCREENS_CR="marketAllCats marketCategory marketResults marketListing myListings listingEditor"
SCREENS_ALL="market marketAllCats marketCategory marketResults marketListing myListings listingEditor"

for s in $SCREENS_CR; do
  echo "=== 13 chromium $s $(date -u +%H:%M:%S) ==="
  .venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium \
    --roles owner supplier guest --screens "$s" \
    --out "$R/13-$s-chromium.json" > "$R/13-$s-chromium.log" 2>&1
  echo "13 chromium $s exit=$? $(date -u +%H:%M:%S)"
done

for s in $SCREENS_ALL; do
  echo "=== 13 webkit $s $(date -u +%H:%M:%S) ==="
  .venv/bin/python ds/tools/design-standard-check.py --mode sim --engine webkit \
    --roles owner supplier guest --screens "$s" \
    --out "$R/13-$s-webkit.json" > "$R/13-$s-webkit.log" 2>&1
  echo "13 webkit $s exit=$? $(date -u +%H:%M:%S)"
done

echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
