#!/bin/bash
# s7-touch-guest.sh — جولتا touch_audit لرحلة الزائر محركين (القرار 35).
set -u
cd /home/z/my-project
echo "=== guest chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium --only guest > logs/s7-touch-guest-chromium.log 2>&1
echo "chromium exit=$?"
echo "=== guest webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit --only guest > logs/s7-touch-guest-webkit.log 2>&1
echo "webkit exit=$?"
echo "=== GUEST TOUCH DONE $(date -u +%H:%M:%S) ==="
