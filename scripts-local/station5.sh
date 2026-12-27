#!/bin/bash
# station5.sh — المحطة النهائية للجولة الخامسة (الوكيل الرابع):
# الاختبارات الكاملة (ds وsim) والفحوص الثابتة على الشجرة الموحدة، تباعاً.
set -u
cd /home/z/my-project/micro-ui-design-system

echo "=== root typecheck $(date -u +%H:%M:%S) ==="
npm run typecheck > logs/station5-typecheck-root.log 2>&1
echo "root typecheck exit=$?"

echo "=== root lint $(date -u +%H:%M:%S) ==="
npm run lint > logs/station5-lint-root.log 2>&1
echo "root lint exit=$?"

echo "=== ds typecheck $(date -u +%H:%M:%S) ==="
(cd ds && npm run typecheck > ../logs/station5-typecheck-ds.log 2>&1)
echo "ds typecheck exit=$?"

echo "=== ds lint $(date -u +%H:%M:%S) ==="
(cd ds && npm run lint > ../logs/station5-lint-ds.log 2>&1)
echo "ds lint exit=$?"

echo "=== ds tests $(date -u +%H:%M:%S) ==="
(cd ds && npx vitest run > ../logs/station5-vitest-ds.log 2>&1)
echo "ds tests exit=$?"

echo "=== sim typecheck $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run typecheck > ../../logs/station5-typecheck-sim.log 2>&1)
echo "sim typecheck exit=$?"

echo "=== sim lint $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run lint > ../../logs/station5-lint-sim.log 2>&1)
echo "sim lint exit=$?"

echo "=== sim tests $(date -u +%H:%M:%S) ==="
(cd ds/sim && npx vitest run > ../../logs/station5-vitest-sim.log 2>&1)
echo "sim tests exit=$?"

echo "=== STATION5 DONE $(date -u +%H:%M:%S) ==="
