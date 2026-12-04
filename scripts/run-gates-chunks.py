#!/usr/bin/env python3
"""run-gates-chunks.py — run the ds gates in resumable foreground chunks.

The sandbox kills background processes between tool calls, so this runs in
the foreground and stops before a hard wall-clock budget (default 500s),
recording per-unit results into /tmp/gates-progress.jsonl. Browser gates
run once per engine (chromium, webkit) — each (gate, engine) is its own
resumable unit; static gates are single units. Re-invoking resumes at the
first unit with no recorded result yet.

Usage: uv run python scripts/run-gates-chunks.py [budget_seconds]
"""
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GATES_DIR = ROOT / 'tools' / 'ds-gates'
PROGRESS = Path('/tmp/gates-progress.jsonl')

GATES = [
    'ds-raw-values', 'ds-banned', 'ds-structure', 'ds-props', 'ds-imports',
    'ds-dup', 'ds-copy', 'ds-browsers', 'ds-consumer', 'ds-lowend',
    'ds-standalone-mode', 'ds-lab-fresh', 'ds-measure', 'ds-a11y',
    'ds-states', 'ds-motion', 'ds-hidden-amounts', 'ds-lab-live',
    'ds-font-shift', 'ds-tabular', 'ds-money', 'ds-compose', 'ds-registry',
    'ds-bidi', 'ds-small-screen', 'ds-signal', 'ds-layout',
]

BROWSER_GATES = {
    'ds-standalone-mode', 'ds-measure', 'ds-a11y', 'ds-states', 'ds-motion',
    'ds-hidden-amounts', 'ds-lab-live', 'ds-font-shift', 'ds-tabular', 'ds-bidi',
    'ds-small-screen', 'ds-signal', 'ds-layout', 'ds-compose', 'ds-registry',
    'ds-money', 'ds-consumer',
}


def done() -> set:
    if not PROGRESS.exists():
        return set()
    return {json.loads(ln)['unit'] for ln in PROGRESS.read_text().splitlines()
            if ln.strip()}


def main() -> None:
    budget = float(sys.argv[1]) if len(sys.argv) > 1 else 500.0
    start = time.time()
    already = done()
    for name in GATES:
        units = ([(name, 'chromium'), (name, 'webkit')]
                 if name in BROWSER_GATES else [(name, None)])
        for gate, engine in units:
            unit = f'{gate}/{engine}' if engine else gate
            if unit in already:
                continue
            if time.time() - start > budget:
                print(f'[chunk] budget reached — {len(already)} units done, '
                      f'next: {unit}', flush=True)
                return
            cmd = [sys.executable, str(GATES_DIR / f'{gate}.py')]
            if engine:
                cmd += ['--engine', engine]
            t0 = time.time()
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True,
                               timeout=550)
            tail = (r.stdout or '').strip().splitlines()
            tail = tail[-1].strip() if tail else ''
            with PROGRESS.open('a') as fh:
                fh.write(json.dumps({
                    'unit': unit, 'exit': r.returncode, 'tail': tail,
                    'seconds': round(time.time() - t0, 1),
                }) + '\n')
            print(f'{unit}: {"OK" if r.returncode == 0 else "FAIL"} '
                  f'({round(time.time() - t0, 1)}s) | {tail}', flush=True)
            if r.returncode != 0:
                print((r.stdout or '')[-2000:], flush=True)
                print((r.stderr or '')[-800:], flush=True)
                raise SystemExit(f'unit {unit} failed — fix before continuing')
    print(f'[chunk] ALL UNITS DONE', flush=True)


if __name__ == '__main__':
    main()
