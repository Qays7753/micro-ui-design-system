#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""إعادة حالة chromium 360×200 الناقصة من probe-144-target — بنمط
الالتفاف الموثق (102): الرحلة القياسية تمرّر زر «الكل» تحت شريط
التبويبات على كروميوم/360/200 فيصيبه الtap على الشريط (يفتح
«التوصيل»). هنا نمرّر يدوياً بحيث يقف الزر في وسط العرض الآمن ثم
نلمسه، ثم نمشي منطق المسبار الأم نفسه (تمرير الشاشة كاملة وقياس
كل خانة نهاية) ونحدّث JSON الأم."""
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location("dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location("sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep); _sweep.loader.exec_module(sw)
_tspec = importlib.util.spec_from_file_location("t144", REPO / "scripts-local" / "probe-144-target.py")
t144 = importlib.util.module_from_spec(_tspec); _tspec.loader.exec_module(t144)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    out = None
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                                has_touch=True, is_mobile=True)
            for attempt in range(3):
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of await regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                sw.enter_role_font(page, "owner", 200)
                # المالية يدوياً ثم تمرير آمن ثم لمسة يدوية على «الكل»
                try:
                    dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
                    page.wait_for_timeout(900)
                    page.evaluate("""() => {
                        const el = document.querySelector('[data-section-kind="history"] .mds-section-see-all');
                        if (el) { const r = el.getBoundingClientRect();
                                  window.scrollBy(0, r.top - window.innerHeight * 0.5); }
                    }""")
                    page.wait_for_timeout(400)
                    dsc.tap(page, '[data-section-kind="history"] .mds-section-see-all', "زر الكل في الحركات")
                    page.wait_for_timeout(1500)
                except Exception as exc:
                    print(f"  attempt {attempt}: tap err {exc}")
                    continue
                if dsc.current_screen(page) != "movements":
                    print(f"  attempt {attempt}: screen={dsc.current_screen(page)} (ليست movements)")
                    continue
                agg = {"found": None, "ends": [], "maxEscape": 0.0, "clippedValues": 0, "slotOvers": 0}
                page.evaluate("() => window.scrollTo(0, 0)")
                page.wait_for_timeout(300)
                for _ in range(40):
                    r = page.evaluate(t144.SCROLL_JS)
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
                uniq = {}
                for e in agg["ends"]:
                    uniq[(e["text"], e["slotW"])] = e
                out = {"engine": "chromium", "viewport": 360, "font": 200, "reached": True,
                       "found": agg["found"], "ends": list(uniq.values()),
                       "maxEscape": agg["maxEscape"], "clippedValues": agg["clippedValues"],
                       "slotOvers": agg["slotOvers"]}
                f = agg["found"]
                print(f"  attempt {attempt}: ends={len(out['ends'])} found={bool(f)} "
                      f"slotW={f['slotW'] if f else None} valueW={f['valueW'] if f else None} "
                      f"maxEscape={agg['maxEscape']:.1f} clipped={agg['clippedValues']} "
                      f"slotOvers={agg['slotOvers']}")
                break
            page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    if not out:
        print("FAILED: لم تصل الحالة")
        return 1
    path = REPO / "reports" / "review-phone" / "probe-144-target.json"
    rows = json.load(open(path))
    rows = [r for r in rows if not (r["engine"] == "chromium" and r["viewport"] == 360 and r["font"] == 200)]
    rows.append(out)
    path.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    print("JSON updated:", len(rows), "rows")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
