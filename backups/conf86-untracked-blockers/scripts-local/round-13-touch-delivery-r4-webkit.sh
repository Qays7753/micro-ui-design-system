#!/bin/bash
# round-13-touch-delivery-r4-webkit.sh — تتمة جولة DELIVERY-PHOTOS-R4:
# جولات WebKit فقط (نتائج chromium مكتملة على القرص) ثم touch_audit للأدوار
# الثلاثة محركين. بلا SKIP في البيئة كي يفعّل browser_session مسار تراجع
# EGL الموثق لـWebKit المقيد (tools/README.md).
cd /home/z/my-project/micro-ui-design-system
unset PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS
R=reports/delivery-photos-r4
mkdir -p "$R"

run13 () {
  e=$1; r=$2; s=$3
  echo "=== 13 $e $s $r $(date -u +%H:%M:%S) ==="
  .venv/bin/python ds/tools/design-standard-check.py --mode sim --engine "$e" --roles "$r" --screens "$s" \
    --out "$R/13-$s-$e-$r.json" > "$R/13-$s-$e-$r.log" 2>&1
  echo "13 $e $s $r exit=$? $(date -u +%H:%M:%S)"
}

for s in delivery driverFile bookingDetail bookingForm balances driverApply driverApplyForm; do
  run13 webkit owner "$s"
done
for s in driverOrders myJobs driverLog driverMine driverBooking driverPrices driverEdit; do
  run13 webkit driver "$s"
done
for s in deliveryAdmin drivers adminDriverRequests adminDriverReview adminDriverRecord adminSuspend adminBooking adminSignals adminDocs; do
  run13 webkit reviewer "$s"
done

for e in chromium webkit; do
  for r in owner driver reviewer; do
    echo "=== touch $e $r $(date -u +%H:%M:%S) ==="
    .venv/bin/python ds/sim/tools/touch_audit.py $e --only $r > "$R/touch-$e-$r.log" 2>&1
    echo "touch $e $r exit=$? $(date -u +%H:%M:%S)"
  done
done

echo "=== ALL DONE $(date -u +%H:%M:%S) ==="
