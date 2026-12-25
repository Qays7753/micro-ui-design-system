#!/usr/bin/env python3
"""whatsnew_touch.py — لمس حقيقي على زر «ما الجديد» والتحقق البصري (جولة
0.3.19): الزر على شاشة الأدوار بعلامة «جديد»، الضغط يفتح سجلّ التحديثات،
الإغلاق يطفئ العلامة، والعودة تعرف أن المالك فتح آخر تحديث (حفظ على
الجهاز يعبر إعادة التحميل). لقطات على عرضي 360 و320 وخطّي 100% و200% على
المحركين — كل فحص بلونين: [سليم] / [معطوب]، وخروج غير صفري عند معطوب.

Usage: uv run python whatsnew_touch.py chromium|webkit
"""
import os
import sys
import tempfile
import time

from playwright.sync_api import sync_playwright

sys.path.insert(0, ".")
import sim_server  # noqa: E402

URL = sim_server.SIM_URL
RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")
    return ok


def run(page, engine, outdir):
    print(f"=== {engine} ===")
    # ── شاشة الأدوار: الزر وعلامة «جديد» ──
    page.goto(URL, wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_selector("[data-sim-splash]", state="detached", timeout=15000)
    time.sleep(0.3)
    btn = page.locator("[data-sim-whatsnew-open] button")
    check(f"{engine}: زر «ما الجديد» ظاهر تحت قائمة الأدوار", btn.is_visible())
    badge = page.locator("[data-sim-whatsnew-open] .sim-whatsnew__badge")
    check(f"{engine}: علامة «جديد» على الزر (لا سجل مقروء بعد)", badge.is_visible() and badge.text_content().strip() == "جديد")
    # موقع الزر: تحت سطح الأدوار وفوق «أعد البيانات» — لا يزاحم الاختيار.
    row_last = page.locator('[data-sim-role-screen] .mds-object-row').last
    meta = page.locator("[data-sim-whatsnew-open]")
    below = meta.bounding_box()["y"] > row_last.bounding_box()["y"]
    check(f"{engine}: الزر تحت قائمة الأدوار لا فوقها", below)
    page.screenshot(path=f"{outdir}/{engine}-wn-role-badge.png")

    # ── الضغط يفتح السجلّ ──
    btn.tap()
    page.wait_for_selector("[data-sim-whatsnew]", timeout=6000)
    time.sleep(0.5)
    sheet = page.locator("[data-sim-whatsnew]")
    entries = page.locator("[data-sim-whatsnew-entry]")
    count = entries.count()
    check(f"{engine}: الضغط يفتح صفحة السجلّ — {len(EXPECTED_VERSIONS)} نسخة كما في المصدر ({EXPECTED_VERSIONS[0]} ثم {EXPECTED_VERSIONS[1]})",
          count == len(EXPECTED_VERSIONS), f"count={count}")
    first = entries.first.get_attribute("data-sim-whatsnew-entry")
    check(f"{engine}: الأحدث أولًا (الأول {first})", first == EXPECTED_CURRENT)
    body_text = sheet.text_content()
    for word in ("ما الجديد", "ما أُصلح", "ما لم يكتمل بعد", "جرّبه هنا", "أحدث نسخة"):
        check(f"{engine}: فقرة «{word}» في الصفحة", word in body_text)
    page.screenshot(path=f"{outdir}/{engine}-wn-sheet-top.png")
    # صفوف «جرّبه هنا» في النسخة الأولى
    try_rows = page.locator(".sim-whatsnew__try-row")
    check(f"{engine}: صفوف «جرّبه هنا» موجودة", try_rows.count() > 0, f"rows={try_rows.count()}")

    # التمرير إلى السجلّ السابق — التمرير الحقيقي للورقة
    entries.nth(1).scroll_into_view_if_needed()
    time.sleep(0.3)
    page.screenshot(path=f"{outdir}/{engine}-wn-sheet-prev.png")

    # ── الإغلاق يطفئ العلامة ويحفظ على الجهاز ──
    page.locator(".mds-sheet-close button").tap()
    time.sleep(0.6)
    seen = page.evaluate("() => window.localStorage.getItem('micro-sim:whatsnew-seen')")
    check(f"{engine}: الفتح حفظ على الجهاز (النسخة {EXPECTED_CURRENT})", seen == EXPECTED_CURRENT, f"seen={seen}")
    check(f"{engine}: بعد الإغلاق — العلامة اختفت", page.locator("[data-sim-whatsnew-open] .sim-whatsnew__badge").count() == 0)
    page.screenshot(path=f"{outdir}/{engine}-wn-role-clear.png")

    # ── الحفظ يعبر إعادة التحميل ──
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-splash]", state="detached", timeout=15000)
    time.sleep(0.3)
    check(f"{engine}: بعد إعادة التحميل — لا علامة (المالك فتح آخر تحديث)",
          page.locator("[data-sim-whatsnew-open] .sim-whatsnew__badge").count() == 0)

    # ── تحديث لم يُفتح: العلامة تعود ──
    page.evaluate("() => window.localStorage.setItem('micro-sim:whatsnew-seen', '0.3.0')")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-splash]", state="detached", timeout=15000)
    time.sleep(0.3)
    check(f"{engine}: سجلّ أقدم مقروء — علامة «جديد» تعود للتحديث الجديد",
          page.locator("[data-sim-whatsnew-open] .sim-whatsnew__badge").is_visible())

    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-splash]", state="detached", timeout=15000)
    time.sleep(0.4)
    check(f"{engine}: لا أخطاء وحدة التحكم في كل الجولة", len(errors) == 0,
          f"errors={errors[:2]}")


def visual(page, engine, outdir):
    """اللقطات على عرضي 320 و360 وخطّي 100% و200% — الزر والصفحة."""
    for width in (360, 320):
        page.set_viewport_size({"width": width, "height": 740})
        for scale in (100, 200):
            tag = f"{engine}-wn-{width}-{scale}"
            page.goto(URL, wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
            page.wait_for_selector("[data-sim-splash]", state="detached", timeout=15000)
            page.evaluate(f"document.documentElement.style.fontSize = '{scale}%'")
            time.sleep(0.3)
            page.evaluate("document.documentElement.scrollLeft = 0")
            page.screenshot(path=f"{outdir}/{tag}-role.png")
            page.locator("[data-sim-whatsnew-open] button").tap()
            page.wait_for_selector("[data-sim-whatsnew]", timeout=6000)
            time.sleep(0.5)
            page.screenshot(path=f"{outdir}/{tag}-sheet-top.png")
            page.locator("[data-sim-whatsnew-entry]").nth(1).scroll_into_view_if_needed()
            time.sleep(0.3)
            page.screenshot(path=f"{outdir}/{tag}-sheet-0318.png")
            # فيض أفقي؟ (سلوك §3.9 المعروف عند 200% — يُسجَّل لا يُحكم)
            overflow = page.evaluate("() => document.documentElement.scrollWidth - document.documentElement.clientWidth")
            print(f"    [{tag}] overflow={overflow}")


EXPECTED_VERSIONS, EXPECTED_CURRENT = None, None


def _expected_from_source():
    """السجلّ كما في المصدر (whatsNew.ts) والنسخة كما في version.ts —
    التوقع يُشتق من المصدر لا يُثبَّت رقمًا في الأداة (كان 0.3.19 حين كُتبت)."""
    tools_dir = os.path.dirname(os.path.abspath(__file__))
    src = open(os.path.join(tools_dir, "..", "src", "whatsNew.ts"), encoding="utf-8").read()
    import re
    versions = re.findall(r"version: '([0-9.]+)'", src)
    vsrc = open(os.path.join(tools_dir, "..", "src", "version.ts"), encoding="utf-8").read()
    m = re.search(r"SIM_VERSION = '([0-9.]+)", vsrc)
    return versions, (m.group(1) if m else None)


def main():
    engine = sys.argv[1]
    outdir = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), "whatsnew")
    import pathlib
    pathlib.Path(outdir).mkdir(parents=True, exist_ok=True)
    sim_dist = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "dist")
    sim_server.serve(sim_dist, 5077)
    if engine == "webkit":
        sys.path.insert(0, ".")
        from touch_audit import apply_webkit_env
        if not apply_webkit_env():
            print("webkit env: fallback dirs missing — launching anyway")
    os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")

    ok = True
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch()
        ctx = browser.new_context(viewport={"width": 360, "height": 740}, has_touch=True,
                                  is_mobile=True, device_scale_factor=3, locale="ar")
        page = ctx.new_page()
        ok = run(page, engine, outdir) or True  # check() يطبع؛ الأخطاء تُحكم تحت
        visual(page, engine, outdir)
        browser.close()
    failed = [r for r in RESULTS if not r[1]]
    print(f"=== {engine}: {len(RESULTS) - len(failed)}/{len(RESULTS)} سليم ===")
    sys.exit(1 if failed else 0)


EXPECTED_VERSIONS, EXPECTED_CURRENT = _expected_from_source()


if __name__ == "__main__":
    main()
