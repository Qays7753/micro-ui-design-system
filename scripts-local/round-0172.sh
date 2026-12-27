#!/usr/bin/env bash
# round-0172.sh — جولة النشر لـ0.17.2 على شجرة النشر المبنية (الوكيل الثالث):
# أداة الجزء 13 (كل الأدوار، الوضع sim) على المحركين، ثم touch_audit على
# المحركين — جولة واحدة على شجرة النشر. تبعاً، لا تواز.
# شرط مسبق: ds/sim/dist مبني من شجرة النشر (station-0172.sh انتهى بـexit=0 للبناء).
set -u
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-standard
mkdir -p "$R"

echo "=== tool13 chromium $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium \
  --out "$R/sim-0172-chromium.json" \
  > logs/sim-0172-chromium.log 2>&1
echo "tool13 chromium exit=$?"

echo "=== tool13 webkit $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit \
  --out "$R/sim-0172-webkit.json" \
  > logs/sim-0172-webkit.log 2>&1
echo "tool13 webkit exit=$?"

echo "=== touch_audit chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium > logs/touch-0172-chromium.log 2>&1
echo "touch_audit chromium exit=$?"

echo "=== touch_audit webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit > logs/touch-0172-webkit.log 2>&1
echo "touch_audit webkit exit=$?"

echo "=== ROUND 0172 DONE $(date -u +%H:%M:%S) ==="
