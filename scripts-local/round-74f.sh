#!/usr/bin/env bash
# round-74f.sh — جولة المالك بعد تشارت المالية (الجزء 3) على البايتات المرفوعة:
# أداة 13 على المالك بالمحركين ثم touch_audit على المالك بالمحركين.
# شرط مسبق: ds/sim/dist مبني من شجرة النشر (تم في 24a408a0).
set -u
cd /home/z/my-project
R=reports/ds-standard
mkdir -p "$R"

echo "=== tool13 owner chromium $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner \
  --out "$R/sim-74f-owner-chromium.json" \
  > logs/sim-74f-owner-chromium.log 2>&1
echo "tool13 owner chromium exit=$?"

echo "=== tool13 owner webkit $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner \
  --out "$R/sim-74f-owner-webkit.json" \
  > logs/sim-74f-owner-webkit.log 2>&1
echo "tool13 owner webkit exit=$?"

echo "=== touch_audit owner chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium --only owner > logs/touch-74f-owner-chromium.log 2>&1
echo "touch_audit owner chromium exit=$?"

echo "=== touch_audit owner webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit --only owner > logs/touch-74f-owner-webkit.log 2>&1
echo "touch_audit owner webkit exit=$?"

echo "=== ROUND 74F DONE $(date -u +%H:%M:%S) ==="
