#!/bin/bash
# أداة 13 (design-standard-check --mode sim): السائق والمراجع × محركان — جولة CONFORMANCE-R2R3
cd /home/z/my-project
echo "=== start $(date -u +%H:%M:%S) ===" > logs/conf-r2-r13-rounds.log
uv run python ds/tools/design-standard-check.py --mode sim --roles driver --engine chromium --out reports/ds-standard/conf-r2-13-driver-chromium.json > logs/conf-r2-13-driver-chromium.log 2>&1
echo "driver chromium exit=$? ($(date -u +%H:%M:%S))" >> logs/conf-r2-r13-rounds.log
uv run python ds/tools/design-standard-check.py --mode sim --roles driver --engine webkit --out reports/ds-standard/conf-r2-13-driver-webkit.json > logs/conf-r2-13-driver-webkit.log 2>&1
echo "driver webkit exit=$? ($(date -u +%H:%M:%S))" >> logs/conf-r2-r13-rounds.log
uv run python ds/tools/design-standard-check.py --mode sim --roles reviewer --engine chromium --out reports/ds-standard/conf-r2-13-reviewer-chromium.json > logs/conf-r2-13-reviewer-chromium.log 2>&1
echo "reviewer chromium exit=$? ($(date -u +%H:%M:%S))" >> logs/conf-r2-r13-rounds.log
uv run python ds/tools/design-standard-check.py --mode sim --roles reviewer --engine webkit --out reports/ds-standard/conf-r2-13-reviewer-webkit.json > logs/conf-r2-13-reviewer-webkit.log 2>&1
echo "reviewer webkit exit=$? ($(date -u +%H:%M:%S))" >> logs/conf-r2-r13-rounds.log
echo "ALL-DONE" >> logs/conf-r2-r13-rounds.log
