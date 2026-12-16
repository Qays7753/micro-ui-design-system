#!/usr/bin/env bash
# الجزء 2 — دليل prove على المحركين + تحقق الرحلات الثلاث المعطولة سابقاً (كروميوم).
set -u
cd /home/z/my-project/micro-ui-design-system
echo "== PROVE both engines $(date +%H:%M:%S) =="
python3 ds/tools/design-standard-check.py --prove --engine both 2>&1 | tail -8
echo "== JOURNEY VERIFY marketResults chromium $(date +%H:%M:%S) =="
timeout 540 python3 ds/tools/design-standard-check.py --mode sim --screens marketResults --engine chromium \
  --out reports/ds-standard/souq3-paths-marketResults-chromium.json 2>&1 | rg "13.walk|total:"
echo "== JOURNEY VERIFY marketListing chromium $(date +%H:%M:%S) =="
timeout 540 python3 ds/tools/design-standard-check.py --mode sim --screens marketListing --engine chromium \
  --out reports/ds-standard/souq3-paths-marketListing-chromium.json 2>&1 | rg "13.walk|total:"
echo "== JOURNEY VERIFY listingEditor chromium $(date +%H:%M:%S) =="
timeout 540 python3 ds/tools/design-standard-check.py --mode sim --screens listingEditor --engine chromium \
  --out reports/ds-standard/souq3-paths-listingEditor-chromium.json 2>&1 | rg "13.walk|total:"
echo "== JOURNEY VERIFY savedListings chromium $(date +%H:%M:%S) =="
timeout 540 python3 ds/tools/design-standard-check.py --mode sim --screens savedListings --engine chromium \
  --out reports/ds-standard/souq3-paths-savedListings-chromium.json 2>&1 | rg "13.walk|13.40|total:"
echo "ALL DONE $(date +%H:%M:%S)"
