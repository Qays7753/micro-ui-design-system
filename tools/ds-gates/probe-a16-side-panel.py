#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار أ16 — لوحة الحساب الجانبية في المختبر، على المحركين.

The أ16 evidence probe (ACCOUNT-PANEL-1.0 §ج + ب1/ب2/ب3/ب8,
PLAN-DELIVERY unit أ16): the lab's LIVE side panel, driven end-to-end on
BOTH engines — the entry opens it, the probe measures the real fixed
overlay's geometry, and every one of the FIVE close ways actually closes
it (with the exit completed and the panel gone from the DOM).

What it records per engine, at 360 and 430 viewports (and 200% font):
  - Width formula (ب2): the panel = viewport − size.side-panel-gap
    (304 at 360), capped at size.side-panel-max-width (360 at 430 — the
    formula stops growing); the visible scrim strip (56) stays wider than
    size.touch-min (48) at BOTH widths.
  - Geometry (ب2): full viewport height; flush to the inline-START edge
    (RTL: the right); radius.xl on the content-facing (inline-END) corner
    pair and 0 on the edge pair; layers: the panel layer.sheet(40) over
    the scrim layer.scrim(30).
  - Focus (ب3, ح05 ق2): after the entrance's transitionend the title
    (labelledBy) is the active element — and the background outside the
    panel went inert (ق2).
  - The FIVE close ways (ب3): the scrim press, the header's own close
    button, the drag past the dismissal ratio, Escape, and Android back
    (the documented history pattern — the live demo pushes an entry at
    open; going back fires popstate and the panel exits).
  - Font 200% (ب8): the panel's width does NOT grow (the formula rides
    the viewport, not the rem) while the entry's texts wrap.
"""
import json
import os
import sys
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
    raise SystemExit('probe-a16-side-panel: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

OUT_DIR = ROOT / 'reports' / 'ds-delivery-1'
RESULTS = {}


LIVE_SEL = '[aria-labelledby="account-panel-title-live"]'
ENTRY_SEL = '[data-ds-check="side-panel-entry"]'


def wait_gone(page, timeout=4500):
    try:
        page.wait_for_function(
            "() => !document.querySelector('[aria-labelledby=account-panel-title-live]')",
            timeout=timeout,
        )
        return True
    except Exception:
        return False


def live_present(page):
    return page.evaluate(
        "() => Boolean(document.querySelector('[aria-labelledby=account-panel-title-live]'))"
    )


def open_live(page):
    if live_present(page):
        return
    page.click(ENTRY_SEL)
    # the entrance plays (motion.emphasized); focus lands on the title
    # AFTER its transitionend (ح05 ق2) — poll for both.
    try:
        page.wait_for_function(
            "() => { const r = document.querySelector('[aria-labelledby=account-panel-title-live]');"
            " return !!r && r.classList.contains('mds-side-panel--open')"
            " && document.activeElement && document.activeElement.id === 'account-panel-title-live'; }",
            timeout=5000,
        )
    except Exception:
        pass
    # past motion.sheet-open-settle (the newborn settle window gates the
    # scrim's own pair right after the open)
    page.wait_for_timeout(450)


MEASURE_JS = """
() => {
  const root = document.querySelector('[aria-labelledby=account-panel-title-live]');
  const panel = root ? root.querySelector('.mds-side-panel-panel') : null;
  const scrim = root ? root.querySelector('.mds-side-panel-scrim') : null;
  if (!root || !panel || !scrim) return null;
  const r = panel.getBoundingClientRect();
  const cs = getComputedStyle(panel);
  const scrimCS = getComputedStyle(scrim);
  const strip = innerWidth - r.width;
  return {
    viewport: { w: innerWidth, h: innerHeight },
    panel: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
             right: Math.round((innerWidth - r.right) * 10) / 10, left: Math.round(r.left * 10) / 10 },
    radii: { topRight: cs.borderTopRightRadius, topLeft: cs.borderTopLeftRadius,
             bottomRight: cs.borderBottomRightRadius, bottomLeft: cs.borderBottomLeftRadius },
    layers: { panelZ: cs.zIndex, scrimZ: scrimCS.zIndex, rootZ: getComputedStyle(root).zIndex },
    strip: Math.round(strip * 10) / 10,
    scrimOpacity: scrimCS.opacity,
    // ق2's walk by its own design: everything OUTSIDE the panel's
    // ancestor chain (the lab's top-level trees) goes inert while the
    // panel's own ancestors stay active — the count is the evidence the
    // walk ran; the restore is asserted after the closes below.
    inertOutside: document.querySelectorAll('[inert]').length,
    focus: { id: (document.activeElement && document.activeElement.id) || null,
             tag: document.activeElement ? document.activeElement.tagName.toLowerCase() : null },
    transition: cs.transitionDuration + ' ' + cs.transitionTimingFunction,
  };
}
"""


def run_page(page):
    page.goto(URL_HOLDER, wait_until='domcontentloaded', timeout=30000)
    page.wait_for_selector(ENTRY_SEL, state='attached', timeout=15000)
    page.wait_for_timeout(300)
    out = {}
    # ---- the entry (ب1): the touch height rides size.touch-min ----
    entry = page.evaluate(
        "() => { const el = document.querySelector('" + ENTRY_SEL + "');"
        ' return el ? el.getBoundingClientRect().height : null; }'
    )
    out['entryHeight'] = round(entry, 1) if entry else None
    # ---- open the live panel (a REAL press), wait for the entrance ----
    page.click(ENTRY_SEL)
    try:
        page.wait_for_function(
            "() => { const r = document.querySelector('[aria-labelledby=account-panel-title-live]');"
            " return !!r && r.classList.contains('mds-side-panel--open')"
            " && document.activeElement && document.activeElement.id === 'account-panel-title-live'; }",
            timeout=5000,
        )
        out['openedWithTitleFocused'] = True
    except Exception:
        out['openedWithTitleFocused'] = False
    out['overlay'] = page.evaluate(MEASURE_JS)
    page.wait_for_timeout(450)

    # ---- the five close ways, each on a freshly opened panel ----
    ways = {}
    # 1) the scrim press — a REAL tap on the visible strip (the closing
    #    press the gap token guarantees).
    open_live(page)
    page.mouse.click(8, 390)
    ways['scrim'] = wait_gone(page)
    # 2) the header's own close button (the app's composition).
    open_live(page)
    try:
        page.click(LIVE_SEL + ' .mds-icon-button')
        ways['button'] = wait_gone(page)
    except Exception:
        ways['button'] = False
    # 3) the drag — a REAL pointer ride toward the start edge, past the
    #    dismissal ratio (0.3 of the width).
    open_live(page)
    try:
        w = page.evaluate(
            "() => { const p = document.querySelector('[aria-labelledby=account-panel-title-live] .mds-side-panel-panel');"
            ' return p ? p.getBoundingClientRect().width : 0; }'
        )
        cx = page.evaluate(
            "() => { const p = document.querySelector('[aria-labelledby=account-panel-title-live] .mds-side-panel-panel');"
            ' return p ? p.getBoundingClientRect().left + p.getBoundingClientRect().width / 2 : 0; }'
        )
        page.mouse.move(cx, 300)
        page.mouse.down()
        for dx in (12, 48, 100, w * 0.55 if w else 150, (w * 0.8) if w else 200):
            page.mouse.move(cx + dx, 300)
            page.wait_for_timeout(30)
        page.mouse.up()
        ways['drag'] = wait_gone(page)
    except Exception:
        ways['drag'] = False
    # 4) Escape — the keyboard path.
    open_live(page)
    page.keyboard.press('Escape')
    ways['escape'] = wait_gone(page)
    # 5) Android back — the documented history pattern (the open pushed
    #    an entry; popstate closes the panel).
    open_live(page)
    try:
        page.go_back()
        ways['androidBack'] = wait_gone(page)
    except Exception:
        ways['androidBack'] = False
    out['closeWays'] = ways

    # ---- the walk restores: after every close, nothing stays inert ----
    out['inertRestored'] = page.evaluate("() => document.querySelectorAll('[inert]').length") == 0

    # ---- the static specimen: the capped panel + the gap strip ----
    out['specimen'] = page.evaluate(
        """() => {
          const panel = document.querySelector('.lab-side-panel-stage .mds-side-panel-panel');
          const strip = document.querySelector('[data-ds-check="side-panel-gap"]');
          const p = panel ? panel.getBoundingClientRect() : null;
          const s = strip ? strip.getBoundingClientRect() : null;
          return { panelW: p ? Math.round(p.width * 10) / 10 : null,
                   stripW: s ? Math.round(s.width * 10) / 10 : null };
        }"""
    )
    return out


URL_HOLDER = None


def main():
    global URL_HOLDER
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    URL_HOLDER = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                per_engine = {}
                # 360 first (the DEFAULT_CONTEXT phone), then 430 (the
                # cap engages: 430 − 56 = 374 > 360), each at 100%.
                for width in (360, 430):
                    page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                    per_engine[f'{width}-100'] = run_page(page)
                    page.close()
                # 200% font at 360: the panel's width must NOT grow.
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(URL_HOLDER, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector(ENTRY_SEL, state='attached', timeout=15000)
                page.evaluate(
                    "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                    ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                )
                page.wait_for_timeout(400)
                # open the LIVE panel with a real press, wait for the focus
                page.click(ENTRY_SEL)
                try:
                    page.wait_for_function(
                        "() => { const r = document.querySelector('[aria-labelledby=account-panel-title-live]');"
                        " return !!r && r.classList.contains('mds-side-panel--open')"
                        " && document.activeElement && document.activeElement.id === 'account-panel-title-live'; }",
                        timeout=5000,
                    )
                except Exception:
                    pass
                data = page.evaluate(MEASURE_JS)
                per_engine['360-200'] = {
                    'overlay': data,
                    'widthUnchanged': bool(data and abs(data['panel']['w'] - 304) < 1),
                }
                page.close()
                RESULTS[engine] = per_engine
    finally:
        server.stop()

    # ---- the verdicts (the probe's own assertions, recorded in the JSON) ----
    problems = []
    for engine, per in RESULTS.items():
        for key, run in per.items():
            if 'openedWithTitleFocused' in run and not run['openedWithTitleFocused']:
                problems.append(f'{engine}/{key}: the panel did not open with the title focused')
            o = run.get('overlay')
        for width, want in ((360, 304), (430, 360)):
            run = per.get(f'{width}-100') or {}
            o = run.get('overlay')
            if not o:
                problems.append(f'{engine}/{width}: no overlay data')
                continue
            if abs(o['panel']['w'] - want) > 1:
                problems.append(f"{engine}/{width}: panel width {o['panel']['w']} != {want}")
            if abs(o['panel']['h'] - o['viewport']['h']) > 1:
                problems.append(f"{engine}/{width}: panel height {o['panel']['h']} != viewport {o['viewport']['h']}")
            if o['panel']['right'] > 1:
                problems.append(f"{engine}/{width}: the panel is not flush to the start edge ({o['panel']})")
            if o['strip'] < 48:
                problems.append(f"{engine}/{width}: the scrim strip {o['strip']} < size.touch-min")
            # RTL: the panel rides the inline-START (right) edge, so the
            # content-facing pair is the inline-END = LEFT corners —
            # radius.xl there, flat at the edge pair.
            if o['radii']['topLeft'] != '24px' or o['radii']['bottomLeft'] != '24px':
                problems.append(f"{engine}/{width}: the content-facing (inline-end) corners are not radius.xl ({o['radii']})")
            if o['radii']['topRight'] != '0px' or o['radii']['bottomRight'] != '0px':
                problems.append(f"{engine}/{width}: the edge pair is not flat ({o['radii']})")
            if o['layers']['panelZ'] != '40' or o['layers']['scrimZ'] != '30':
                problems.append(f"{engine}/{width}: layers {o['layers']} != sheet(40)/scrim(30)")
            if o['inertOutside'] < 1:
                problems.append(f'{engine}/{width}: the ق2 walk inerted nothing outside the panel chain')
            for way, ok in (run.get('closeWays') or {}).items():
                if not ok:
                    problems.append(f'{engine}/{width}: the {way} close way failed')
            if not run.get('inertRestored', True):
                problems.append(f'{engine}/{width}: the inert walk did not restore after the closes')
            sp = run.get('specimen') or {}
            if sp and (abs(sp['panelW'] - 360) > 1 or abs(sp['stripW'] - 56) > 1):
                problems.append(f"{engine}/{width}: the specimen {sp} != cap 360 + gap 56")
        run = per.get('360-200') or {}
        if not run.get('widthUnchanged'):
            problems.append(f"{engine}/360-200: the panel width grew with the font ({(run.get('overlay') or {}).get('panel', {}).get('w')})")

    RESULTS['_problems'] = problems
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out_path = OUT_DIR / 'a16-side-panel.json'
    out_path.write_text(json.dumps(RESULTS, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-a16] wrote {out_path}')
    if problems:
        for p in problems:
            print('PROBLEM', p)
        raise SystemExit(1)
    print('[probe-a16] all measurements hold on both engines')


if __name__ == '__main__':
    main()
