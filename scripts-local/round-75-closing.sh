#!/bin/bash
# الختام — جولة أداة 13 على المالك محركين + touch_audit المالك محركين
cd /home/z/my-project
echo "=== 13 owner round start $(date -u +%H:%M:%S) ===" > logs/round-75-closing.log
for ENGINE in chromium webkit; do
  echo "=== 13 owner $ENGINE $(date -u +%H:%M:%S) ===" >> logs/round-75-closing.log
  timeout 2400 uv run python ds/tools/design-standard-check.py --mode sim --engine "$ENGINE" \
    --roles owner --out "reports/ds-standard/round-75-13-owner-$ENGINE.json" \
    >> logs/round-75-13-owner.log 2>&1
  echo "13 $ENGINE exit=$? $(date -u +%H:%M:%S)" >> logs/round-75-closing.log
done
for ENGINE in chromium webkit; do
  echo "=== touch owner $ENGINE $(date -u +%H:%M:%S) ===" >> logs/round-75-closing.log
  timeout 1800 uv run python ds/sim/tools/run_gate.py touch_audit "$ENGINE" --only owner \
    > "logs/round-75-touch-owner-$ENGINE.log" 2>&1
  echo "touch $ENGINE exit=$? $(date -u +%H:%M:%S)" >> logs/round-75-closing.log
done
echo "ALL-DONE" >> logs/round-75-closing.log
