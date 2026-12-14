#!/bin/bash
# round-13-4th.sh — جولة أداة الجزء 13 الختامية للوكيل الرابع: المختبر ثم المحاكاة، محركين، تباعاً.
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-a14
mkdir -p "$R"

echo "=== LAB chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine chromium --out "$R/lab-13-round-4-chromium.json" > "$R/lab-13-round-4-chromium.log" 2>&1
echo "lab chromium exit=$? $(date -u +%H:%M:%S)"

echo "=== LAB webkit $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine webkit --out "$R/lab-13-round-4-webkit.json" > "$R/lab-13-round-4-webkit.log" 2>&1
echo "lab webkit exit=$? $(date -u +%H:%M:%S)"

echo "=== SIM chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --out "$R/sim-13-round-4-chromium.json" > "$R/sim-13-round-4-chromium.log" 2>&1
echo "sim chromium exit=$? $(date -u +%H:%M:%S)"

echo "=== SIM webkit $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine webkit --out "$R/sim-13-round-4-webkit.json" > "$R/sim-13-round-4-webkit.log" 2>&1
echo "sim webkit exit=$? $(date -u +%H:%M:%S)"

echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
