#!/usr/bin/env bash
# scripts-local/run-117-gates-2.sh — المحطة النهائية للبند 117 على البناء المرفوع:
# المطلوب أولاً (motion وsignal وجولة اسأل)، ثم الصحة، والثقيلة الأخيرة
# (lab-live لكل محرك وحده — نمط المستودع الموثق). سجلات logs/117-gates/.
set -uo pipefail
cd /home/z/my-project

mkdir -p logs/117-gates
SUM=logs/run-117-gates-2.log
echo "== 117 gates-2 START $(date -u +%FT%TZ)" > "$SUM"

run_gate() {
  name="$1"; shift
  echo "== $name $(date -u +%FT%TZ)" >> "$SUM"
  uv run python "tools/ds-gates/$name.py" "$@" > "logs/117-gates/$name.log" 2>&1
  rc=$?
  verdict=$([ $rc -eq 0 ] && echo PASS || echo FAIL)
  echo "$name $*: $verdict (exit $rc) $(date -u +%FT%TZ)" >> "$SUM"
  echo "[$verdict] $name $*"
}

run_ask() {
  eng="$1"
  echo "== ask-round $eng $(date -u +%FT%TZ)" >> "$SUM"
  uv run python ds/tools/design-standard-check.py --mode sim --screens ask \
    --engine "$eng" --out "reports/ds-standard/sim-ask-13-$eng.json" \
    > "logs/sim-ask-13-$eng.log" 2>&1
  rc=$?
  verdict=$([ $rc -eq 0 ] && echo PASS || echo FAIL)
  echo "ask-round $eng: $verdict (exit $rc) $(date -u +%FT%TZ)" >> "$SUM"
  echo "[$verdict] ask-round $eng"
}

run_gate ds-raw-values
run_gate ds-compose
run_gate ds-lab-fresh
run_gate ds-lab-open
run_gate ds-motion
run_gate ds-signal
run_gate ds-a11y
run_gate ds-measure
run_gate ds-small-screen
run_gate ds-layout
run_gate ds-states

# جولة «اسأل» المطلوبة — أداة 13 على المحاكاة، لكل محرك (المسار متسلسل)
run_ask chromium
run_ask webkit

# الثقيلة الأخيرة — لكل محرك وحده (نمط المستودع لبوابات lab-live)
run_gate ds-lab-live --engine chromium
run_gate ds-lab-live --engine webkit

echo "== tokens:check $(date -u +%FT%TZ)" >> "$SUM"
(cd ds && npm run tokens:check) > logs/117-gates/tokens-check.log 2>&1
echo "tokens:check: $([ $? -eq 0 ] && echo PASS || echo FAIL) $(date -u +%FT%TZ)" >> "$SUM"

echo "== 117 gates-2 DONE $(date -u +%FT%TZ)" >> "$SUM"
echo "ALL DONE"
