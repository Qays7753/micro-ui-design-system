#!/usr/bin/env bash
# جولة التحقق بعد دفعتي A وB: M-01 وS-01 وM-03 وM-11 على كروميوم.
set -u
cd /home/z/my-project/micro-ui-design-system
for s in market myListings marketCategory savedListings; do
  echo "== VERIFY $s $(date +%H:%M:%S) =="
  timeout 540 .venv/bin/python3 ds/tools/design-standard-check.py --mode sim --screens "$s" --engine chromium \
    --out "reports/ds-standard/souq3-fix1-$s-chromium.json" 2>&1 | rg "FAIL|total:" | head -12
done
echo "ALL DONE $(date +%H:%M:%S)"
