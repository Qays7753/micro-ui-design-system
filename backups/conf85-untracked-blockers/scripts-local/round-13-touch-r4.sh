#!/bin/bash
# round-13-touch-r4.sh — جولة الوكيل الرابع MARKET-POLISH-R4 الجزء 4:
# أداة 13 على كل شاشات السوق للأدوار الثلاثة محركين، ثم touch_audit للأدوار الثلاثة محركين.
cd /home/z/my-project/micro-ui-design-system
R=reports/market-polish-r4
mkdir -p "$R"

SCREENS="market marketAllCats marketCategory marketResults marketListing myListings listingEditor"
ROLES="owner supplier guest"

for e in chromium webkit; do
  for s in $SCREENS; do
    for r in $ROLES; do
      echo "=== 13 $e $s $r $(date -u +%H:%M:%S) ==="
      .venv/bin/python ds/tools/design-standard-check.py --mode sim --engine $e --roles $r --screens "$s" \
        --out "$R/13p4-$s-$e-$r.json" > "$R/13p4-$s-$e-$r.log" 2>&1
      echo "13 $e $s $r exit=$? $(date -u +%H:%M:%S)"
    done
  done
done

for e in chromium webkit; do
  for r in $ROLES; do
    echo "=== touch $e $r $(date -u +%H:%M:%S) ==="
    .venv/bin/python ds/sim/tools/touch_audit.py $e --only $r > "$R/touch-$e-$r.log" 2>&1
    echo "touch $e $r exit=$? $(date -u +%H:%M:%S)"
  done
done

echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
