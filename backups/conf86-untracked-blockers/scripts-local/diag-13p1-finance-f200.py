# -*- coding: utf-8 -*-
"""diag-13p1-finance-f200.py — قياس فحص 13.1 في «المالية» بخط 200% (البند
الجاري): scrollWidth على 360×780 بالمحركين، بخط 100% ثم 200%، عبر المسار
الحقيقي (لقطة fontScale=200 من الجهاز)، مع عرض أوسع عنصر والتحقق من أن
رقم الرصيد غير مقصوص (ق1).
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

# لقطة الأداة 13 نفسها: هوية بخط 200% فوق بذرة §5.2 (بلا تفريغ
# المصفوفات — hydrate يدمج فوق initialState فتبقى أرصدة الصناديق
# الحقيقية «412.500 د» و«−27.000 د» التي يفيض بها العمود).
SNAP = json.dumps({
    "version": 3,
    "state": {"identity": {"fontScale": 200}},
})

serve = Path(tempfile.mkdtemp(prefix="diag-13p1-"))
shutil.copytree(REPO / "ds" / "sim" / "dist", serve / "micro-ui-design-system")
server = LocalServer(serve)
base = server.start() + "/micro-ui-design-system/"

MEASURE = """() => {
  const de = document.documentElement;
  const body = document.body;
  const vw = de.clientWidth;
  const grid = document.querySelector('#finance-funds .sim-funds-grid, #finance-funds .mds-tile-grid');
  const wide = [];
  for (const el of document.querySelectorAll('#finance-funds *')) {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 0.5 || r.left < -0.5) {
      const cls = (typeof el.className === 'string' && el.className) || el.tagName;
      wide.push({ cls: cls.slice(0, 60), w: Math.round(r.width), l: Math.round(r.left), r: Math.round(r.right),
                  text: (el.textContent || '').trim().slice(0, 24) });
    }
  }
  // ق1: الرقم غير مقصوص — كل قيم البلطات داخل حدود عنصرها
  let cut = null;
  if (grid) {
    for (const v of grid.querySelectorAll('.mds-tile-value')) {
      const vr = v.getBoundingClientRect();
      const tile = v.closest('.mds-tile').getBoundingClientRect();
      if (vr.right > tile.right + 0.5 || vr.left < tile.left - 0.5) {
        cut = (v.textContent || '').trim().slice(0, 24);
        break;
      }
    }
  }
  return {
    scrollWidth: de.scrollWidth, bodyScroll: body.scrollWidth, vw,
    fontAttr: document.querySelector('[data-sim-app]')?.getAttribute('data-sim-font') ?? null,
    rootFont: de.style.fontSize,
    gridClass: grid ? grid.className : null,
    gridW: grid ? Math.round(grid.getBoundingClientRect().width) : null,
    wide: wide.slice(0, 12), cut,
  };
}"""


def run(engine):
    with browser_session(engine) as s:
        page = s.page(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page.goto(base, wait_until="networkidle", timeout=30000)
        page.evaluate("() => window.localStorage.clear()")
        page.evaluate(f"() => window.localStorage.setItem('micro-sim:v3', {SNAP!r})")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
        page.wait_for_selector(".mds-tab-bar button", timeout=15000)
        page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
        page.wait_for_selector("#finance-funds", timeout=15000)
        page.wait_for_timeout(600)
        res100 = page.evaluate("() => { document.documentElement.style.fontSize = '100%'; return 1; }")
        page.wait_for_timeout(400)
        m100 = page.evaluate(MEASURE)
        # المسار الحقيقي: إرجاع الخط إلى 200% كما طبّقته اللقطة
        page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
        page.wait_for_timeout(600)
        m200 = page.evaluate(MEASURE)
        print(f"[{engine}] 100%: scrollWidth={m100['scrollWidth']} vw={m100['vw']} gridW={m100['gridW']} "
              f"wide={len(m100['wide'])} cut={m100['cut']}")
        for w in m100["wide"][:6]:
            print(f"    wide100: {w}")
        print(f"[{engine}] 200%: fontAttr={m200['fontAttr']} rootFont={m200['rootFont']} "
              f"scrollWidth={m200['scrollWidth']} vw={m200['vw']} gridW={m200['gridW']} "
              f"gridClass={m200['gridClass']} wide={len(m200['wide'])} cut={m200['cut']}")
        for w in m200["wide"][:8]:
            print(f"    wide200: {w}")
        page.close()
        return m100, m200


out = {}
for eng in sys.argv[1:] or ["chromium", "webkit"]:
    out[eng] = run(eng)
print(json.dumps({"ok": all(
    m["scrollWidth"] <= m["vw"] and m["cut"] is None
    for pair in out.values() for m in pair
)}, default=str))
server.stop()
shutil.rmtree(serve, ignore_errors=True)
