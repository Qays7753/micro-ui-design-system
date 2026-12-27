"""a5-1227-banner-refs.py — هل أيقونة رسائل المكتبة (InlineBanner
placement="inline") تبقى بجانب النص في 360 أم تلتف فوقه؟ القياس على
بانر دليل التوصيل للزائر (نص طويل كنص «غير متوفر مؤقتاً») وبنص الرسالة
نفسها في وضعين (pinned/inline) في مختبر المكتبة المستقل — لتحديد إن كان
الالتفاف عيب المكتبة أم سوء استعمال الوضع المثبّت في الكيت.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())


def tap(pg, sel, timeout=6000):
    el = pg.query_selector(sel)
    if el is None:
        return False
    el.tap(timeout=timeout)
    return True


MEASURE = """() => {
  const b = document.querySelector('.mds-inline-banner');
  if (!b) return { missing: true };
  const r = b.getBoundingClientRect();
  const cs = getComputedStyle(b);
  const icon = b.querySelector('svg');
  const text = b.querySelector('.mds-inline-banner-text');
  const ir = icon ? icon.getBoundingClientRect() : null;
  const tr = text ? text.getBoundingClientRect() : null;
  return {
    cls: b.className,
    w: Math.round(r.width), radius: cs.borderRadius,
    iconY: ir ? Math.round(ir.y) : null, textY: tr ? Math.round(tr.y) : null,
    iconBottom: ir ? Math.round(ir.bottom) : null, textTop: tr ? Math.round(tr.top) : null,
    above: ir && tr ? ir.bottom <= tr.top : null,
    beside: ir && tr ? (ir.top < tr.bottom - 2 && tr.top < ir.bottom - 2) : null,
    textH: tr ? Math.round(tr.height) : null,
  };
}"""

out = {}
server = sim_server.serve(DIST, 5094)
base = "http://127.0.0.1:5094/micro-ui-design-system"
try:
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            pg = session.page(viewport={"width": 360, "height": 740}, has_touch=True)
            pg.set_viewport_size({"width": 360, "height": 740})
            pg.goto(base + "/", wait_until="load")
            pg.wait_for_timeout(900)
            tap(pg, "text=بلا حساب")
            pg.wait_for_timeout(1100)
            # دليل التوصيل للزائر: أول بلاط أدوات/توصيل
            tap(pg, "[role=tab] >> text=التوصيل")
            pg.wait_for_timeout(1000)
            out[f"{engine}-guestDelivery-inline"] = pg.evaluate(MEASURE)
finally:
    server.shutdown()
print(json.dumps(out, ensure_ascii=False, indent=1))
