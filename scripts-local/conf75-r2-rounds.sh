#!/bin/bash
# القرار 75 جولة التصحيح — أداة 13 على كل الأدوار بالمحركين (بعد إصلاحات 22f8a26a)
cd /home/z/my-project
echo "=== start $(date -u +%H:%M:%S) ===" > logs/conf75-r2-allroles.log
uv run python ds/tools/design-standard-check.py --mode sim --roles owner driver supplier reviewer --engine both --out reports/ds-standard/conf75-r2-allroles.json >> logs/conf75-r2-allroles.log 2>&1
echo "exit=$? done=$(date -u +%H:%M:%S)" >> logs/conf75-r2-allroles.log
echo "ALL-DONE" >> logs/conf75-r2-allroles.log
