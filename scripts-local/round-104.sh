#!/bin/bash
# round-104.sh — جولة التحقق لصفوف البند 104: المختبر محركين (catalog ثم compose).
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-a14
mkdir -p "$R"

echo "=== CATALOG chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine chromium --views catalog --out "$R/lab-104-chromium.json" > "$R/lab-104-chromium.log" 2>&1
echo "catalog chromium exit=$? $(date -u +%H:%M:%S)"

echo "=== CATALOG webkit $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine webkit --views catalog --out "$R/lab-104-webkit.json" > "$R/lab-104-webkit.log" 2>&1
echo "catalog webkit exit=$? $(date -u +%H:%M:%S)"

echo "=== COMPOSE chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine chromium --views compose --out "$R/lab-104-compose-chromium.json" > "$R/lab-104-compose-chromium.log" 2>&1
echo "compose chromium exit=$? $(date -u +%H:%M:%S)"

echo "=== COMPOSE webkit $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --engine webkit --views compose --out "$R/lab-104-compose-webkit.json" > "$R/lab-104-compose-webkit.log" 2>&1
echo "compose webkit exit=$? $(date -u +%H:%M:%S)"

echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
