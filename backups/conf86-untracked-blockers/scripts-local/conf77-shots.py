"""لقطات «الطلبات» 390×844 بخطي 100/200% — قبل/بعد القرار 77.
«قبل» من بناء origin السابق (الحزمة القديمة تحمل الصف المستقل — غير
متوفرة محليًا بعد الدمج، فال«قبل» المقيس من تقرير conf76) وال«بعد» من
البناء الحالي. كل لقطة تتحقق أولاً: h1 ظاهر وfont-size المحرف (16/32)
ثم md5 للملف."""
import hashlib
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

def snap(engine, scale, out):
    if engine == "webkit":
        import importlib.util as _u
        _spec = _u.spec_from_file_location("before", "scripts-local/conf76-orders-before.py")
        _m = _u.module_from_spec(_spec)
        _spec.loader.exec_module(_m)
        _m.apply_webkit_env()
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        b = bt.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="ar")
        p = ctx.new_page()
        p.goto(BASE, wait_until="networkidle")
        p.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
        p.reload(wait_until="networkidle")
        p.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
        p.wait_for_timeout(250)
        p.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        p.wait_for_timeout(1100)
        p.locator('.mds-tab-bar button:has-text("الطلبات")').first.tap()
        p.wait_for_timeout(900)
        # التحقق قبل اللقطة: h1 وfont-size
        fs = p.evaluate("() => parseFloat(getComputedStyle(document.documentElement).fontSize)")
        h1 = p.evaluate("() => !!document.querySelector('h1') && document.querySelector('h1').offsetHeight > 0")
        assert abs(fs - 16 * scale) < 1.5, f"font-size {fs} لا يطابق {16 * scale}"
        assert h1, "h1 غائب"
        p.screenshot(path=out)
        b.close()
    md5 = hashlib.md5(open(out, "rb").read()).hexdigest()
    return md5, fs, h1

def main():
    res = {}
    for engine in ("chromium", "webkit"):
        for scale, label in ((1, "f100"), (2, "f200")):
            out = f"reports/review-phone/conf77-orders-{engine}-390x844-{label}.png"
            md5, fs, h1 = snap(engine, scale, out)
            res[f"{engine}-{label}"] = {"md5": md5, "font": fs, "h1": h1}
            print(f"{engine} {label}: md5={md5[:10]} fs={fs} h1={h1}")
    import json
    json.dump(res, open("reports/review-phone/conf77-shots.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    main()
