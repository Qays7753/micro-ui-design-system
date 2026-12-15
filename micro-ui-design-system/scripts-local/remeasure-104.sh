#!/bin/bash
# remeasure-104.sh — قياس الشاشات المصلحة بعد دفعة إصلاحات البند 104 (كروميوم ثم ويبكِت).
cd /home/z/my-project/micro-ui-design-system
R=reports/ds-a14
mkdir -p "$R"
echo "=== OWNER chromium $(date -u +%H:%M:%S) ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --roles owner --screens "bookingForm,finance,delivery,driverFile,bookingDetail,movements,orders" --out "$R/sim-fix104-owner-chromium.json" > "$R/sim-fix104-owner-chromium.log" 2>&1
echo "owner chromium exit=$?"
echo "=== DRIVER chromium ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --roles driver --screens "driverBooking,myJobs" --out "$R/sim-fix104-driver-chromium.json" > "$R/sim-fix104-driver-chromium.log" 2>&1
echo "driver chromium exit=$?"
echo "=== SUPPLIER chromium ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --roles supplier --screens "myListings" --out "$R/sim-fix104-supplier-chromium.json" > "$R/sim-fix104-supplier-chromium.log" 2>&1
echo "supplier chromium exit=$?"
echo "=== REVIEWER chromium ==="
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --roles reviewer --screens "review,drivers,adminDriverRequests,adminDriverRecord,adminSuspend,adminHoldings,adminDocs,adminSignals,adminBooking" --out "$R/sim-fix104-reviewer-chromium.json" > "$R/sim-fix104-reviewer-chromium.log" 2>&1
echo "reviewer chromium exit=$?"
echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
