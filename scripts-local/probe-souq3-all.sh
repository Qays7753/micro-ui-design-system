#!/usr/bin/env bash
# استطلاع جولة أداة الجزء 13 على شاشات السوق والمورد الأخرى (كروميوم فقط — استطلاع).
set -u
cd /home/z/my-project/micro-ui-design-system
for s in myListings marketAllCats marketCategory marketResults marketListing listingEditor savedListings; do
  echo "== SCREEN $s $(date +%H:%M:%S) =="
  timeout 540 python3 ds/tools/design-standard-check.py --mode sim --screens "$s" --engine chromium \
    --out "scripts-local/logs/probe-souq3-$s-chromium.json" 2>&1 | tail -3
done
echo "ALL DONE $(date +%H:%M:%S)"
