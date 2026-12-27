#!/bin/bash
# Browser gates battery for the ChartQuad push
cd /home/z/my-project
OUT=logs/gates-a1-1226/browser-gates-quad.log
: > "$OUT"
for g in ds-standalone-mode ds-tabular ds-bidi ds-hidden-amounts ds-font-shift ds-compose ds-a11y ds-consumer ds-measure ds-lab-fresh; do
  echo "== $g" >> "$OUT"
  uv run python "tools/ds-gates/$g.py" >> "$OUT" 2>&1
  echo "rc=$? for $g"
done
