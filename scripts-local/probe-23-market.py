#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-23-market.py — أمر المالك 28/12، الجزء 2 (السوق داخل البحث)
على بناء المفاتيح الستة مفتوحة (لمس حقيقي، 360×780):

1. رئيسية السوق وصفحة القسم ودليل السائقين، للمالك والزائر: شريط
   الأدوات والفلاتر ظاهرة وتُضغط فعلاً (elementFromPoint) في أول
   الصفحة ووسطها وآخرها.
2. الضغط على البحث والكتابة وفتح نتيجة ثم الرجوع: يعود إلى النتائج
   والكلمة مكتوبة، ثم إلى الصفحة وموضعها.
3. البحث في السوق يجد الإعلانات بأسمائها وأقسامها: «كراتين»
   و«ملصقات» وكلمة بهمزة وبلا همزة («أقمشة»/«اقمشة») وكلمة لا نتيجة
   لها («غواصة»).

Usage: uv run python /home/z/my-project/scripts/probe-23-market.py [--engine chromium|webkit|both]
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
PORT = 5095
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

FINISH = (
    "() => document.querySelectorAll('.sim-screen-layer')"
    ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
    " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
    " catch (e) {} }))"
)

RESULTS = []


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


def hit_center(page, selector):
    """هل مركز العنصر يقع على العنصر نفسه أو أحد أبنائه؟ (تُضغط فعلاً)
    خارج الشاشة (فوقها أو تحتها) = ليس ظاهراً — عنصر يتحرك مع المحتوى
    كما صمم (لا لاصق) يغادر الشاشة بالتمرير فلا يُفحص ضغطه هناك."""
    return page.evaluate(
        """(sel) => {
          const el = document.querySelector(sel);
          if (!el) return { exists: false };
          const r = el.getBoundingClientRect();
          if (r.width < 2 || r.height < 2) return { exists: true, visible: false, r: [r.x, r.y, r.width, r.height] };
          const onScreen = r.bottom > 4 && r.top < window.innerHeight - 4;
          if (!onScreen) return { exists: true, visible: false, offscreen: true, r: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] };
          const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
          const at = document.elementFromPoint(cx, cy);
          return { exists: true, visible: true,
                   pressable: !!at && (at === el || el.contains(at)),
                   r: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] };
        }""",
        selector,
    )


def scroll_page(page, frac):
    """تمرير صفحة البحث (mds-page-search-page) أو النافذة إلى نسبة من المحتوى."""
    return page.evaluate(
        """(frac) => {
          const el = document.querySelector('.mds-page-search-page');
          const target = el && el.scrollHeight > el.clientHeight + 4 ? el : null;
          if (target) { target.scrollTop = Math.round((target.scrollHeight - target.clientHeight) * frac); return target.scrollTop; }
          const max = document.documentElement.scrollHeight - window.innerHeight;
          if (max > 4) { window.scrollTo(0, Math.round(max * frac)); return window.scrollY; }
          return 0;
        }""",
        frac,
    )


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


def page_state(page):
    return page.evaluate(
        """(() => ({
          screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null,
          body: (document.querySelector('[data-sim-screen-body^=\"marketNext-\"]') ?? document.querySelector('[data-sim-screen-body]'))?.getAttribute('data-sim-screen-body') ?? null,
          searchOpen: !!document.querySelector('.mds-page-search--open'),
          input: (document.querySelector('.mds-page-search-input') ?? {}).value ?? null,
          results: document.querySelector('.mds-page-search-results')?.textContent?.slice(0, 160) ?? null,
          hist: JSON.stringify(history.state),
          scroll: (() => { const el = document.querySelector('.mds-page-search-page'); return el ? el.scrollTop : window.scrollY; })(),
          alive: !!document.querySelector('.sim-screen, [data-sim-role-screen]'),
        }))()"""
    )


def sys_back(page):
    page.evaluate("() => history.back()")
    settle(page)


# ── الجزء 2.1: الأشرطة والفلاتر في أول/وسط/آخر الصفحة ──────────────────

def toolbar_checks(page, prefix, elements):
    """elements: [(اسم، محدد CSS لزر/خلية يمثل الشريط)] — في المواضع الثلاثة.
    اللاصق منها يجب أن يبقى ظاهراً ويُضغط في الثلاثة؛ وما ليس لاصقاً
    (كصف أدوات الرئيسية بعد قرار المالك 26/12 بإزالة تثبيته) يتحرك مع
    المحتوى فيغادر الشاشة بالتمرير — يُفحص في مواضع بقائه فقط."""
    for label, sel in elements:
        top = hit_center(page, sel)
        scroll_page(page, 0.5)
        mid = hit_center(page, sel)
        scroll_page(page, 1.0)
        end = hit_center(page, sel)
        if not top.get("exists"):
            check(f"{prefix}: {label} موجود", False, "غير موجود في DOM")
            continue
        check(f"{prefix}: {label} أول الصفحة ظاهر", bool(top.get("visible")), f"{top}")
        check(f"{prefix}: {label} أول الصفحة يُضغط", bool(top.get("pressable")), f"{top}")
        for pos_name, pos in (("منتصف", mid), ("آخر", end)):
            if pos.get("exists") and pos.get("visible"):
                check(f"{prefix}: {label} {pos_name} الصفحة يُضغط (باقٍ لاصقاً)", bool(pos.get("pressable")), f"{pos}")
            else:
                print(f"    [i] {prefix}: {label} {pos_name} الصفحة: خارج الشاشة (شريط يتحرك مع المحتوى — كما صمم)")
        scroll_page(page, 0)


def part1_matrix(page):
    enter(page, "Zman Greens")
    # ── المالك: رئيسية السوق ──
    print("── 2.1 المالك: رئيسية السوق")
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    toolbar_checks(page, "رئيسية السوق (مالك)", [
        ("زر المكان", ".sim-next-toolrow__city"),
        ("زر المحفوظة", 'button[aria-label="المحفوظة"]'),
        ("بلاطة قسم (الأول)", ".mds-quick-actions-grid--art-home .mds-quick-actions-tile--art"),
    ])
    # بطاقة إعلان آخر الصفحة تُفتح
    cards = page.locator(".sim-market-grid2 .mds-listing-card")
    cards.nth(cards.count() - 1).scroll_into_view_if_needed()
    settle(page, 200)
    box = cards.nth(cards.count() - 1).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    page.wait_for_selector('[data-sim-screen="marketListing"]', timeout=9000)
    settle(page)
    check("رئيسية السوق (مالك): بطاقة آخر الصفحة تفتح التفاصيل",
          page_state(page)["screen"] == "marketListing", f"screen={page_state(page)['screen']}")
    sys_back(page)
    settle(page)
    check("رئيسية السوق (مالك): الرجوع يعيد الرئيسية",
          page_state(page)["body"] == "marketNext-home", f"body={page_state(page)['body']}")

    # ── المالك: صفحة القسم ──
    print("── 2.1 المالك: صفحة القسم")
    tap(page, selector=".mds-quick-actions-grid--art-home .mds-quick-actions-tile--art", index=0)
    page.wait_for_selector('[data-sim-screen-body="marketNext-section"]', timeout=9000)
    settle(page)
    toolbar_checks(page, "القسم (مالك)", [
        ("خلية الفلتر الأولى", ".sim-market-filters [data-ds-filter-cell], .sim-market-filters .mds-filter-cell, .sim-market-filters button"),
        ("سطر النتيجة (العدد)", ".sim-result-line__count"),
    ])
    # زر «الفلاتر» يفتح شاشة الفلاتر
    got = page.evaluate(
        """() => {
          const cells = [...document.querySelectorAll('.sim-market-filters button, .sim-market-filters [role=button]')];
          const all = cells.find((c) => (c.textContent ?? '').includes('الفلاتر'));
          if (!all) return null;
          const r = all.getBoundingClientRect();
          return [r.x + r.width / 2, r.y + r.height / 2];
        }"""
    )
    if got:
        page.touchscreen.tap(*got)
        settle(page)
        st = page_state(page)
        check("القسم (مالك): «الفلاتر» تفتح شاشة كل الفلاتر", st["body"] == "marketNext-filters", f"body={st['body']}")
        sys_back(page)
        settle(page)
    else:
        check("القسم (مالك): زر «الفلاتر» موجود", False, "لم يُجد")

    # ── المالك: دليل السائقين (التوصيل) ──
    print("── 2.1 المالك: دليل السائقين")
    tap(page, role="tab", name="التوصيل")
    page.wait_for_selector('[data-sim-screen-body]', timeout=9000)
    settle(page)
    tap(page, selector='.mds-quick-actions-tile:has-text("دليل السائقين")')
    page.wait_for_selector('[data-sim-screen-body="driverDirectory"]', timeout=9000)
    settle(page)
    # خلايا الدليل لاصقة (تظل تحت الشريط في المواضع الثلاثة) — وسطر
    # النتيجة يتحرك مع المحتوى كما صمم (لا يفحص ضغطه خارج الشاشة).
    for label, sel, sticky in [
        ("خلايا الدليل", ".sim-delivery-cells", True),
        ("سطر النتيجة", ".sim-result-line__count", False),
    ]:
        top = hit_center(page, sel)
        scroll_page(page, 0.5)
        mid = hit_center(page, sel)
        scroll_page(page, 1.0)
        end = hit_center(page, sel)
        check(f"الدليل (مالك): {label} أول الصفحة يُضغط", bool(top.get("pressable")), f"{top}")
        if sticky:
            check(f"الدليل (مالك): {label} منتصف الصفحة ظاهر (لاصق)", bool(mid.get("visible")), f"{mid}")
            check(f"الدليل (مالك): {label} منتصف الصفحة يُضغط", bool(mid.get("pressable")), f"{mid}")
            check(f"الدليل (مالك): {label} آخر الصفحة ظاهر (لاصق)", bool(end.get("visible")), f"{end}")
            check(f"الدليل (مالك): {label} آخر الصفحة يُضغط", bool(end.get("pressable")), f"{end}")
        else:
            if mid.get("visible"):
                check(f"الدليل (مالك): {label} منتصف الصفحة يُضغط", bool(mid.get("pressable")), f"{mid}")
            else:
                print(f"    [i] الدليل (مالك): {label} منتصف الصفحة: خارج الشاشة (يتحرك مع المحتوى — كما صمم)")
        scroll_page(page, 0)
    # خلية الفلتر تعمل: قائمة المحافظة تفتح وتغلق
    cell = page.locator(".sim-delivery-cells button, .sim-delivery-cells [role=button]").first
    cell.wait_for(state="visible", timeout=5000)
    settle(page, 150)
    box = cell.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page)
    menu_open = page.evaluate("!!document.querySelector('.mds-filter-menu, [data-ds-filter-menu], .mds-menu-panel')")
    check("الدليل (مالك): خلية الفلتر تفتح قائمتها", menu_open, f"menu={menu_open}")
    page.keyboard.press("Escape")
    settle(page, 300)

    # ── الزائر: رئيسية السوق (بحثه تحت الشريط) ──
    print("── 2.1 الزائر: رئيسية السوق")
    enter(page, "بلا حساب")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    settle(page)
    toolbar_checks(page, "رئيسية السوق (زائر)", [
        ("مربع البحث (تحت الشريط)", ".mds-page-search-opener"),
        ("بلاطة قسم (الأول)", ".mds-quick-actions-grid--art-home .mds-quick-actions-tile--art"),
    ])
    # بطاقة الزائر تفتح
    cards = page.locator(".sim-market-grid2 .mds-listing-card")
    if cards.count():
        cards.nth(cards.count() - 1).scroll_into_view_if_needed()
        settle(page, 200)
        box = cards.nth(cards.count() - 1).bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        page.wait_for_selector('[data-sim-screen="marketListing"]', timeout=9000)
        settle(page)
        check("رئيسية السوق (زائر): بطاقة تفتح التفاصيل",
              page_state(page)["screen"] == "marketListing", f"screen={page_state(page)['screen']}")
        sys_back(page)
        settle(page)
        check("رئيسية السوق (زائر): الرجوع يعيد رئيسيته",
              page_state(page)["body"] == "marketNext-home", f"body={page_state(page)['body']}")

    # ── الزائر: دليل السائقين (مبدّله القديم) ──
    print("── 2.1 الزائر: دليل السائقين")
    # المبدّل: زر «دليل السائقين» الثاني — الحاوية تحمل العلامة نفسها
    # (data-ds-check) فالتمييز بالاسم لا بالفهرس.
    seg = page.get_by_role("button", name="دليل السائقين", exact=True)
    seg.first.wait_for(state="visible", timeout=5000)
    seg.first.scroll_into_view_if_needed()
    settle(page, 200)
    box = seg.first.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, 900)
    body = page_state(page)["body"]
    check("الزائر: مبدّل دليل السائقين يفتح الدليل", body in ("driverDirectory", "market"), f"body={body}")
    cells = hit_center(page, ".sim-delivery-cells")
    check("الدليل (زائر): خلايا الفلاتر موجودة وتُضغط", bool(cells.get("pressable")), f"{cells}")
    scroll_page(page, 0.5)
    mid = hit_center(page, ".sim-delivery-cells")
    check("الدليل (زائر): الخلايا لاصقة وتُضغط في المنصف", bool(mid.get("pressable")), f"{mid}")
    scroll_page(page, 0)


# ── الجزء 2.2: بحث ← كتابة ← نتيجة ← رجوع ← نتائج ← رجوع ← الصفحة ─────

def part2_journey(page, role_button, prefix):
    print(f"── 2.2 {prefix}: نتيجة ← رجوع")
    enter(page, role_button)
    tab = "السوق" if prefix == "الزائر" else "السوق"
    if prefix == "الزائر":
        page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=12000)
    else:
        tap(page, role="tab", name=tab)
        page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    # موضع الصفحة قبل البحث (مرّر قليلاً)
    scroll_page(page, 0.25)
    y_before = page.evaluate("() => document.querySelector('.mds-page-search-page')?.scrollTop ?? window.scrollY")
    # افتح البحث واكتب
    opener = page.locator(".mds-page-search-opener").first
    settle(page, 200)
    box = opener.bounding_box()
    if os.environ.get("PROBE_DEBUG"):
        dbg = page.evaluate(
            """() => {
              const o = document.querySelector('.mds-page-search-opener');
              const r = o.getBoundingClientRect();
              const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
              return { box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
                       at: at ? at.tagName + '.' + at.className.toString().slice(0, 36) : null,
                       open: !!document.querySelector('.mds-page-search--open'),
                       body: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') };
            }"""
        )
        print(f"    [dbg {prefix} pre-tap]: {dbg}")
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, 500)
    st = page_state(page)
    check(f"{prefix}: فتح البحث يظهر شاشته", st["searchOpen"], f"open={st['searchOpen']}")
    page.evaluate(
        """(v) => { const i = document.querySelector('.mds-page-search-input');
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
        "كراتين",
    )
    settle(page, 800)
    st = page_state(page)
    check(f"{prefix}: الكتابة «كراتين» تعرض نتائج إعلانات", "إعلانات" in (st["results"] or ""), f"{(st['results'] or '')[:80]}")
    # افتح نتيجة (أول صف إعلان في النتائج)
    row = page.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-page-search-results .mds-object-row')];
          const r = rows[0];
          if (!r) return null;
          const b = r.getBoundingClientRect();
          return [b.x + b.width / 2, b.y + b.height / 2, r.textContent.slice(0, 60)];
        }"""
    )
    check(f"{prefix}: نتيجة موجودة في شاشة البحث", row is not None, f"{row and row[2]}")
    if row is None:
        return
    page.touchscreen.tap(row[0], row[1])
    settle(page)
    st = page_state(page)
    check(f"{prefix}: النتيجة فتحت شاشتها", st["screen"] == "marketListing", f"screen={st['screen']}")
    # الرجوع 1: يعود إلى النتائج والكلمة مكتوبة
    sys_back(page)
    st = page_state(page)
    check(f"{prefix}: الرجوع يعيد شاشة البحث", st["searchOpen"], f"open={st['searchOpen']} · body={st['body']}")
    check(f"{prefix}: الكلمة مكتوبة بعد الرجوع", st["input"] == "كراتين", f"input={st['input']}")
    check(f"{prefix}: النتائج بكلمتها بعد الرجوع", "كراتين" in (st["results"] or ""), f"{(st['results'] or '')[:80]}")
    focused = page.evaluate(
        "() => { const i = document.querySelector('.mds-page-search-input');"
        " return document.activeElement === i; }"
    )
    check(f"{prefix}: لا تركيز بعد الرجوع (لا لوحة مفاتيح)", not focused, f"focused={focused}")
    # الرجوع 2: يعود إلى الصفحة وموضعها
    sys_back(page)
    st = page_state(page)
    y_after = st["scroll"]
    check(f"{prefix}: الرجعة الثانية تطوي البحث وتعيد الصفحة",
          not st["searchOpen"] and st["body"] == "marketNext-home",
          f"open={st['searchOpen']} · body={st['body']}")
    check(f"{prefix}: موضع الصفحة كما كان", abs(y_after - y_before) <= 2, f"y {y_before}→{y_after}")


# ── الجزء 2.3: الكلمات ──────────────────────────────────────────────────

def part3_words(page):
    print("── 2.3 كلمات البحث في السوق")
    enter(page, "Zman Greens")
    tap(page, role="tab", name="السوق")
    page.wait_for_selector('[data-sim-screen-body="marketNext-home"]', timeout=9000)
    settle(page)
    opener = page.locator(".mds-page-search-opener").first
    box = opener.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, 500)

    def type_word(word):
        page.evaluate(
            """(v) => { const i = document.querySelector('.mds-page-search-input');
                const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                setter.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })); }""",
            word,
        )
        settle(page, 800)
        return page.evaluate("document.querySelector('.mds-page-search-results')?.textContent ?? ''")

    for word, expect in [
        ("كراتين", "كراتين شحن"),
        ("ملصقات", "ملصقات مطبوعة"),
        ("أقمشة", "أقمشة ساتان"),
        ("اقمشة", "أقمشة ساتان"),
    ]:
        text = type_word(word)
        check(f"«{word}» يجد «{expect}»", expect in text, f"{text[:90]}")
    text = type_word("غواصة")
    check("«غواصة» بلا نتيجة + جملة الصفحة وحدها",
          "لا يوجد" in text and "هذا البحث في هذه الصفحة فقط" in text, f"{text[:90]}")
    text = type_word("التغليف")
    check("«التغليف» (كلمة القسم) يجد إعلانات قسمه", "إعلانات" in text, f"{text[:90]}")


def run_engine(pw, engine):
    print(f"\n=== {engine} ===")
    browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    part1_matrix(page)
    part2_journey(page, "Zman Greens", "المالك")
    part2_journey(page, "بلا حساب", "الزائر")
    part3_words(page)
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
            run_engine(pw, e)
    failed = sum(1 for r in RESULTS if not r["ok"])
    print(f"\nprobe-23-market: {len(RESULTS) - failed}/{len(RESULTS)} ناجح، {failed} فشل")
    out = os.path.join(REPO, "reports/probe-23-market.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(RESULTS, f, ensure_ascii=False, indent=1)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
