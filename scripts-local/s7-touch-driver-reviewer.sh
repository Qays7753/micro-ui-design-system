#!/bin/bash
# s7-touch-driver-reviewer.sh — جولات touch_audit لرحلتي السائق والمراجع
# محركين (الجزء 3). تبعًا لا تواز.
set -u
cd /home/z/my-project
for ROLE in driver reviewer; do
  for ENGINE in chromium webkit; do
    echo "=== $ROLE / $ENGINE start $(date -u +%H:%M:%S) ==="
    uv run python ds/sim/tools/run_gate.py touch_audit $ENGINE --only $ROLE > logs/s7-touch-$ROLE-$ENGINE.log 2>&1
    echo "$ROLE $ENGINE exit=$?"
  done
done
echo "=== DRIVER+REVIEWER TOUCH DONE $(date -u +%H:%M:%S) ==="
