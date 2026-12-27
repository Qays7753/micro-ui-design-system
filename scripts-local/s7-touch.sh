#!/bin/bash
# s7-touch.sh — الجزء 3 من S7 (الوكيل الرابع): جولات touch_audit
# لرحلات السوق (المالك بتبويبه) والمورد والزائر، محركين.
# الاستعمال: bash scripts-local/s7-touch.sh <role>
#   role ∈ owner|supplier|guest
set -u
cd /home/z/my-project/micro-ui-design-system
ROLE="$1"

for ENGINE in chromium webkit; do
  echo "=== touch $ROLE / $ENGINE start $(date -u +%H:%M:%S) ==="
  timeout 1200 .venv/bin/python ds/sim/tools/run_gate.py touch_audit "$ENGINE" --only "$ROLE" \
    > "logs/s7-touch-${ROLE}-${ENGINE}.log" 2>&1
  echo "$ROLE $ENGINE exit=$? $(date -u +%H:%M:%S)"
done
echo "=== S7 TOUCH ROUND DONE: $ROLE $(date -u +%H:%M:%S) ==="
