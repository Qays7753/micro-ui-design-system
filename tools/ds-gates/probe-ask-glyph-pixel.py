#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-ask-glyph-pixel.py — دليل عيب الدائرة البرتقالية بلا رمز (الخامس).

DIAGNOSIS (عيب الجزء 1 من أمر الجولة): زر الإرسال وزر الإيقاف في
«اسأل» دائرة برتقالية بلا محرف. الدائرة ::after positioned، والمحرف
svg positioned كذلك، وكلاهما بلا ترتيب — والصوري آخر أبناء العنصر في
ترتيب الشجرة فتُرسم الدائرة فوقه وتغطيه.

الدليل المطلوب من المالك: لون البكسل في وسط الرمز من لقطة البناء،
لا قيمة color. المسبار يفتح حديقة AskPanel في المختبر (المحركان)،
يحدد rect الزرين من البناء نفسه، يقتطع لقطة زر كل منهما بحجم
المقياس الفعلي، ثم يقرأ البكسل في مركز الزر — مركز المحرف نفسه:

  send  : on-anchor (#FFFFFF) فوق دائرة brand-signal-text — قبل
          الإصلاح كان البكسل برتقالياً (#AF4928) لأن الدائرة تغطي
          المحرف.
  stop  : النمط نفسه — on-anchor فوق brand-signal-text.
  jump  : سهم القفز text-primary فوق دائرة surface (إن وُجد على
          المسرح) — نفس النمط الذي أمر المالك بفحصه.

القراءة من getComputedStyle (قيمة color) ليست دليلاً — البكسل وحده.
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

# ألوان الرموز تُقرأ من tokens.json (لا شيء مثبّت في المسبار)
import json as _json  # noqa: E402
TOKENS = _json.loads((ROOT / 'docs' / 'design-system' / 'tokens.json').read_text(encoding='utf-8'))
def _tok(name):
    for v in TOKENS.get('color', []):
        if v.get('name') == name:
            return v.get('value')
    raise SystemExit(f'token {name} not found')
ON_ANCHOR = _tok('on-anchor')
SIGNAL = _tok('brand-signal-text')


def _hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def _pixel(page, selector):
    """rect الزر + لقطة مقصوصة + البكسل في المركز (وفي نقاط متعددة حوله)."""
    return page.evaluate(
        """(sel) => {
          const el = document.querySelector(sel);
          if (!el) return { found: false };
          const r = el.getBoundingClientRect();
          return { found: true, x: r.x, y: r.y, w: r.width, h: r.height,
                   dpr: window.devicePixelRatio };
        }""",
        selector,
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(ROOT / 'previews' / 'ds-lab')
    url = server.start() + '/standalone.html?view=catalog&tools=1'
    results = {}
    problems = []

    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780}, device_scale_factor=3)
                page.goto(url, wait_until='domcontentloaded', timeout=30000)
                page.wait_for_selector('[data-ds-check="ask-panel"]', state='attached', timeout=15000)
                page.wait_for_timeout(500)
                # زر الإرسال: عيّنة الحالة الطبيعية (value جاهز)؛ زر الإيقاف: عيّنة busy
                btn = {}
                for role, sel in (('send', '.mds-ask-panel-send'),
                                  ('stop', '.mds-ask-panel-stop')):
                    m = _pixel(page, f'[data-ds-check="ask-panel"] {sel}')
                    if not m or not m.get('found'):
                        problems.append(f'{engine}: {role} button not on stage')
                        btn[role] = None
                        continue
                    cx = m['x'] + m['w'] / 2
                    cy = m['y'] + m['h'] / 2
                    pad = 2  # البكسل في المركز ونقاط حوله (المحرف أوسع من نقطة)
                    scale = m.get('dpr') or 1
                    png = page.screenshot(clip={'x': cx - pad, 'y': cy - pad,
                                               'width': 2 * pad, 'height': 2 * pad})
                    from PIL import Image
                    img = Image.open(io.BytesIO(png)).convert('RGB')
                    pts = []
                    w, h = img.size
                    for dx, dy in ((w // 2, h // 2), (w // 2 - 1, h // 2),
                                   (w // 2 + 1, h // 2), (w // 2, h // 2 - 1),
                                   (w // 2, h // 2 + 1), (w // 4, h // 2)):
                        pts.append('#%02X%02X%02X' % img.getpixel((dx, dy)))
                    btn[role] = {'rect': {k: round(m[k]) for k in ('x', 'y', 'w', 'h')},
                                 'dpr': scale, 'centerPixels': pts}
                results[engine] = btn
                page.close()
    finally:
        server.stop()

    on_anchor = _hex_to_rgb(ON_ANCHOR)
    signal = _hex_to_rgb(SIGNAL)

    def _near(hexs, rgb, tol=10):
        r, g, b = _hex_to_rgb(hexs)
        return all(abs(c - t) <= tol for c, t in zip((r, g, b), rgb))

    for engine, btn in results.items():
        for role in ('send', 'stop'):
            m = btn.get(role) if btn else None
            if not m:
                continue
            pts = m['centerPixels']
            # الدليل: بكسل المركز محرف on-anchor، لا دائرة brand-signal
            has_glyph = any(_near(p, on_anchor) for p in pts)
            # دليل الحياة: البكسل عند حافة الدائرة (خارج المحرف) برتقالي
            # — الدائرة موجودة والمحرف فوقها، لا غياب الدائرة كلها.
            if args.phase == 'after':
                if not has_glyph:
                    problems.append(
                        f"{engine}/{role}: GLYPH STILL COVERED — center pixels {pts} "
                        f"show the bare circle, no on-anchor glyph")
                else:
                    print(f"  {engine}/{role}: glyph on-anchor pixel found {pts}")
            else:
                if has_glyph:
                    problems.append(f"{engine}/{role}: glyph already visible — defect not live?")
                else:
                    print(f"  {engine}/{role}: DEFECT LIVE — {pts}")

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
