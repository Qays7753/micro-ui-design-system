#!/usr/bin/env bash
# scripts-local/run-s4-postpush-rounds.sh — جولات S4 بعد الرفع (الوكيل الأول):
# 1) جولة «اسأل» (أداة المعيار، شاشة ask وحدها) على كروميوم ثم ويبكِت
# 2) جولة ds-states كاملة على ويبكِت (بند 113)
# تشغيل متسلسل فقط — لا عمل متوازٍ. السجل داخل المستودع.
set -uo pipefail
cd /home/z/my-project

echo "== START $(date -u +%FT%TZ)"
echo "== [1/3] ask round — chromium"
uv run python ds/tools/design-standard-check.py --mode sim --screens ask \
  --engine chromium --out reports/ds-standard/sim-ask-13-chromium.json \
  > logs/sim-ask-13-chromium.log 2>&1
echo "[1/3] chromium exit: $?  $(date -u +%FT%TZ)"

echo "== [2/3] ask round — webkit"
uv run python ds/tools/design-standard-check.py --mode sim --screens ask \
  --engine webkit --out reports/ds-standard/sim-ask-13-webkit.json \
  > logs/sim-ask-13-webkit.log 2>&1
echo "[2/3] webkit exit: $?  $(date -u +%FT%TZ)"

echo "== [3/3] ds-states full — webkit (item 113)"
uv run python tools/ds-gates/ds-states.py --engine webkit \
  --out reports/ds-standard/ds-states-s4-webkit.json \
  > logs/ds-states-s4-webkit.log 2>&1
echo "[3/3] ds-states webkit exit: $?  $(date -u +%FT%TZ)"

echo "== ALL DONE $(date -u +%FT%TZ)"
