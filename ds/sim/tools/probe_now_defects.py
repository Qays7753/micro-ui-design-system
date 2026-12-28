#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_now_defects — جولة عيوب «مشروعي الآن» (أمر المالك 28/12):
1) لا رمز داخلي (ت1) في بطاقات «يحتاجك».
3) عنوان «اليوم»/«غداً» يحمل العدد الكلي كما في «الطلبات».
4) لا «· —» في آخر سطر صف.
5) هندسة حد البطاقات السفلي عند الزاويتين: أنصاف الأقطار المحسوبة
   لكل بطاقة + تحليل بكسل للحد السفلي (منتصفه وطرفيه) — على 360.
Usage: uv run python ds/sim/tools/probe_now_defects.py [chromium]
"""
import io
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5097
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"title": title, "ok": bool(ok), "note": note})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=600):
    page.wait_for_timeout(ms)


def tap(page, role, name, exact=False):
    loc = page.get_by_role(role, name=name, exact=exact)
    loc.tap()
    settle(page, 700)


def radius_of(style, corner):
    """Computed radius of one corner, px (float→int if whole)."""
    v = style.boundary.get(f"{corner}Radius") if hasattr(style, "boundary") else None
    return v


def analyze_bottom_img(img, border_rgb):
    """Same scan as analyze_bottom but on an already-loaded image."""
    w, h = img.size
    px = img.load()

    def is_border(c):
        return abs(c[0] - border_rgb[0]) <= 12 and abs(c[1] - border_rgb[1]) <= 12 and abs(c[2] - border_rgb[2]) <= 12

    out = []
    for dy in range(0, min(24, h)):
        y = h - 1 - dy
        xs = [x for x in range(w) if is_border(px[x, y])]
        if not xs:
            continue
        out.append((dy, min(xs), max(xs), len(xs)))
    return out


def analyze_bottom(png_bytes, border_rgb):
    """Scan the bottom 22 rows: where do border-colored pixels live on the
    start (right, RTL) and end (left) sides per row? Returns a compact map
    {row_from_bottom: (start_x, end_x, width_of_middle_run)} for the rows
    that contain the border color."""
    img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
    w, h = img.size
    px = img.load()

    def is_border(c):
        return abs(c[0] - border_rgb[0]) <= 12 and abs(c[1] - border_rgb[1]) <= 12 and abs(c[2] - border_rgb[2]) <= 12

    out = []
    for dy in range(0, min(24, h)):
        y = h - 1 - dy
        xs = [x for x in range(w) if is_border(px[x, y])]
        if not xs:
            continue
        # rightmost border pixel (start side in RTL) and leftmost (end side)
        out.append((dy, min(xs), max(xs), len(xs)))
    return out


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "chromium"
    width = 360
    font = "100%"
    for a in sys.argv[2:]:
        if a.startswith("--width="):
            width = int(a.split("=")[1])
        if a.startswith("--font="):
            font = a.split("=")[1]
    if engine == "webkit":
        import glob as _glob
        installs = sorted(_glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
        if not installs:
            print("webkit env غير متاح")
            sys.exit(2)
        sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
        egl_vendor = os.path.join(sysdir, "egl_vendor")
        dri = os.path.join(sysdir, "lib", "dri")
        for k, v in {
            "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
            "LIBGL_DRIVERS_PATH": dri,
        }.items():
            os.environ.setdefault(k, v)
    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        dpr = 1
        negative = "--negative" in sys.argv
        for a in sys.argv[2:]:
            if a.startswith("--dpr="):
                dpr = float(a.split("=")[1])
        ctx = browser.new_context(viewport={"width": width, "height": 780}, has_touch=True, is_mobile=True, device_scale_factor=dpr)
        if font != "100%":
            ctx.add_init_script(f"document.documentElement.style.fontSize = '{font}';")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("() => window.localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
        settle(page, 800)
        # البند 228: بلا أي كبت — درع نافذة الدخول يبتلع النقرة المصنّعة
        tap(page, "button", "Zman Greens")
        settle(page, 900)
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=9000)
        settle(page, 700)

        # حالة المالك الحقيقية المحتملة: صندوق تحت الصفر — بطاقة الموقف
        if negative:
            tap(page, "button", "مصروف أو شراء")
            page.wait_for_selector('.mds-sheet-panel:has-text("مصروف أو شراء")', timeout=9000)
            settle(page, 500)
            inp = page.locator(".mds-amount-field-input").first
            inp.wait_for(state="visible", timeout=9000)
            inp.fill("99000000")
            settle(page, 300)
            tap(page, "radio", "مواد وتغليف")
            settle(page, 300)
            tap(page, "button", "الكاش")
            settle(page, 300)
            tap(page, "button", "حفظ", exact=True)
            settle(page, 1800)
            page.wait_for_selector('[data-sim-screen-body="today"]', timeout=9000)
            settle(page, 700)
            has_situation = page.locator(".sim-situation-card").count() > 0
            print("situation card present:", has_situation)

        # جولة العيب 5: ورقة «كل ما يحتاجك» — بطاقات القوقرة (DebtCard
        # وOrderCard) داخل الورقة هي «البطاقة السفلي» المحتملة.
        if "--sheet" in sys.argv:
            page.get_by_text("الكل", exact=True).first.tap()
            settle(page, 1200)
            page.wait_for_selector(".mds-sheet-panel", timeout=9000)
            settle(page, 900)
            full_png2 = page.screenshot(full_page=False)
            img2 = Image.open(io.BytesIO(full_png2)).convert("RGB")
            shell_cards = page.evaluate(
                """() => Array.from(document.querySelectorAll('.mds-card-shell')).map(e => {
                     const r = e.getBoundingClientRect();
                     const s = getComputedStyle(e);
                     return { cls: String(e.className), x: r.x, y: r.y, w: r.width, h: r.height,
                              bw: s.borderBottomWidth, bc: s.borderBottomColor,
                              rBR: s.borderBottomRightRadius, rBL: s.borderBottomLeftRadius };
                   })"""
            )
            print(f"\nsheet shell cards: {len(shell_cards)}")
            for c in shell_cards:
                if c["bw"] in ("0px", 0):
                    continue
                print(f"  {c['cls'][:50]} box={c['w']:.0f}x{c['h']:.0f} bw={c['bw']} bc={c['bc']} BR={c['rBR']} BL={c['rBL']}")
                rgb = tuple(int(v) for v in c["bc"].replace("rgb(", "").replace(")", "").split(",")[:3])
                crop = img2.crop((int(c["x"]), int(c["y"]), int(c["x"] + c["w"]), int(c["y"] + c["h"])))
                rows = analyze_bottom_img(crop, rgb)
                print("    bottom rows:", rows[:10])
            browser.close()
            print("\n" + ("PASS" if OK_ALL else "FAIL موجود"))
            sys.exit(0 if OK_ALL else 1)

        sentences = page.eval_on_selector_all(
            ".mds-next-action-sentence",
            "els => els.map(e => e.textContent.trim())",
        )
        print("sentences:", sentences)
        import re
        bad = [s for s in sentences if re.search(r"[\u062A][0-9]", s or "")]
        check("البند 1: بطاقات يحتاجك بلا رمز داخلي (ت1)", not bad, f"sentences={sentences}")
        quote_ok = any("عمر الزعبي" in (s or "") and "توصيل طلب 1175" in (s or "") for s in sentences)
        check("البند 1: جملة العرض تعرّف السائق وطلبه", quote_ok)

        # كل نصوص الشاشة الظاهرة: لا «تN»
        body_text = page.eval_on_selector(
            '[data-sim-screen-body="today"]', "e => e.innerText",
        ) or ""
        codes = re.findall(r"\S*[\u062A][0-9]\S*", body_text)
        check("البند 1: الشاشة كلها بلا «تN»", not codes, f"found={codes}")

        # ── العيب 4: لا «· —» في آخر سطر الصفوف ──────────────────────
        caps = page.eval_on_selector_all(
            ".mds-order-row-caption",
            "els => els.map(e => e.textContent.trim())",
        )
        trail = [c for c in caps if c.endswith("—") or "· —" in c]
        check("البند 4: لا «· —» في آخر سطر الصفوف", not trail, f"offenders={trail[:3]}")
        print("captions sample:", caps[:4])

        # ── العيب 3: العدد الكلي بجانب عنوان اليوم وغداً ──────────────
        today_head = page.eval_on_selector(
            ".sim-day-group--today", "e => e.textContent.trim()",
        ) or ""
        check("البند 3: عنوان اليوم يحمل عدداً", "اليوم" in today_head and today_head != "اليوم", f"heading={today_head!r}")
        rows_today = page.eval_on_selector_all(
            ".sim-day-group--today ~ .mds-order-row",
            "els => els.length",
        )
        print("rows after today heading:", rows_today)
        tmr_head = page.eval_on_selector(
            ".sim-day-group:not(.sim-day-group--today)", "e => e.textContent.trim()",
        ) or ""
        check("البند 3: عنوان غداً يحمل عدداً", "غداً" in tmr_head and tmr_head != "غداً", f"heading={tmr_head!r}")
        # مطابقة الطلبات: نفس العدد
        tap(page, "tab", "الطلبات")
        settle(page, 1200)
        orders_head = page.eval_on_selector(
            ".sim-ordcal-hd__main, .mds-agenda-list-heading--day",
            "e => e.textContent.trim()",
        ) or ""
        print("orders today header:", orders_head[:80])
        same = ("13" in orders_head) == ("13" in today_head)
        check("البند 3: عنوان اليوم في الطلبات يحمل العدد نفسه", same, f"orders={orders_head[:40]!r} vs now={today_head!r}")
        tap(page, "tab", "مشروعي الآن", exact=True)
        settle(page, 1200)
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=9000)
        settle(page, 500)

        print(f"\n== engine={engine} width={width} font={font}")
        # صورة كاملة واحدة ثم قص كل بطاقة منها — بلا ميكانيكا القص
        # والتمرير: الصورة الكاملة بإحداثيات المستند كلها متاحة.
        page.evaluate("() => window.scrollTo(0, 0)")
        settle(page, 400)
        full_png = page.screenshot(full_page=True)
        full_img = Image.open(io.BytesIO(full_png)).convert("RGB")
        card_loc = page.locator(
            ".mds-surface, .mds-tile, .mds-next-action-card, .sim-situation-card"
        )
        total = card_loc.count()
        print(f"\ncards total: {total}")
        for i in range(total):
            el = card_loc.nth(i)
            info = el.evaluate(
                """e => {
                  const r = e.getBoundingClientRect();
                  const s = getComputedStyle(e);
                  return {
                    cls: String(e.className),
                    x: r.x + window.scrollX, y: r.y + window.scrollY,
                    w: r.width, h: r.height,
                    bw: s.borderBottomWidth, bc: s.borderBottomColor,
                    rTL: s.borderTopLeftRadius, rTR: s.borderTopRightRadius,
                    rBR: s.borderBottomRightRadius, rBL: s.borderBottomLeftRadius,
                  };
                }"""
            )
            if info["w"] < 40 or info["h"] < 30:
                continue
            print(f"\ncard {i}: {info['cls'][:70]}")
            print(f"  box={info['w']:.0f}x{info['h']:.0f} bw={info['bw']} bc={info['bc']} radii TL={info['rTL']} TR={info['rTR']} BR={info['rBR']} BL={info['rBL']}")
            if info["bw"] in ("0px", 0):
                continue
            rgb = tuple(int(v) for v in info["bc"].replace("rgb(", "").replace(")", "").split(",")[:3])
            x0, y0 = int(round(info["x"] * dpr)), int(round(info["y"] * dpr))
            w, h = int(round(info["w"] * dpr)), int(round(info["h"] * dpr))
            crop_img = full_img.crop((x0, y0, x0 + w, y0 + h))
            rows = analyze_bottom_img(crop_img, rgb)
            print("  bottom border rows (dy,minx,maxx,count):", rows[:10])

        browser.close()
    print("\n" + ("PASS" if OK_ALL else "FAIL موجود"))
    sys.exit(0 if OK_ALL else 1)


if __name__ == "__main__":
    main()
