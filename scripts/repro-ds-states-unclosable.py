#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص عيب ds-states: أول «ورقة لا تُغلق» بتسلسل البوابة نفسه.

يضغط مثل البوابة بالضبط: قاعدة قبل الضغط، إمساك موس مضغوط بأخذ
عينات 70/80/110ms، رفع، مقارنة التراكمات قبل/بعد، ثم العزل بطريقة
المستخدم — حتى أول تراكب لا يُغلق، ثم يطبع هويته.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools' / 'ds-gates'))

from common import ROOT, LocalServer, browser_session  # noqa: E402
import importlib.util as _ilu
_spec = _ilu.spec_from_file_location('ds_states', ROOT / 'tools' / 'ds-gates' / 'ds-states.py')
ds_states = _ilu.module_from_spec(_spec)
_spec.loader.exec_module(ds_states)

IDENTIFY_JS = """
() => {
  const open = Array.from(document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"]'))
    .filter((el) => el.closest('.lab-sheet-stage') === null && el.getClientRects().length > 0);
  return open.map((el) => ({
    aria: el.getAttribute('aria-label'),
    cls: (el.getAttribute('class') || '').slice(0, 50),
    sheetLevel: el.getAttribute('data-ds-sheet-level'),
    dsCheck: el.getAttribute('data-ds-check'),
    inlineTransform: el.style.transform || null,
    inlineOpacity: el.style.opacity || null,
    computedTransform: getComputedStyle(el).transform,
    computedOpacity: getComputedStyle(el).opacity,
    computedTransition: getComputedStyle(el).transitionDuration + ' / prop ' + getComputedStyle(el).transitionProperty,
    rect: (() => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; })(),
    scrim: (() => { const sc = el.querySelector('.mds-side-panel-scrim'); return sc ? { inlineOpacity: sc.style.opacity || null, computedOpacity: getComputedStyle(sc).opacity } : null; })(),
    text: el.textContent.trim().slice(0, 90),
    ancestors: (() => {
      const parts = [];
      let n = el.parentElement;
      for (let k = 0; k < 6 && n; k++, n = n.parentElement) {
        parts.push(n.tagName + (n.getAttribute('class') ? '.' + n.getAttribute('class').split(' ')[0] : '') + (n.getAttribute('data-ds-check') ? '[' + n.getAttribute('data-ds-check') + ']' : ''));
      }
      return parts;
    })(),
  }));
}
"""


def main():
    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    try:
        with browser_session('chromium') as session:
            page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)  # the gate's own context (no touch)
            page.goto(url, wait_until='domcontentloaded', timeout=30000)
            page.wait_for_selector('[data-ds-check]', state='attached', timeout=15000)
            page.wait_for_timeout(600)
            els = page.evaluate(ds_states.BASE_JS)
            print(f'collected {len(els)} interactive elements', flush=True)
            found = 0
            for el in els:
                arg = {'i': el['i'], 'path': el['path'], 'text': el['text'], 'sec': el['sec'], 'tag': el['tag']}
                overlays_before = page.evaluate(ds_states.OVERLAYS_JS)
                base = page.evaluate(ds_states.SNAPSHOT_JS, arg)
                center = page.evaluate(ds_states.CENTER_JS, arg)
                if center is None or base is None:
                    continue
                page.mouse.move(center['x'], center['y'])
                page.mouse.down()
                active = None
                for ms in (70, 80, 110):
                    page.wait_for_timeout(ms)
                    active = page.evaluate(ds_states.SNAPSHOT_JS, arg)
                    if active is not None and active != base:
                        break
                page.mouse.up()
                overlays_after = page.evaluate(ds_states.OVERLAYS_JS)
                new_overlays = [o for o in overlays_after if o not in overlays_before]
                if new_overlays:
                    stuck = page.evaluate(ds_states.ISOLATE_JS)
                    if stuck:
                        info = page.evaluate(IDENTIFY_JS)
                        print(f'UNCLOSED at probe index {el["i"]}: pressed text={el["text"]!r} section={el["sec"]!r}', flush=True)
                        print('  stuck:', json.dumps(stuck, ensure_ascii=False), flush=True)
                        child = page.evaluate("""
                        () => {
                          const root = document.querySelector('.mds-side-panel');
                          const panel = root && root.querySelector('.mds-side-panel-panel');
                          if (!panel) return null;
                          const cs = getComputedStyle(panel);
                          return {
                            rootClasses: root.getAttribute('class'),
                            inlineTransform: panel.style.transform || null,
                            computedTransform: cs.transform,
                            duration: cs.transitionDuration,
                            ease: cs.transitionTimingFunction,
                            rect: (() => { const r = panel.getBoundingClientRect(); return { x: Math.round(r.x), w: Math.round(r.width) }; })(),
                          };
                        }
                        """)
                        print('  child:', json.dumps(child, ensure_ascii=False), flush=True)
                        page.wait_for_timeout(2500)
                        late = page.evaluate("""
                        () => {
                          const root = document.querySelector('.mds-side-panel');
                          if (!root) return { gone: true };
                          const panel = root.querySelector('.mds-side-panel-panel');
                          const cs = panel ? getComputedStyle(panel) : null;
                          return { gone: false, rootClasses: root.getAttribute('class'), inlineTransform: panel ? (panel.style.transform || null) : null, computedTransform: cs ? cs.transform : null };
                        }
                        """)
                        print('  after +2.5s:', json.dumps(late, ensure_ascii=False), flush=True)
                        # survey ALL panels now: which are page-level, their classes
                        survey = page.evaluate("""
                        () => {
                          return Array.from(document.querySelectorAll('.mds-side-panel')).map((r, idx) => ({
                            idx,
                            classes: r.getAttribute('class'),
                            inStage: r.closest('.lab-sheet-stage') !== null,
                            ancestors: r.parentElement ? (r.parentElement.tagName + '.' + (r.parentElement.getAttribute('class') || '').slice(0, 30)) : null,
                          }));
                        }
                        """)
                        print('  panel survey:', json.dumps(survey, ensure_ascii=False), flush=True)
                        stuckDetail = page.evaluate("""
                        () => {
                          const stuck = Array.from(document.querySelectorAll('.mds-side-panel'))
                            .find((r) => r.closest('.lab-sheet-stage') === null);
                          if (!stuck) return { gone: true };
                          const panel = stuck.querySelector('.mds-side-panel-panel');
                          const scrim = stuck.querySelector('.mds-side-panel-scrim');
                          const cs = getComputedStyle(panel);
                          const r = panel.getBoundingClientRect();
                          return {
                            rootClasses: stuck.getAttribute('class'),
                            inlineTransform: panel.style.transform || null,
                            inlineTransition: panel.style.transition || null,
                            computedTransform: cs.transform,
                            duration: cs.transitionDuration,
                            ease: cs.transitionTimingFunction,
                            rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
                            scrimInlineOpacity: scrim ? (scrim.style.opacity || null) : null,
                            scrimComputedOpacity: scrim ? getComputedStyle(scrim).opacity : null,
                            rootDir: document.documentElement.dir,
                          };
                        }
                        """)
                        print('  stuck detail:', json.dumps(stuckDetail, ensure_ascii=False), flush=True)
                        aliveness = page.evaluate("""
                        async () => {
                          const out = { hidden: document.hidden, vis: document.visibilityState };
                          await new Promise((res) => {
                            let done = false;
                            requestAnimationFrame(() => { if (!done) { done = true; res(); } });
                            setTimeout(() => { if (!done) { done = true; out.rafStalled = true; res(); } }, 700);
                          });
                          out.rafOk = !out.rafStalled;
                          await new Promise((res) => setTimeout(res, 60));
                          out.settledLater = !document.querySelector('.mds-side-panel:not([class*="lab-sheet-stage"])') ? null : (Array.from(document.querySelectorAll('.mds-side-panel')).find((r) => r.closest('.lab-sheet-stage') === null) || {gone: true}).classes ?? null;
                          return out;
                        }
                        """)
                        print('  aliveness:', json.dumps(aliveness, ensure_ascii=False), flush=True)
                        # manual tap on the STUCK (page-level, non-stage) panel's scrim
                        manual = page.evaluate("""
                        () => {
                          const stuck = Array.from(document.querySelectorAll('.mds-side-panel'))
                            .find((r) => r.closest('.lab-sheet-stage') === null);
                          if (!stuck) return { gone: true };
                          const scrim = stuck.querySelector('.mds-side-panel-scrim');
                          const tap = { bubbles: true, cancelable: true, composed: true, pointerId: 7, isPrimary: true, pointerType: 'touch', clientX: 8, clientY: 8 };
                          scrim.dispatchEvent(new PointerEvent('pointerdown', tap));
                          scrim.dispatchEvent(new PointerEvent('pointerup', tap));
                          return { dispatched: true, classesNow: stuck.getAttribute('class'), panelCls: (stuck.querySelector('.mds-side-panel-panel') || {}).className };
                        }
                        """)
                        page.wait_for_timeout(500)
                        afterTap = page.evaluate("() => { const stuck = Array.from(document.querySelectorAll('.mds-side-panel')).find((r) => r.closest('.lab-sheet-stage') === null); return stuck ? { classes: stuck.getAttribute('class') } : { gone: true }; }")
                        print('  manual scrim pair on stuck:', json.dumps(manual, ensure_ascii=False), '-> +500ms:', json.dumps(afterTap, ensure_ascii=False), flush=True)
                        # escape now
                        page.evaluate("() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))")
                        page.wait_for_timeout(500)
                        afterEsc = page.evaluate("() => { const stuck = Array.from(document.querySelectorAll('.mds-side-panel')).find((r) => r.closest('.lab-sheet-stage') === null); return stuck ? { classes: stuck.getAttribute('class') } : { gone: true }; }")
                        print('  manual Escape -> +500ms:', json.dumps(afterEsc, ensure_ascii=False), flush=True)
                        found += 1
                        if found >= 2:
                            break
                    else:
                        page.wait_for_timeout(150)
                # the gate's between-elements cleanup (sheets + toast)
                page.evaluate(ds_states.CLEANUP_JS)
            if not found:
                print('walked the whole list with the gate sequence; no unclosable overlay', flush=True)
            page.close()
    finally:
        server.stop()


if __name__ == '__main__':
    main()
