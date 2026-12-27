#!/bin/bash
set -u
cd /home/z/my-project
for ROLE in driver reviewer; do
  for ENGINE in chromium webkit; do
    uv run python ds/tools/design-standard-check.py --mode sim --engine $ENGINE --roles $ROLE --out reports/ds-standard/fe-a2-13-$ROLE-$ENGINE.json > logs/fe-a2-13-$ROLE-$ENGINE.log 2>&1
    echo "13 $ROLE $ENGINE exit=$?"
  done
done
for ROLE in driver reviewer; do
  for ENGINE in chromium webkit; do
    uv run python ds/sim/tools/run_gate.py touch_audit $ENGINE --only $ROLE > logs/fe-a2-touch-$ROLE-$ENGINE.log 2>&1
    echo "touch $ROLE $ENGINE exit=$?"
  done
done
echo "FE-A2 ROUNDS DONE $(date -u +%H:%M:%S)"
