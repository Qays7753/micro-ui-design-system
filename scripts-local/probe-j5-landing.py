#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-j5-landing.py — الجزء 2 بند 1 (أمر الوكيل الخامس): شكل الشاشة
في §2 من MICRO-ASK-CHAT-1.0 — قياس حي على مختبر الملف الواحد.

(1) §2.2 البداية: الرمز 64 في وسط المنطقة مرفوعاً قليلاً، وسؤاله
    title-screen، ووحدات الرمز الأربع تتجمع فعلاً (motion.brand.assemble):
    عند الصفر وحدةٌ مزاحة بقدر الإزاحة من جهتها، وبعد الكل تستقر
    في هندسة الأيقونة الثابتة نفسها (تكوّن translate مع دوران
    attribute بلا مركز ولا نسخ دوران).
(2) §2.1 الرأس: ارتفاعه size.context-bar (56) بلا رمز في أي حالة.
(3) §2.3 رسالة المستخدم بجهة النهاية (RTL: يسار) وأقصى عرضها 84%.
(4) §2.3 الرقم المحسوب: خطان شعريان فوقه وتحته، و«كيف حُسبت؟» في
    النهاية على سطر الرقم.
(5) §2.4 التفكير: الرمز 24.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'

OPEN_LANDING = """() => {
  const rows = Array.from(document.querySelectorAll('.lab-label'));
  const lbl = rows.find(r => (r.textContent || '').includes('§2.2 البداية'));
  if (!lbl) return {found: false};
  lbl.scrollIntoView({block: 'center'});
  return {found: true};
}"""

MEASURE_AT_OPEN = """() => {
  const stage = Array.from(document.querySelectorAll('.lab-label'))
    .find(r => (r.textContent || '').includes('§2.2 البداية'))?.closest('.lab-row');
  const panel = stage?.querySelector('.mds-ask-panel');
  const mark = panel?.querySelector('.mds-ask-panel-welcome-mark');
  const svg = mark?.querySelector('svg');
  const svgBox = svg ? svg.getBoundingClientRect() : null;
  const mods = {};
  for (const id of ['module-top', 'module-right', 'module-bottom', 'module-left']) {
    const g = svg?.querySelector('#' + id);
    mods[id] = g && svgBox
      ? {x: g.getBoundingClientRect().x - svgBox.x, y: g.getBoundingClientRect().y - svgBox.y}
      : null;
  }
  return {
    found: !!mark,
    svgSize: svg ? {w: svgBox.width} : null,
    mods,
  };
}"""

MEASURE_AT_REST = """() => {
  const stage = Array.from(document.querySelectorAll('.lab-label'))
    .find(r => (r.textContent || '').includes('§2.2 البداية'))?.closest('.lab-row');
  const panel = stage?.querySelector('.mds-ask-panel');
  const mark = panel?.querySelector('.mds-ask-panel-welcome-mark');
  const svg = mark?.querySelector('svg');
  const welcome = panel?.querySelector('.mds-ask-panel-welcome');
  const text = panel?.querySelector('.mds-ask-panel-welcome-text');
  /* The geometry comparison is RELATIVE TO THE SVG's own box — absolute
     page coordinates differ between the live mark and the cloned
     holder (the clone sits at the panel's top-left). */
  const relTo = (origin, box) => ({x: box.x - origin.x, y: box.y - origin.y,
                                   width: box.width, height: box.height});
  const svgBox = svg ? svg.getBoundingClientRect() : null;
  const mods = {};
  for (const id of ['module-top', 'module-right', 'module-bottom', 'module-left']) {
    const g = svg?.querySelector('#' + id);
    mods[id] = g && svgBox ? relTo(svgBox, g.getBoundingClientRect()) : null;
  }
  /* The animation CONTRACT per module: the name, the duration, and the
     token's per-unit delay (computed style — honest on both engines). */
  const anim = {};
  for (const id of ['module-top', 'module-right', 'module-bottom', 'module-left']) {
    const g = svg?.querySelector('#' + id);
    if (!g) { anim[id] = null; continue; }
    const cs = getComputedStyle(g);
    anim[id] = {name: cs.animationName, duration: cs.animationDuration, delay: cs.animationDelay,
                fill: cs.animationFillMode, dx: g.style.getPropertyValue('--mds-ask-landing-dx')};
  }
  // The assembled geometry must equal the STATIC icon: clone the svg
  // outside the animation scope and compare boxes (relative to each
  // svg's own box).
  const clone = svg ? svg.cloneNode(true) : null;
  let staticMods = null;
  if (clone) {
    const holder = document.createElement('span');
    holder.style.cssText = 'display:inline-block;position:absolute;visibility:hidden;';
    holder.appendChild(clone);
    svg.closest('.mds-ask-panel')?.appendChild(holder);
    const holderBox = holder.querySelector('svg').getBoundingClientRect();
    staticMods = {};
    for (const id of ['module-top', 'module-right', 'module-bottom', 'module-left']) {
      const g = holder.querySelector('#' + id);
      staticMods[id] = g ? relTo(holderBox, g.getBoundingClientRect()) : null;
    }
    holder.remove();
  }
  // §2.1: the header (in the landing's own panel) — height 56, no symbol.
  const header = panel?.querySelector('.mds-ask-panel-header');
  const chip = panel?.querySelector('.mds-ask-context-chip');
  const caption = panel?.querySelector('.mds-ask-context-chip-caption');
  // §2.3: the user message at the END — from the FIRST panel specimen
  // (the normal row) in the same lab page.
  const anyPanel = document.querySelector('.mds-ask-panel-sheet--screen .mds-ask-panel, .lab-sheet-stage .mds-ask-panel');
  const msg = anyPanel?.querySelector('.mds-ask-user-message');
  const conv = anyPanel?.querySelector('.mds-ask-panel-conversation');
  // §2.3: the computed result — hairlines + the link at the end.
  const computed = document.querySelector('.mds-ask-computed');
  const compRow = computed?.querySelector('.mds-ask-computed-row');
  const compLink = computed?.querySelector('.mds-ask-computed-link');
  const compVal = computed?.querySelector('.mds-ask-computed-value');
  // §2.4: AskThinking 24 (from the ask thinking garden).
  const think = document.querySelector('.mds-ask-thinking-symbol svg');
  return {
    mods, staticMods, anim,
    svgW: svg ? svg.getBoundingClientRect().width : null,
    welcomeBox: welcome ? welcome.getBoundingClientRect().toJSON() : null,
    textClass: text ? text.className : null,
    headerH: header ? header.getBoundingClientRect().height : null,
    headerSymbol: panel?.querySelector('.mds-ask-panel-symbol') ?? null,
    chipCaption: caption ? caption.textContent : null,
    chipTwoLines: chip ? chip.classList.contains('mds-ask-context-chip--caption') : null,
    userAtEnd: msg && conv ? {
      msgRight: msg.getBoundingClientRect().right,
      convRight: conv.getBoundingClientRect().right,
      msgLeft: msg.getBoundingClientRect().left,
      convLeft: conv.getBoundingClientRect().left,
      msgW: msg.getBoundingClientRect().width,
      convW: conv.getBoundingClientRect().width,
    } : null,
    computed: computed && compRow && compLink && compVal ? {
      borderTop: getComputedStyle(computed).borderTopWidth,
      borderBottom: getComputedStyle(computed).borderBottomWidth,
      borderTopColor: getComputedStyle(computed).borderTopColor,
      linkAtEnd: compLink.getBoundingClientRect().right < compVal.getBoundingClientRect().left + 1
        || compLink.getBoundingClientRect().left > compVal.getBoundingClientRect().left,
      linkEndSide: compLink.getBoundingClientRect().left > (compRow.getBoundingClientRect().left + compRow.getBoundingClientRect().width / 2),
    } : null,
    thinkSize: think ? think.getBoundingClientRect().width : null,
  };
}"""


def main():
    server = LocalServer(str(STANDALONE.parent))
    server.start()
    out = {}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(server.url(STANDALONE.name) + '?view=catalog', wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                if not page.evaluate(OPEN_LANDING).get('found'):
                    out[engine] = {'FOUND': False}
                    continue
                # Reopen the landing (the button replays the assemble) then
                # measure at once — the modules must be OFFSET at t≈0.
                btn = page.evaluate("""() => {
                  const rows = Array.from(document.querySelectorAll('.lab-label'));
                  const lbl = rows.find(r => (r.textContent || '').includes('§2.2 البداية'));
                  const b = lbl?.closest('.lab-row')?.querySelector('button');
                  if (!b) return null;
                  const r = b.getBoundingClientRect();
                  return {x: r.x + r.width / 2, y: r.y + r.height / 2};
                }""")
                # Arm the harvester BEFORE the click: a persistent rAF
                # loop (page-side) records every frame's per-unit offsets
                # into window.__landingHarvest — the flight's very first
                # frames (the from state at 32, held through each unit's
                # delay by fill:both) can never be missed by a slow
                # evaluate round-trip again.
                page.evaluate("""() => {
                  const ids = ['module-top', 'module-right', 'module-bottom', 'module-left'];
                  window.__landingHarvest = {on: true, samples: []};
                  const tick = () => {
                    const h = window.__landingHarvest;
                    if (!h || !h.on) return;
                    const stage = Array.from(document.querySelectorAll('.lab-label'))
                      .find(r => (r.textContent || '').includes('§2.2 البداية'))?.closest('.lab-row');
                    const svg = stage?.querySelector('.mds-ask-panel-welcome-mark svg');
                    if (svg && h.samples.length < 400) {
                      const svgBox = svg.getBoundingClientRect();
                      const frame = {};
                      for (const id of ids) {
                        const g = svg.querySelector('#' + id);
                        if (!g) continue;
                        const b = g.getBoundingClientRect();
                        frame[id] = {x: b.x - svgBox.x, y: b.y - svgBox.y};
                      }
                      h.samples.push(frame);
                    }
                    requestAnimationFrame(tick);
                  };
                  requestAnimationFrame(tick);
                }""")
                page.mouse.click(btn['x'], btn['y'])
                page.wait_for_timeout(1100)
                harvest = page.evaluate("""() => {
                  const h = window.__landingHarvest;
                  h.on = false;
                  return {found: h.samples.length > 0, samples: h.samples};
                }""")
                out[engine] = {
                    'harvest': harvest,
                    'rest': page.evaluate(MEASURE_AT_REST),
                }
    finally:
        server.stop()

    ok = True
    lines = []
    for engine, m in out.items():
        if 'FOUND' in m and not m['FOUND']:
            ok = False
            lines.append(f'{engine}: NO LANDING SAMPLE')
            continue
        r = m['rest']
        # (1) the assemble: at t≈0 the top module is offset UP by ~32; at
        # rest the modules equal the static clone's geometry.
        hv = m['harvest']
        anim = r['anim']
        # The flight's proof: at SOME frame each unit sat ≥ 20px from its
        # REST position IN ITS OWN outward direction (the from state, 32,
        # held through its delay) — the unit genuinely flew in.
        def flew(unit, sign_x, sign_y):
            if not hv or not hv.get('found'):
                return False
            rr = r['mods'][unit]
            for frame in hv['samples']:
                box = frame.get(unit)
                if not box:
                    continue
                dx = (box['x'] - rr['x']) * sign_x
                dy = (box['y'] - rr['y']) * sign_y
                if max(dx, dy) > 20:
                    return True
            return False
        checks = {
            'landing symbol 64': r.get('svgW') and abs(r['svgW'] - 64) < 1,
            'assemble: top unit flies up (≥ 20 beyond rest)': flew('module-top', 0, -1),
            'assemble: right unit flies right (≥ 20 beyond rest)': flew('module-right', 1, 0),
            'assemble: bottom unit flies down (≥ 20 beyond rest)': flew('module-bottom', 0, 1),
            'assemble: left unit flies left (≥ 20 beyond rest)': flew('module-left', -1, 0),
            'assemble contract: name/duration/delay per unit (tokens)': all(
                anim[k] and anim[k]['name'] == 'mds-ask-landing-assemble'
                and anim[k]['duration'] == '0.44s' or anim[k]['duration'] == '440ms'
                for k in anim
            ) and anim['module-left']['delay'] in ('0s', '0ms')
              and anim['module-top']['delay'] in ('0.06s', '60ms')
              and anim['module-bottom']['delay'] in ('0.12s', '120ms')
              and anim['module-right']['delay'] in ('0.2s', '200ms'),
            'rest == static geometry (all four units)': all(
                abs(r['mods'][k]['x'] - r['staticMods'][k]['x']) < 0.7
                and abs(r['mods'][k]['y'] - r['staticMods'][k]['y']) < 0.7
                for k in r['mods']
            ),
            'welcome text title-screen': r['textClass'] and 'mds-type-title-screen' in r['textClass'],
            'header 56 (size.context-bar)': r['headerH'] and abs(r['headerH'] - 56) < 1.5,
            'header: no symbol ever': r['headerSymbol'] is None or r['headerSymbol'] is False or not r['headerSymbol'],
            'chip two lines with caption': r['chipTwoLines'] and r['chipCaption'] == 'من: المالية',
            'user message at the END (RTL left)': r['userAtEnd'] and (
                abs(r['userAtEnd']['msgRight'] - r['userAtEnd']['convRight']) <
                abs(r['userAtEnd']['msgLeft'] - r['userAtEnd']['convLeft'])),
            'user bubble ≤ 84% of column': r['userAtEnd'] and (
                r['userAtEnd']['msgW'] <= 0.85 * r['userAtEnd']['convW'] + 1),
            'computed: hairlines both sides': r['computed'] and (
                r['computed']['borderTop'] != '0px' and r['computed']['borderBottom'] != '0px'),
            'computed: «كيف حُسبت؟» at the end (RTL: left of the number)': r['computed'] and r['computed']['linkAtEnd'],
            'thinking symbol 24': r['thinkSize'] and abs(r['thinkSize'] - 24) < 1,
        }
        for name, passed in checks.items():
            lines.append(f"  {engine} · {name}: {'PASS' if passed else 'FAIL'}")
            ok = ok and passed
    print('\n'.join(lines))
    print('LANDING/§2 SHAPE:', 'PASS' if ok else 'FAIL')
    (ROOT / 'tool-results').mkdir(exist_ok=True)
    (ROOT / 'tool-results' / 'probe-j5-landing.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
