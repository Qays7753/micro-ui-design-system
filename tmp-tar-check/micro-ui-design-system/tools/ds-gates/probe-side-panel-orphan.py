#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار جولة التصليح — SidePanel: خروج اللوحة لا ييتم أبدًا (عيب ds-states).

DIAGNOSIS-PHONE (جولة التصليح، بوابة ds-states): اللوحة الحية علقت أحيانًا
في `--closing` — هدف الخروج الداخلي مكتوب (`translateX(100%)`، ستار 0)
والمصفوفة المحسوبة استقرت، لكن التسوية لم تُطلق قط: مستمع transitionend
والمؤقت الاحتياطي المتطابق مع المدة كلاهما يُسلّحان داخل مرتجع
requestAnimationFrame واحد لا يجري تحت حمل المسح — واللوحة تبقى في
الشاشة وكل مسارات الإغلاق تعطل بحكم التصميم في حالة --closing.

الإصلاح: سقف خام متزامن يُسلّح خارج مرتجع الإطار (يقرأ رمز حركة الخروج
كما تقرأ نافذة الهدوء #16 رمزها)، ومرتجع الإطار يستبدله بالتسوية
الدقيقة متى جري.

المسبار يثبت العقد حيًّا على المحركين على اللوحة الحية (ليست عيّنة
المسرح): فتح حقيقي من بلاطة الحساب، ثم إغلاق من الستار (بعد نافذة
الهدوء)، ومن Escape، ومن الستار الفوري داخل نافذة الهدوء (يجب ألا
يغلق — عقد #16 ثم Escape يغلق)، ودورات متسارعة — وكل خروج يغادر الـDOM
داخل حد أقصى، ولا يبقى جذر بعد ذلك.
"""
import argparse
import json
import os
import sys
import time
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    if here.parent.name == 'ds-gates':
        return here.parents[2]
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [Path.cwd(), *Path.cwd().parents]:
        if (cand / 'tools' / 'ds-gates' / 'common.py').is_file():
            return cand
    raise SystemExit('probe-side-panel-orphan: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

STATE_JS = """
() => {
  const live = Array.from(document.querySelectorAll('.mds-side-panel'))
    .find((r) => r.closest('.lab-sheet-stage') === null);
  if (!live) return { present: false };
  return {
    present: true,
    classes: live.getAttribute('class'),
    closing: live.classList.contains('mds-side-panel--closing'),
  };
}
"""

ENTRY_SEL = '[data-ds-check="side-panel-entry"]'
BOUND_MS = 1500


def wait_gone(page, bound_ms=BOUND_MS):
    """Poll until the live panel leaves the DOM; return elapsed ms or None."""
    start = time.monotonic()
    while (time.monotonic() - start) * 1000 < bound_ms:
        if not page.evaluate(STATE_JS)['present']:
            return round((time.monotonic() - start) * 1000)
        page.wait_for_timeout(50)
    return None


def wait_present(page, timeout=3000):
    start = time.monotonic()
    while (time.monotonic() - start) * 1000 < timeout:
        st = page.evaluate(STATE_JS)
        if st['present'] and '--open' in (st['classes'] or ''):
            return True
        page.wait_for_timeout(50)
    return False


def tap_entry(page):
    box = page.query_selector(ENTRY_SEL).bounding_box()
    x = box['x'] + box['width'] / 2
    y = box['y'] + box['height'] / 2
    page.evaluate("(p) => { const b = document.querySelector('%s'); b.scrollIntoView({ block: 'center' }); }" % ENTRY_SEL)
    page.wait_for_timeout(150)
    box = page.query_selector(ENTRY_SEL).bounding_box()
    x = box['x'] + box['width'] / 2
    y = box['y'] + box['height'] / 2
    page.mouse.move(x, y)
    page.mouse.down()
    page.wait_for_timeout(90)
    page.mouse.up()
    page.wait_for_timeout(120)


def tap_scrim(page):
    # the scrim strip: the panel hugs the start edge (right in RTL), the
    # strip on the far side is pure scrim
    page.mouse.move(10, 300)
    page.mouse.down()
    page.wait_for_timeout(60)
    page.mouse.up()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()
    phase = args.phase

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector(ENTRY_SEL, state='attached', timeout=15000)
                page.wait_for_timeout(400)
                per_engine = {}
                # A. open → past the quiet window → scrim tap → unmount
                tap_entry(page)
                if not wait_present(page):
                    problems.append(f'{engine}/A: the panel did not open')
                else:
                    page.wait_for_timeout(600)
                    tap_scrim(page)
                    elapsed = wait_gone(page)
                    per_engine['scrimClose'] = elapsed
                    if elapsed is None:
                        problems.append(f'{engine}/A: the scrim close left the panel on screen (>{BOUND_MS}ms)')
                # B. open → Escape → unmount
                tap_entry(page)
                if not wait_present(page):
                    problems.append(f'{engine}/B: the panel did not open')
                else:
                    page.keyboard.press('Escape')
                    elapsed = wait_gone(page)
                    per_engine['escapeClose'] = elapsed
                    if elapsed is None:
                        problems.append(f'{engine}/B: the Escape close left the panel on screen (>{BOUND_MS}ms)')
                # C. the quiet window (#16): the IMMEDIATE scrim tap must NOT
                #    close; the Escape after it must
                tap_entry(page)
                if not wait_present(page):
                    problems.append(f'{engine}/C: the panel did not open')
                else:
                    tap_scrim(page)
                    page.wait_for_timeout(250)
                    still = page.evaluate(STATE_JS)
                    per_engine['quietWindowHolds'] = bool(still['present'] and not still['closing'])
                    if phase == 'after' and not per_engine['quietWindowHolds']:
                        problems.append(f'{engine}/C: the newborn quiet window let the immediate scrim tap through (#16 broke)')
                    page.keyboard.press('Escape')
                    elapsed = wait_gone(page)
                    per_engine['escapeAfterQuiet'] = elapsed
                    if elapsed is None:
                        problems.append(f'{engine}/C: the Escape close left the panel on screen')
                # D. rapid cycles: open + close back-to-back ×4
                cycles = []
                for _ in range(4):
                    tap_entry(page)
                    if not wait_present(page, 2500):
                        cycles.append(None)
                        break
                    page.keyboard.press('Escape')
                    cycles.append(wait_gone(page))
                per_engine['rapidCycles'] = cycles
                if phase == 'after' and any(e is None for e in cycles):
                    problems.append(f'{engine}/D: a rapid cycle left the panel on screen ({cycles})')
                results[engine] = per_engine
                page.close()
    finally:
        server.stop()

    results['problems'] = problems
    out = ROOT / 'reports' / 'ds-repair-1' / f'side-panel-orphan-{phase}.json'
    results['out'] = str(out)
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-side-panel-orphan/{phase}] wrote {out}')
    for engine, per in results.items():
        if engine in ('problems', 'out'):
            continue
        print(f"  {engine}: scrim={per.get('scrimClose')}ms escape={per.get('escapeClose')}ms "
              f"quietHolds={per.get('quietWindowHolds')} escapeAfterQuiet={per.get('escapeAfterQuiet')}ms cycles={per.get('rapidCycles')}")
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print(f'[probe-side-panel-orphan/{phase}] the contract holds: every exit settles, the panel never orphans')


if __name__ == '__main__':
    main()
