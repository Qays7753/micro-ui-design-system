#!/usr/bin/env bash
# Run all ds gates in parallel batches; print one line per gate.
cd "$(dirname "$0")/../.." || exit 1
export PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
GATES_STATIC="ds-banned ds-bidi ds-browsers ds-compose ds-consumer ds-dup ds-font-shift ds-hidden-amounts ds-imports ds-money ds-props ds-standalone-mode ds-structure ds-tabular ds-lab-fresh ds-lab-open"
GATES_BROWSER="ds-a11y ds-measure ds-small-screen ds-signal ds-lowend ds-standalone-mode"
run_one() {
  g=$1
  out=$(timeout 900 uv run python "tools/ds-gates/$g.py" 2>/dev/null | grep -E "^(PASS|FAIL|total)" | tail -20)
  rc=$?
  summary=$(echo "$out" | grep "^total" || echo "no-total")
  fails=$(echo "$out" | grep -c "^FAIL" || true)
  if echo "$out" | grep -q "^FAIL"; then
    echo "[$g] FAIL ($fails lines)"
    echo "$out" | grep "^FAIL" | head -6 | sed 's/^/    /'
  else
    echo "[$g] OK — $summary"
  fi
}
export -f run_one

echo "== batch 1 (static, parallel x8) =="
echo "$GATES_STATIC" | tr ' ' '\n' | xargs -P 8 -I{} bash -c 'run_one {}'

echo "== batch 2 (browser, parallel x3) =="
echo "$GATES_BROWSER" | tr ' ' '\n' | sort -u | xargs -P 3 -I{} bash -c 'run_one {}'
