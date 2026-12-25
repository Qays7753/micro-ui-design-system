#!/usr/bin/env bash
# scripts-local/fe-a1-rounds.sh — محطة جولات الوكيل الأول (العين الجديدة، الجزء 4):
# vitest للمكتبة والمحاكاة، typecheck وlint للاثنتين، أداة 13 --mode sim
# لأدوار owner وguest على المحركين (والفحص 13.47 ضمنها)، touch_audit للمالك
# محركين، ds-states وds-motion محركين (تشهيد_افتراضي both).
# تشغيل متسلسل فقط. السجلات في logs/fe-a1-rounds/.
set -u
cd /home/z/my-project
mkdir -p logs/fe-a1-rounds
SUM=logs/fe-a1-rounds/SUMMARY.log
echo "== FE-A1 ROUNDS START $(date -u +%FT%TZ)" > "$SUM"

step() {
  echo "== $1 $(date -u +%FT%TZ)" >> "$SUM"
}

# 1) المكتبة: vitest كامل
step "ds-vitest"
(cd ds && npx vitest run) > logs/fe-a1-rounds/ds-vitest.log 2>&1
echo "ds-vitest: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

# 2) المحاكاة: vitest كامل
step "sim-vitest"
(cd ds/sim && npx vitest run) > logs/fe-a1-rounds/sim-vitest.log 2>&1
echo "sim-vitest: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

# 3) typecheck المكتبة والمحاكاة
step "typecheck"
(cd ds && npx tsc --noEmit) > logs/fe-a1-rounds/ds-typecheck.log 2>&1
echo "ds-typecheck: exit=$?" >> "$SUM"
(cd ds/sim && npx tsc --noEmit) > logs/fe-a1-rounds/sim-typecheck.log 2>&1
echo "sim-typecheck: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

# 4) lint المكتبة والمحاكاة
step "lint"
(cd ds && npm run lint) > logs/fe-a1-rounds/ds-lint.log 2>&1
echo "ds-lint: exit=$?" >> "$SUM"
(cd ds/sim && npm run lint) > logs/fe-a1-rounds/sim-lint.log 2>&1
echo "sim-lint: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

# 5) أداة 13 --mode sim: owner وguest محركين (13.47 ضمنها؛ فشل 13.34/البند 124 متوقع)
for ROLE in owner guest; do
  for ENGINE in chromium webkit; do
    step "13-$ROLE-$ENGINE"
    timeout 2400 uv run python ds/tools/design-standard-check.py \
      --mode sim --engine "$ENGINE" --roles "$ROLE" \
      --out "reports/ds-standard/fe-a1-13-$ROLE-$ENGINE.json" \
      > "logs/fe-a1-rounds/13-$ROLE-$ENGINE.log" 2>&1
    echo "13-$ROLE-$ENGINE: exit=$? $(date -u +%FT%TZ)" >> "$SUM"
  done
done

# 6) touch_audit للمالك محركين (رحلة 73أ للقذفة ضمنها)
for ENGINE in chromium webkit; do
  step "touch-owner-$ENGINE"
  timeout 2400 uv run python ds/sim/tools/run_gate.py touch_audit "$ENGINE" --only owner \
    > "logs/fe-a1-rounds/touch-owner-$ENGINE.log" 2>&1
  echo "touch-owner-$ENGINE: exit=$? $(date -u +%FT%TZ)" >> "$SUM"
done

# 7) ds-states محركين
step "ds-states"
timeout 2400 uv run python tools/ds-gates/ds-states.py \
  --out reports/ds-standard/fe-a1-ds-states.json \
  > logs/fe-a1-rounds/ds-states.log 2>&1
echo "ds-states: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

# 8) ds-motion محركين
step "ds-motion"
timeout 2400 uv run python tools/ds-gates/ds-motion.py \
  --out reports/ds-standard/fe-a1-ds-motion.json \
  > logs/fe-a1-rounds/ds-motion.log 2>&1
echo "ds-motion: exit=$? $(date -u +%FT%TZ)" >> "$SUM"

echo "== FE-A1 ROUNDS DONE $(date -u +%FT%TZ)" >> "$SUM"
