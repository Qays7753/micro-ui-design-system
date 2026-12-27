#!/bin/bash
# station-0174.sh — جولة نشر 0.17.4 الكاملة (الوكيل الثالث) على نقطة التجميد:
# البوابات كاملة (الجذر والمكتبة والمحاكاة) ثم أداة 13 لكل الأدوار محركين
# ثم touch_audit كامل محركين.
set -u
cd /home/z/my-project/micro-ui-design-system

echo "=== STATION 0174 START $(date -u +%FT%TZ) — freeze $(git rev-parse --short HEAD) ==="

echo "=== root typecheck $(date -u +%H:%M:%S) ==="
npm run typecheck > logs/station0174-typecheck-root.log 2>&1
echo "root typecheck exit=$?"

echo "=== root lint $(date -u +%H:%M:%S) ==="
npm run lint > logs/station0174-lint-root.log 2>&1
echo "root lint exit=$?"

echo "=== root build (package/manifest) $(date -u +%H:%M:%S) ==="
npm run build > logs/station0174-build-root.log 2>&1
echo "root build exit=$?"

echo "=== ds typecheck $(date -u +%H:%M:%S) ==="
(cd ds && npm run typecheck > ../logs/station0174-typecheck-ds.log 2>&1)
echo "ds typecheck exit=$?"

echo "=== ds lint $(date -u +%H:%M:%S) ==="
(cd ds && npm run lint > ../logs/station0174-lint-ds.log 2>&1)
echo "ds lint exit=$?"

echo "=== ds tests $(date -u +%H:%M:%S) ==="
(cd ds && npx vitest run > ../logs/station0174-vitest-ds.log 2>&1)
echo "ds tests exit=$?"

echo "=== ds build $(date -u +%H:%M:%S) ==="
(cd ds && npm run build > ../logs/station0174-build-ds.log 2>&1)
echo "ds build exit=$?"

echo "=== ds build standalone $(date -u +%H:%M:%S) ==="
(cd ds && npm run build:standalone > ../logs/station0174-standalone-ds.log 2>&1)
echo "ds standalone exit=$?"

echo "=== sim typecheck $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run typecheck > ../../logs/station0174-typecheck-sim.log 2>&1)
echo "sim typecheck exit=$?"

echo "=== sim tests $(date -u +%H:%M:%S) ==="
(cd ds/sim && npx vitest run > ../../logs/station0174-vitest-sim.log 2>&1)
echo "sim tests exit=$?"

echo "=== sim build (dist من نقطة التجميد) $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run build > ../../logs/station0174-build-sim.log 2>&1)
echo "sim build exit=$?"

echo "=== أداة 13 — كل الأدوار محركين $(date -u +%H:%M:%S) ==="
for ROLE in owner driver supplier reviewer guest; do
  for ENGINE in chromium webkit; do
    echo "--- 13-$ROLE-$ENGINE $(date -u +%H:%M:%S) ---"
    timeout 3000 uv run python ds/tools/design-standard-check.py \
      --mode sim --engine "$ENGINE" --roles "$ROLE" \
      --out "reports/ds-standard/sim-0174-13-$ROLE-$ENGINE.json" \
      > "logs/station0174-13-$ROLE-$ENGINE.log" 2>&1
    echo "13-$ROLE-$ENGINE: exit=$?"
  done
done

echo "=== touch_audit كامل محركين $(date -u +%H:%M:%S) ==="
for ENGINE in chromium webkit; do
  echo "--- touch-$ENGINE $(date -u +%H:%M:%S) ---"
  timeout 3600 uv run python ds/sim/tools/run_gate.py touch_audit "$ENGINE" \
    > "logs/station0174-touch-$ENGINE.log" 2>&1
  echo "touch-$ENGINE: exit=$?"
done

echo "=== STATION 0174 DONE $(date -u +%FT%TZ) ==="
