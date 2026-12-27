"""a5-1227-ask-return-journey.py — عيب المنسق (27/12 الجزء 2-1): إغلاق
محادثة «اسأل» فارغة بلا سؤال لم يحرّك أي قطعة من شعار الزر
(المنسق: MutationObserver بعد الإغلاق صفر). القياس كما قاس المنسق:
مراقب طفرات مقصوص على مكان زر «اسأل» في الشريط، يُركَّب قبل الإغلاق
ويُقرأ بعده — في: محادثة فارغة، وبعد سؤال وجواب، ومن الصفحات الخمس
(مشروعي الآن، المالية، الطلبات، التوصيل، السوق) — محركين.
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

ARM_OBSERVER = """() => {
  const host = document.querySelector('.sim-ask-anchor');
  if (!host) return 'no-anchor';
  window.__m = 0;
  window.__frames = new Set();
  const mo = new MutationObserver(() => {
    window.__m += 1;
    const svg = host.querySelector('svg');
    if (svg) window.__frames.add(svg.outerHTML);
  });
  mo.observe(host, { subtree: true, childList: true, attributes: true, characterData: true });
  window.__mo = mo;
  return 'armed';
}"""

READ_DISARM = """() => {
  const r = { mutations: window.__m || 0, distinctFrames: (window.__frames ? window.__frames.size : 0) };
  if (window.__mo) { window.__mo.disconnect(); window.__mo = null; }
  window.__m = 0; window.__frames = new Set();
  return r;
}"""


def tap(pg, sel, timeout=6000):
    el = pg.query_selector(sel)
    if el is None:
        return False
    el.tap(timeout=timeout)
    return True


def open_ask(pg):
    ok = tap(pg, "[aria-label='اسأل مايكرو']")
    if not ok:
        return 'no-ask-button'
    pg.wait_for_timeout(1500)
    return pg.evaluate("() => !!document.querySelector('.mds-ask-panel')")


def close_ask(pg):
    armed = pg.evaluate(ARM_OBSERVER)
    ok = tap(pg, ".mds-ask-panel-close")
    if not ok:
        return { 'error': 'no-close', 'armed': armed }
    pg.wait_for_timeout(1300)
    r = pg.evaluate(READ_DISARM)
    r['armed'] = armed
    r['stillOpen'] = pg.evaluate("() => !!document.querySelector('.mds-ask-panel')")
    return r


def run_case(pg, ask_and_answer):
    out = {}
    out['opened'] = open_ask(pg)
    if out['opened'] is not True:
        return out
    if ask_and_answer:
        fld = pg.query_selector(".mds-ask-panel textarea, .mds-ask-panel [contenteditable=true]")
        if fld is None:
            out['error'] = 'no-field'
            return out
        fld.tap()
        pg.wait_for_timeout(400)
        pg.keyboard.type("كم صندوقي اليوم؟")
        pg.wait_for_timeout(400)
        send = pg.query_selector(".mds-ask-panel [aria-label*='أرسل']")
        if send is not None:
            send.tap(timeout=4000)
        pg.wait_for_timeout(3000)
        out['answered'] = pg.evaluate("() => !!document.querySelector('.mds-ask-replies, [data-ds-check=\"ask-replies\"]')")
    out['close'] = close_ask(pg)
    return out


def main():
    server = sim_server.serve(DIST, 5097)
    base = "http://127.0.0.1:5097/micro-ui-design-system"
    results = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 360, "height": 740}, has_touch=True)
                pg.set_viewport_size({"width": 360, "height": 740})
                pg.goto(base + "/", wait_until="load")
                pg.wait_for_timeout(1500)
                tap(pg, "text=Zman Greens")
                pg.wait_for_timeout(1800)
                results[f"{engine}-today-empty"] = run_case(pg, False)
                results[f"{engine}-today-questions"] = run_case(pg, True)
                for tab in ("المالية", "الطلبات", "التوصيل", "السوق"):
                    tap(pg, f"[role=tab] >> text={tab}")
                    pg.wait_for_timeout(1400)
                    results[f"{engine}-{tab}-empty"] = run_case(pg, False)
    finally:
        server.shutdown()
    print(json.dumps(results, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
