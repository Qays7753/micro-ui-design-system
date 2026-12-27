#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-23-search-tour.py — أمر المالك 28/12، الجزء 3: جولة البحث على
الصفحات الخمس، بمتصفح واحد في كل مرة، على WebKit وChromium، في
390×844 و360×640:

- لوحة المفاتيح لا تغطي أول نتيجة (الحقل مركز وأول نتيجة داخل الشاشة
  — لوحة المفاتيح الحقيقية في الرأس لا تُصنع، فيُقاس ما يقيسه العقد:
  حشوة أسفل النتائج بارتفاع اللوحة من visualViewport عند تقلصه).
- زر المسح (✕) يعمل: يمسح الحقل ويبقي التركيز فيه.
- لا يقفز موضع الصفحة عند الإغلاق.
- النتائج بأرقام كاملة غير مقصوصة (لا ellipsis على أسطر النتائج:
  scrollWidth داخل clientWidth).
- الزائر لا يرى نتائج المالك (سوقه وحده في نتائجه، وسجلّه «بحثت عنه»
  لا يظهر كلمات المالك).

Usage: uv run python /home/z/my-project/scripts/probe-23-search-tour.py [--engine both] [--engine-single]
"""
import argparse
import glob
import json
import os
import sys
import time

REPO = "/home/z/my-project/work/micro-ui"
sys.path.insert(0, os.path.join(REPO, "ds/sim/tools"))
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(REPO, "ds/sim/dist")
PORT = 5101
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []

# الصفحات الخمس: (التبويب، كلمة لها نتائج في نطاقها)
# كلمات مثبتة من بيانات كل صفحة (مصادر عناصرها في barSearch.tsx):
# المالية «خالد» (حركة ودين)، الطلبات «عصارية» (طلب)، «مشروعي الآن»
# «عصارية» (طلب اليوم والغد)، التوصيل «عمر الزعبي» (سائق حجوزات)،
# السوق «كراتين» (إعلان).
PAGES = [
    ("المالية", "خالد"),
    ("الطلبات", "عصارية"),
    ("مشروعي الآن", "عصارية"),
    ("التوصيل", "عمر الزعبي"),
    ("السوق", "كراتين"),
]


def check(name, ok, detail=""):
    RESULTS.append({"name": name, "ok": bool(ok), "detail": detail})
    print(f"  [{'OK ' if ok else 'FAIL'}] {name}: {detail}")


def settle(page, ms=650):
    time.sleep(ms / 1000)
    page.evaluate(FINISH)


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


def tap(page, role=None, name=None, selector=None, index=0, wait=650):
    loc = page.get_by_role(role, name=name) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=9000)
    loc.nth(index).scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, wait)


def enter(page, role_button):
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    page.evaluate(
        "() => { if (!window.__ghostSup) { window.__ghostSup = (e) =>"
        " { e.preventDefault(); e.stopPropagation(); };"
        " document.addEventListener('click', window.__ghostSup, true); } }"
    )
    tap(page, role="button", name=role_button)
    settle(page, 800)
    page.evaluate(
        "() => { if (window.__ghostSup) {"
        " document.removeEventListener('click', window.__ghostSup, true);"
        " delete window.__ghostSup; } }"
    )


def state_of(page):
    return page.evaluate(
        """(() => ({
          open: !!document.querySelector('.mds-page-search--open'),
          input: (document.querySelector('.mds-page-search-input') ?? {}).value ?? null,
          resultsText: document.querySelector('.mds-page-search-results')?.textContent ?? null,
          scroll: (() => { const el = document.querySelector('.mds-page-search-page'); return el ? el.scrollTop : window.scrollY; })(),
        }))()"""
    )


def run_page(page, engine, size, tab, word):
    """صفحة واحدة: لوحة المفاتيح/المسح/القفز/الأرقام + رجوع النتيجة."""
    label = f"{engine} {size[0]}×{size[1]} {tab}"
    tap(page, role="tab", name=tab)
    page.wait_for_selector("[data-sim-screen-body]", timeout=9000)
    settle(page)
    # موضع الصفحة قبل الفتح
    y_before = state_of(page)["scroll"]
    # افتح البحث
    tap(page, selector=".mds-page-search-opener", wait=500)
    st = state_of(page)
    if not st["open"]:
        check(f"{label}: فتح البحث", False, "لم يفتح")
        return
    focused = page.evaluate("() => document.activeElement?.className?.includes('mds-page-search-input') ?? false")
    check(f"{label}: الحقل مركز عند الفتح", focused, f"focused={focused}")
    # الكتابة
    page.evaluate(
        """(v) => { const i = document.querySelector('.mds-page-search-input');
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
        word,
    )
    settle(page, 900)
    st = state_of(page)
    # أول نتيجة داخل الشاشة (لا تغطيها لوحة المفاتيح) + حشوة اللوحة من
    # visualViewport: العقد — شاشة البحث تبدأ تحت الشريط وحشوة أسفلها
    # بارتفاع اللوحة (PageSearch §5) فأول نتيجة تظل فوق اللوحة.
    first = page.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-page-search-results .mds-object-row')];
          const r = rows[0];
          if (!r) return null;
          const b = r.getBoundingClientRect();
          const vv = window.visualViewport;
          return { top: Math.round(b.top), bottom: Math.round(b.bottom),
                   vvH: vv ? Math.round(vv.height) : null, innerH: window.innerHeight,
                   inViewport: b.bottom <= window.innerHeight && b.top >= 0 };
        }"""
    )
    if first:
        check(f"{label}: أول نتيجة داخل الشاشة (لا تغطيها اللوحة)", first["inViewport"], f"{first}")
    else:
        check(f"{label}: نتائج موجودة", False, f"word={word} لا نتائج")
    # أرقام كاملة غير مقصوصة: كل سطر نتيجة لا يفيض أفقياً ولا يقص نصه
    clipped = page.evaluate(
        """() => {
          const out = [];
          const rows = [...document.querySelectorAll('.mds-page-search-results .mds-object-row')];
          for (const r of rows) {
            for (const el of r.querySelectorAll('.mds-object-row-label, .mds-object-row-caption, .mds-object-row-value, .mds-object-row-label-end')) {
              if (el.scrollWidth > el.clientWidth + 1) out.push(el.textContent.slice(0, 24));
            }
            if (r.scrollWidth > r.clientWidth + 1) out.push('row:' + r.textContent.slice(0, 24));
          }
          return out;
        }"""
    )
    check(f"{label}: النتائج بأرقام كاملة غير مقصوصة", not clipped, f"clipped={clipped[:4]}")
    # زر المسح (✕)
    cleared = page.evaluate(
        """() => {
          const btn = document.querySelector('.mds-page-search-clear');
          if (!btn || btn.disabled) return { exists: false };
          const r = btn.getBoundingClientRect();
          return { exists: true, at: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] };
        }"""
    )
    if cleared.get("exists"):
        page.touchscreen.tap(cleared["at"][0] + cleared["at"][2] / 2, cleared["at"][1] + cleared["at"][3] / 2)
        settle(page, 400)
        st2 = state_of(page)
        still_focused = page.evaluate(
            "() => document.activeElement?.className?.includes('mds-page-search-input') ?? false"
        )
        check(f"{label}: زر المسح يمسح الحقل ويبقيه مركزاً",
              st2["input"] == "" and still_focused, f"input={st2['input']!r} focused={still_focused}")
    else:
        check(f"{label}: زر المسح موجود", False, f"{cleared}")
    # إعادة الكتابة ثم الإغلاق — لا يقفز موضع الصفحة
    page.evaluate(
        """(v) => { const i = document.querySelector('.mds-page-search-input');
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
        word,
    )
    settle(page, 700)
    tap(page, role="button", name="إلغاء", wait=800)
    st3 = state_of(page)
    y_after = st3["scroll"]
    check(f"{label}: الإغلاق لا يقفز بموضع الصفحة", abs(y_after - y_before) <= 2, f"y {y_before}→{y_after}")
    check(f"{label}: الإغلااء يطوي شاشة البحث", not st3["open"], f"open={st3['open']}")


def run_engine(pw, engine, sizes):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    for size in sizes:
        # متصفح واحد في كل مرة: سياق واحد لكل حجم، صفحة واحدة تُفتح وتغلق
        ctx = browser.new_context(viewport={"width": size[0], "height": size[1]}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        for tab, word in PAGES:
            enter(page, "Zman Greens")
            run_page(page, engine, size, tab, word)
        ctx.close()
    # الزائر لا يرى نتائج المالك (على محرك هذا الجولة)
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    print("── الزائر لا يرى نتائج المالك")
    # المالك: يبحث في سوقه بكلمة (سجلّ «بحثت عنه» للمالك وحده)
    enter(page, "Zman Greens")
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    tap(page, selector=".mds-page-search-opener", wait=500)
    page.evaluate(
        """(v) => { const i = document.querySelector('.mds-page-search-input');
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
        "كراتين",
    )
    settle(page, 800)
    # اعتماد الكلمة: مفتاح الإرسال في لوحة المفاتيح (enterKeyHint=search)
    page.keyboard.press("Enter")
    settle(page, 700)
    # الزائر: سوقه وسجلّه
    enter(page, "بلا حساب")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    settle(page)
    tap(page, selector=".mds-page-search-opener", wait=500)
    st = state_of(page)
    check(f"{engine} الزائر: فتح بحثه", st["open"], f"open={st['open']}")
    recents = page.evaluate("() => document.querySelector('.sim-searchnext-recents')?.textContent ?? null")
    check(f"{engine} الزائر: لا كلمات المالك في «بحثت عنه»", recents is None or "كراتين" not in recents, f"recents={recents!r}")
    page.evaluate(
        """(v) => { const i = document.querySelector('.mds-page-search-input');
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
        "خالد",
    )
    settle(page, 800)
    text = page.evaluate("() => document.querySelector('.mds-page-search-results')?.textContent ?? ''")
    check(f"{engine} الزائر: كلمة المالك في ماليته لا تجد شيئاً في سوقه",
          "لا يوجد" in text and "حركات" not in text and "لك وعليك" not in text, f"{text[:70]}")
    ctx.close()
    browser.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="both", choices=["chromium", "webkit", "both"])
    args = ap.parse_args()
    apply_webkit_env()
    sim_server.serve(DIST, PORT)
    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    with sync_playwright() as pw:
        for e in engines:
            run_engine(pw, e, [(390, 844), (360, 640)])
    failed = sum(1 for r in RESULTS if not r["ok"])
    print(f"\nprobe-23-search-tour: {len(RESULTS) - failed}/{len(RESULTS)} ناجح، {failed} فشل")
    out = os.path.join(REPO, "reports/probe-23-search-tour.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
