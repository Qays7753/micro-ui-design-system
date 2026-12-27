#!/usr/bin/env bash
# round-fe-a3.sh — جولة الجزء 4 للوكيل الثالث (دفعة العين الجديدة):
# أداة الجزء 13 لكل شاشات المالك (--roles owner) على المحركين، ثم الشاشة
# المشتركة التي أعيد بناؤها (notificationsSetup) لأدوارها الثلاثة، ثم
# touch_audit كاملاً على المحركين — على بناء الشجرة الحالية (بإصلاحات
# الثالث الستة والعشرين). تبعاً، لا تواز.
set -u
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-standard
mkdir -p "$R"

echo "=== tool13 owner chromium $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner \
  --out "$R/fe-a3-owner-chromium.json" \
  > logs/fe-a3-13-owner-chromium.log 2>&1
echo "tool13 owner chromium exit=$?"

echo "=== tool13 owner webkit $(date -u +%H:%M:%S) ==="
uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner \
  --out "$R/fe-a3-owner-webkit.json" \
  > logs/fe-a3-13-owner-webkit.log 2>&1
echo "tool13 owner webkit exit=$?"

echo "=== tool13 notificationsSetup (المشتركة) محركين $(date -u +%H:%M:%S) ==="
timeout 1200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner driver reviewer --screens notificationsSetup \
  --out "$R/fe-a3-notificationsSetup-chromium.json" \
  > logs/fe-a3-13-notif-chromium.log 2>&1
echo "tool13 notificationsSetup chromium exit=$?"
timeout 1200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner driver reviewer --screens notificationsSetup \
  --out "$R/fe-a3-notificationsSetup-webkit.json" \
  > logs/fe-a3-13-notif-webkit.log 2>&1
echo "tool13 notificationsSetup webkit exit=$?"

echo "=== touch_audit chromium $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit chromium > logs/fe-a3-touch-chromium.log 2>&1
echo "touch_audit chromium exit=$?"

echo "=== touch_audit webkit $(date -u +%H:%M:%S) ==="
uv run python ds/sim/tools/run_gate.py touch_audit webkit > logs/fe-a3-touch-webkit.log 2>&1
echo "touch_audit webkit exit=$?"

echo "=== ROUND FE-A3 DONE $(date -u +%H:%M:%S) ==="
