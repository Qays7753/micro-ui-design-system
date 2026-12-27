#!/bin/bash
# جولات القرار 79 المتبقية للوكيل الثاني — أداة 13 وtouch للمالك والمراجع وسائق webkit
cd /home/z/my-project/ds
mkdir -p /tmp/conf79-gates
run13 () {
  local eng=$1; local role=$2
  uv run python tools/design-standard-check.py --mode sim --engine "$eng" --roles "$role" > "/tmp/conf79-gates/tool13-$role-$eng.log" 2>&1
  echo "tool13 $role $eng exit=$?" >> /tmp/conf79-gates/status.txt
}
runTouch () {
  local eng=$1; local role=$2
  (cd sim && uv run python tools/touch_audit.py "$eng" --only "$role") > "/tmp/conf79-gates/touch-$role-$eng.log" 2>&1
  echo "touch $role $eng exit=$?" >> /tmp/conf79-gates/status.txt
}
: > /tmp/conf79-gates/status.txt
run13 chromium owner
run13 webkit owner
run13 chromium reviewer
run13 webkit reviewer
run13 webkit driver
runTouch chromium owner
runTouch webkit owner
runTouch chromium reviewer
runTouch webkit reviewer
echo "ALL DONE" >> /tmp/conf79-gates/status.txt
