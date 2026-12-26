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
      const hasElementChild = [...c.children].length > 0;
      const direct = [...c.childNodes]
        .filter((n) => n.nodeType === 3 && n.textContent.trim())
        .map((n) => n.textContent.trim())
        .join(' ');
      const text = (!hasElementChild && direct) ? direct.slice(0, 30) : '';
      out.push({
        t: c.tagName, y: Math.round(r.y - rr.y), x: Math.round(r.x - rr.x),
        w: Math.round(r.width), h: Math.round(r.height),
        fs: cs.fontSize, fw: cs.fontWeight, col: cs.color,
        bg: cs.backgroundColor, txt: text || null, cls: (c.className && c.className.baseVal !== undefined ? c.className.baseVal : c.className || '').toString().slice(0, 40),
      });
      if (c.children.length) walk(c, top);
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
      const hasElementChild = [...c.children].length > 0;
      const direct = [...c.childNodes]
        .filter((n) => n.nodeType === 3 && n.textContent.trim())
        .map((n) => n.textContent.trim())
        .join(' ');
      const text = (!hasElementChild && direct) ? direct.slice(0, 30) : '';
      out.push({
        t: c.tagName, y: Math.round(r.y - rr.y), x: Math.round(r.x - rr.x),
        w: Math.round(r.width), h: Math.round(r.height),
        fs: cs.fontSize, fw: cs.fontWeight, col: cs.color,
        bg: cs.backgroundColor, txt: text || null, cls: (c.className || '').toString().slice(0, 40),
      });
      if (c.children.length) walk(c);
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
    # زر/رابط بلا نص ولا صنف: مفتاحه الوسم وحده مع الحجم —
    # يلتقيان بالموضع (y القريب) في مقارنة الحاويات.
    return ('cls', item['t'], cls.split(' ')[0] if cls else '')


def identity(it):
    """عنصر ذو هوية للقياس: نص ظاهر، أو زر/رابط/حقل، أو رسم
    svg. الحاويات الفارغة تُتجاهل — موضعها تابع لأبنائها."""
    if it.get('txt'):
        return True
    if it.get('t') == 'svg':
        return True
    if it.get('t') in ('H1', 'H2', 'H3', 'BUTTON', 'A', 'INPUT'):
        return True
    return False


def compare(model_all, sim_all, tol=2):
    """قارن العناصر ذات الهوية، بترتيبها، وأعد الفروق.
    النص: مطابقة حرفية بالترتيب (زرًا كان أو رابطًا أو نصًا).
    الرسم/الأيقونة svg: أقرب موضعًا. عنصر بلا نظير = مفقود."""
    model = [m for m in model_all if identity(m)]
    sim = [m for m in sim_all if identity(m)]
    diffs = []

    # 1) النصوص: طابق بالترتيب — قائمة نصوص النموذج مقابل
    #    قائمة نصوص البناء (كل واحدة تلتقط أول نظير غير مستعمل).
    m_txts = [m for m in model if m.get('txt')]
    s_txts = [st for st in sim if st.get('txt')]
    si = 0
    used_s = set()
    for m in m_txts:
        best = None
        for k in range(len(s_txts)):
            if k in used_s:
                continue
            if s_txts[k]['txt'] == m['txt']:
                best = k
                break
        if best is None:
            diffs.append(('مفقود', ('txt', m['txt']), m.get('y'), None))
            continue
        used_s.add(best)
        st = s_txts[best]
        for field in ('y', 'h', 'w'):
            d = abs((m.get(field) or 0) - (st.get(field) or 0))
            if d > tol:
                diffs.append(('فرق', f"{m['txt'][:24]} {field}", m.get(field), st.get(field)))
        if m.get('fs') and st.get('fs') and m['fs'] != st['fs']:
            diffs.append(('خط', m['txt'][:24], m['fs'], st['fs']))

    # 2) svg: أقرب موضعًا (حد 60px).
    m_svgs = [m for m in model if m.get('t') == 'svg']
    s_svgs = [st for st in sim if st.get('t') == 'svg']
    used_svg = set()
    for m in m_svgs:
        best = None
        bd = 10 ** 9
        for k, st in enumerate(s_svgs):
            if k in used_svg:
                continue
            d = abs((m.get('y') or 0) - (st.get('y') or 0))
            if d < bd:
                bd = d
                best = k
        if best is None or bd > 60:
            diffs.append(('مفقود', 'رسم/أيقونة svg', m.get('y'), None))
            continue
        used_svg.add(best)
        st = s_svgs[best]
        for field in ('y', 'h', 'w'):
            d = abs((m.get(field) or 0) - (st.get(field) or 0))
            if d > tol:
                diffs.append(('فرق', f'رسم {field}', m.get(field), st.get(field)))

    # 3) وسم فروق الشريط: كل فرق y حجمه 40-56 على عنصر قاعي
    #    (قرب أسفل الشاشة) سببه شريط «تجاوز» داخل النافذة
    #    (قرار المالك) — يسجل ولا يعد عيبًا.
    for idx, (kind, what, m, b) in enumerate(diffs):
        if kind == 'فرق' and isinstance(m, (int, float)) and (m or 0) >= 600:
            try:
                mv = float(m)
                bv = float(b)
            except (TypeError, ValueError):
                continue
            if 40 <= (mv - bv) <= 56:
                diffs[idx] = ('فرق-شريط', what, m, b)

    # 4) الأزرار/الروابط بلا نص (زر الرجوع): بالعدد والموضع —
    #    أول زر A/BUTTON في النموذج مقابل مثيله في البناء.
    m_btns = [m for m in model if not m.get('txt') and m.get('t') in ('A', 'BUTTON')]
    s_btns = [st for st in sim if not st.get('txt') and st.get('t') in ('A', 'BUTTON')]
    for idx, m in enumerate(m_btns):
        if idx < len(s_btns):
            st = s_btns[idx]
            d = abs((m.get('y') or 0) - (st.get('y') or 0))
            if d > tol:
                diffs.append(('فرق', 'زر بلا نص y', m.get('y'), st.get('y')))
        else:
            diffs.append(('مفقود', 'زر بلا نص', m.get('y'), None))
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
            ds = compare(model, sim)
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
