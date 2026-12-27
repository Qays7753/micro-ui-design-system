#!/bin/bash
# round-s7-common-13.sh — S7 الشاشات المشتركة (الوكيل الثالث):
# (أ) الإشعارات: شاشة notificationsSetup المسجلة (فرعية بشريط فرعي)
#     للأدوار الثلاثة التي تملكها (owner وdriver وreviewer) — لم يغطها
#     أحد في أقسام S7 السابقة.
# (ب) الشريط الرئيسي لكل الأدوار: شاشة التبويب الأولى لكل دور
#     (owner: today وmarket؛ driver: driverOrders؛ reviewer: review؛
#      supplier: market؛ guest: market) — الشريط الرئيسي بمربعه وبحثه
#     وزر قائمته وجرسه داخل نطاق فحص كل شاشة.
# محركين، تباعاً. الأدلة: reports/ds-standard/s7common-*.json وlogs/.
set -u
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-standard
mkdir -p "$R"

echo "=== common-A notificationsSetup / chromium $(date -u +%H:%M:%S) ==="
timeout 1200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner driver reviewer --screens notificationsSetup \
  --out "$R/s7common-notificationsSetup-chromium.json" \
  > logs/s7common-notificationsSetup-chromium.log 2>&1
echo "A chromium exit=$?"

echo "=== common-A notificationsSetup / webkit $(date -u +%H:%M:%S) ==="
timeout 1200 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner driver reviewer --screens notificationsSetup \
  --out "$R/s7common-notificationsSetup-webkit.json" \
  > logs/s7common-notificationsSetup-webkit.log 2>&1
echo "A webkit exit=$?"

echo "=== common-B main-bar first tabs / chromium $(date -u +%H:%M:%S) ==="
timeout 1800 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine chromium --roles owner driver supplier reviewer guest \
  --screens today,driverOrders,review,market \
  --out "$R/s7common-mainbar-chromium.json" \
  > logs/s7common-mainbar-chromium.log 2>&1
echo "B chromium exit=$?"

echo "=== common-B main-bar first tabs / webkit $(date -u +%H:%M:%S) ==="
timeout 1800 uv run python ds/tools/design-standard-check.py \
  --mode sim --engine webkit --roles owner driver supplier reviewer guest \
  --screens today,driverOrders,review,market \
  --out "$R/s7common-mainbar-webkit.json" \
  > logs/s7common-mainbar-webkit.log 2>&1
echo "B webkit exit=$?"

echo "=== S7 COMMON 13 ROUND DONE $(date -u +%H:%M:%S) ==="
