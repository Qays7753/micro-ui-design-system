#!/bin/bash
# القرار 75 — جولة أداة 13 على كل الأدوار (الفحصان 48 و49 الجديدان)
cd /home/z/my-project
echo "=== start $(date -u +%H:%M:%S) ===" > logs/conf75-r13-rounds.log
uv run python ds/tools/design-standard-check.py --mode sim --roles owner driver reviewer supplier --engine both --out reports/ds-standard/conf75-13-allroles.json > logs/conf75-13-allroles.log 2>&1
echo "allroles exit=$? ($(date -u +%H:%M:%S))" >> logs/conf75-r13-rounds.log
echo "ALL-DONE" >> logs/conf75-r13-rounds.log
