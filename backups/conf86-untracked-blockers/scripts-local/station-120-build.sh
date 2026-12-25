#!/bin/bash
# station-120-build.sh — محطة بناء الوكيل الأول لإصلاح 120 (تسليح الدرع):
# بناء المكتبة (dist يحمل useGhostClickShield بعد تسليحه) ثم بناء المحاكي
# (dist يجمع من المصدر المدمج) — كلاهما بسجل داخل المستودع.
set -u
cd /home/z/my-project

echo "=== ds build $(date -u +%H:%M:%S) ==="
(cd ds && npm run build > ../logs/station120-build-ds.log 2>&1)
echo "ds build exit=$?"

echo "=== sim build $(date -u +%H:%M:%S) ==="
(cd ds/sim && npm run build > ../../logs/station120-build-sim.log 2>&1)
echo "sim build exit=$?"

echo "=== STATION120 BUILD DONE $(date -u +%H:%M:%S) ==="
