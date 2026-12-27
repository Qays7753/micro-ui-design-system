#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-probe-ask38.py — إعادة إنتاج فحص 13.38 في لوحة «اسأل» عند المالك:
المعادلة نفسها من design-standard-check.py على كل الأشرطة الأفقية داخل
ورقة اسأل، محركين وبخطي 100% و200%."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session, LocalServer  # noqa: E402

TAG = sys.argv[1] if len(sys.argv) > 1 else "run"

# معادلة الفحص 38 من الأداة (نفس الحدود): ممر يتمرر أفقياً يستوجب طرفاً
# ظاهراً ≥ scroll-peek-min عند حافة الفيض.
ALL_STRIPS_JS = """() => {
  const panel = document.querySelector('[data-ds-check="ask-panel"]');
  if (!panel) return ['ASK PANEL NOT FOUND'];
  const out = [];
  for (const el of [panel, ...panel.querySelectorAll('*')]) {
    const cs = getComputedStyle(el);
    const ofl = cs.overflowX;
    if (ofl !== 'auto' && ofl !== 'scroll' && ofl !== 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0) continue;
    const kids = [...el.children].filter((c) => c.getBoundingClientRect().width > 0);
    out.push({
      cls: el.className.toString().slice(0, 44),
      ofl, scrollW: el.scrollWidth, clientW: el.clientWidth,
      overflows: el.scrollWidth > el.clientWidth + 1,
      kids: kids.length,
      kidWs: kids.map((c) => Math.round(c.getBoundingClientRect().width)).slice(0, 8),
      snap: cs.scrollSnapType,
    });
  }
  return out;
}"""

PEEK_JS = """() => {
  const T = { scrollPeekMin: 24, screenMargin: 16 };
  const out = [];
  const panel = document.querySelector('[data-ds-check="ask-panel"]');
  if (!panel) return ['ASK PANEL NOT FOUND'];
  const els = [...panel.querySelectorAll('*')];
  for (const el of els) {
    const cs = getComputedStyle(el);
    if (cs.overflowX !== 'auto' && cs.overflowX !== 'scroll') continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0) continue;
    const items = [...el.children].filter((c) => c.getBoundingClientRect().width > 0);
    if (items.length < 2) continue;
    const itemWs = items.map((it) => it.getBoundingClientRect().width);
    const touchMin = 48;
    const fullAt320 = innerWidth === 320 && items.length > 1
      && itemWs.every((w) => w >= touchMin - 0.5)
      && itemWs.reduce((a, b) => a + b, 0) >= innerWidth - 2 * T.screenMargin - 0.5;
    if (fullAt320) continue;
    const peek = items.some((it) => {
      const ri = it.getBoundingClientRect();
      const cutLeft = ri.left < r.left - 1 && (ri.right - r.left) >= T.scrollPeekMin;
      const cutRight = (r.right - ri.left) >= T.scrollPeekMin && ri.right > r.right + 1;
      return cutLeft || cutRight;
    });
    const overflows = el.scrollWidth > el.clientWidth + 1;
    if (!peek) {
      out.push({
        cls: el.className.toString().slice(0, 48),
        aria: (el.getAttribute('aria-label') || '').slice(0, 24),
        scrollW: el.scrollWidth, clientW: el.clientWidth, overflows,
        snap: cs.scrollSnapType, padding: cs.scrollPaddingLeft,
        children: items.map((c) => Math.round(c.getBoundingClientRect().width)),
      });
    }
  }
  return out;
}"""


def main():
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="a1-ask38-"))
    sub = serve_root / "micro-ui-design-system"
    sub.mkdir()
    for item in (ROOT / "ds" / "sim" / "dist").iterdir():
        (sub / item.name).symlink_to(item.resolve())
    server = LocalServer(serve_root)
    URL = server.start() + "/micro-ui-design-system/"
    results = {}
    for engine in ("chromium", "webkit"):
        with browser_session(engine) as session:
            for font in (100, 200):
                page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                                    has_touch=True, is_mobile=True)
                key = f"{engine}/f{font}"
                try:
                    page.goto(URL, wait_until="load", timeout=30000)
                    dsc.enter_role(page, "owner", font)
                    # مسار الأداة نفسه: زر الشريط .mds-ask-button في الحالة
                    # الخالية (اقتراحات البداية) — وتفريغ كل الأشرطة
                    # الأفقية داخل اللوحة سواء فشلت أم لا.
                    dsc.tap(page, '.mds-ask-button', "زر اسأل")
                    page.wait_for_selector('[data-ds-check="ask-panel"]', timeout=8000)
                    page.wait_for_timeout(900)
                    results[key] = page.evaluate(ALL_STRIPS_JS)
                except Exception as exc:  # noqa: BLE001
                    results[key] = f"{type(exc).__name__}: {exc}"[:200]
                finally:
                    page.close()
    server.stop()
    out_path = ROOT / "logs" / f"ask38-{TAG}.json"
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", out_path)
    for k, v in sorted(results.items()):
        print(f"[{k}]", json.dumps(v, ensure_ascii=False)[:400])


if __name__ == "__main__":
    main()
