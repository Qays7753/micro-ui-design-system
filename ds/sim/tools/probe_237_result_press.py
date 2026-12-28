#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_237_result_press — البند 237 (أمر الرابع 29/12): إعادة صياغة
نافذة خروج PageSearch بلا setState متزامن داخل أثر (اشتقاق عند الرسم
والمؤقت وحده يرفع النافذة) — العقد بعدها كما كان:

  الضغط على نتيجة في المالية والطلبات والتوصيل يفتحها، ولا تصل النقرة
  إلى ما خلفها.

يقيس على بناء SEARCH_NEXT_READY=1 (sed مؤقت — المفتاح false على main)
بلمس حقيقية على chromium ‏360×780:
- لكل شاشة: البحث يفتح بلمسة، والكتابة تجد، ولمس أول نتيجة يغلق البحث
  ويفتح الوجهة (الشاشة نفسها للثلاثة — لا «دليل السائقين» ولا ورقة
  ولا شاشة غريبة)، وصنف النافذة --exiting حاضر لحظة الإغلاق وزائل
  بعدها، ولا نقرة تصل إلى عناصر الصفحة خلف البحث، ومدخل الشاشة في
  history.state، ورجوع الهاتف يعيد البحث بجلسته (كلمته ونتائجه)،
  والرجعة الثانية تطوي البحث ولا تخرج من التطبيق.
Usage: uv run python ds/sim/tools/probe_237_result_press.py
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5097
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True

# (اسم الشاشة، تبويبها، كلمة البحث، وجهة النتيجة)
CASES = [
    ("finance", "المالية", "سلمى", "finance"),
    ("orders", "الطلبات", "سلمى", "orders"),
    ("delivery", "التوصيل", "عصارية", "delivery"),
]


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"الخطوة": title, "ماذا حدث": note, "النتيجة": bool(ok)})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=650):
    page.wait_for_timeout(ms)
    page.evaluate(
        "() => document.querySelectorAll('.sim-screen-layer')"
        ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
        " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
        " catch (e) {} }))"
    )


def tap_xy(page, x, y, settle_ms=700):
    """لمس حقيقي بإحداثيات (لا click من JS)."""
    page.touchscreen.tap(x, y)
    settle(page, settle_ms)


def center(loc):
    box = loc.bounding_box()
    return box["x"] + box["width"] / 2, box["y"] + box["height"] / 2


def screen_of(page):
    """الشاشة الحاضرة (طبقة الخروج قد تُبقي السابقة — آخر عنصر هو الحي)."""
    return page.evaluate(
        "() => { const els = document.querySelectorAll('[data-sim-screen-body]');"
        " const alive = [...els].filter((e) => e.isConnected && e.getBoundingClientRect().width > 0);"
        " return alive.length ? alive[alive.length - 1].getAttribute('data-sim-screen-body') : null; }"
    )


def hist_state(page):
    st = page.evaluate("() => JSON.stringify(window.history.state)")
    return st if st and st != "null" else None


# مسجّل النقرات التي تصل إلى عناصر الصفحة خلف البحث (طبقة القارئ
# للمستند): كل نقرة هدفها داخل .mds-page-search-page هي تسلل خلف البحث.
RECORDER_JS = """(on) => {
  window.__behindClicks = [];
  if (!window.__behindRecorder && on) {
    window.__behindRecorder = (e) => {
      const page = e.target && e.target.closest ? e.target.closest('.mds-page-search-page') : null;
      if (page) window.__behindClicks.push((e.target.className || e.target.tagName || '').toString().slice(0, 60));
    };
    document.addEventListener('click', window.__behindRecorder, true);
  }
}"""


def run_case(pw, screen, tab, query, dest):
    print(f"\n=== {screen} ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    settle(page, 400)

    # دور المالك
    owner = page.locator(".mds-object-row", has_text="مالك").first
    owner.wait_for(state="visible", timeout=9000)
    x, y = center(owner)
    tap_xy(page, x, y, 900)

    # التبويب
    tab_el = page.locator(".mds-tab", has_text=tab).first
    tab_el.wait_for(state="visible", timeout=9000)
    x, y = center(tab_el)
    tap_xy(page, x, y, 900)
    check(f"{screen}: التبويب فتح الشاشة", screen_of(page) == screen, f"screen={screen_of(page)}")

    root = page.locator(".mds-page-search")
    check(f"{screen}: المربع مطوي قبل الفتح", "mds-page-search--open" not in (root.get_attribute("class") or ""))

    # فتح البحث بلمسة حقيقية على زر المربع
    opener = page.locator(".mds-page-search-opener")
    x, y = center(opener.first)
    tap_xy(page, x, y, 800)
    focused = page.evaluate("() => document.activeElement && document.activeElement.classList.contains('mds-page-search-input')")
    check(f"{screen}: الفتح بلمسة", "mds-page-search--open" in (root.get_attribute("class") or "") and focused,
          f"open={'mds-page-search--open' in (root.get_attribute('class') or '')} focused={focused}")

    # الكتابة تجد
    page.fill(".mds-page-search-input", query)
    settle(page, 900)  # debounce 250 + رسم
    rows = page.locator(".sim-searchnext-group .mds-object-row")
    n = rows.count()
    check(f"{screen}: الكتابة «{query}» وجدت نتائج", n > 0, f"rows={n}")
    if not n:
        browser.close()
        return

    # تسجيل النقرات التي تصل خلف البحث، ثم لمس أول نتيجة
    page.evaluate(RECORDER_JS, True)
    x, y = center(rows.first)
    tap_xy(page, x, y, 60)  # بعد اللمسة مباشرة: نافذة الخروج حاضرة
    cls_now = root.get_attribute("class") or ""
    exiting_now = "mds-page-search--exiting" in cls_now
    settle(page, 500)
    cls_after = root.get_attribute("class") or ""
    check(f"{screen}: صنف نافذة الخروج حاضر لحظة الإغلاق", exiting_now, f"class={'--exiting' if exiting_now else '—'}")
    check(f"{screen}: صنف النافذة زال بعد النافذة", "mds-page-search--exiting" not in cls_after)

    # العقد: أُغلق البحث وفتح الوجهة ولا شيء خلفها
    closed = "mds-page-search--open" not in cls_after
    scr = screen_of(page)
    sheet = page.evaluate("() => !!document.querySelector('.mds-sheet-panel')")
    weird = scr not in (dest, "market") or sheet
    check(f"{screen}: لمس النتيجة أغلق البحث وفتح الوجهة", closed and scr == dest and not weird,
          f"closed={closed} screen={scr} sheet={sheet}")
    st = hist_state(page)
    check(f"{screen}: مدخل الشاشة في التاريخ", st is not None and '"simScreen"' in st, f"state={st}")

    # لا نقرة وصلت إلى عناصر الصفحة خلف البحث
    behind = page.evaluate("() => window.__behindClicks || []")
    check(f"{screen}: لا نقرة وصلت إلى ما خلف البحث", len(behind) == 0, f"behind={behind}")

    # رجوع الهاتف يعيد البحث بجلسته
    page.go_back()
    settle(page, 900)
    reopened = "mds-page-search--open" in (root.get_attribute("class") or "")
    word = page.evaluate("() => { const i = document.querySelector('.mds-page-search-input'); return i ? i.value : ''; }")
    n2 = page.locator(".sim-searchnext-group .mds-object-row").count()
    check(f"{screen}: رجوع الهاتف أعاد البحث بجلسته", reopened and word == query and n2 > 0,
          f"open={reopened} word={word} rows={n2}")

    # الرجعة الثانية تطوي البحث ولا تخرج من التطبيق (جذر التبويب:
    # المدخلات فوقه استُهلكت فالحالة null ولا يزال في الشاشة)
    page.go_back()
    settle(page, 800)
    folded = "mds-page-search--open" not in (root.get_attribute("class") or "")
    scr2 = screen_of(page)
    st2 = hist_state(page)
    check(f"{screen}: الرجعة الثانية طوت البحث (لا خروج)", folded and scr2 == dest,
          f"folded={folded} screen={scr2} state={st2}")

    page.close()
    ctx.close()
    browser.close()


def main():
    with sync_playwright() as pw:
        for screen, tab, query, dest in CASES:
            run_case(pw, screen, tab, query, dest)
    out = os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "search-next", "probe-237-exit-window.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
    print(f"\n{'PASS' if OK_ALL else 'FAIL'} — {out}")
    sys.exit(0 if OK_ALL else 1)


main()
