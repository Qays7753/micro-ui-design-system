#!/bin/bash
# round-120-touch.sh — جولتا touch_audit على المحركين بعد درع 120:
# الجولة التي كانت تعثرها الوحيدة النقرة الشبحية (نمط #34) — بعد الإصلاح
# يجب أن تخرج خضراء كاملة. تبعاً، لا تواز.
set -u
cd /home/z/my-project

echo "=== touch_audit chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium > logs/120-touch-chromium.log 2>&1
echo "chromium exit=$?"

echo "=== touch_audit webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit > logs/120-touch-webkit.log 2>&1
echo "webkit exit=$?"

echo "=== ROUND 120 DONE $(date -u +%H:%M:%S) ==="
