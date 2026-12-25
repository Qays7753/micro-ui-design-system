"""تشخيص: لمس نتيجة البحث داخل below — لماذا لا تفتح الحجز؟"""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar", service_workers="block")
    p = ctx.new_page()
    logs = []
    p.on("console", lambda m: logs.append(m.text))
    p.goto("http://127.0.0.1:5077/micro-ui-design-system/", wait_until="networkidle")
    p.reload(wait_until="networkidle")
    p.locator('text=عمر الزعبي').first.tap()
    p.wait_for_timeout(900)
    p.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
    p.wait_for_timeout(700)
    p.locator('.mds-context-bar-box--search').first.tap()
    p.wait_for_timeout(700)
    p.fill('.mds-context-bar-input', "سلمى")
    p.wait_for_timeout(700)
    row = p.locator('.mds-context-bar-below .sim-barsearch-results .mds-object-row').first
    print("rows:", p.locator('.mds-context-bar-below .mds-object-row').count())
    bb = row.bounding_box()
    print("row bbox:", bb)
    # لمسة حقيقية
    p.touchscreen.tap(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
    p.wait_for_timeout(1000)
    scr = p.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")
    print("after touch screen:", scr)
    # لمس ثانٍ إن لم يفتح
    if scr != "driverBooking":
        el = p.evaluate_handle("() => document.querySelector('.mds-context-bar-below .sim-barsearch-results .mds-object-row')")
        el.as_element().tap()
        p.wait_for_timeout(900)
        scr2 = p.evaluate("() => document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body')")
        print("after element.tap screen:", scr2)
        print("console:", [l for l in logs if "error" in l.lower()][:3])
    b.close()
