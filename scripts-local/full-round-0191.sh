#!/bin/bash
# full-round-0191.sh — الجولة الكاملة الوحيدة قبل نشر 0.19.1 (القرار 82):
# أداة 13 --mode sim بخط 100 لكل الأدوار على المحركين، ثم touch_audit
# كاملاً (كل الأدوار) على المحركين — على البناء الحديث بعد دمج 3c576f54.
cd /home/z/my-project/micro-ui-design-system
mkdir -p logs/full-round-0191
SUM=logs/full-round-0191/SUMMARY.log
note() { echo "$1 $(date -u +%FT%TZ)" >> "$SUM"; }
note "== FULL-ROUND-0191 START"

for eng in chromium webkit; do
  for role in owner driver supplier reviewer guest; do
    note "== 13-$role-$eng"
    timeout 3000 uv run python ds/tools/design-standard-check.py \
      --mode sim --engine "$eng" --roles "$role" --fonts 100 \
      --out "reports/ds-standard/full-0191-13-$role-$eng.json" \
      > "logs/full-round-0191/13-$role-$eng.log" 2>&1
    note "13-$role-$eng: exit=$?"
  done
done
note "== tool-13 DONE"

for eng in chromium webkit; do
  for role in owner driver supplier reviewer guest; do
    note "== touch-$role-$eng"
    timeout 3000 .venv/bin/python ds/sim/tools/run_gate.py touch_audit "$eng" --only "$role" \
      > "logs/full-round-0191/touch-$role-$eng.log" 2>&1
    note "touch-$role-$eng: exit=$?"
  done
done
note "== touch DONE"
note "== FULL-ROUND-0191 ALL DONE"
