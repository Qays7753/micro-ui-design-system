#!/usr/bin/env bash
# round-fe-a3-touch.sh — إعادة جولتي touch_audit للجزء 4 بعد تحديث خطوة
# G-05 إلى راديو R4-34 (مختار الراديو + فحص رسالة النجاح والعودة).
set -u
cd /home/z/my-project/micro-ui-design-system

echo "=== touch_audit chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium > logs/fe-a3-touch-chromium.log 2>&1
echo "touch_audit chromium exit=$?"

echo "=== touch_audit webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit > logs/fe-a3-touch-webkit.log 2>&1
echo "touch_audit webkit exit=$?"

echo "=== ROUND FE-A3 TOUCH DONE $(date -u +%H:%M:%S) ==="
