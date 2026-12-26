#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار موجّه للبند 144 — صف القيمة الطويلة «+145.750 د» (ح5) في
«الحركات»: المسبار العام قاس أول 12 خانة نهاية فقط؛ هذا المسبار
يمرّر الشاشة كاملة ويعثر على الصف نفسه ويقيس خانته وقيمته، ويجرد
كل خانات النهاية في الشاشة كلها (أسوأ تركيبة: 320/360×200 محركين).
الناتج: reports/review-phone/probe-144-target.json
"""
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location(
    "sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep)
_sweep.loader.exec_module(sw)

CASES = [(320, 200), (360, 200), (320, 100), (360, 100)]

SCROLL_JS = r"""
() => {
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const sx = window.scrollX || 0;
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || doc;
  const out = { vw, found: null, ends: [], maxEscape: 0, clippedValues: 0, slotOvers: 0 };
  for (const slot of layer.querySelectorAll('.mds-object-row-end')) {
    const v = slot.querySelector('.mds-object-row-value');
    if (!v) continue;
    const text = (v.textContent || '').trim();
    const sr = slot.getBoundingClientRect();
    const vr = v.getBoundingClientRect();
    const esc = Math.max(0, (vr.right + sx) - vw, -(vr.left + sx));
    out.maxEscape = Math.max(out.maxEscape, esc);
    if ((v.scrollWidth - v.clientWidth) > 0) out.clippedValues += 1;
    if (slot.scrollWidth - slot.clientWidth > 0) out.slotOvers += 1;
    const row = { text: text.slice(0, 18), slotW: Math.round(sr.width * 10) / 10,
                  valueW: Math.round(vr.width * 10) / 10,
                  slotIn: (sr.left + sx) >= -0.5 && (sr.right + sx) <= vw + 0.5,
                  valueIn: (vr.left + sx) >= -0.5 && (vr.right + sx) <= vw + 0.5,
                  valueClip: v.scrollWidth - v.clientWidth,
                  slotOver: slot.scrollWidth - slot.clientWidth };
    out.ends.push(row);
    if (text.includes('145.750')) {
      out.found = { ...row,
        slotLeft: Math.round((sr.left + sx) * 10) / 10, slotRight: Math.round((sr.right + sx) * 10) / 10,
        valueLeft: Math.round((vr.left + sx) * 10) / 10, valueRight: Math.round((vr.right + sx) * 10) / 10,
        scrollY: Math.round(window.scrollY) };
    }
  }
  return out;
}
"""


def main():
    rows = []
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                for (w, font) in CASES:
                    page = session.page(viewport={"width": w, "height": 780},
                                        device_scale_factor=3, has_touch=True, is_mobile=True)
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of await regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    sw.enter_role_font(page, "owner", font)
                    ok = False
                    try:
                        ok = dsc._goto_screen(page, "owner", "movements")
                    except Exception:
                        ok = False
                    if not ok:
                        rows.append({"engine": engine, "viewport": w, "font": font,
                                     "reached": False, "found": None, "ends": [],
                                     "maxEscape": None, "clippedValues": None, "slotOvers": None})
                        page.close()
                        continue
                    # تمرير الشاشة كاملة بذوبات 400px مع قياس كل خطوة
                    agg = {"found": None, "ends": [], "maxEscape": 0,
                           "clippedValues": 0, "slotOvers": 0}
                    page.evaluate("() => window.scrollTo(0, 0)")
                    page.wait_for_timeout(300)
                    for _ in range(40):
                        r = page.evaluate(SCROLL_JS)
                        agg["maxEscape"] = max(agg["maxEscape"], r["maxEscape"])
                        agg["clippedValues"] += r["clippedValues"]
                        agg["slotOvers"] += r["slotOvers"]
                        agg["ends"] += r["ends"]
                        if r["found"] and not agg["found"]:
                            agg["found"] = r["found"]
                        at_end = page.evaluate(
                            "() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2")
                        if at_end:
                            break
                        page.evaluate("() => window.scrollBy(0, 400)")
                        page.wait_for_timeout(180)
                    # فريد حسب النص (التمرير يكرر القياس على العناصر نفسها)
                    uniq = {}
                    for e in agg["ends"]:
                        uniq[(e["text"], e["slotW"])] = e
                    agg["ends"] = list(uniq.values())
                    rows.append({"engine": engine, "viewport": w, "font": font,
                                 "reached": True, "found": agg["found"],
                                 "ends": agg["ends"], "maxEscape": agg["maxEscape"],
                                 "clippedValues": agg["clippedValues"],
                                 "slotOvers": agg["slotOvers"]})
                    print(f"  {engine} v{w} f{font}: ends={len(agg['ends'])} "
                          f"found={bool(agg['found'])} maxEscape={agg['maxEscape']:.1f} "
                          f"clipped={agg['clippedValues']} slotOvers={agg['slotOvers']}", flush=True)
                    page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    out = REPO / "reports" / "review-phone" / "probe-144-target.json"
    out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
