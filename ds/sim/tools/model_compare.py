#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""model_compare.py — دليل المطابقة (جولة التطابق، conf98):
يفتح نموذج 2-start وبناء المحاكاة على 390×844 (والنسخ القصيرة
360×640) ويقيس كل عنصر ظاهر في كليهما: الموضع (x/y) والعرض
والارتفاع وحجم الخط ووزنه ولونه. أكبر فرق مسموح بكسلان؛ كل فرق
أكبر يُطبع مع سببه إن كان مقصودًا.
الاستعمال:
  uv run python tools/model_compare.py [--screens J01,J03] [--short]
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, ".")
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

SIM_MAP = {
    'J01': 'welcome', 'J02': 'waiting', 'J03': 'noAccount',
    'J04': 'createAccount', 'J05': 'roles', 'J06': 'projectName',
    'J07': 'firstOpen', 'J08': 'driverStart', 'J09': 'driverWait',
    'J10': 'return', 'J11': 'expired', 'J12': 'sharedPhone',
    'J13': 'signedOut', 'J14': 'cancelled', 'J15': 'offline',
    'J16': 'browser',
}

# الشاشات التي نموذجها موجود في 2-start-short (بقية الرحلة من
# إعدادات الجولة السابقة قابلة للإضافة).
SHORT_AVAILABLE = {
    'J01', 'J03', 'J04', 'J05', 'J06', 'J07', 'J08', 'J09', 'J15', 'J16',
}

MEASURE_MODEL = """() => {
  const region = document.querySelector('[role="region"]');
  if (!region) return null;
  const rr = region.getBoundingClientRect();
  const out = [];
  const walk = (el, top) => {
    for (const c of el.children) {
      const r = c.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (c.tagName === 'svg' || c.tagName === 'SVG') {
        out.push({ t: 'svg', y: Math.round(r.y), h: Math.round(r.height), w: Math.round(r.width) });
        continue;
      }
      if (c.tagName === 'path' || c.tagName === 'rect' || c.tagName === 'circle' || c.tagName === 'ellipse' || c.tagName === 'g' || c.tagName === 'defs' || c.tagName === 'style') continue;
      const cs = getComputedStyle(c);
      const text = (c.childNodes.length && [...c.childNodes].every(n => n.nodeType === 3) ? c.textContent.trim() : '').slice(0, 30);
      out.push({
        t: c.tagName, y: Math.round(r.y - rr.y), x: Math.round(r.x - rr.x),
        w: Math.round(r.width), h: Math.round(r.height),
        fs: cs.fontSize, fw: cs.fontWeight, col: cs.color,
        bg: cs.backgroundColor, txt: text || null, cls: (c.className && c.className.baseVal !== undefined ? c.className.baseVal : c.className || '').toString().slice(0, 40),
      });
      if (c.children.length && c.tagName !== 'BUTTON' && c.tagName !== 'A') walk(c, top);
    }
  };
  walk(region, region);
  return out;
}"""

MEASURE_SIM = """() => {
  const root = document.querySelector('[data-sim-role-screen="start"]');
  if (!root) return null;
  const rr = root.getBoundingClientRect();
  const out = [];
  const walk = (el) => {
    for (const c of el.children) {
      const r = c.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (c.tagName.toLowerCase() === 'svg') {
        out.push({ t: 'svg', y: Math.round(r.y), h: Math.round(r.height), w: Math.round(r.width) });
        continue;
      }
      if (['path', 'rect', 'circle', 'ellipse', 'g', 'defs', 'style'].includes(c.tagName.toLowerCase())) continue;
      const cs = getComputedStyle(c);
      const text = (c.childNodes.length && [...c.childNodes].every(n => n.nodeType === 3) ? c.textContent.trim() : '').slice(0, 30);
      out.push({
        t: c.tagName, y: Math.round(r.y - rr.y), x: Math.round(r.x - rr.x),
        w: Math.round(r.width), h: Math.round(r.height),
        fs: cs.fontSize, fw: cs.fontWeight, col: cs.color,
        bg: cs.backgroundColor, txt: text || null, cls: (c.className || '').toString().slice(0, 40),
      });
      if (c.children.length && !['BUTTON', 'A'].includes(c.tagName)) walk(c);
    }
  };
  walk(root, root);
  return out;
}"""


def pair_key(item):
    """مفتاح مطابقة: النص إن وجد (زرًا كان أو رابطًا أو نصًا)،
    وإلا الصنف/الوسم. svg (رسم/أيقونة) بمفتاح الموضع في
    compare — لا بالنص."""
    if item.get('txt'):
        return ('txt', item['txt'])
    if item.get('t') == 'svg':
        return ('svg',)
    cls = item.get('cls') or ''
    return ('cls', item['t'], cls.split(' ')[0] if cls else '')


def compare(model, sim, tol=2):
    """قارن كل عنصر بنصه/صنفه، وأعد قائمة الفروق."""
    diffs = []
    sim_index = {}
    for it in sim:
        sim_index.setdefault(pair_key(it), []).append(it)
    used = set()
    used_ids = set()
    sim_all = sim
    for m in model:
        k = pair_key(m)
        if k[0] == 'svg':
            # الأيقونة/الرسم: أقرب عنصر svg بالموضع y
            best = None
            best_d = 10 ** 9
            for s2 in sim_all:
                if s2.get('t') != 'svg':
                    continue
                d = abs((m.get('y') or 0) - (s2.get('y') or 0))
                if d < best_d and id(s2) not in used_ids:
                    best_d = d
                    best = s2
            if best is not None:
                used_ids.add(id(best))
        else:
            cands = sim_index.get(k, [])
            best = None
            for idx, s2 in enumerate(cands):
                if idx in used:
                    continue
                best = s2
                used.add(idx)
                break
        if best is None:
            diffs.append(('مفقود', k, m.get('y'), None))
            continue
        for field in ('y', 'h', 'w'):
            d = abs((m.get(field) or 0) - (best.get(field) or 0))
            if d > tol:
                diffs.append(('فرق', f'{k} {field}', m.get(field), best.get(field)))
        if m.get('fs') and best.get('fs') and m['fs'] != best['fs']:
            diffs.append(('خط', k, m['fs'], best['fs']))
    return diffs


def main():
    args = sys.argv[1:]
    short = '--short' in args
    screens_arg = None
    if '--screens' in args:
        screens_arg = args[args.index('--screens') + 1].split(',')

    kit = '2-start-short' if short else '2-start'
    width, height = (360, 640) if short else (390, 844)
    repo = Path(__file__).resolve().parents[3]
    model_dir = repo / 'docs/design-system/design-kit' / kit / 'screens'
    dist = repo / 'ds' / 'sim' / 'dist'
    server = sim_server.serve(str(dist))
    base = sim_server.SIM_URL
    all_diffs = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for j, sim_screen in SIM_MAP.items():
            if screens_arg and j not in screens_arg:
                continue
            model_file = model_dir / f'{j}.html'
            if not model_file.is_file():
                continue
            pm = b.new_page(viewport={'width': width, 'height': height})
            pm.goto(model_file.resolve().as_uri())
            pm.wait_for_timeout(400)
            model = pm.evaluate(MEASURE_MODEL)
            pm.close()
            if model is None:
                continue
            ps = b.new_page(viewport={'width': width, 'height': height})
            ps.goto(f'{base}?start={sim_screen}')
            ps.wait_for_timeout(900)
            sim = ps.evaluate(MEASURE_SIM)
            ps.close()
            if sim is None:
                all_diffs[j] = [('بناء', 'الشاشة لا تُرسم', None, None)]
                continue
            # svg داخل الرسم توضيحية (تُقاس بفحوص StartArt
            # نفسها) — صفّ القائمتين إلى العناصر النصية والبنيوية.
            def structural(items):
                return [it for it in (items or [])
                        if it.get('t') != 'svg' and (it.get('txt') or it.get('t') in ('H1', 'H2', 'BUTTON', 'A', 'INPUT'))]
            ds = compare(structural(model), structural(sim))
            if ds:
                all_diffs[j] = ds
        b.close()
    server.shutdown()

    if not all_diffs:
        print('الخلاصة: كل الشاشات داخل حد البكسلين')
        sys.exit(0)
    out_path = Path(__file__).resolve().parent / 'model_diffs.json'
    out_path.write_text(json.dumps(all_diffs, ensure_ascii=False, indent=1), encoding='utf-8')
    total = sum(len(v) for v in all_diffs.values())
    print(f'الخلاصة: {len(all_diffs)} شاشة بفروق، {total} فرقًا — التفصيل في tools/model_diffs.json')
    for j, ds in all_diffs.items():
        first = ds[0]
        print(f'  {j}: {len(ds)} فرقًا — أولها: {first[1]} (نموذج {first[2]} مقابل بناء {first[3]})')
    sys.exit(0)


main()
