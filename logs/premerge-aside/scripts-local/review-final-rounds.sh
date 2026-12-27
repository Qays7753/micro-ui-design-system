#!/usr/bin/env bash
# review-final-rounds.sh — الجزء 5 من «مراجعة الهاتف الحقيقي» (الوكيل الأول):
# التحقق النهائي بعد تنفيذ القرار 72 (أ) و(ب).
#
# البوابات بالترتيب، تشغيل متسلسل فقط، سجل كل بوابة في logs/review-final/
# والملخص في logs/review-final/summary.txt. الفشل المتوقع الوحيد: 13.34
# (البند 124 للمالك — دوائر الأقسام × الفحص 34). فشل WebKit مرة واحدة
# يُعاد قبل الحكم (نمط 102).
set -u
cd /home/z/my-project
mkdir -p logs/review-final
SUM=logs/review-final/summary.txt
echo "== review-final START $(date -u +%FT%TZ)" > "$SUM"

note() { echo "$1 $(date -u +%FT%TZ)" >> "$SUM"; echo "$1"; }

# ── 0) محطة البناء: المكتبة، والمحاكاة، وstandalone.html ──────────────
note "== builds START"
(cd ds && npm run build > /home/z/my-project/logs/review-final/build-ds.log 2>&1); note "build-ds: exit=$?"
(cd ds && npm run build:standalone > /home/z/my-project/logs/review-final/build-standalone.log 2>&1); note "build-standalone-ds-lab: exit=$?"
(cd ds/sim && npm run build > /home/z/my-project/logs/review-final/build-sim.log 2>&1); note "build-sim: exit=$?"
(uv run python tools/build-device-lab-standalone.py > logs/review-final/build-device-lab.log 2>&1); note "build-device-lab: exit=$?"
(uv run python tools/build-device-lab-standalone.py --check > logs/review-final/build-device-lab-check.log 2>&1); note "device-lab-check: exit=$?"
(uv run python tools/manifest-build.py > logs/review-final/manifest.log 2>&1); note "manifest-build: exit=$?"
note "== builds DONE"

# ── 1) الاختبارات الثابتة: vitest وtypecheck وlint للمكتبة وللمحاكاة ────
note "== static gates START"
(cd ds && npx vitest run > /home/z/my-project/logs/review-final/vitest-ds.log 2>&1); note "vitest-ds: exit=$?"
(cd ds/sim && npx vitest run > /home/z/my-project/logs/review-final/vitest-sim.log 2>&1); note "vitest-sim: exit=$?"
(cd ds && npx tsc --noEmit > /home/z/my-project/logs/review-final/typecheck-ds.log 2>&1); note "typecheck-ds: exit=$?"
(cd ds/sim && npx tsc --noEmit > /home/z/my-project/logs/review-final/typecheck-sim.log 2>&1); note "typecheck-sim: exit=$?"
(npm run typecheck > logs/review-final/typecheck-root.log 2>&1); note "typecheck-root: exit=$?"
(cd ds && npm run lint > /home/z/my-project/logs/review-final/lint-ds.log 2>&1); note "lint-ds: exit=$?"
(cd ds/sim && npm run lint > /home/z/my-project/logs/review-final/lint-sim.log 2>&1); note "lint-sim: exit=$?"
note "== static gates DONE"

# ── 2) أداة 13 --mode sim: المحركان، كل الأدوار، شاشة شاشة ─────────────
note "== tool-13 sim START"
timeout 7200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner driver supplier reviewer guest \
  --out reports/ds-standard/review-final-13-chromium.json \
  > logs/review-final/13-sim-chromium.log 2>&1
note "13-sim-chromium: exit=$?"
timeout 7200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner driver supplier reviewer guest \
  --out reports/ds-standard/review-final-13-webkit.json \
  > logs/review-final/13-sim-webkit.log 2>&1
note "13-sim-webkit: exit=$?"
note "== tool-13 sim DONE"

# ── 3) touch_audit كاملاً على المحركين ─────────────────────────────────
note "== touch_audit START"
timeout 7200 .venv/bin/python ds/sim/tools/run_gate.py touch_audit chromium \
  > logs/review-final/touch-audit-chromium.log 2>&1
note "touch-audit-chromium: exit=$?"
timeout 7200 .venv/bin/python ds/sim/tools/run_gate.py touch_audit webkit \
  > logs/review-final/touch-audit-webkit.log 2>&1
note "touch-audit-webkit: exit=$?"
note "== touch_audit DONE"

# ── 4) ds-small-screen وds-states وds-motion على المحركين ─────────────
note "== ds gates START"
(uv run python tools/ds-gates/ds-small-screen.py > logs/review-final/ds-small-screen.log 2>&1); note "ds-small-screen: exit=$?"
(uv run python tools/ds-gates/ds-states.py > logs/review-final/ds-states.log 2>&1); note "ds-states: exit=$?"
(uv run python tools/ds-gates/ds-motion.py > logs/review-final/ds-motion.log 2>&1); note "ds-motion: exit=$?"
note "== ds gates DONE"

# ── 5) المسبار الشامل: 384 و390 بالخطوط الأربعة، الأدوار كلها ─────────
note "== sweep probe START"
for ROLE in owner driver supplier reviewer guest; do
  timeout 7200 uv run python scripts-local/review-phone-sweep.py \
    --roles "$ROLE" --viewports v390,v384 \
    > "logs/review-final/sweep-$ROLE.log" 2>&1
  note "sweep-$ROLE: exit=$?"
done
note "== sweep probe DONE"
note "== review-final ALL DONE"
echo "ALL DONE"
