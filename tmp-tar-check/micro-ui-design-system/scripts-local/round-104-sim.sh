#!/bin/bash
# round-104-sim.sh — جولة أداة الجزء 13 على المحاكاة محركين (الوكيل الثالث، البند 104).
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-a14
mkdir -p "$R"
echo "=== SIM chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --out "$R/sim-104-chromium.json" > "$R/sim-104-chromium.log" 2>&1
echo "sim chromium exit=$? $(date -u +%H:%M:%S)"
echo "=== SIM webkit $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine webkit --out "$R/sim-104-webkit.json" > "$R/sim-104-webkit.log" 2>&1
echo "sim webkit exit=$? $(date -u +%H:%M:%S)"
echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
