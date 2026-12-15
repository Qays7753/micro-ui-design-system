#!/bin/bash
cd /home/z/my-project/micro-ui-design-system
.venv/bin/python ds/tools/design-standard-check.py --mode sim --engine chromium --roles reviewer --screens "adminDriverRecord,adminHoldings,adminDocs,adminDriverRequests" --out reports/ds-a14/sim-fix104-record-chromium.json > reports/ds-a14/sim-fix104-record-chromium.log 2>&1
echo "exit=$?"
