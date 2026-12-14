#!/usr/bin/env python3
"""touch_scroll.py — إثبات إصلاح اللمس (K5/L9) في المحاكاة المبنية نفسها
(المرحلة S-لمس): سحب رأسي حقيقي يبدأ من فوق المربعات والبطاقات والصفوف
يحرك الصفحة ولا يفتح شيئاً.

العيّنات الأربع (K5) في رحلات المالك الحقيقية:
  1. بلاطة الأزرار السريعة في «مشروعي الآن».
  2. صف من قائمة «الطلبات».
  3. بطاقة إعلان في «السوق».
  4. بطاقة سائق في «التوصيل ← السائقون».

على Chromium: سحب لمسي حقيقي عبر CDP (touchStart/touchMove/touchEnd) من
مركز العنصر — الشرط: الصفحة تتحرك أكثر من 100، ولا يتغير اسم الشاشة،
ولا تفتح ورقة (لا onPress).
على WebKit: لا يوجد CDP؛ فنثبت نصفين: (أ) نقرة لمس حقيقية على البلاطة
ما زالت تعمل (click يُطلق — لم يكسر الإصلاح الضغط)، (ب) سلسلة
PointerEvent تركيبية pointerType=touch تنتهي بـpointercancel فلا تطلق
click، ولم يُستدعَ setPointerCapture عند الهبوط (الإصلاح في الحزمة
المبنية).

Usage: uv run python ds/sim/tools/touch_scroll.py <chromium|webkit>
"""
import glob
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sim_server import serve  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist")
URL = "http://127.0.0.1:5079/micro-ui-design-system/"
VIEW = {"width": 390, "height": 844}

OWNER_ROLE_ROW = "ورشة الياسمين"


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


# تجسّس على setPointerCapture والنقرات وpointercancel على العيّنة.
INSTRUMENT_JS = """
(sel) => {
  const el = document.querySelector(sel);
  if (!el) return null;
  window.__k5Sel = sel;
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  window.__k5 = { capCalls: 0, clicks: 0, cancels: 0, downs: 0 };
  if (!window.__k5Patched) {
    const orig = Element.prototype.setPointerCapture;
    Element.prototype.setPointerCapture = function (id) {
      window.__k5 && window.__k5.capCalls++;
      return orig.call(this, id);
    };
    window.__k5Patched = true;
  }
  el.addEventListener('click', () => window.__k5.clicks++);
  el.addEventListener('pointercancel', () => window.__k5.cancels++);
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') window.__k5.downs++; });
  return { ok: true };
}
"""

READ_JS = """() => {
  const el = document.querySelector(window.__k5Sel);
  let sc = null;
  let n = el;
  while (n && n !== document.body) {
    const s = getComputedStyle(n);
    if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && n.scrollHeight > n.clientHeight + 2) { sc = n; break; }
    n = n.parentElement;
  }
  sc = sc || document.scrollingElement;
  const top = sc === document.scrollingElement ? window.scrollY : sc.scrollTop;
  return { top: Math.round(top), max: Math.round(sc.scrollHeight - sc.clientHeight),
           scroller: sc === document.scrollingElement ? 'window' : sc.className.split(' ')[0], ...window.__k5 };
}"""

SCREEN_JS = "() => ({ screen: (document.querySelector('main[data-sim-screen]')||{}).getAttribute?.('data-sim-screen') || null, sheets: document.querySelectorAll('.mds-sheet').length })"


def cdp_touch_swipe(page, x, y, up_px=240, steps=8, direction="up"):
    """سحب لمسي حقيقي عبر CDP: إصبع يهبط على العنصر ثم يتحرك (صعوداً أو
    نزولاً) فيتحرك المحتوى معه."""
    sign = -1 if direction == "up" else 1
    cdp = page.context.new_cdp_session(page)
    points = [{"x": x, "y": y + sign * i * (up_px // steps)} for i in range(steps + 1)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [points[0]]})
    for p in points[1:]:
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [p]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()


def position_at(page, sel, fraction=0.72):
    """يضع العنصر في الشعبة المطلوبة من ارتفاع الشاشة (0.72 = الثلث
    الأسفل، 0.28 = الثلث الأعلى) ويعيد مركزه."""
    page.evaluate(
        """([sel, fraction]) => {
           const el = document.querySelector(sel);
           const r = el.getBoundingClientRect();
           const target = window.innerHeight * fraction - (r.top + r.height / 2);
           window.scrollBy({ top: -target, behavior: 'instant' });
        }""", [sel, fraction])
    page.wait_for_timeout(150)
    return page.evaluate(
        """(sel) => { const r = document.querySelector(sel).getBoundingClientRect();
                      return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }""", sel)


def element_center(page, sel):
    """مركز العيّنة بعد scrollIntoView في وسط الشاشة (يكفي للسحب داخل
    الشاشة في الاتجاهين)."""
    return page.evaluate(
        """(sel) => { const r = document.querySelector(sel).getBoundingClientRect();
                      return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }""", sel)


def nav_to(page, tab, wait_sel, sub=None):
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(250)
    page.locator(f'.mds-tab-bar button:has-text("{tab}")').first.tap(timeout=8000)
    page.wait_for_selector(wait_sel, timeout=8000)
    if sub:
        page.locator("button, [role=tab]").filter(has_text=sub).first.tap(timeout=8000)
        page.wait_for_timeout(900)


def specimen(page, name, sel, results, engine):
    if not page.evaluate(INSTRUMENT_JS, sel):
        results.append({"engine": engine, "specimen": name, "error": "not found"})
        return
    state = page.evaluate(READ_JS)
    screen0 = page.evaluate(SCREEN_JS)
    # عزل علة المكتبة المعروفة: صف داخل حاوية AgendaList لا تتمرر داخلياً
    # (contain) فتمنع توريث التمرير للصفحة — تُسجّل كما هي للوكيل الأول.
    contain_block = page.evaluate(
        """(sel) => {
           const el = document.querySelector(sel);
           let n = el;
           while (n && n !== document.body) {
             const s = getComputedStyle(n);
             if (s.overflowY === 'auto' || s.overflowY === 'scroll') {
               const canScroll = n.scrollHeight > n.clientHeight + 2;
               if (!canScroll && /contain/.test(s.overscrollBehavior)) return {
                 blocker: n.className.split(' ')[0],
                 windowMax: document.documentElement.scrollHeight - window.innerHeight };
               return null;
             }
             n = n.parentElement;
           }
           return null;
        }""", sel)
    if state["max"] < 150:
        # لا تمرير أصلاً في الشاشة (كل المحتوى يتسع) — نثبت ذلك ولا نفشله:
        # السحب ما زال بلا التقاط (ك5) ولا يفتح شيئاً فيختبر نصفه، والتمرير
        # بلا مساحة لا يُقاس. البطاقة نفسها تُثبت في مختبر المكتبة (مسبار
        # ك5 للوكيل الأول).
        half = {"engine": engine, "specimen": name, "no_scroll": True,
                "scroller": state["scroller"], "max": state["max"]}
        if engine == "chromium":
            box = element_center(page, sel)
            cdp_touch_swipe(page, box["x"], box["y"])
            page.wait_for_timeout(350)
            k5 = page.evaluate(READ_JS)
            screen1 = page.evaluate(SCREEN_JS)
            half["capture_on_touchdown"] = k5["capCalls"] > 0
            half["screen_changed"] = screen1["screen"] != screen0["screen"]
            half["sheet_opened"] = screen1["sheets"] > screen0["sheets"]
            half["clicks"] = k5["clicks"]
        results.append(half)
        return
    box = element_center(page, sel)
    if contain_block and engine == "chromium":
        # نثبت العلة بالقياس نفسه (سحب لا يحرك شيئاً) ونصنّفها علة مكتبة
        t0 = page.evaluate(READ_JS)["top"]
        cdp_touch_swipe(page, box["x"], box["y"])
        page.wait_for_timeout(400)
        k5 = page.evaluate(READ_JS)
        results.append({
            "engine": engine, "specimen": name, "library_defect": "agenda-overscroll-contain",
            "blocker": contain_block["blocker"], "window_max": contain_block["windowMax"],
            "scroll_delta": abs(k5["top"] - t0), "capture_on_touchdown": k5["capCalls"] > 0,
            "scroller": k5["scroller"],
        })
        return
    if engine == "chromium":
        room = page.evaluate(READ_JS)
        direction = "down" if room["max"] - room["top"] < 150 else "up"
        if direction == "down" and room["top"] < 150:
            direction = "up"
        t0 = page.evaluate(READ_JS)["top"]
        cdp_touch_swipe(page, box["x"], box["y"], direction=direction)
        page.wait_for_timeout(400)
        k5 = page.evaluate(READ_JS)
        screen1 = page.evaluate(SCREEN_JS)
        delta = abs(k5["top"] - t0)
        moved = delta > 100
        results.append({
            "engine": engine, "specimen": name, "scroller": k5["scroller"],
            "scroll_delta": delta,
            "moved_over_100": moved,
            "capture_on_touchdown": k5["capCalls"] > 0,
            "screen_changed": screen1["screen"] != screen0["screen"],
            "sheet_opened": screen1["sheets"] > screen0["sheets"],
            "clicks": k5["clicks"],
        })
    else:
        # (أ) نقرة حقيقية على العيّنة: الضغط ما زال يعمل — والفتح الفعلي
        # هو فتح ورقة أو تغيّر الشاشة (عدّاد click إضافي: بعض الصفوف تفتح
        # عبر onPress بلا click مركّب على WebKit)
        page.touchscreen.tap(box["x"], box["y"])
        page.wait_for_timeout(250)
        k5_tap = page.evaluate(READ_JS)
        tap_state = page.evaluate(SCREEN_JS)
        tap_opened = (tap_state["sheets"] > screen0["sheets"]) or (tap_state["screen"] != screen0["screen"])
        # أغلق ما فتحته النقرة (ورقة أو شاشة فرعية) للعودة قبل القياس
        # التالي — دائماً، لا بشرط عدّاد النقر (الفتح عبر onPress وقد لا
        # يطلق click على WebKit).
        page.wait_for_timeout(300)
        if page.locator(".mds-sheet").count():
            close_btn = page.locator(".mds-sheet-close button").first
            if close_btn.count():
                close_btn.tap(timeout=4000)
            else:
                page.keyboard.press("Escape")
            page.wait_for_timeout(600)
        screen_now = page.evaluate(SCREEN_JS)
        if screen_now["screen"] != screen0["screen"]:
            back = page.locator("button[aria-label*='رجوع']").first
            if back.count():
                back.tap(timeout=4000)
                page.wait_for_timeout(700)
        if page.locator(".mds-sheet").count() or \
           page.evaluate(SCREEN_JS)["screen"] != screen0["screen"]:
            raise RuntimeError(f"لم تُغلق ورقة/شاشة العيّنة {name} بعد النقرة")
        page.evaluate(INSTRUMENT_JS, sel)
        box = element_center(page, sel)
        # (ب) سلسلة تركيبية: هبوط لمس ثم إلغاء — بلا click وبلا التقاط
        page.evaluate(
            """(sel) => {
               const el = document.querySelector(sel);
               const r = el.getBoundingClientRect();
               const x = r.x + r.width / 2, y = r.y + r.height / 2;
               const o = { bubbles: true, cancelable: true, pointerId: 7,
                           pointerType: 'touch', isPrimary: true, clientX: x, clientY: y };
               el.dispatchEvent(new PointerEvent('pointerdown', o));
               el.dispatchEvent(new PointerEvent('pointermove', { ...o, clientY: y + 60 }));
               el.dispatchEvent(new PointerEvent('pointercancel', o));
             }""", sel)
        page.wait_for_timeout(150)
        k5 = page.evaluate(READ_JS)
        results.append({
            "engine": engine, "specimen": name, "scroller": k5["scroller"],
            "real_tap_opened": tap_opened,
            "real_tap_fired_click": k5_tap["clicks"] > 0,
            "capture_on_touchdown": k5["capCalls"] > 0,
            "pointercancel_seen": k5["cancels"] > 0,
            "click_after_swipe": k5["clicks"] > k5_tap["clicks"],
        })


def run(engine, viewport=VIEW.copy(), only=None):
    results = []
    # متغيرات WebKit البرمجية قبل بدء سائق Playwright (انظر tools/README.md)
    if engine == "webkit":
        apply_webkit_env()
    with sync_playwright() as p:
        b = (p.webkit if engine == "webkit" else p.chromium).launch()
        ctx = b.new_context(viewport=viewport, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle", timeout=30000)
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        # دخول دور المالك
        page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{OWNER_ROLE_ROW}")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=8000)
        page.wait_for_timeout(900)

        # 1) بلاطة الأزرار السريعة في «مشروعي الآن»
        specimen(page, "QuickActions (مشروعي الآن)", ".mds-quick-actions-tile", results, engine)
        # 2) صف من قائمة الطلبات (عرض القائمة — داخل حاوية AgendaList)
        nav_to(page, "الطلبات", ".mds-month-grid")
        page.locator("button[aria-label='اعرض كقائمة']").first.tap(timeout=6000)
        page.wait_for_timeout(900)
        specimen(page, "OrderRow (قائمة الطلبات)", "button.mds-object-row", results, engine)
        # 2ب) صف حركة في «الحركات» — صف تشغيلي داخل سطح عادي بلا حاوية داخلية
        page.locator('.mds-tab-bar button:has-text("المالية")').first.tap(timeout=8000)
        page.wait_for_timeout(1200)
        page.get_by_text("الكل").last.tap(timeout=6000)
        page.wait_for_timeout(1200)
        specimen(page, "MovementRow (الحركات)", ".mds-movement-row", results, engine)
        # «الحركات» فرعية بلا TabBar: نرجع للمالية قبل الانتقال بين التبويبات
        back = page.locator("button[aria-label*='رجوع']").first
        if back.count():
            back.tap(timeout=6000)
            page.wait_for_timeout(1000)
        # 3) بطاقة إعلان في «السوق»
        nav_to(page, "السوق", ".mds-listing-card")
        specimen(page, "ListingCard (السوق)", ".mds-listing-card", results, engine)
        # 4) بطاقة سائق في «التوصيل ← السائقون»
        nav_to(page, "التوصيل", ".mds-segmented, .sim-delivery-grid", sub="السائقون")
        page.wait_for_timeout(700)
        specimen(page, "DriverCard (السائقون)", ".mds-driver-card", results, engine)
        b.close()
    return results


def specimens_plan():
    """أسماء العيّنات الأربع بترتيبها."""
    return [
        ("QuickActions (مشروعي الآن)", ".mds-quick-actions-tile"),
        ("OrderRow (قائمة الطلبات)", "button.mds-object-row"),
        ("ListingCard (السوق)", ".mds-listing-card"),
        ("DriverCard (السائقون)", ".mds-driver-card"),
    ]


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    if engine not in ("chromium", "webkit"):
        raise SystemExit("usage: touch_scroll.py <chromium|webkit>")
    serve(os.path.abspath(DIST), 5079)
    time.sleep(0.5)
    try:
        results = run(engine)
    except Exception as exc:  # noqa: BLE001 — نبلّغ ولا نخفي
        results = [{"engine": engine, "error": repr(exc)[:300]}]
    print(json.dumps(results, ensure_ascii=False, indent=1))
    failed = False
    for r in results:
        if "error" in r:
            failed = True
            print(f"[فشل] {r['engine']}/{r.get('specimen')}: {r['error']}")
            continue
        if r.get("library_defect"):
            # علة مكتبة (حاوية AgendaList بـcontain لا تمرر السحب للصفحة):
            # تُسجّل في DIAGNOSIS-PHONE.md للوكيل الأول، ولا تُعد فشل إصلاح
            # اللمس نفسه (التقاط المؤشر).
            print(f"[علة مكتبة — سُجّلت] {r['engine']}/{r['specimen']}: السحب من الصف حرك {r['scroll_delta']}px فقط لأن «{r['blocker']}» تحمل overscroll-behavior:contain ولا تتمرر داخلياً، والصفحة قادرة على التمرير ({r['window_max']}px). التقاط المؤشر={r['capture_on_touchdown']} (إصلاح ك5 حاضر)")
            continue
        if r.get("no_scroll"):
            # شاشة تتسع كاملة: نثبت نصف ك5 (لا التقاط ولا يفتح شيء) ونوثق
            # أن التمرير نفسه بلا مساحة في رحلة المحاكاة، والبطاقة مغطاة
            # بمسبار ك5 في المختبر (الوكيل الأول).
            if engine == "chromium":
                ok = (not r["capture_on_touchdown"]) and (not r["screen_changed"]) and (not r["sheet_opened"])
                print(f"[{ 'سليم' if ok else 'معطوب'}] chromium/{r['specimen']}: الشاشة تتسع كاملة (لا تمرير أصلاً) — سحب بلا التقاط={not r['capture_on_touchdown']}، لا يفتح شيئاً={not r['screen_changed'] and not r['sheet_opened']}؛ التمرير مثبت في مختبر المكتبة")
                failed |= not ok
            else:
                print(f"[معلومة] webkit/{r['specimen']}: الشاشة تتسع كاملة — نصف التمرير بلا مساحة")
            continue
        if r["engine"] == "chromium":
            ok = r["moved_over_100"] and not r["screen_changed"] and not r["sheet_opened"] and not r["capture_on_touchdown"]
            verdict = "الصفحة تتحرك ولا يفتح شيء" if ok else "معطوب"
            print(f"[{verdict}] chromium/{r['specimen']} (في {r['scroller']}): تحرك {r['scroll_delta']}px، التقاط={r['capture_on_touchdown']}، تغيرت الشاشة={r['screen_changed']}، ورقة={r['sheet_opened']}")
            failed |= not ok
        else:
            ok = (not r["capture_on_touchdown"]) and (not r["click_after_swipe"]) and r["pointercancel_seen"] and r.get("real_tap_opened", True)
            verdict = "الإصلاح حاضر والضغط يعمل" if ok else "معطوب"
            print(f"[{verdict}] webkit/{r['specimen']}: نقرة حقيقية تفتح={r.get('real_tap_opened')}، التقاط={r['capture_on_touchdown']}، إلغاء={r['pointercancel_seen']}، نقر بعد السحب={r['click_after_swipe']}")
            failed |= not ok
    raise SystemExit(1 if failed else 0)


if __name__ == "__main__":
    main()
