#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a1-drawer-measure.py — قياس درج الأزرار السريعة (القرار 81ب — الجزء 1
من جولة تركيب المحاكاة) على chromium بمس حقيقي 360×780:

(أ) الهندسة في «مشروعي الآن» و«المالية»: أربعة أزرار كاملة داخل الممر
    وظهور ≥24 من الخامس عند الحافة، وكل تسمية سطر واحد، والارتفاع 68،
    وعرض الزر (72 على 360 — §2.3).
(ب) السحب الأفقي على الدرج (لمس CDP): يمرّر الدرج ولا يفعّل زراً ولا
    يبدّل الشاشة، والتمرير العمودي فوقه يمرّر الصفحة.
(ج) الرجوع إلى الشاشة يعيد الدرج إلى أوله (scrollLeft صفر).
(د) لمسة «سداد» تفتح نموذج التحصيل مقفولاً على السداد (لا سؤال
    «العملية») — إثبات أن مسار ui/openSheet يعمل على البناء الحي.

الناتج: تقارير مطبوعة + reports/a1-drawer/part1-drawer.json
"""
import json
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

OUT = REPO / "reports" / "a1-drawer" / "part1-drawer.json"

GEOM = r"""((screen) => {
  const sc = document.querySelector(`[data-sim-screen-body="${screen}"] .mds-quick-actions-drawer-scroller`);
  if (!sc) return null;
  const r = sc.getBoundingClientRect();
  const tiles = [...sc.querySelectorAll('button.mds-quick-actions-tile')].map((t) => {
    const b = t.getBoundingClientRect();
    const lab = t.querySelector('.mds-quick-actions-tile-label');
    const lb = lab.getBoundingClientRect();
    const cs = getComputedStyle(lab);
    const lh = parseFloat(cs.lineHeight) || lb.height;
    return {
      x: Math.round(b.x * 10) / 10, w: Math.round(b.width * 10) / 10,
      h: Math.round(b.height * 10) / 10,
      label: lab.textContent, labelH: Math.round(lb.height * 10) / 10,
      labelLines: lb.height > lh + 1 ? 2 : 1,
      peekLeft: Math.round((b.right - r.left) * 10) / 10,
      inside: b.x >= r.x - 0.5 && b.right <= r.right + 0.5,
    };
  });
  const root = sc.closest('.mds-quick-actions-drawer').getBoundingClientRect();
  return {
    screen,
    scroller: { x: r.x, y: r.y, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 },
    rootH: Math.round(root.height * 10) / 10,
    scrollLeft: sc.scrollLeft, scrollWidth: sc.scrollWidth, clientWidth: sc.clientWidth,
    tiles,
    windowScrollY: window.scrollY,
    screenNow: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),
    sheets: [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label')),
  };
})"""

STATE = r"""(() => ({
  screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),
  sheets: [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label')),
  scrollY: window.scrollY,
  drawerScroll: (() => {
    const sc = document.querySelector('.mds-quick-actions-drawer-scroller');
    return sc ? sc.scrollLeft : null;
  })(),
}))"""


def tap_text(page, text, exact=True):
    """لمسة locator.tap (تلتزم actionability وقنوات اللمس الصحيحة)
    — touchscreen.tap الخام لا يفعّل usePress على هذه البنية."""
    candidates = [
        lambda: page.get_by_role("tab", name=text, exact=True),
        lambda: page.locator(".mds-object-row", has_text=text).first,
        lambda: page.locator(".mds-quick-actions-tile", has_text=text).first,
        lambda: page.get_by_role("button", name=text, exact=True).first,
        lambda: page.get_by_text(text, exact=exact).first,
    ]
    last_err = None
    for make in candidates:
        try:
            loc = make()
            loc.tap(timeout=6000)
            time.sleep(0.6)
            return
        except Exception as e:  # noqa: BLE001 — جرب المصادر بالترتيب
            last_err = e
    raise AssertionError(f"tap_text: لم أستطع لمس «{text}»: {last_err}")


def touch_drag(cdp, x0, y0, dx, dy, steps=10):
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x0, "y": y0}]})
    for i in range(1, steps + 1):
        cdp.send("Input.dispatchTouchEvent", {
            "type": "touchMove",
            "touchPoints": [{"x": x0 + dx * i / steps, "y": y0 + dy * i / steps}],
        })
        time.sleep(0.016)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    time.sleep(0.8)


def close_any_sheet(page):
    """تهدئة ورقة المهام التي قد تفتح آلياً بعد توست الدخول (نمط touch_audit)."""
    try:
        page.get_by_role("button", name="أغلق", exact=True).last.tap(timeout=3000)
        time.sleep(0.9)
        return True
    except Exception:  # noqa: BLE001 — لا ورقة مفتوحة
        return False


def main():
    result = {}
    # أساس PWA /micro-ui-design-system/: جذر خدمة مؤقت برابط رمزي إلى
    # بناء المحاكاة (النمط نفسه في أداة 13 عند خدمة sim dist).
    import os
    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="a1-drawer-serve-"))
    link = serve_root / "micro-ui-design-system"
    os.symlink((REPO / "ds" / "sim" / "dist").resolve(), link)
    server = LocalServer(serve_root)
    base = server.start() + "/micro-ui-design-system/"
    print("target:", base)
    try:
        with browser_session("chromium") as s:
            # جلسة لمس حقيقية كما في touch_audit (hasTouch+isMobile)
            ctx = s._browser.new_context(viewport={"width": 360, "height": 780},
                                         has_touch=True, is_mobile=True, locale="ar")
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.goto(base, wait_until="networkidle", timeout=40000)
            page.evaluate("async () => { try { const rs = await navigator.serviceWorker.getRegistrations(); for (const r of await rs) await r.unregister(); const ks = await caches.keys(); for (const k of ks) await caches.delete(k); } catch {} }")
            page.reload(wait_until="networkidle")
            cdp = ctx.new_cdp_session(page)

            # دخول المالك (نمط touch_audit: صف mds-object-row في شاشة الأدوار)
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            tap_text(page, "ورشة الياسمين للخياطة")
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            # تهدئة توست المهام (3 ثوان) وورقته الآلية إن فتحت
            time.sleep(4.2)
            close_any_sheet(page)
            time.sleep(1.0)

            # (أ) هندسة «مشروعي الآن»
            g = page.evaluate(GEOM, "today")
            result["today"] = g
            print("TODAY geom:", json.dumps({k: g[k] for k in ("rootH", "scroller", "scrollLeft")}, ensure_ascii=False))
            for t in g["tiles"]:
                print("  tile", t["label"], t["w"], "x", t["x"], "h", t["h"], "labelH", t["labelH"], "lines", t["labelLines"], "inside", t["inside"], "peekLeft", t["peekLeft"])

            # (ب) سحب أفقي على الدرج: لا زر يُفعّل ولا شاشة تتبدل
            sc_rect = g["scroller"]
            y = sc_rect["y"] + sc_rect["h"] / 2
            before = page.evaluate(STATE)
            touch_drag(cdp, 180, y, 150, 0)  # سحب يميناً (RTL: يكشف الأزرار التالية)
            after_h = page.evaluate(STATE)
            scrolled_h = after_h["drawerScroll"] != before["drawerScroll"]
            result["hswipe"] = {"before": before, "after": after_h, "scrolled": scrolled_h,
                                "ok": scrolled_h and after_h["sheets"] == [] and after_h["screen"] == "today"}
            print("HSWIPE scrolled:", scrolled_h, "| sheets:", after_h["sheets"], "| screen:", after_h["screen"])

            # التمرير العمودي فوق الدرج يمرر الصفحة
            page.evaluate("window.scrollTo(0, 400)")
            time.sleep(0.3)
            bv = page.evaluate(STATE)
            touch_drag(cdp, 180, y, 0, -180)  # سحب للأعلى فوق الدرج
            av = page.evaluate(STATE)
            result["vswipe"] = {"beforeY": bv["scrollY"], "afterY": av["scrollY"],
                                "ok": av["scrollY"] >= bv["scrollY"] + 60}  # الصفحة مرّت فعلاً
            print("VSWIPE scrollY:", bv["scrollY"], "→", av["scrollY"])

            # (ج) الرجوع إلى الشاشة يعيده إلى أوله
            tap_text(page, "الطلبات")
            page.wait_for_selector('[data-sim-screen-body="orders"]', timeout=15000)
            time.sleep(0.8)
            tap_text(page, "مشروعي الآن")
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=15000)
            time.sleep(0.8)
            back_state = page.evaluate(STATE)
            result["back_restore"] = {"drawerScroll": back_state["drawerScroll"],
                                      "ok": back_state["drawerScroll"] == 0}
            print("BACK drawerScroll:", back_state["drawerScroll"])

            # (د) لمسة «سداد» تفتح نموذج التحصيل مقفولاً على السداد
            tap_text(page, "سداد")
            time.sleep(0.9)
            sheet = page.evaluate(r"""(() => {
              const sheets = [...document.querySelectorAll('.mds-sheet')];
              const top = sheets[sheets.length - 1];
              if (!top) return null;
              return {
                title: top.querySelector('.mds-sheet-title')?.textContent ?? top.getAttribute('aria-label'),
                hasDirectionQ: !!top.querySelector('[role="radiogroup"][aria-label="العملية"]'),
                hasTazamud: !!top.querySelector('.mds-control-row') && !!([...top.querySelectorAll('*')].find((e) => e.textContent === 'التزام سابق')),
              };
            })()""")
            result["sadad"] = sheet
            print("SADAD sheet:", json.dumps(sheet, ensure_ascii=False))
            # أغلق الورقة
            close_any_sheet(page)

            # (أ) هندسة «المالية»
            tap_text(page, "المالية")
            page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=15000)
            time.sleep(1.0)
            gf = page.evaluate(GEOM, "finance")
            result["finance"] = gf
            print("FINANCE geom:", json.dumps({k: gf[k] for k in ("rootH", "scroller", "scrollLeft")}, ensure_ascii=False))
            for t in gf["tiles"]:
                print("  tile", t["label"], t["w"], "x", t["x"], "h", t["h"], "labelH", t["labelH"], "lines", t["labelLines"], "inside", t["inside"], "peekLeft", t["peekLeft"])

            result["pageerrors"] = errors
            page.close()
            ctx.close()
    finally:
        server.stop()

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote", OUT)

    # الحكم
    ok = True
    for name in ("today", "finance"):
        g = result.get(name)
        if not g:
            ok = False
            print(f"FAIL {name}: لا هندسة")
            continue
        first4 = all(t["inside"] for t in g["tiles"][:4])
        fifth = len(g["tiles"]) > 4 and g["tiles"][4]["peekLeft"] >= 23.5
        labels1 = all(t["labelLines"] == 1 for t in g["tiles"])
        h68 = abs(g["rootH"] - 68) <= 1
        w72 = all(abs(t["w"] - 72) <= 1 for t in g["tiles"])
        print(f"{name}: first4={first4} fifth24={fifth} labels1={labels1} h68={h68} w72={w72}")
        ok = ok and first4 and fifth and labels1 and h68 and w72
    ok = ok and result.get("hswipe", {}).get("ok") and result.get("back_restore", {}).get("ok")
    ok = ok and result.get("vswipe", {}).get("ok")
    sd = result.get("sadad") or {}
    ok = ok and sd.get("title") == "تحصيل أو سداد" and sd.get("hasDirectionQ") is False and sd.get("hasTazamud") is True
    ok = ok and not result.get("pageerrors")
    print("PART1 DRAWER:", "PASS" if ok else "FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
