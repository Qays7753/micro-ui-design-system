#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-switch-copy — المقارنة المقيسة لزر التشغيل والإطفاء (Switch، design-kit/1-toggle، القرار 91).

النموذج docs/design-system/design-kit/1-toggle/index.html (القسم 2: جدول كل
الحالات — عادي/مضغوط/تركيز/ينتظر الحفظ/معطّل × متوقف/مشغّل) مقابل بناء
المختبر previews/ds-lab/standalone.html?view=catalog&tools=1 (جناح switch).
مصفوفة القرار 82 كاملة: المحركان × عرضا 320/360 × خطا 100/200.

كل حالة تُقاس من الطرفين بالعقد نفسه:
  - العادي و«ينتظر الحفظ» والمعطّل: صفوف ساكنة في الطرفين (النموذج
    أصناف bu/di على مسارات الجدول؛ البناء حالات المكوّن الحقيقية).
  - المضغوط: النموذج صنف .pr الساكن؛ البناء ضغطة حقيقية محمولة
    (mouse.down على الملصق) والقياس والإصبع باقٍ على الأرض.
  - التركيز: النموذج صنف .fo الساكن؛ البناء تركيز المدخل بfocusVisible
    (عقد :focus-visible نفسه) فتظهر الحلقة على المسار.
قياس كل حالة: هندسة المسار (عرضاً وارتفاعاً ولون حدّه وعرضه وانحناءه
وخلفيته)، والكرة (حجمها المرئي بعد التحويل، وموضعها داخل المسار،
ولونها، وعبارة تحويلها)، و✓ (عتامته وشكله وحجمه ولون خطه)، ودولاب
«ينتظر الحفظ» (:after حجماً ولون حده الأعلى ومدة حركته ومنحنى عودتها)،
وحلقة التركيز (عرضاً وطرازاً ولوناً وإزاحة)، ومدد الانتقال ومنحنياتها.
الموضع داخل الصفحة لا يُقارن (صفحتان مختلفتان) — يُقارن الموضع داخل
المسار والهندسة والقيم المحسوبة. اسم keyframes لا يُقارن (بادئة
المكوّن مسألة تسمية لا شكل). الفرق المسموح أقل من بكسل واحد، والمخرج
reports/switch-copy/measure-compare.json يسجل أكبر فرق لكل حالة في كل
خلية وفروق القيم مفهرسة باسمها.

Usage: uv run python tools/ds-gates/probe-switch-copy.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), 'ds', 'sim', 'tools'))

import sim_server  # noqa: E402
from common import browser_session  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
MODEL_REL = 'docs/design-system/design-kit/1-toggle/index.html'
LAB_REL = 'previews/ds-lab/standalone.html?view=catalog&tools=1'
OUT_DIR = os.path.join(ROOT, 'reports', 'switch-copy')
WIDTHS = (320, 360)
FONTS = ('100%', '200%')

STATES = ['rest:off', 'rest:on', 'pressed:off', 'pressed:on',
          'focus:off', 'focus:on', 'busy:off', 'busy:on',
          'disabled:off', 'disabled:on']

# ───────────────────────── قياس النموذج ─────────────────────────
# القسم 2: جدول كل الحالات — خمسة صفوف × عمودان، والصنف على المسار:
# (ساكن)/pr/fo/bu/di. القياس من الجدول وحده (1x — قسم 1 مكبّر zoom:2.2).
MODEL_JS = """
() => {
  const px = (v) => Math.round(v * 100) / 100;
  const read = (sw) => {
    const th = sw.querySelector('i');
    const sv = sw.querySelector('svg');
    const tr = sw.getBoundingClientRect(), thr = th.getBoundingClientRect();
    const cs = getComputedStyle(sw), cth = getComputedStyle(th);
    const out = {
      track: { w: px(tr.width), h: px(tr.height),
               bg: cs.backgroundColor, borderColor: cs.borderTopColor,
               borderW: cs.borderTopWidth, radius: cs.borderTopLeftRadius,
               transDur: cs.transitionDuration, transCurve: cs.transitionTimingFunction },
      thumb: { w: px(thr.width), h: px(thr.height),
               dx: px(thr.left - tr.left), dy: px(thr.top - tr.top),
               bg: cth.backgroundColor, transform: cth.transform,
               transDur: cth.transitionDuration, transCurve: cth.transitionTimingFunction },
    };
    const csr = sv.getBoundingClientRect(), csv = getComputedStyle(sv);
    out.svg = { opacity: csv.opacity, transform: csv.transform,
                w: px(csr.width), h: px(csr.height),
                pathFill: getComputedStyle(sv.querySelector('path')).fill };
    if (sw.classList.contains('bu')) {
      const after = getComputedStyle(th, ':after');
      out.spinner = { w: after.width, h: after.height,
                       borderW: after.borderTopWidth, borderC: after.borderTopColor,
                       animDur: after.animationDuration,
                       animCurve: after.animationTimingFunction };
    }
    if (sw.classList.contains('fo')) {
      out.focus = { width: cs.outlineWidth, style: cs.outlineStyle,
                    color: cs.outlineColor, offset: cs.outlineOffset };
    }
    return out;
  };
  const clsOf = (sw) => {
    if (sw.classList.contains('pr')) return 'pressed';
    if (sw.classList.contains('fo')) return 'focus';
    if (sw.classList.contains('bu')) return 'busy';
    if (sw.classList.contains('di')) return 'disabled';
    return 'rest';
  };
  const rows = {};
  const table = document.querySelector('table');
  if (!table) return rows;
  for (const tr of table.querySelectorAll('tr')) {
    const cells = tr.querySelectorAll('td .sw');
    if (cells.length < 2) continue;
    const cls = clsOf(cells[0]);
    rows[cls + ':off'] = read(cells[0]);
    rows[cls + ':on'] = read(cells[1]);
  }
  return rows;
}
"""

# ───────────────────────── قياس البناء ─────────────────────────
# (rowSel, idx) → الزر رقم idx من الصف. الجناح: صف الحياة (مشغّل ثم
# متوقف — حالة التطبيق)، وصف «ينتظر الحفظ» (متوقف ثم مشغّل)، وصف
# «المعطّل» (متوقف ثم مشغّل).
BUILD_READ_JS = """
(args) => {
  const labels = document.querySelectorAll(args.rowSel);
  const label = labels[args.idx];
  if (!label) return null;
  const t = label.querySelector('.mds-switch-track');
  const th = t.querySelector('.mds-switch-thumb');
  const sv = t.querySelector('svg');
  const px = (v) => Math.round(v * 100) / 100;
  const tr = t.getBoundingClientRect(), thr = th.getBoundingClientRect();
  const cs = getComputedStyle(t), cth = getComputedStyle(th);
  const out = {
    track: { w: px(tr.width), h: px(tr.height),
             bg: cs.backgroundColor, borderColor: cs.borderTopColor,
             borderW: cs.borderTopWidth, radius: cs.borderTopLeftRadius,
             transDur: cs.transitionDuration, transCurve: cs.transitionTimingFunction },
    thumb: { w: px(thr.width), h: px(thr.height),
             dx: px(thr.left - tr.left), dy: px(thr.top - tr.top),
             bg: cth.backgroundColor, transform: cth.transform,
             transDur: cth.transitionDuration, transCurve: cth.transitionTimingFunction },
  };
  const csr = sv.getBoundingClientRect(), csv = getComputedStyle(sv);
  out.svg = { opacity: csv.opacity, transform: csv.transform,
              w: px(csr.width), h: px(csr.height),
              pathFill: getComputedStyle(sv.querySelector('path')).fill };
  if (label.classList.contains('mds-switch--busy')) {
    const after = getComputedStyle(th, ':after');
    out.spinner = { w: after.width, h: after.height,
                    borderW: after.borderTopWidth, borderC: after.borderTopColor,
                    animDur: after.animationDuration,
                    animCurve: after.animationTimingFunction };
  }
  if (label.classList.contains('mds-switch') && args.focus) {
    out.focus = { width: cs.outlineWidth, style: cs.outlineStyle,
                  color: cs.outlineColor, offset: cs.outlineOffset };
  }
  return out;
}
"""

BUILD_FOCUS_JS = """
(args) => {
  const labels = document.querySelectorAll(args.rowSel);
  const label = labels[args.idx];
  if (!label) return false;
  const input = label.querySelector('input');
  if (!input) return false;
  try { input.focus({ focusVisible: true }); } catch (e) { input.focus(); }
  return document.activeElement === input;
}
"""

BUILD_BLUR_JS = "() => document.activeElement && document.activeElement.blur()"

LIVE_SEL = '#switch [data-ds-check="switch-live"] .mds-switch'
BUSY_SEL = '#switch .mds-switch--busy'
DISABLED_SEL = '#switch .mds-switch:has(.mds-switch-input:disabled)'


def _seconds(v):
    """'0.2s' → 0.2، '200ms' → 0.2 — توحيد قراءة المدة بين المحركين."""
    if v is None:
        return None
    s = str(v).strip()
    try:
        if s.endswith('ms'):
            return float(s[:-2]) / 1000.0
        if s.endswith('s'):
            return float(s[:-1])
        return float(s)
    except ValueError:
        return s


def _normalized(m):
    """توحيد المدد إلى ثوانٍ (قوائم مدد الفاصلة أيضاً)."""
    if not m:
        return None
    m = json.loads(json.dumps(m))
    for part in ('track', 'thumb'):
        if part in m and 'transDur' in m[part]:
            v = m[part]['transDur']
            m[part]['transDur'] = [_seconds(x) for x in str(v).split(',')] if v else v
    if 'spinner' in m:
        m['spinner']['animDur'] = _seconds(m['spinner']['animDur'])
    return m


def _diff(model, build):
    """أكبر فرق رقمي بين قياسين؛ القيم النصية تُطابق حرفياً وإلا 999."""
    worst = 0.0
    notes = []

    def num(a):
        try:
            return float(str(a).replace('px', '').replace('ms', '').strip())
        except (TypeError, ValueError):
            return None

    def walk(a, b, path):
        nonlocal worst
        if isinstance(a, dict) and isinstance(b, dict):
            for k in set(list(a.keys()) + list(b.keys())):
                if k not in a or k not in b:
                    notes.append(f'{path}.{k}: في طرف واحد فقط')
                    worst = 999.0
                    continue
                walk(a[k], b[k], f'{path}.{k}')
        elif a != b:
            na, nb = num(a), num(b)
            if na is not None and nb is not None and abs(na - nb) < 0.005:
                return
            d = abs(na - nb) if (na is not None and nb is not None) else 999.0
            notes.append(f'{path}: {a!r} مقابل {b!r}')
            worst = max(worst, d)

    walk(model, build, '')
    return worst, notes


def main():
    sim_server.serve(ROOT, 5093)
    base = 'http://127.0.0.1:5093/micro-ui-design-system/'
    report = {}
    worst_all = 0.0
    failures = []

    for engine in ('chromium', 'webkit'):
        for width in WIDTHS:
            for font in FONTS:
                cell_key = f'{engine}/{width}-f{font[0]}'
                with browser_session(engine) as session:
                    page = session.page(viewport={'width': width, 'height': 780},
                                        device_scale_factor=3, locale='ar')
                    page.goto(base + MODEL_REL, wait_until='networkidle')
                    page.evaluate(f"() => document.documentElement.style.fontSize = '{font}'")
                    page.wait_for_timeout(200)
                    model = page.evaluate(MODEL_JS)
                    if len(model) < 10:
                        failures.append(f'{cell_key}: النموذج أعطى {len(model)} حالات من عشرة')
                        continue

                    page.goto(base + LAB_REL, wait_until='networkidle')
                    page.evaluate(f"() => document.documentElement.style.fontSize = '{font}'")
                    page.wait_for_timeout(700)
                    build = {}

                    # عادي: صف الحياة — المشغّل ثم المتوقف.
                    build['rest:on'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': LIVE_SEL, 'idx': 0}))
                    build['rest:off'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': LIVE_SEL, 'idx': 1}))

                    # ينتظر الحفظ: متوقف ثم مشغّل.
                    build['busy:off'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': BUSY_SEL, 'idx': 0}))
                    build['busy:on'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': BUSY_SEL, 'idx': 1}))

                    # معطّل: متوقف ثم مشغّل.
                    build['disabled:off'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': DISABLED_SEL, 'idx': 0}))
                    build['disabled:on'] = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': DISABLED_SEL, 'idx': 1}))

                    # تركيز: بلا تغيير حالة — القياس على المدخل المركز.
                    for idx, col in ((0, 'on'), (1, 'off')):
                        ok = page.evaluate(BUILD_FOCUS_JS, {'rowSel': LIVE_SEL, 'idx': idx})
                        if not ok:
                            failures.append(f'{cell_key}: focus:{col} تعذّر تركيز المدخل')
                            continue
                        page.wait_for_timeout(120)
                        geo = _normalized(page.evaluate(BUILD_READ_JS, {'rowSel': LIVE_SEL, 'idx': idx, 'focus': True}))
                        build[f'focus:{col}'] = geo
                        page.evaluate(BUILD_BLUR_JS)

                    # مضغوط: ضغطة حقيقية محمولة — أخيراً كي لا يقلب الإفلات
                    # حالةً يحتاجها ما قبله، والقياس أثناء البقاء. الجناح
                    # يُمرَّر إلى الشاشة أولاً فتكون إحداثيات الشاشة صالحة
                    # للضغطة (لو لا التركيز قبله).
                    page.evaluate(
                        """() => document.querySelector('#switch [data-ds-check="switch-live"]')
                          .scrollIntoView({block: 'center'})""")
                    page.wait_for_timeout(120)
                    for idx, col in ((0, 'on'), (1, 'off')):
                        box = page.evaluate(
                            """(args) => {
                              const labels = document.querySelectorAll(args.rowSel);
                              const r = labels[args.idx].getBoundingClientRect();
                              return {x: r.left + r.width / 2, y: r.top + r.height / 2};
                            }""", {'rowSel': LIVE_SEL, 'idx': idx})
                        # WebKit يحتاج مروراً بنقطة محايدة قبل الهدف بين
                        # ضغطتين متتاليتين وإلا لم يطبّق :active على الثانية
                        # (النقرة تصل لكن الحالة لا) — ونقلتين إلى الهدف
                        # قبل الضغط (عقد التنقيح dbg-webkit-press2 نفسه)
                        # — لا أثر للمرور في Chromium.
                        page.mouse.move(180, 600)
                        page.wait_for_timeout(80)
                        page.mouse.move(box['x'], box['y'])
                        page.wait_for_timeout(80)
                        page.mouse.move(box['x'], box['y'])
                        page.wait_for_timeout(100)
                        page.mouse.down()
                        # الانتقال 200ms بمنحنى ease-micro — القياس بعد استقراره
                        # لا أثناءه (قياس منتصف الحركة يظهر كسرة غير موجودة).
                        page.wait_for_timeout(450)
                        build[f'pressed:{col}'] = _normalized(
                            page.evaluate(BUILD_READ_JS, {'rowSel': LIVE_SEL, 'idx': idx}))
                        page.mouse.up()
                        page.wait_for_timeout(160)

                    cell = {'max_px': 0.0, 'pairs': {}}
                    for key in STATES:
                        if key not in model:
                            failures.append(f'{cell_key}: النموذج بلا حالة {key}')
                            continue
                        if key not in build or build[key] is None:
                            failures.append(f'{cell_key}: البناء بلا حالة {key}')
                            continue
                        d, notes = _diff(_normalized(model[key]), build[key])
                        cell['pairs'][key] = {'max_px': round(d, 3),
                                             'notes': notes[:12] if notes else []}
                        cell['max_px'] = max(cell['max_px'], d)
                    report[cell_key] = cell
                    worst_all = max(worst_all, cell['max_px'])
                    page.close()

    os.makedirs(OUT_DIR, exist_ok=True)
    out = {'cells': report,
           'worst_px': round(worst_all, 3),
           'contract': 'الفرق المسموح أقل من بكسل واحد (أمر المالك 25/12/2026 — القرار 91)'}
    with open(os.path.join(OUT_DIR, 'measure-compare.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f'worst = {worst_all:.3f}px')
    for k in sorted(failures):
        print('FAIL:', k)
    if worst_all < 1.0 and not failures:
        print('probe-switch-copy: PROVEN (كل الحالات دون البكسل في الخلايا الثماني)')
        return 0
    print(f'probe-switch-copy: {len(failures)} فشل — أكبر فرق {worst_all:.3f}px')
    return 1


if __name__ == '__main__':
    raise SystemExit(main())
