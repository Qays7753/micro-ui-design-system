#!/bin/bash
# station-0173.sh — محطة نشر 0.17.3 (الوكيل الثالث): الفحوص ثم بناء dist للمحاكاة
set -u
cd /home/z/my-project/micro-ui-design-system

echo "=== root typecheck $(date -u +%H:%M:%S) ==="
npm run typecheck > logs/station0173-typecheck-root.log 2>&1
echo "root typecheck exit=$?"

echo "=== root lint $(date -u +%H:%M:%S) ==="
npm run lint > logs/station0173-lint-root.log 2>&1
echo "root lint exit=$?"

echo "=== root manifest build $(date -u +%H:%M:%S) ==="
npm run build > logs/station0173-manifest-root.log 2>&1
echo "root manifest build exit=$?"

echo "=== ds typecheck $(date -u +%H:%M:%S) ==="
(cd ds && npm run typecheck > ../logs/station0173-typecheck-ds.log 2>&1)
echo "ds typecheck exit=$?"

echo "=== ds lint $(date -u +%H:%M:%S) ==="
(cd ds && npm run lint > ../logs/station0173-lint-ds.log 2>&1)
echo "ds lint exit=$?"

echo "=== ds tests $(date -u +%H:%M:%S) ==="
(cd ds && npx vitest run > ../logs/station0173-vitest-ds.log 2>&1)
echo "ds tests exit=$?"

echo "=== sim typecheck $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run typecheck > ../../logs/station0173-typecheck-sim.log 2>&1)
echo "sim typecheck exit=$?"

echo "=== sim lint $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run lint > ../../logs/station0173-lint-sim.log 2>&1)
echo "sim lint exit=$?"

echo "=== sim tests $(date -u +%H:%M:%S) ==="
(cd ds/sim && npx vitest run > ../../logs/station0173-vitest-sim.log 2>&1)
echo "sim tests exit=$?"

echo "=== sim build (dist) $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run build > ../../logs/station0173-build-sim.log 2>&1)
echo "sim build exit=$?"

echo "=== STATION 0173 DONE $(date -u +%H:%M:%S) ==="
