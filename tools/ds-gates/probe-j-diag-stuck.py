#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار تشخيص ج — «ورقة لا تُغلق»: من يفتحها ولماذا لا تُغلق.

The diagnosis probe for the ds-states violations (the user's ج.end
instruction: MEASURE — is it a component defect or gateway timing? never
weaken the gate). Walks the lab's interactive elements in the gate's own
DOM order, presses each, and whenever a new overlay appears runs the
gate's own isolation steps (scrim tap, then Escape) WITH TIMINGS; the
first overlay that stays open is reported with its full identity, the
press that opened it, and how long each close path actually took. Runs
on Chromium, prints a JSON to reports/ds-delivery-1/j-diag-stuck.json.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

LIST_JS = """
() => {
  const pathOf = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && parts.length < 6) {
      let sel = node.tagName.toLowerCase();
      if (node.id) sel += '#' + node.id;
      const sec = node.closest ? node.closest('section[id]') : null;
      if (sec && sec !== node) {
        parts.unshift(sec.id + ' ' + sel);
        break;
      }
      parts.unshift(sel);
      node = node.parentElement;
    }
    return parts.join(' > ');
  };
  return Array.from(document.querySelectorAll('button, [role="button"]'))
  .filter(el => el.offsetParent !== null)
  .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'))
  .map((el, i) => {
    el.setAttribute('data-ds-state-probe', i);
    const r = el.getBoundingClientRect();
    const sec = el.closest('section[id]');
    return {i, path: pathOf(el), tag: el.tagName.toLowerCase(),
            x: r.x + r.width / 2, y: r.y + r.height / 2,
            w: r.width, h: r.height,
            name: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40),
            sec: sec ? sec.id : ''};
  });
}
"""

OVERLAYS_JS = """
() => Array.from(document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"]'))
  .filter(el => el.closest('.lab-sheet-stage') === null && el.getClientRects().length > 0)
  .map(el => (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || ''))
"""

PRESS_JS = """
(el) => {
  const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', opts));
}
"""

ISOLATE_TIMED_JS = """
async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const vis = (el) => el.getClientRects().length > 0;
  const openOverlays = () => Array.from(document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"]'))
    .filter(el => el.closest('.lab-sheet-stage') === null && vis(el));
  const before = openOverlays().map(el => (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || ''));
  let scrimMs = null, escapeMs = null;
  // 1) the gate's scrim tap, timed
  const t0 = performance.now();
  for (const el of openOverlays()) {
    const r = el.getBoundingClientRect();
    const scrim = el.querySelector('.mds-sheet-scrim, .mds-side-panel-scrim') || el;
    const tap = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.left + 8, clientY: r.top + 8 };
    scrim.dispatchEvent(new PointerEvent('pointerdown', tap));
    scrim.dispatchEvent(new PointerEvent('pointerup', tap));
    scrim.dispatchEvent(new MouseEvent('click', tap));
  }
  await sleep(260);
  scrimMs = Math.round(performance.now() - t0);
  const afterScrim = openOverlays().map(el => (el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || ''));
  // 2) the gate's frozen Escape, timed
  if (openOverlays().length) {
    const frozen = [];
    for (const stage of document.querySelectorAll('.lab-sheet-stage')) {
      const freeze = (e) => { if (e.key === 'Escape') e.stopPropagation(); };
      stage.addEventListener('keydown', freeze, true);
      frozen.push([stage, freeze]);
    }
    const t1 = performance.now();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await sleep(220);
    escapeMs = Math.round(performance.now() - t1);
    for (const [stage, freeze] of frozen) stage.removeEventListener('keydown', freeze, true);
  }
  const stuck = openOverlays().map(el => {
    const cls = el.className || '';
    return {
      label: el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || '',
      cls: String(cls).slice(0, 80),
      role: el.getAttribute('role') || '',
      html: el.outerHTML.slice(0, 160),
      dataAttrs: Array.from(el.attributes).filter(a => a.name.startsWith('data-')).map(a => a.name + '=' + a.value.slice(0, 30)).join(' '),
    };
  });
  return {before, scrimMs, afterScrim, escapeMs, stuck,
          closed: stuck.length === 0};
}
"""


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    report = {'engine': 'chromium', 'culprit': None, 'walked': 0, 'steps': []}
    try:
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_selector('.mds-button', state='attached', timeout=15000)
            page.wait_for_timeout(400)
            els = page.evaluate(LIST_JS)
            report['total'] = len(els)
            for el in els:
                report['walked'] += 1
                before = page.evaluate(OVERLAYS_JS)
                node = page.evaluate("""(i) => document.querySelector(`[data-ds-state-probe="${i}"]`)""", el['i'])
                if node is None:
                    # remount fallback: same readable name, same section
                    node = page.evaluate(
                        """(args) => {
                          const sec = document.getElementById(args.sec);
                          if (!sec) return null;
                          const cands = Array.from(sec.querySelectorAll(args.tag || 'button'));
                          return cands.find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.name) || null;
                        }""",
                        {'sec': el['sec'], 'tag': el['tag'], 'name': el['name'][:32]},
                    )
                if node is None:
                    continue
                try:
                    page.evaluate(PRESS_JS, node)
                except Exception as exc:  # pragma: no cover - diagnostic
                    report['steps'].append({'i': el['i'], 'name': el['name'], 'pressError': repr(exc)})
                    continue
                page.wait_for_timeout(40)
                after = page.evaluate(OVERLAYS_JS)
                new_overlays = [o for o in after if o not in before]
                if new_overlays:
                    iso = page.evaluate(ISOLATE_TIMED_JS)
                    if not iso['closed']:
                        report['culprit'] = {
                            'openedBy': el,
                            'isolation': iso,
                        }
                        break
                    page.wait_for_timeout(150)
                # close any sheets the gate would close (already isolated above)
            page.close()
    finally:
        server.stop()
    out = ROOT / 'reports' / 'ds-delivery-1' / 'j-diag-stuck.json'
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('[j-diag] wrote', out)
    if report['culprit']:
        print('CULPRIT opened by:', json.dumps(report['culprit']['openedBy'], ensure_ascii=False))
        print('isolation:', json.dumps(report['culprit']['isolation'], ensure_ascii=False)[:800])
    else:
        print('[j-diag] no stuck overlay found in', report['walked'], 'elements')


if __name__ == '__main__':
    main()
