#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""جولة التصليح — عدّاء البوابات المتأثرة على المحركين.

ي Heartsكل بوابة من بوابات ds المتأثرة بجولة التصليح (7د، #39، #40، #41)
على المحركين — البوابات تدير المحركين بنفسها (browser_session) — ويسجل
مخرج كل بوابة إلى reports/ds-repair-1/logs/<gate>.log مع سطر نتيجة في
results.jsonl. بلا مسافات نهاية سطر (#32: كاتب السجلات نظيف).
"""
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GATES = [
    'ds-standalone-mode',
    'ds-lab-fresh',
    'ds-measure',
    'ds-a11y',
    'ds-states',
    'ds-motion',
    'ds-hidden-amounts',
    'ds-lab-live',
    'ds-lab-open',
    'ds-font-shift',
    'ds-tabular',
    'ds-money',
    'ds-bidi',
    'ds-small-screen',
    'ds-signal',
    'ds-layout',
    'ds-registry',
    'ds-compose',
]
LOGS = ROOT / 'reports' / 'ds-repair-1' / 'logs'
LOGS.mkdir(parents=True, exist_ok=True)
RESULTS = LOGS / 'results.jsonl'


def main():
    for name in GATES:
        log_path = LOGS / f'{name}.log'
        started = time.time()
        print(f'[repair-gates] {name} ...', flush=True)
        with log_path.open('w', encoding='utf-8') as log:
            proc = subprocess.run(
                [sys.executable, str(ROOT / 'tools' / 'ds-gates' / f'{name}.py')],
                cwd=ROOT, stdout=log, stderr=subprocess.STDOUT,
            )
        seconds = round(time.time() - started)
        verdict = 'PASS' if proc.returncode == 0 else 'FAIL'
        line = json.dumps(
            {'gate': name, 'verdict': verdict, 'seconds': seconds, 'exit': proc.returncode},
            ensure_ascii=False,
        )
        with RESULTS.open('a', encoding='utf-8') as rf:
            rf.write(line + '\n')
        print(f'[repair-gates] {name}: {verdict} ({seconds}s)', flush=True)
        if verdict == 'FAIL':
            tail = log_path.read_text(encoding='utf-8').strip().splitlines()[-6:]
            for t in tail:
                print('    ' + t, flush=True)
    print('[repair-gates] done', flush=True)


if __name__ == '__main__':
    main()
