#!/bin/bash
# round-fe-a4-touch.sh — جولة الوكيل الرابع للجزء 3 (touch_audit):
# السوق (المالك) والمورد والزائر، محركين تباعاً عبر run_gate.py.
cd /home/z/my-project/micro-ui-design-system
mkdir -p logs

for eng in chromium webkit; do
  for role in owner supplier guest; do
    echo "=== touch $eng --only $role $(date -u +%H:%M:%S) ==="
    .venv/bin/python ds/sim/tools/run_gate.py touch_audit "$eng" --only "$role" \
      > "logs/fe-a4-touch-$role-$eng.log" 2>&1
    echo "touch $eng $role exit=$? $(date -u +%H:%M:%S)"
  done
done
echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
