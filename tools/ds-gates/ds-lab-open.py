#!/usr/bin/env python3
"""ds-lab-open: every lab page (view) must OPEN with zero page errors.

The white-lab regression (a garden using an undefined counter) passed every
unit test and every press gate — the page threw at mount. This gate opens
BOTH views on BOTH engines, walks EVERY catalog section anchor, and fails on
the first page error (or a blank content area: the mount died before it
painted). Resource-load failures for EXTERNAL images (the lab's picsum
photos — a no-network sandbox's WebKit) are not page errors and are ignored,
exactly like a user on a plane still gets a working lab.
"""
import sys
from pathlib import Path

from common import Gate, gate_main, browser_session, DEFAULT_CONTEXT, LocalServer

# The repo root (two levels up from this file) — the lab preview path is
# resolved from it, not the CWD, so the gate runs from anywhere.
ROOT = Path(__file__).resolve().parents[2]


def run(gate: Gate, target, args):  # noqa: ARG001
    problems_by_engine = {}
    srv = LocalServer(ROOT / 'previews/ds-lab')
    base = srv.start()
    try:
        for eng in ('chromium', 'webkit'):
            if args.engine != 'both' and eng != args.engine:
                continue
            problems: list[str] = []
            with browser_session(eng) as session:
                ctx = dict(DEFAULT_CONTEXT)
                ctx['viewport'] = {'width': 360, 'height': 900}
                pg = session.page(**ctx)
                errs: list[str] = []
                pg.on('pageerror', lambda e: errs.append(str(e)[:160]))

                def on_console(m):
                    # A console error that is a FAILED EXTERNAL RESOURCE (a
                    # no-network sandbox vs picsum) is not a code error:
                    # match only JS exception text, not resource-load lines.
                    if m.type == 'error' and 'Failed to load resource' not in m.text:
                        errs.append(m.text[:160])

                pg.on('console', on_console)
                for view in ('compose', 'catalog'):
                    pg.goto(base + f'/standalone.html?view={view}', wait_until='load')
                    pg.wait_for_timeout(1500)
                    if errs:
                        problems.append(f'{view}: {errs[0]}')
                        continue
                    length = pg.evaluate(
                        "() => (document.querySelector('.lab-main, .lab-compose, .lab-page')?.textContent || '').length")
                    # compose is ONE phone screen (a few hundred chars);
                    # catalog is the long scroll. A dead mount is ~0.
                    floor = 200 if view == 'compose' else 1000
                    if length < floor:
                        problems.append(f'{view}: the content area is nearly empty ({length} chars) — the mount died')
                if not problems:
                    # walk EVERY catalog section: a section-level throw can
                    # kill only its subtree (React keeps the tree up), so the
                    # length check above alone would miss it.
                    pg.goto(base + '/standalone.html?view=catalog', wait_until='load')
                    pg.wait_for_timeout(1200)
                    sections = pg.evaluate(
                        "() => Array.from(document.querySelectorAll('section[id]')).map(s => s.id)")
                    for sec_id in sections:
                        pg.evaluate("(id) => document.getElementById(id)?.scrollIntoView()", sec_id)
                        pg.wait_for_timeout(90)
                        size = pg.evaluate(
                            # a healthy section PAINTS: it has height and
                            # children. Icon-only and count-up sections
                            # carry little text at open, so height + child
                            # count is the honest paint signal.
                            "(id) => { const s = document.getElementById(id);"
                            " if (!s) return -1;"
                            " return Math.floor(s.getBoundingClientRect().height)"
                            "   + s.querySelectorAll('*').length; }", sec_id)
                        if size == -1:
                            problems.append(f'section #{sec_id} vanished from the DOM')
                        elif size < 30:
                            problems.append(f'section #{sec_id} is empty ({size} paint units)')
                        if errs:
                            problems.append(f'at #{sec_id}: {errs[0]}')
                            break
                pg.close()
            problems_by_engine[eng] = problems
    finally:
        srv.stop()
    for eng, problems in problems_by_engine.items():
        if problems:
            gate.fail(f'ds-lab-open/{eng}', problems[0])
        else:
            gate.ok(f'ds-lab-open/{eng}', 'both views opened clean, every section painted')


if __name__ == '__main__':
    raise SystemExit(gate_main('ds-lab-open', run))
