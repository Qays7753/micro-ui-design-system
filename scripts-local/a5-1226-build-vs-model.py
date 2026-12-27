#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-build-vs-model.py — قياس البناء على 360 (المفتاح مقلوب محلياً)
بجانب أرقام نموذج S12 المأخوذة من الملف نفسه (a5-1226-model-s12-measure)
— الفروق المرجوة ≤ 2px للعناصر المشتركة، وما ليس للنموذج يُسجّل.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())

MEASURE = r"""
() => {
  const r = (sel, root) => {
    const el = (root ?? document).querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const w = window.innerWidth;
    return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), vw: w };
  };
  return {
    tb: r('.kit-tb'), title: r('.kit-title'),
    gal: r('.mds-gallery'), dots: r('.mds-gallery--dots-overlay .mds-gallery-dots'),
    save: r('.kit-save'),
    dtl: r('.kit-dtl'), price: r('.kit-price'), meta: r('.kit-meta'),
    mh: r('.kit-mh'), h: r('.kit-h'), pc: r('.kit-pc'),
    ti: r('.mds-price-tier-card'), tiOn: r('.mds-price-tier-card--yours'),
    qt: r('.mds-quantity-stepper'), qtNum: r('.mds-quantity-stepper-input'),
    to: r('.mds-quantity-stepper-total'),
    rw: r('.kit-rw'), av: r('.kit-av'),
    kv: r('.kit-kv-row'),
    act: r('.mds-contact-bar--sticky'),
    btP: r('.mds-contact-bar-channel-call'), btWa: r('.mds-contact-bar-channel-whatsapp'),
  };
}
"""

MODEL = {
  'tb': {'h': 56}, 'gal': {'w': 360, 'h': 270}, 'dots': {'h': 18},
  'save': {'w': 40, 'h': 40}, 'dtl': {'h': 56}, 'price': {'h': 34},
  'meta': {'h': 20}, 'mh': {'h': 44}, 'h': {'h': 28}, 'pc': {'w': 328, 'h': 142},
  'ti': {'w': 95, 'h': 60}, 'qt': {'h': 48}, 'qtNum': {'w': 44},
  'rw': {'w': 328, 'h': 66}, 'av': {'w': 44, 'h': 44}, 'kv': {'h': 56},
  'btP': {'w': 160, 'h': 52},
}


def main():
    server = sim_server.serve(DIST, 5078)
    base = "http://127.0.0.1:5078/micro-ui-design-system"
    try:
        with browser_session("chromium") as session:
            pg = session.page(viewport={"width": 360, "height": 780})
            pg.goto(f"{base}/?detail=20944", wait_until="load")
            pg.wait_for_timeout(1000)
            pg.query_selector("text=Zman Greens").tap(timeout=6000)
            pg.wait_for_timeout(1000)
            pg.query_selector("[role=tab] >> text=السوق").tap(timeout=6000)
            pg.wait_for_timeout(800)
            pg.query_selector("text=التغليف").tap(timeout=6000)
            pg.wait_for_timeout(800)
            pg.wait_for_selector(".mds-listing-card", timeout=8000)
            pg.query_selector(".mds-listing-card").tap(timeout=6000)
            pg.wait_for_selector('[data-sim-screen-body="marketListing-kit"]', timeout=8000)
            pg.wait_for_timeout(700)
            # أول تواصل: ورقة النصيحة ثم شريط القنوات
            gate = pg.query_selector('.kit-bt >> text=اتصل')
            if gate is not None:
                gate.tap(timeout=6000)
                pg.wait_for_timeout(700)
                ok = pg.query_selector('text=فهمت، تابع')
                if ok is not None:
                    ok.tap(timeout=6000)
                    pg.wait_for_timeout(700)
            data = pg.evaluate(MEASURE)
            print(f"{'العنصر':14} {'البناء':28} {'النموذج':16} الفرق")
            for k, model in MODEL.items():
                got = data.get(k)
                if got is None:
                    print(f"{k:14} غير موجود!")
                    continue
                parts = []
                for dim in ('w', 'h'):
                    if dim in model and got[dim] is not None:
                        d = abs(got[dim] - model[dim])
                        parts.append(f"{dim}={got[dim]} (نموذج {model[dim]}, Δ{d})")
                print(f"{k:14} {' '.join(parts):38}")
            # مواضع مميزة: المحتوى عند 16، والشريط بعرض الشاشة
            print("مواضع: dtl.l =", data['dtl'] and data['dtl']['l'], "| pc.l =", data['pc'] and data['pc']['l'],
                  "| rw.l =", data['rw'] and data['rw']['l'], "| act عرض =", data['act'] and data['act']['w'])
            print("الشريط العلوي h =", data['tb'] and data['tb']['h'], "| المعرض =", data['gal'], "| dots =", data['dots'], "| save =", data['save'])
            print("qtNum =", data['qtNum'], "| to =", data['to'], "| btP =", data['btP'])
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
