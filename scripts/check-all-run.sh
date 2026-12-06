#!/usr/bin/env bash
# check-all runner (resumable): runs every ds-gates gate on both engines,
# appends one line per gate to the state file, skips gates already done.
# State file format: "gate<TAB>total-line" per completed gate.
set -u
cd /home/z/my-project/mb7
STATE=reports/delivery/check-all-state.tsv
LOG=reports/delivery/check-all-full.log
mkdir -p reports/delivery
touch "$STATE" "$LOG"

WB=~/.cache/ms-playwright/webkit-2359/minibrowser-wpe
export PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 LIBGL_ALWAYS_INDIRECT=0
export __EGL_VENDOR_LIBRARY_DIRS=$WB/sys/egl_vendor LIBGL_DRIVERS_PATH=$WB/sys/lib/dri

GATES="
ds-banned
ds-props
ds-copy
ds-raw-values
ds-imports
ds-dup
ds-money
ds-motion
ds-tabular
ds-standalone-mode
ds-structure
ds-registry
ds-compose
ds-signal
ds-small-screen
ds-measure
ds-layout
ds-a11y
ds-bidi
ds-font-shift
ds-browsers
ds-lowend
ds-consumer
ds-hidden-amounts
ds-states
ds-lab-fresh
ds-lab-open
ds-lab-live
"

for g in $GATES; do
  if grep -q "^${g}	" "$STATE"; then
    echo "[skip] $g (done: $(grep "^${g}	" "$STATE" | cut -f2))"
    continue
  fi
  echo "=== $g $(date +%H:%M:%S)" >> "$LOG"
  out=$(uv run python "tools/ds-gates/${g}.py" 2>&1 | grep -E "^total:" | tail -1)
  if [ -z "$out" ]; then
    out="NO-TOTAL (gate errored — see $LOG)"
    uv run python "tools/ds-gates/${g}.py" 2>&1 | grep -vE "^warning|Skipping" >> "$LOG"
  fi
  printf '%s\t%s\n' "$g" "$out" >> "$STATE"
  echo "[done] $g: $out"
done

echo "== SUMMARY ($(wc -l < "$STATE") gates):"
grep -v ", 0 failed" "$STATE" || echo "ALL GATES ZERO FAILURES"
