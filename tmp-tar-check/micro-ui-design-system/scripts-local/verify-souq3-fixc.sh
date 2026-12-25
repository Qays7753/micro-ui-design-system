#!/usr/bin/env bash
# جولة التحقق بعد دفعة C: S-05 وM-09 وS-01 (إعادة) وM-02 وM-04 على كروميوم.
set -u
cd /home/z/my-project/micro-ui-design-system
for s in listingEditor marketListing myListings marketAllCats marketResults; do
  echo "== VERIFY-C $s $(date +%H:%M:%S) =="
  timeout 540 .venv/bin/python3 ds/tools/design-standard-check.py --mode sim --screens "$s" --engine chromium \
    --out "reports/ds-standard/souq3-fixc-$s-chromium.json" 2>&1 | rg "FAIL|total:" | head -10
done
echo "ALL DONE $(date +%H:%M:%S)"
