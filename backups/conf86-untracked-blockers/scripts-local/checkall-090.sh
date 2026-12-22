#!/bin/bash
# checkall-090.sh — الفحص الكامل قبل وسم ds-v0.9.0 (الجزء 4):
# check-all كاملة بلا --quick ولا تخطي — ds-states وds-motion على المحركين
# داخلها. الشرط: خضراء كلها.
set -u
cd /home/z/my-project

echo "=== check-all full $(date -u +%H:%M:%S) ==="
uv run python tools/check-all.py > logs/checkall-090.log 2>&1
echo "check-all exit=$?"
echo "=== CHECKALL 090 DONE $(date -u +%H:%M:%S) ==="
