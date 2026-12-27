#!/usr/bin/env python3
"""For each candidate-stale file: do lines ADDED locally (vs 55e9add4) all exist in origin/main?"""
import subprocess

BASE = "55e9add4"
ORIGIN = "origin/main"
FILES = [
    "docs/plans/design-system-batch2/DIAGNOSIS-PHONE.md",
    "ds/sim/src/data/index.ts",
    "ds/sim/src/motion/saveButton.tsx",
    "ds/sim/src/screens/ScreenRouter.tsx",
    "ds/sim/src/screens/Sheets.tsx",
    "ds/sim/src/screens/map.ts",
    "ds/sim/src/sim.css",
    "ds/sim/src/state/initial.ts",
    "ds/sim/src/state/reducer.ts",
    "ds/sim/src/state/types.ts",
    "ds/sim/src/texts.ts",
]

def show(rev, path):
    return subprocess.run(["git", "show", f"{rev}:{path}"], capture_output=True, text=True).stdout.splitlines()

for f in FILES:
    try:
        base_lines = show(BASE, f)
    except Exception:
        base_lines = []
    with open(f, encoding="utf-8") as fh:
        local_lines = fh.read().splitlines()
    origin_set = set(show(ORIGIN, f))
    base_set = set(base_lines)
    added = [l for l in local_lines if l not in base_set and l.strip()]
    missing = [l for l in added if l not in origin_set]
    print(f"{f}: added-vs-base={len(added)} missing-on-origin={len(missing)}")
    for l in missing[:8]:
        print(f"   MISSING: {l[:110]}")
