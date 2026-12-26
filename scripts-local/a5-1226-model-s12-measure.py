#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1226-model-s12-measure.py — قياس نماذج design-kit/13-market نفسها:
إزاحات وأحجام S12/S13 (.pd/.mh/.sf/.pc/.act/.bt/...) على عرض 360، ليبنى
عليها CSS الشاشة حرفياً ويقارن البناء بها في الأدلة.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session  # noqa: E402

S12 = (REPO / "docs" / "design-system" / "design-kit" / "13-market" / "screens" / "S12.html").resolve().as_uri()
S13 = (REPO / "docs" / "design-system" / "design-kit" / "13-market" / "screens" / "S13.html").resolve().as_uri()
S14 = (REPO / "docs" / "design-system" / "design-kit" / "13-market" / "screens" / "S14.html").resolve().as_uri()

MEASURE = r"""
() => {
  const r = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { l: Math.round(b.left), r: Math.round(b.right), t: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height) };
  };
  return {
    ph: r('.ph'), tb: r('.tb'), gal: r('.gal'), dt: r('.dt'), sv: r('.gal .sv'),
    pd: r('.pd'), dtl: r('.dtl'), dpr: r('.dpr'), cap: r('.pd .cap'),
    mh: r('.mh'), h: r('.mh .h'), pc: r('.sf.pc'), ts: r('.ts'), ti: r('.ti'), tiOn: r('.ti.on'),
    qt: r('.qt'), qtNum: r('.qt .nm'), to: r('.to'),
    rw: r('.sf.rw'), av: r('.av'), kv: r('.sf.kv .rw'),
    act: r('.act'), btP: r('.act .bt.p'), btWa: r('.act .bt.wa'),
    s14row1: r('small.cap'), s14bt: r('.bt'),
  };
}
"""

with browser_session("chromium") as session:
    pg = session.page(viewport={"width": 360, "height": 780})
    for name, url in (("S12", S12), ("S13", S13), ("S14", S14)):
        pg.goto(url, wait_until="load")
        pg.wait_for_timeout(600)
        data = pg.evaluate(MEASURE)
        print(f"===== {name}")
        for k, v in data.items():
            print(f"  {k}: {v}")
