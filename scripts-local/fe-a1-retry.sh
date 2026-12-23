#!/usr/bin/env bash
# fe-a1-retry.sh — إعادة نمط 102: touch_audit للمالك محركين بعد تحديث
# نصوص القرار 73و، وds-states (فشل ويبكِت مرة واحدة «مواد وتغليف»).
set -u
cd /home/z/my-project
mkdir -p logs/fe-a1-rounds
SUM=logs/fe-a1-rounds/SUMMARY.log
echo "== FE-A1 RETRY START $(date -u +%FT%TZ)" >> "$SUM"
for ENGINE in chromium webkit; do
  echo "== retry-touch-owner-$ENGINE $(date -u +%FT%TZ)" >> "$SUM"
  timeout 2400 uv run python ds/sim/tools/run_gate.py touch_audit "$ENGINE" --only owner \
    > "logs/fe-a1-rounds/retry-touch-owner-$ENGINE.log" 2>&1
  echo "retry-touch-owner-$ENGINE: exit=$? $(date -u +%FT%TZ)" >> "$SUM"
done
echo "== retry-ds-states $(date -u +%FT%TZ)" >> "$SUM"
timeout 2400 uv run python tools/ds-gates/ds-states.py \
  --out reports/ds-standard/fe-a1-ds-states-retry.json \
  > logs/fe-a1-rounds/retry-ds-states.log 2>&1
echo "retry-ds-states: exit=$? $(date -u +%FT%TZ)" >> "$SUM"
echo "== FE-A1 RETRY DONE $(date -u +%FT%TZ)" >> "$SUM"
