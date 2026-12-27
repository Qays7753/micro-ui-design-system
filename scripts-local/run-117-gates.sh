#!/usr/bin/env bash
# scripts-local/run-117-gates.sh — محطة بوابات البند 117 (الوكيل الأول):
# الرمز وحركتاه في رأس AskPanel (K2.1/K2.2) + عينات المختبر.
# البوابات المتأثرة بالترتيب، سجل كل بوابة في logs/117-gates/<gate>.log،
# والسجل الموحد logs/run-117-gates.log. تشغيل متسلسل فقط — لا عمل متوازٍ.
set -uo pipefail
cd /home/z/my-project

mkdir -p logs/117-gates
SUM=logs/run-117-gates.log
echo "== 117 gates START $(date -u +%FT%TZ)" > "$SUM"

run_gate() {
  name="$1"
  echo "== $name $(date -u +%FT%TZ)" >> "$SUM"
  uv run python "tools/ds-gates/$name.py" > "logs/117-gates/$name.log" 2>&1
  rc=$?
  verdict=$([ $rc -eq 0 ] && echo PASS || echo FAIL)
  echo "$name: $verdict (exit $rc) $(date -u +%FT%TZ)" >> "$SUM"
  echo "[$verdict] $name"
}

run_gate ds-structure
run_gate ds-dup
run_gate ds-imports
run_gate ds-registry
run_gate ds-raw-values
run_gate ds-props
run_gate ds-compose
run_gate ds-lab-fresh
run_gate ds-lab-live
run_gate ds-lab-open
run_gate ds-measure
run_gate ds-a11y
run_gate ds-small-screen
run_gate ds-layout
run_gate ds-motion
run_gate ds-signal
run_gate ds-states

echo "== tokens:check $(date -u +%FT%TZ)" >> "$SUM"
(cd ds && npm run tokens:check) > logs/117-gates/tokens-check.log 2>&1
echo "tokens:check: $([ $? -eq 0 ] && echo PASS || echo FAIL) $(date -u +%FT%TZ)" >> "$SUM"

echo "== 117 gates DONE $(date -u +%FT%TZ)" >> "$SUM"
echo "ALL DONE"
