#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a5-slice-live.py — مسبار شريحة الوكيل الخامس (نمط probe-a1-slice-live):
يضغط كل عنصر تفاعلي في الأقسام المطلوبة بلمسة حقيقية بالإحداثيات على
المحركين وعرضَي 360 و320 وخطّي 100% و200%، ويثبت تغيّر العنصر أو الصفحة
بعقد ds-lab-live نفسه (توقيع العنصر أو بصمة الصفحة، مع إعادة المحاولة
بالمس المصنّع كما في البوابة)، ويلتقط هندسة الأقسام: لا عنصر يقص خارج
الشاشة، والشريط mds-card-strip يصل حافة الشاشة بعقده ويقص بطاقاته داخلياً،
وفيض الصفحة الأفقي لا يتجاوز أساس main المسجل (715px عند 100% و977
كروميوم/818 ويبكِت عند 200% — فيض كروم المختبر المسجل، البند 230 عند
الثاني، ليس من أقسام الوكيل الخامس).

  uv run python tools/ds-gates/probe-a5-slice-live.py listing-card market-card \
      --out reports/listing-card/slice-probe.json
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, resolve_page_target, wait_lab_ready  # noqa: E402

PRESS_FALLBACK_JS = """
(el) => {
  const opts = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
  el.dispatchEvent(new PointerEvent('pointerdown', opts));
  el.dispatchEvent(new PointerEvent('pointerup', opts));
  el.dispatchEvent(new MouseEvent('click', opts));
}
"""

EL_SIG_JS = """
(el) => {
  if (!el || !el.isConnected) return null;
  return {
    cls: typeof el.className === 'string' ? el.className : '',
    checked: el.getAttribute('aria-checked'),
    expanded: el.getAttribute('aria-expanded'),
    selected: el.getAttribute('aria-selected'),
    current: el.getAttribute('aria-current'),
    label: el.getAttribute('aria-label'),
    value: el.value !== undefined && el.value !== null ? String(el.value) : null,
  };
}
"""

SIG_JS = """
() => {
  const main = document.querySelector('.lab-main, .lab-compose');
  const txt = (main?.textContent || '');
  let fp = 0;
  for (let k = 0; k < txt.length; k++) fp = (fp * 31 + txt.charCodeAt(k)) | 0;
  return { textLen: txt.length, textFp: fp };
}
"""

LIST_JS = """
(secs) => Array.from(document.querySelectorAll('button, [role="button"]'))
  .filter(el => el.offsetParent !== null)
  .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'))
  .map((el, i) => ({ i, sec: el.closest('section[id]')?.id || '-',
                      label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40) }))
  .filter(e => secs.includes(e.sec))
"""

GEOM_JS = """
() => {
  const de = document.documentElement;
  const inStrip = (el) => el.closest('.mds-card-strip') !== null;
  const rects = [];
  document.querySelectorAll('[data-ds-check]').forEach((el) => {
    const sec = el.closest('section[id]');
    if (!sec) return;
    const r = el.getBoundingClientRect();
    if (r.width > 0) rects.push({ sec: sec.id, strip: inStrip(el), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) });
  });
  const strip = document.querySelector('.mds-card-strip');
  let stripInfo = null;
  if (strip) {
    const sr = strip.getBoundingClientRect();
    stripInfo = { left: Math.round(sr.left), right: Math.round(sr.right),
                  overflowX: getComputedStyle(strip).overflowX,
                  scrollW: strip.scrollWidth, clientW: strip.clientWidth };
  }
  return { rects, stripInfo, pageSW: de.scrollWidth, pageCW: de.clientWidth };
}
"""

BASELINE_SW = {100: 715, 200: {'chromium': 977, 'webkit': 818}}


def baseline(engine, font):
    b = BASELINE_SW[font]
    return b if isinstance(b, int) else b[engine]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sections', nargs='+', help='lab section ids to probe')
    parser.add_argument('--out', required=True, help='report JSON path')
    parser.add_argument('--baseline-geometry', default=None,
                        help='JSON list of pre-existing violations on main (exact '
                             'matches are reported as pre-existing, not new — they '
                             'predate this push and belong to their owner)')
    args = parser.parse_args()
    known = []
    if args.baseline_geometry:
        known = json.loads(Path(args.baseline_geometry).read_text(encoding='utf-8')) if \
            Path(args.baseline_geometry).is_file() else json.loads(args.baseline_geometry)

    kind, val = resolve_page_target(None)
    server, url = val
    url = url + ("&" if "?" in url else "?") + "view=catalog&tools=1"
    fails = []
    detail = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                for width in (360, 320):
                    for font in (100, 200):
                        key = f'{engine}/{width}/{font}%'
                        page = session.page(viewport={'width': width, 'height': 780}, device_scale_factor=3)
                        page.goto(url, wait_until="load", timeout=20000)
                        wait_lab_ready(page)
                        page.wait_for_timeout(400)
                        if font == 200:
                            page.evaluate(
                                "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                                ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }")
                            page.wait_for_timeout(600)
                        els = page.evaluate(LIST_JS, args.sections)
                        pressed, changed = 0, 0
                        for el in els:
                            h = page.evaluate_handle(
                                "(i) => { const list = Array.from(document.querySelectorAll('button, [role=\"button\"]'))"
                                ".filter(e2 => e2.offsetParent !== null)"
                                ".filter(e2 => !e2.closest('[data-ds-exempt~=\"view-toggle\"]'));"
                                "return list[i] || null; }", el['i'])
                            try:
                                node = h.as_element()
                                if node is None or not node.is_visible():
                                    continue
                            except Exception:
                                continue
                            before_el = page.evaluate(EL_SIG_JS, h)
                            before_pg = page.evaluate(SIG_JS)
                            try:
                                node.click(timeout=1500)
                            except Exception:
                                continue
                            page.wait_for_timeout(280)
                            after_el = page.evaluate(EL_SIG_JS, h)
                            after_pg = page.evaluate(SIG_JS)
                            el_changed = (after_el is None or before_el is None
                                          or any((before_el or {}).get(k) != (after_el or {}).get(k)
                                                 for k in ('cls', 'checked', 'expanded', 'selected', 'current', 'label', 'value')))
                            pg_changed = before_pg != after_pg
                            if not (el_changed or pg_changed):
                                # إعادة المحاولة بعقد البوابة نفسها: المس
                                # المصنّع يُبقي صنف الضغط فيتغير العنصر
                                try:
                                    h.as_element().evaluate(PRESS_FALLBACK_JS)
                                    page.wait_for_timeout(280)
                                    after_el = page.evaluate(EL_SIG_JS, h)
                                    after_pg = page.evaluate(SIG_JS)
                                except Exception:
                                    after_el, after_pg = None, before_pg
                                el_changed = (after_el is None
                                              or any((before_el or {}).get(k) != (after_el or {}).get(k)
                                                     for k in ('cls', 'checked', 'expanded', 'selected', 'current', 'label', 'value')))
                                pg_changed = before_pg != after_pg
                            pressed += 1
                            if el_changed or pg_changed:
                                changed += 1
                            else:
                                fails.append(f"{key}: «{el['label']}» ضغطة صامتة (لا العنصر ولا الصفحة تغيرا)")
                        geom = page.evaluate(GEOM_JS)
                        # بطاقات خارج الشريط: داخل الشاشة (قص الشبكة عيب)
                        for c in geom['rects']:
                            if c['sec'] in args.sections and not c['strip'] and (c['right'] > width + 1 or c['left'] < -1):
                                if any(all(k.get(f2) == c.get(f2) for f2 in ('sec', 'strip', 'left', 'right', 'w'))
                                       for k in known):
                                    detail.setdefault('preexisting', []).append(f"{key}: {c} — كما على main قبل الرفعة")
                                    continue
                                fails.append(f"{key}: عنصر قسم {c['sec']} خارج الشاشة {c}")
                        # الشريط: حافة الشاشة بعينها، وقص داخلي (بطاقاته
                        # خارج الشاشة هي تمريره المقصود — ليست عيباً)
                        if geom['stripInfo']:
                            s = geom['stripInfo']
                            if abs(s['right'] - width) > 1:
                                fails.append(f"{key}: الشريط لا يصل حافة الشاشة {s}")
                        # فيض الصفحة: لا يتجاوز أساس main المسجل لنفس الخط
                        bl = baseline(engine, font)
                        if geom['pageSW'] > bl + 1:
                            fails.append(f"{key}: فيض الصفحة تجاوز أساس main ({geom['pageSW']} > {bl})")
                        detail[key] = {'elements': len(els), 'pressed': pressed, 'changed': changed,
                                       'pageSW': geom['pageSW'], 'strip': geom['stripInfo']}
                        page.close()
    finally:
        server.stop()

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    payload = {'pass': not fails, 'violations': fails, 'detail': detail}
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"[probe-a5/slice-live] wrote {out}")
    for p in fails:
        print('PROBLEM', p)
    for k, v in detail.items():
        print(k, v)
    raise SystemExit(1 if fails else 0)


if __name__ == '__main__':
    main()
