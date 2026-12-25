#!/usr/bin/env bash
# جولة المحرك الثاني (ويبكِت) لكل شاشات السوق والمورد.
set -u
cd /home/z/my-project/micro-ui-design-system
for s in market marketAllCats marketCategory marketResults marketListing listingEditor savedListings myListings; do
  echo "== WEBKIT $s $(date +%H:%M:%S) =="
  timeout 540 .venv/bin/python3 ds/tools/design-standard-check.py --mode sim --screens "$s" --engine webkit \
    --out "reports/ds-standard/souq3-webkit-$s.json" 2>&1 | rg "FAIL|total:" | head -14
done
echo "ALL DONE $(date +%H:%M:%S)"
