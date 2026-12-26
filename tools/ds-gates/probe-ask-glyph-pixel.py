#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-ask-glyph-pixel.py — دليل عيب الدائرة البرتقالية بلا رمز (الخامس).

DIAGNOSIS (عيب الجزء 1 من أمر الجولة): زر الإرسال وزر الإيقاف في
«اسأل» دائرة برتقالية بلا محرف. الدائرة ::after positioned، والمحرف
svg positioned كذلك، وكلاهما بلا ترتيب — والصوري آخر أبناء العنصر في
ترتيب الشجرة فتُرسم الدائرة فوقه وتغطيه.

الدليل المطلوب من المالك: لون البكسل في وسط الرمز من لقطة البناء،
لا قيمة color. حديقة AskPanel في الفهرس تعرض العينتين على عمق
~111 ألف بكسل والقفزة إليها تُسقط رسم chromium المركّبي، فالمسبار
يفتح المشهد المعزول ?askscene=glyph (سقالة الدليل، نمط r6scene)
الذي يعرض العينتين نفسهما — قيمة جاهزة (زر الإرسال) وbusy (زر
الإيقاف) — أعلى الصفحة، ثم يقتطع لقطة viewport عند rect كل زر
من البناء نفسه، ويعدّ داخل قرص الدائرة المرسومة
(size.bar-button داخل size.touch-min):

  - بكسلات on-anchor (#FFFFFF): ضربات المحرف فوق الدائرة.
    قبل الإصلاح صفر (الدائرة تغطي كل شيء)، بعده عشرات إلى
    مئات (مستوى الطائرة للإرسال، ضربتا حلقة الإيقاف).
  - بكسلات brand-signal-text (#AF4928): الدائرة موجودة حيّة في
    الحالتين — الإصلاح رتّب الطبقات ولم يحذف الدائرة.

رمز الإيقاف حلقي أجوف الوسط — لذلك العدّ على القرص كله لا على
بكسل المركز وحده، وبكسل مركز كل زر يطبع أيضاً في التقرير.
"""
import argparse
import io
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
    raise SystemExit('probe-ask-glyph-pixel: run from the repository root, or set DS_PROBE_ROOT')

ROOT = _repo_root()
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session  # noqa: E402

# ألوان الرموز والدوائر من tokens.json — لا شيء مثبّت في المسبار
TOKENS = json.loads((ROOT / 'docs' / 'design-system' / 'tokens.json').read_text(encoding='utf-8'))
ON_ANCHOR = TOKENS['color']['on-anchor']
SIGNAL = TOKENS['color']['brand-signal-text']
SIZE_TOUCH_MIN = TOKENS['size']['touch-min']
SIZE_BAR_BUTTON = TOKENS['size']['bar-button']


def _hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def _near(px, rgb, tol=12):
    return all(abs(c - t) <= tol for c, t in zip(px, rgb))


def _measure(page, selector):
    """لقطة viewport كاملة ثم قصّ منطقة الزر بـPIL — لا مسلك clip في
    Playwright (سقط على chromium بعد التمرير العميق) ولا لقطة عنصر
    (scrollIntoView لا يعطي الرسم). الزران أعلى الصفحة في المشهد
    المعزول فالمرور غير لازم."""
    found = page.evaluate(
        """(sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height,
                   dpr: window.devicePixelRatio };
        }""",
        selector,
    )
    if not found:
        return None
    png = page.screenshot()
    from PIL import Image
    img = Image.open(io.BytesIO(png)).convert('RGB')
    dpr = found['dpr']
    crop = img.crop((int(found['x'] * dpr), int(found['y'] * dpr),
                     int((found['x'] + found['w']) * dpr),
                     int((found['y'] + found['h']) * dpr)))
    w, h = crop.size
    on_anchor = _hex_to_rgb(ON_ANCHOR)
    signal = _hex_to_rgb(SIGNAL)
    # قرص الدائرة المرسومة: size.bar-button متمركزة داخل size.touch-min.
    # العدّ داخل نصف قطرها ناقص شعرة (حدود + تنعيم) حتى لا يمسّ
    # الخارج سطح الصندوق الأبيض فيُحسب للرمز.
    r_dev = (SIZE_BAR_BUTTON / 2 - 0.75) * dpr
    cx_dev, cy_dev = w / 2, h / 2
    glyph_px = 0
    circle_px = 0
    for yy in range(0, h):
        dy = yy + 0.5 - cy_dev
        for xx in range(0, w):
            dx = xx + 0.5 - cx_dev
            if dx * dx + dy * dy > r_dev * r_dev:
                continue
            px = crop.getpixel((xx, yy))
            if _near(px, on_anchor):
                glyph_px += 1
            elif _near(px, signal):
                circle_px += 1
    center_hex = '#%02X%02X%02X' % crop.getpixel((w // 2, h // 2))
    return {'rect': {k: round(found[k]) for k in ('x', 'y', 'w', 'h')},
            'imgSize': [w, h], 'centerPixel': center_hex,
            'glyphPixels': glyph_px, 'circlePixels': circle_px}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?askscene=glyph'
    results = {}
    problems = []

    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('.mds-ask-panel-send', timeout=15000)
                page.wait_for_timeout(900)
                btn = {}
                for role, sel in (('send', '.mds-ask-panel-send'),
                                  ('stop', '.mds-ask-panel-stop')):
                    m = _measure(page, sel)
                    if m is None:
                        problems.append(f'{engine}: {role} button not on stage')
                        btn[role] = None
                        continue
                    btn[role] = m
                results[engine] = btn
                page.close()
    finally:
        server.stop()

    for engine, btn in results.items():
        for role in ('send', 'stop'):
            m = btn.get(role) if btn else None
            if not m:
                continue
            glyph = m['glyphPixels']
            circle = m['circlePixels']
            if circle <= 0:
                problems.append(
                    f"{engine}/{role}: the drawn circle is GONE "
                    f"(glyph={glyph}, circle={circle}) — the fix over-reached")
            if args.phase == 'after':
                if glyph < 30:
                    problems.append(
                        f"{engine}/{role}: GLYPH STILL COVERED — only {glyph} on-anchor "
                        f"pixels inside the circle disk (center {m['centerPixel']}); "
                        f"expected the glyph's strokes on top")
                else:
                    print(f"  {engine}/{role}: glyph paints above the circle — "
                          f"on-anchor pixels in disk={glyph}, circle pixels={circle}, "
                          f"center={m['centerPixel']}")
            else:
                if glyph > 0:
                    problems.append(f"{engine}/{role}: glyph already visible — defect not live?")
                else:
                    print(f"  {engine}/{role}: DEFECT LIVE — {glyph} glyph pixels "
                          f"inside the disk, center {m['centerPixel']}")

    out = ROOT / 'reports' / 'agent5-part1' / f'ask-glyph-pixel-{args.phase}.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    payload = {'phase': args.phase, 'onAnchor': ON_ANCHOR, 'brandSignalText': SIGNAL,
               'results': results, 'problems': problems}
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-ask-glyph-pixel/{args.phase}] wrote {out}')
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if args.phase == 'after':
            raise SystemExit(1)
        print(f'[probe-ask-glyph-pixel/{args.phase}] the defect is live (the before evidence)')
    else:
        print(f'[probe-ask-glyph-pixel/{args.phase}] the glyph paints above the circle — both engines')


if __name__ == '__main__':
    main()
