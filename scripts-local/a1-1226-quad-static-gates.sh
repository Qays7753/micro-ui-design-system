#!/bin/bash
# Run static ds-gates and log results (same convention as previous session)
cd /home/z/my-project
OUT=logs/gates-a1-1226/static-gates-quad.log
: > "$OUT"
for g in ds-structure ds-props ds-raw-values ds-copy ds-registry ds-banned ds-imports ds-dup ds-browsers ds-lowend; do
  echo "== $g" >> "$OUT"
  uv run python "tools/ds-gates/$g.py" >> "$OUT" 2>&1
  echo "rc=$? for $g"
done
echo "=== summary:" >> "$OUT"
grep -E "^(==|PASS|FAIL|total)" "$OUT" | grep -E "FAIL|^==" 
