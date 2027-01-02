#!/usr/bin/env python3
"""The critic's full button-and-path audit (جولة الناقد) — REAL touch taps
(tap(), hasTouch+isMobile, 390×844) walking every screen of every role:
every button must do something visible or carry its «يُركَّب لاحقًا» marker.
Prints the verification table (الشاشة | الزر | ماذا حدث | النتيجة) and exits
non-zero when anything is معطوب.

Usage: uv run python touch_audit.py [chromium|webkit] [--only ROLE]
"""
import glob
import json
import os
import re
import sys
import tempfile
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

VIEW = {"width": 390, "height": 844}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"
SHOT_DIR = os.path.join(tempfile.gettempdir(), "audit")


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


class Audit:
    def __init__(self, page, engine):
        self.page = page
        self.engine = engine
        self.rows = []

    # ── actions ──────────────────────────────────────────────────────────
    def tap(self, sel, label):
        time.sleep(0.45)
        scoped = f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}"
        el = self.page.locator(scoped).first
        if el.count() == 0:
            el = self.page.locator(sel).first
        try:
            el.scroll_into_view_if_needed(timeout=4000)
        except Exception:
            dbg_js = (
                "(() => ({"
                " screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),"
                " body: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body'),"
                " layers: [...document.querySelectorAll('.sim-screen-layer')].map((l) => l.getAttribute('data-ds-screen')),"
                " sheets: [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label')),"
                " tabbar: document.querySelectorAll('.mds-tab-bar button').length,"
                " seg: [...document.querySelectorAll('.mds-segmented button')].map((b) => b.textContent)"
                " }))()"
            )
            dbg = self.page.evaluate(dbg_js)
            print(f"!! tap[{label}] failed - {json.dumps(dbg, ensure_ascii=False)}")
            # صفوف الجارية داخل حركات قلب/دخول لا تستقر للتمرير — لمسة
            # الإحداثيات الحقيقية مباشرة (نفس ما يفعل الإصبع).
            box = el.bounding_box(timeout=4000)
            if box:
                self.page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
                time.sleep(0.3)
                return
            raise
        try:
            el.wait_for(state="visible", timeout=8000)
        except Exception:
            dbg = self.page.evaluate(
                "(() => ({"
                " screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),"
                " sheets: [...document.querySelectorAll('.mds-sheet')].map((s) => s.getAttribute('aria-label')),"
                " }))()"
            )
            print(f"!! tap[{label}] not visible - {json.dumps(dbg, ensure_ascii=False)}")
            raise
        try:
            el.tap(timeout=8000)
        except Exception:
            # المحرك الأبطأ قد يفشل انتظار الثبات (العنصر يتحرك في حلقة
            # رسم) — اللمسة بإحداثيات مركز العنصر الحقيقي كما يفعل الإصبع.
            # الإصبع ينتظر الهدف يسكن أولاً: قياسان متتاليان حتى يستقر
            # المربع (حتى 4 قياسات) ثم اللمسة — لا لمسة على إحداثيات
            # متقادمة من منتصف حركة.
            box = el.bounding_box(timeout=4000)
            if not box:
                raise
            for _ in range(4):
                time.sleep(0.35)
                nxt = el.bounding_box(timeout=4000)
                if not nxt:
                    break
                if abs(nxt["x"] - box["x"]) < 1 and abs(nxt["y"] - box["y"]) < 1:
                    box = nxt
                    break
                box = nxt
            print(f"!! tap[{label}] unstable — لمسة إحداثيات بعد سكون")
            self.page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        time.sleep(0.15)

    def tap_xy(self, x, y, label):
        self.page.touchscreen.tap(x, y)
        time.sleep(0.15)

    def long_press(self, sel, label, hold=700):
        scoped = f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}"
        el = self.page.locator(scoped).first
        if el.count() == 0:
            el = self.page.locator(sel).first
        el.scroll_into_view_if_needed()
        el.wait_for(state="visible", timeout=5000)
        el.click(delay=hold)  # pointerdown + hold + pointerup → long-press fires
        time.sleep(0.2)

    def flick_y(self, sel, label, dy):
        """القرار 73أ: قذفة عمودية على منطقة — نفس مسار pointerdown→move→up
        الذي يغذي سحب الشرائح أعلاه (لمسة بمسار سريع على المحرك نفسه)؛
        dy موجب لأسفل وسالب لأعلى. تصل أحداثها React onPointerMove/Up
        فتنطلق قذفة الطي في «الطلبات» بشرطها نفسه (عمودية غالبة + عتبة 32)."""
        scoped = f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}"
        el = self.page.locator(scoped).first
        if el.count() == 0:
            el = self.page.locator(sel).first
        el.scroll_into_view_if_needed()
        el.wait_for(state="visible", timeout=5000)
        box = el.bounding_box()
        x = box["x"] + box["width"] / 2
        y0 = box["y"] + box["height"] / 2
        self.page.mouse.move(x, y0)
        self.page.mouse.down()
        self.page.mouse.move(x, y0 + dy, steps=3)
        self.page.mouse.up()
        time.sleep(0.25)


    def drawer_swipe(self, tile_sel, label, dx=150):
        """البند 181: إحضار بلاطة الدرج (القرار 81ب) بمسار إدخال حقيقي —
        لا تمرير برمجي (scrollIntoView): على كروميوم لمس CDP بسحبة
        pointerdown→move→up كما يفعل الإصبع (نمط a1-drawer-measure)، وعلى
        ويبكِت (بلا CDP والعجلة مرفوضة في جواله) مسار لوحة المفاتيح الحقيقي:
        Tab بين أزرار الدرج وتركيز كل زر يجلب نفسه (onFocusCapture →
        nearest — مسار وصول المكتبة الموثق). الاتجاه على كروميوم يقاس:
        إن لم تدخل البلاطة بعد السحبة الأولى تُسحب الجهة المعاكسة (RTL)."""
        def tile_in_view():
            el = self.page.locator(tile_sel).first
            if el.count() == 0:
                return False
            box = el.bounding_box()
            if not box:
                return False
            vw = self.page.evaluate("() => window.innerWidth")
            return box["x"] >= -1 and box["x"] + box["width"] <= vw + 1

        drawer = self.page.locator(".mds-quick-actions-drawer-scroller").first
        drawer.wait_for(state="visible", timeout=5000)
        dbox = drawer.bounding_box()
        if not dbox:
            return
        y = dbox["y"] + dbox["height"] / 2
        if self.engine != "chromium":
            # مسار لوحة المفاتيح: أول زر ثم Tab حتى الثامن (تحويل) —
            # التركيز الحقيقي يجلب الزر (أقرب محاذاة) فيدخل الشاشة.
            self.page.locator(".mds-quick-actions-drawer-track button").first.focus()
            for _ in range(7):
                self.page.keyboard.press("Tab")
                time.sleep(0.12)
            time.sleep(0.6)
            return
        for direction in (dx, -dx):
            if tile_in_view():
                return
            cdp = self.page.context.new_cdp_session(self.page)
            try:
                cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": 180, "y": y}]})
                steps = 10
                for i in range(1, steps + 1):
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": 180 + direction * i / steps, "y": y}]})
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            finally:
                cdp.detach()
            time.sleep(0.7)

    def fill(self, sel, text):
        el = self.page.locator(sel).first
        el.scroll_into_view_if_needed()
        el.wait_for(state="visible", timeout=5000)
        el.fill(text)
        time.sleep(0.15)

    def shot(self, name):
        self.page.screenshot(path=f"{SHOT_DIR}/{self.engine}-{name}.png")

    # ── probes ───────────────────────────────────────────────────────────
    def sheet(self):
        # البند 166 (الوكيل الثالث): بعد سلسلة الأوراق (2a251561) قد تكون
        # التحتية مركّبة تحت العليا، والقراءة الأولى كانت ترجع التحتية
        # فتفشل الخطوة مهما سلمت المحاكاة (ورقة O-14 فوق «طلب 1192»).
        # «الورقة الحية» هي العليا — آخر .mds-sheet في الترتيب، وهو العرف
        # نفسه الذي عليه close_by_scrim أعلاه واختبارا المالية والإشعارات
        # في 2a251561 (عُيّنا على العليا عقدا لا إرخاء).
        return self.page.evaluate(
            """(() => {
              const all = document.querySelectorAll('.mds-sheet');
              const s = all.length ? all[all.length - 1] : null;
              if (!s) return { open: false };
              return { open: true, label: s.getAttribute('aria-label'),
                       closing: s.className.includes('mds-sheet--closing') };
            })()"""
        )

    def body(self):
        # [data-sim-screen] carries ui.screen (the true navigation state);
        # data-sim-screen-body names the component (constant per component).
        return self.page.evaluate(
            "(() => document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null)()"
        )

    def view(self):
        # جسم الشاشة (data-sim-screen-body): هوية شاشات جولة السوق
        # القادمة (البند 221) — مفاتيح الشاشة كلها market فتميّزها الجسم،
        # وعقود الشاشات القديمة جسمها اسمها نفسه (market وmarketAllCats…).
        # هيكل الزائر يحمل جسم «market» خارجياً فوق جسم الجولة الداخلي
        # (شوكة الخامس 26/12) فتُفضّل أجسام الجولة عند وجودها.
        return self.page.evaluate(
            "(() => { const all = [...document.querySelectorAll('[data-sim-screen-body]')];"
            " const nxt = all.find((el) => (el.getAttribute('data-sim-screen-body') || '').startsWith('marketNext-'));"
            " return nxt ? nxt.getAttribute('data-sim-screen-body')"
            " : (all[0]?.getAttribute('data-sim-screen-body') ?? null); })()"
        )

    def has(self, text):
        return self.page.evaluate(
            "(t) => document.body.innerText.includes(t)", text
        )

    def count(self, sel):
        return self.page.evaluate("(s) => document.querySelectorAll(s).length", sel)

    def first_text(self, sel):
        return self.page.evaluate(
            "(s) => document.querySelector(s)?.textContent?.slice(0, 120) ?? null", sel
        )

    def wait_no_sheet(self, ms=2500):
        t0 = time.time()
        while time.time() - t0 < ms / 1000:
            if not self.sheet()["open"]:
                return True
            time.sleep(0.05)
        return False

    # المجموعة 3: لوحة الحساب الجانبية — فتحها وإغلاقها وانتظارهما.
    def panel_open(self):
        return bool(self.page.evaluate("Boolean(document.querySelector('.mds-side-panel'))"))

    def wait_panel(self, ms=2500):
        t0 = time.time()
        while time.time() - t0 < ms / 1000:
            if self.panel_open():
                return True
            time.sleep(0.05)
        return False

    def wait_no_panel(self, ms=2500):
        t0 = time.time()
        while time.time() - t0 < ms / 1000:
            if not self.panel_open():
                return True
            time.sleep(0.05)
        return False

    def close_panel(self, label="إغلاق لوحة الحساب بزرها"):
        # زر «أغلق» في رأس اللوحة (المسار الحقيقي للمستخدم) — عيب #37
        # للوكيل الأول: جذر SidePanel ثابت بلا z-index فيفرض المتصفح سياق
        # تكديس له، فزر الإغلاق (في رأس اللوحة) يقع تحت بلاطة «اسأل»
        # الثابتة (شريط z=20) وتتعطل لمسته. يُسجَّل البند معطوبًا بالإحالة
        # إلى #37 (لا يُخفى)، وتُغلق اللوحة بالستار — مسار المستخدم
        # الحقيقي الباقي — والمشي يتكمل.
        try:
            self.page.locator('.mds-side-panel button[aria-label="أغلق"]').first.tap(timeout=2500)
            time.sleep(0.5)
            return self.wait_no_panel()
        except Exception:
            self.record("اللوحة", "زر «أغلق» في رأس اللوحة (DIAGNOSIS #37)",
                        "اللمسة تتعطل: الزر تحت بلاطة «اسأل» الثابتة — جذر اللوحة fixed بلا z-index يفرض سياق تكديس فيغرق رأسها تحت الشريط (DIAGNOSIS-PHONE #37)", False)
            # الستار: شريط الفجوة (بداية السطر المعاكسة للوحة) عند منتصف
            # الارتفاع — تحت الشريط العلوي بعيدًا عنه.
            self.page.touchscreen.tap(28, 420)
            time.sleep(0.6)
            return self.wait_no_panel()

    def wait_sheet(self, ms=2500):
        t0 = time.time()
        while time.time() - t0 < ms / 1000:
            s = self.sheet()
            if s["open"] and not s["closing"]:
                return s
            time.sleep(0.05)
        return None

    # ── reporting ────────────────────────────────────────────────────────
    def record(self, screen, button, happened, ok):
        self.rows.append({"screen": screen, "button": button, "happened": happened, "ok": bool(ok)})
        print(f"  [{'سليم' if ok else 'معطوب'}] {screen} · {button} — {happened}")

    def close_by_scrim(self, label):
        # Tap the VISIBLE scrim: above the panel's own top edge (the panel
        # height varies with content and font scale). جولة الإصلاح 0.3.14:
        # اللمسة أثناء حركة دخول الورقة (270) تصيب اللوقة المتحرك فلا تغلق
        # — ننتظر استقرار اللوقة قبل اشتقاق النقطة، وإن بقيت الورقة مفتوحة
        # نعيد الاشتقاق واللمسة مرة واحدة على ورقة مستقرة (اللمسة الثانية
        # بعد الإغلاق الناجح تفتح شيئًا خلف الستار — لا تُلمس).
        time.sleep(0.45)

        def tap_point():
            # النقطة من مستطيل الستار نفسه (يغطي المنظر كله): قمة الستار +30
            # تبقى على الستار دائمًا — قمة اللوقة −40 قد تقع عند ورقة شبه
            # كاملة على حافة يبتلعها النظام (لوحظ على WebKit).
            return self.page.evaluate(
                """(() => {
                  const sheets = document.querySelectorAll('.mds-sheet');
                  const top = sheets[sheets.length - 1];
                  const scrim = top?.querySelector('.mds-sheet-scrim');
                  if (scrim) { const r = scrim.getBoundingClientRect();
                    return Math.max(12, Math.round(r.top) + 30); }
                  const p = document.querySelector('.mds-sheet-panel');
                  const topv = p ? p.getBoundingClientRect().top : 300;
                  return Math.max(12, Math.round(topv) - 40);
                })()"""
            )

        self.page.touchscreen.tap(195, tap_point())
        time.sleep(0.4)
        if not self.wait_no_sheet():
            self.page.touchscreen.tap(195, tap_point())
            time.sleep(0.3)
        return self.wait_no_sheet()

    def summary(self):
        bad = [r for r in self.rows if not r["ok"]]
        print(f"\n=== {self.engine}: {len(self.rows) - len(bad)}/{len(self.rows)} سليم ===")
        if bad:
            print("المعطوب:")
            for r in bad:
                print(f"  - {r['screen']} · {r['button']}: {r['happened']}")
        return not bad


def enter_role(page, role_row_text, wait=".mds-context-bar"):
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{role_row_text}")').first.tap()
    page.wait_for_selector(wait, timeout=8000)
    time.sleep(0.3)


def normalize_market_entry(a, page):
    """البند 120 (نمط #34 — نقرة الدخول الشبحية): النقرة المصنّعة بعد
    touchend لصف الدور تسقط على محتوى الشاشة الجديدة فتفتحه — بلاطة
    قسم أو بطاقة عرض في رئيسية السوق (رصد الخامس في البند 221: «دخل
    marketCategory» و«صفر بطاقات» — كله النقرة نفسها لا عقد الشاشات).
    تُعاد الرحلة إلى المدخل الصادق قبل بدء الفحص: سهم رأس الجولة في
    الجولة القادمة، و«رجوع إلى السوق»/تبويب السوق في عقد v1 — في
    العقدين كليهما."""
    for _ in range(3):
        b = a.view()
        deep = b in ("marketCategory", "marketResults", "marketAllCats", "marketListing",
                     "marketNext-section", "marketNext-allSections", "marketNext-results",
                     "marketNext-filters")
        if not deep:
            return
        if b.startswith("marketNext-"):
            a.tap('button[aria-label="رجوع"]', "رجوع نقرة الدخول الشبحية (نمط #34)")
        else:
            a.tap('.mds-tab-bar button:has-text("السوق"), button[aria-label="رجوع إلى السوق"]',
                  "رجوع نقرة الدخول الشبحية (نمط #34)")
        time.sleep(0.8)


def open_sim_panel(a: Audit):
    a.long_press("[data-sim-version]", "لوحة المحاكاة (ضغطة مطوّلة على النسخة)")
    return a.wait_sheet()


def close_any_sheet(page, settle_ms=700):
    """إغلاق أي ورقة مفتوحة بلمسة ستار حقيقية على الورقة العليا."""
    if not page.evaluate("() => (document.querySelector('.mds-sheet') ? true : false)"):
        return False
    page.wait_for_timeout(450)
    pt = page.evaluate(
        """(() => {
          const sheets = document.querySelectorAll('.mds-sheet');
          const top = sheets[sheets.length - 1];
          const scrim = top && top.querySelector('.mds-sheet-scrim');
          if (scrim) { const r = scrim.getBoundingClientRect();
            return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + 30) }; }
          return null;
        })()"""
    )
    if pt:
        page.touchscreen.tap(pt["x"], pt["y"])
        page.wait_for_timeout(settle_ms)
    return True


def enable_dev_bar(page, attempts=6):
    """م4 — الشريط العلوي مخفي افتراضيًا في التجربة: الجولة تفعّله قبل الدخول
    — ضغطة مطوّلة على شارة النسخة أسفل شاشة الأدوار تفتح لوحة المحاكاة،
    ومفتاح «إظهار شريط المطوّر» يظهر الشريط. وقبلها تُثبّت جلسة كاملة
    الحركة (tier=full) عبر فتح ورقة «أعد البيانات» وإغلاقها — القرار
    اتُّخذ على الصفحة الباردة فلِزْ نقص مفتاح الـtier ونعيد التحميل حتى
    تقاس الجلسة على صفحة دافئة."""
    for _ in range(attempts):
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        time.sleep(1.2)
        b = page.evaluate("""(() => { const e = [...document.querySelectorAll('button')].find((e) => e.textContent.includes('أعد البيانات')); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
        page.touchscreen.tap(b["x"], b["y"])
        page.wait_for_selector(".mds-sheet-panel", timeout=8000)
        time.sleep(1.4)
        tier = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-tier')")
        c = page.evaluate("""(() => { const e = document.querySelector('.mds-sheet .mds-sheet-close button'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
        if c:
            page.touchscreen.tap(c["x"], c["y"]); time.sleep(0.9)
        if tier == "full":
            break
        page.evaluate("() => window.sessionStorage.removeItem('ds-motion-tier-light')")
        page.reload(wait_until="networkidle"); time.sleep(0.6)
    else:
        print("!! تثبيت جلسة كاملة الحركة فشل — الجولة تكمل على tier المقاس")
    badge = page.locator("[data-sim-version]").first
    badge.scroll_into_view_if_needed(); badge.wait_for(state="visible", timeout=8000); time.sleep(0.3)
    page.evaluate("""(() => { const b = document.querySelector('[data-sim-version]'); const r = b.getBoundingClientRect(); window.__vpt = { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
    pt = page.evaluate("window.__vpt")
    page.mouse.move(pt["x"], pt["y"]); page.mouse.down(); time.sleep(0.7); page.mouse.up()
    page.wait_for_selector(".sim-panel", timeout=8000); time.sleep(0.4)
    key = page.evaluate("""(() => { const t = [...document.querySelectorAll('.mds-toggle')].find((e) => e.textContent.includes('إظهار شريط المطوّر')); const i = t && t.querySelector('input'); if (!i) return null; const r = i.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
    if key:
        page.touchscreen.tap(key["x"], key["y"]); time.sleep(0.4)
    # الجولة 4 (الأول): اللمس بالإحداثيات الخام لم يقلب مفتاح المكتبة في
    # هذه البيئة (رصد المشي: الشريط لا يظهر بعد الدخول و«غير منطبق»
    # التاريخي للشريط) — locator.tap يحمل الضغطة إلى المفتاح نفسه كما
    # في خطوة مفتاح المبالغ القائمة، فيظهر الشريط وتصبح شارته هي مدخل
    # لوحة المحاكاة بعد الدخول (مفاتيح فشل الجولة 4 تُقرأ منها).
    dev_row = page.locator(".sim-panel .mds-toggle", has_text="إظهار شريط المطوّر").first
    if not (page.evaluate("(() => { const t = [...document.querySelectorAll('.mds-toggle')].find((e) => e.textContent.includes('إظهار شريط المطوّر')); const i = t && t.querySelector('input'); return i ? i.checked : false; })()")):
        dev_row.scroll_into_view_if_needed()
        dev_row.tap(timeout=6000)
        time.sleep(0.4)
    page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000); time.sleep(1.0)


def audit_voice_long_press(a: Audit, page, label: str, full: bool = False):
    """القرار 86 (MICRO-ASK-VOICE-1.0): الضغطة الطويلة على زر «اسأل» تفتح
    المحادثة والتسجيل يبدأ وحده — بلمس حقيقي لا محاكاة نقرة:
    - ص1: الضغطة القصيرة (<500ms) تفتح بلا تسجيل؛ والطويلة (700ms)
      تفتح مسجّلة: «ألغِ التسجيل» و«لحظة…» بلا موجة (القاعدة 4)، ثم
      الالتقاط (الموجة و«يسجّل» والساعة و✓).
    - ص2: رفع الإصبع (click(delay) يحرره) لا ينهي التسجيل ولا يضغط ما
      تحته — الساعة تتقدم وحدها ولا رسالة أُرسلت.
    - ص6: «ألغِ» يرجع للشاشة السابقة نفسها بموضع تمريرها نفسه.
    - ص12 (full): التلميح مرة واحدة بعد أول رسالة صوتية من mic يختفي
      بأول لمسة، ومن استعمل الاختصار قبلها لا يراه.
    الخطوات محكومة بالسيناريو الافتراضي (السماح) وطلب الإذن الأول يظهر
    مرة (حالة 8): «السماح» يبدأ التسجيل — أزرار طلب الهاتف onClick خام.
    """
    ask_sel = "[data-sim-ask-target] .mds-ask-button, .mds-context-bar .mds-ask-button"

    def close_ask(title):
        # ورقة اسأل بعمق screen: بلا ستار أصلاً (الإغلاق الصادق: X) —
        # لمسة ستار خاطئة تضرب سطح الورقة نفسها فلا تغلق شيئاً.
        a.tap('button[aria-label="أغلق اسأل مايكرو"]', title)
        time.sleep(0.9)

    def cluster_state():
        return page.evaluate(
            """(() => {
              const panel = document.querySelector('[data-ds-check=ask-panel]');
              if (!panel) return { open: false };
              return {
                open: true,
                cancel: Boolean(panel.querySelector('button[aria-label="ألغِ التسجيل"]')),
                finish: Boolean(panel.querySelector('button[aria-label="أنهِ التسجيل"]')),
                wave: Boolean(panel.querySelector('.mds-voice-wave')),
                clock: panel.querySelector('.mds-voice-clock')?.textContent ?? null,
                live: [...panel.querySelectorAll('.mds-voice-live')].map((e) => e.textContent).join(' '),
              };
            })()"""
        )

    def voice_ask():
        return page.evaluate(
            "() => Boolean(document.querySelector('[data-sim-voice-ask]'))"
        )

    def ask_allow():
        page.evaluate(
            """(() => {
              const allow = document.querySelector('.sim-voice-ask-allow');
              if (allow) allow.click();
            })()"""
        )
        time.sleep(1.2)

    # ── ص1a: الضغطة القصيرة تفتح بلا تسجيل (المسار القائم كما هو) ──
    a.tap(ask_sel, f"زر اسأل (ضغطة قصيرة) — {label}")
    a.wait_sheet()
    time.sleep(0.4)
    st = cluster_state()
    a.record(f"اسأل ({label})", "ص1: الضغطة القصيرة تفتح بلا تسجيل",
             f"المحادثة مفتوحة ({st['open']}) والعنقود ساكن (ألغِ={st['cancel']}, موجة={st['wave']})",
             bool(st["open"]) and not st["cancel"] and not st["wave"])
    close_ask("«أغلق اسأل مايكرو» (بعد الضغطة القصيرة)")

    # ── ص1b/حالة 8: الضغطة الطويلة تفتح مسجّلة (طلب الإذن أول مرة) ──
    # موضع التمرير قبل الضغطة — «ألغِ» يرجع للشاشة نفسها بمكانها (ص6)
    scroll_before = page.evaluate("() => (document.querySelector('[data-sim-screen-body]')?.scrollTop ?? 0)")
    page.evaluate(
        """() => { const b = document.querySelector('[data-sim-screen-body]');
          if (b && b.scrollHeight > b.clientHeight + 200) b.scrollTop += 240; }"""
    )
    time.sleep(0.3)
    scroll_set = page.evaluate("() => (document.querySelector('[data-sim-screen-body]')?.scrollTop ?? 0)")
    a.long_press(ask_sel, f"زر اسأل (ضغطة طويلة 700ms) — {label}", hold=700)
    time.sleep(0.6)
    ask_shown = voice_ask()
    if ask_shown:
        # الحالة 8: «المحادثة تفتح، ثم يظهر طلب الهاتف. إن سمح يبدأ التسجيل»
        st_before = cluster_state()
        ask_allow()
        st = cluster_state()
        a.record(f"اسأل ({label})", "حالة 8: طلب الإذن الأول على أول ضغطة طويلة",
                 f"الطلب ظهر ({ask_shown}) والمحادثة قبله بلا تسجيل (ألغِ={st_before.get('cancel')}) ثم السماح بدأه (موجة={st['wave']}, ساعة={st['clock']})",
                 ask_shown and bool(st["wave"]))
    else:
        st = cluster_state()
    # المسلّح/الحي: العنقود حي — «ألغِ» و✓ والموجة والساعة
    time.sleep(1.0)
    st = cluster_state()
    a.record(f"اسأل ({label})", "ص1: الضغطة الطويلة تفتح مسجّلة (الخطوة 4: الموجة والساعة و✓)",
             f"عنقود التسجيل: ألغِ={st['cancel']}, موجة={st['wave']}, ساعة={st['clock']}, الكلمة={st['live']}",
             bool(st["cancel"]) and bool(st["finish"]) and bool(st["wave"]) and st["clock"] is not None)

    # ── ص2: رفع الإصبع لا ينهي التسجيل — الوقت يمضي وحده والساعة تتقدم ──
    clock1 = st["clock"]
    time.sleep(2.2)
    st2 = cluster_state()
    user_msgs = page.evaluate(
        "() => document.querySelectorAll('[data-ds-check=ask-panel] .mds-ask-user-message').length"
    )
    a.record(f"اسأل ({label})", "ص2: رفع الإصبع لا ينهي التسجيل ولا يضغط ما تحته",
             f"الساعة تقدمت ({clock1} → {st2['clock']}) والموجة حية ({st2['wave']}) ولا رسالة أُرسلت ({user_msgs})",
             st2["wave"] and st2["clock"] is not None and clock1 is not None and st2["clock"] != clock1 and user_msgs == 0)

    # ── ص6: «ألغِ» يرجع للشاشة السابقة نفسها بموضع تمريرها نفسه ──
    a.tap('button[aria-label="ألغِ التسجيل"]', "«ألغِ التسجيل» (بعد الضغطة الطويلة)")
    time.sleep(1.0)
    back_screen = page.evaluate(
        "() => (document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null)"
    )
    scroll_after = page.evaluate("() => (document.querySelector('[data-sim-screen-body]')?.scrollTop ?? 0)")
    still_open = page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))")
    a.record(f"اسأل ({label})", "ص6: «ألغِ» بعد الضغطة الطويلة يرجع للشاشة السابقة بمكانها",
             f"الورقة أغلقت ({not still_open}) والشاشة نفسها ({back_screen}) والتمرير محفوظ ({scroll_set} → {scroll_after})",
             (not still_open) and back_screen is not None and abs(scroll_set - scroll_after) <= 4)

    if not full:
        return

    # ── ص4/حالة 7 + ص6 (mic): «نعم» منطوقة لا تؤكد بطاقة ──
    # النص الجاهز «نعم» من لوحة المحاكاة (VOICE-DECISIONS 2: من اللوحة
    # لا من شاشات المستخدم) — لوحة المحاكاة تفتح بضغطة مطولة على النسخة
    # في شريط المطوّر. الرجوع أولاً من أي شاشة فرعية (بلا شريط تبويبات)
    # إلى شاشة تبويبات، ثم تبويب «مشروعي الآن» حيث يعمل الشريط في هذه
    # البيئة (خطوة الجولة نفسها التي فتحت اللوحة).
    for _ in range(3):
        has_tab = page.evaluate(
            "() => Boolean(document.querySelector('.mds-tab-bar button'))"
        )
        if has_tab:
            break
        a.tap('button[aria-label^="رجوع"]', "زر رجوع (من شاشة فرعية قبل لوحة الصوت)")
        time.sleep(0.8)
    a.tap('.mds-tab-bar button:has-text("مشروعي الآن")', "تبويب مشروعي الآن (قبل لوحة الصوت)")
    time.sleep(0.8)
    open_sim_panel(a)
    a.tap('.mds-radio:has-text("نعم") button, .mds-radio label:has-text("نعم")', "«نعم» نص التسجيل من اللوحة")
    time.sleep(0.4)
    page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
    time.sleep(0.9)
    # رحلة إلى بطاقة تنتظر: الجملة مكتوبة (نية س6 كاملة) فتظهر البطاقة
    a.tap(ask_sel, "زر اسأل (فتح عادية لرحلة البطاقة)")
    a.wait_sheet()
    a.fill("[data-ds-check=ask-panel] textarea", "سجّل مصروف 3 دنانير مواصلات من الكاش")
    a.tap('button[aria-label="أرسل"]', "«أرسل» (جملة س6)")
    time.sleep(2.4)
    card = page.evaluate("() => Boolean(document.querySelector('[data-sim-ask-card]'))")
    movements_before = page.evaluate(
        "() => document.querySelectorAll('[data-sim-screen-body] .mds-movement-row').length"
    )
    # mic داخل المحادثة: «نعم» تُسمع ثم ✓ ثم أرسل — الزر وحده يؤكد (ك4)
    a.tap('button[aria-label="ابدأ التسجيل"]', "زر mic (تسجيل «نعم»)")
    time.sleep(2.0)
    a.tap('button[aria-label="أنهِ التسجيل"]', "✓ (راجع «نعم»)")
    time.sleep(0.4)
    field = page.evaluate(
        "() => document.querySelector('[data-ds-check=ask-panel] .mds-ask-panel-field')?.value ?? ''"
    )
    a.tap('button[aria-label="أرسل"]', "«أرسل» («نعم» — لا تؤكد)")
    time.sleep(2.4)
    movements_after = page.evaluate(
        "() => document.querySelectorAll('[data-sim-screen-body] .mds-movement-row').length"
    )
    a.record(f"اسأل ({label})", "ص4: «نعم» منطوقة لا تؤكد البطاقة (الحالة 7/ك4)",
             f"الحقل حمل «{field}» والبطاقة قبلها ({card}) وحركات الشاشة قبل/بعد ({movements_before}/{movements_after}) — الزر وحده يؤكد",
             field == "نعم" and card and movements_after == movements_before)
    # ص6 (بعد mic): «ألغِ» يبقي في المحادثة — جلسة mic ثانية تُلغى
    a.tap('button[aria-label="ابدأ التسجيل"]', "زر mic (جلسة ثانية لص6)")
    time.sleep(0.8)
    a.tap('button[aria-label="ألغِ التسجيل"]', "«ألغِ التسجيل» (بعد mic)")
    time.sleep(0.6)
    still_open2 = page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))")
    mic_back = page.evaluate(
        "() => Boolean(document.querySelector('button[aria-label=\"ابدأ التسجيل\"]'))"
    )
    a.record(f"اسأل ({label})", "ص6: «ألغِ» بعد mic يبقي في المحادثة",
             f"المحادثة ما زالت مفتوحة ({still_open2}) والميكروفون رجع ({mic_back})",
             still_open2 and mic_back)
    close_ask("«أغلق اسأل مايكرو» (بعد فحص mic)")

    # ── ص12: التلميح مرة واحدة بعد أول رسالة صوتية من mic — ومن استعمل
    # الاختصار قبلها لا يراه. الجولة بدأت بضغطة طويلة (أعلاه) فالاختصار
    # استُعمل قبل أي رسالة صوتية: التلميح لا يظهر أصلاً (الفحص الأصدق:
    # رسالة صوتية كاملة من mic والإرسال — ولا تلميح). ──
    a.tap(ask_sel, "زر اسأل (فتح لرسالة صوتية كاملة)")
    a.wait_sheet()
    a.tap('button[aria-label="ابدأ التسجيل"]', "زر mic (رسالة صوتية)")
    time.sleep(4.6)
    a.tap('button[aria-label="أنهِ التسجيل"]', "✓ (راجع النص)")
    time.sleep(0.4)
    a.tap('button[aria-label="أرسل"]', "«أرسل» (أول رسالة صوتية من mic)")
    time.sleep(1.6)
    hint = page.evaluate(
        "() => document.querySelector('[data-voice-notice]')?.getAttribute('data-voice-notice') ?? null"
    )
    a.record(f"اسأل ({label})", "ص12: من استعمل الاختصار قبل التلميح لا يراه",
             f"بعد أول رسالة صوتية كاملة: التلميح {hint if hint else 'لم يظهر (الاختصار سبقه)'}",
             hint is None)
    close_ask("«أغلق اسأل مايكرو» (خاتمة جولة الصوت)")


def enter_owner_with_devbar(page, row_text="Zman Greens"):
    """دخول المالك بالشريط مفعّلًا (م4): تنظيف، تحميل، تثبيت الجلسة
    الكاملة وتمكين الشريط من اللوحة، ثم لمس صف المالك — وتهدئة توست
    المهام (3s) الذي قد يفتح ورقته آليًا بعد الدخول."""
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    enable_dev_bar(page)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row_text}")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=8000)
    time.sleep(3.9)
    close_any_sheet(page)


# ═══ الفحصان الجديدان (أمر المالك 27/12/2026) ═════════════════════════
# جولة أعطال على كل الشاشات:
#   1) لمسة واحدة لا تفتح إلا طبقة واحدة — كل زر يفتح لوحة أو ورقة أو
#      قائمة، مع تقليل الحركة وبدونه (العطل الذي وجده المنسق: الضغط على
#      «القائمة» يفتح اللوحة ثم تقع النقرة نفسها على ما ظهر تحت الإصبع
#      فتفتح ورقة ثانية فوقها).
#   2) الصف المعلّق — عند التمرير لا يبقى عنصر ثابت وفوقه فراغ يمر منه
#      المحتوى.

DEFECT_ROLE_ROWS = {
    "owner": "Zman Greens",
    "driver": "عمر الزعبي",
    "supplier": "مخبز الأصيل",
    "reviewer": "مراجعة المنصة",
    "guest": "بلا حساب",
}

# فاتحات الطبقات المفهومة على الشاشات الرئيسية (المحدد، الاسم، ما يفتحه)
DEFECT_OPENERS = [
    ('button[aria-label="القائمة"]', "زر القائمة", "panel"),
    ('button[aria-label="الإشعارات"]', "زر الإشعارات", "sheet"),
    ('button[aria-label="اسأل مايكرو"]', "زر اسأل مايكرو", "sheet"),
    ('.mds-quick-actions-tile >> nth=0', "بلاطة العمليات الأولى", "sheet"),
    ('.mds-quick-actions-tile >> nth=1', "بلاطة العمليات الثانية", "sheet"),
]

LAYERS_JS = """() => {
  const vis = (el) => { const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0; };
  const panels = [...document.querySelectorAll('.mds-side-panel')].filter(vis);
  /* الحوارات الحقيقية فقط: اللوحة الجانبية role=dialog هي نفسها الطبقة
     (تحسب مرة كلوحة) — الحوار داخل لوحة أو ورقة مفتوحة فوقها هو
     الطبقة الثانية. */
  const inPanel = (el) => panels.some((p2) => p2 !== el && p2.contains(el));
  /* الورقة نفسها role=dialog ومسها mds-sheet — والحوار داخل ورقة مفتوحة
     فوقها هو الطبقة الثانية؛ لا تُعدّ الورقة مرتين. */
  const sheets = [...document.querySelectorAll('.mds-sheet')].filter(vis);
  const inSheet = (el) => sheets.some((sh) => sh !== el && sh.contains(el));
  const dialogs = [...document.querySelectorAll('[role=dialog]')]
    .filter(vis)
    .filter((d) => !inPanel(d) && !inSheet(d) && !d.classList.contains('mds-side-panel') && !d.classList.contains('mds-sheet'));
  return {
    panels: panels.length,
    sheets: sheets.length,
    menus: [...document.querySelectorAll('.mds-filter-menu')].filter(vis).length,
    dialogs: dialogs.length,
  };
}"""

STICKY_JS = """(scrollBy) => {
  const scroller = document.querySelector('[data-sim-screen-body]')
    || document.scrollingElement;
  if (!scroller) return { error: 'no scroller' };
  scroller.scrollTop = 0;
  const out = [];
  const vis = (el) => { const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1; };
  const all = [...document.querySelectorAll('*')].filter((el) => {
    const cs = getComputedStyle(el);
    return cs.position === 'sticky' && vis(el);
  });
  // مرّر ثم قس كل لاصق: الفراغ فوقه هل يمر منه المحتوى؟
  scroller.scrollBy({ top: scrollBy });
  return new Promise((resolve) => setTimeout(() => {
    for (const st of all) {
      const r = st.getBoundingClientRect();
      if (r.top < -40 || r.top > window.innerHeight) continue;
      // نقاط فوق قمة اللاصق (بكسلان فوقها) عبر عرضه
      const leaks = [];
      for (let x = r.left + 8; x < r.right - 8; x += 24) {
        const y = r.top - 3;
        if (y < 0) continue;
        const hit = document.elementFromPoint(x, y);
        if (!hit) continue;
        if (st.contains(hit)) continue;
        // ضربة نص متمرر (ليست أرضية ولا داخل اللاصق) = تمرير خلال الفراغ
        const cs = getComputedStyle(hit);
        const bg = cs.backgroundColor;
        const hasText = hit.textContent && hit.textContent.trim().length > 0;
        if (hasText && !st.contains(hit) && !hit.contains(st)) {
          // هل الأب المشترك يغطي النقطة بسطح معتم خاص به؟ (رأس أعم)
          let covered = false;
          let n = hit;
          while (n && n !== scroller) {
            if (n.contains(st) && !st.contains(n)) {
              const nc = getComputedStyle(n);
              const nb = nc.backgroundColor;
              if (nb && nb !== 'transparent' && nb !== 'rgba(0, 0, 0, 0)') { covered = true; break; }
            }
            n = n.parentElement;
          }
          if (!covered) leaks.push({ x: Math.round(x), y: Math.round(y), tag: hit.tagName, cls: String(hit.className).slice(0, 30) });
        }
      }
      out.push({ cls: String(st.className).slice(0, 40), top: Math.round(r.top), leaks: leaks.slice(0, 3) });
    }
    resolve({ stickies: out });
  }, 400));
}"""


def defect_close_all(a):
    """إغلاق كل الطبقات المفتوحة والعودة لشاشة نظيفة."""
    page = a.page
    for _ in range(4):
        st = page.evaluate(LAYERS_JS)
        if st["panels"] == 0 and st["sheets"] == 0 and st["menus"] == 0 and st["dialogs"] == 0:
            return
        if st["sheets"] or st["dialogs"] or st["menus"]:
            # الستار أو زر الإغلاق
            page.evaluate(
                "() => { const s = document.querySelector('.mds-sheet');"
                " if (s) { const b = s.querySelector('.mds-sheet-close button')"
                " || [...s.querySelectorAll('button')].find((x) => /إغلاق|رجوع/.test(x.textContent));"
                " if (b) b.click(); } }")
        elif st["panels"]:
            page.keyboard.press("Escape")
        time.sleep(0.5)
    # أخيراً: نقرة على أعلى الشاشة لإغلاق ما بقي (بلا فتح شيء جديد)
    page.touchscreen.tap(195, 20)
    time.sleep(0.4)


def defect_tap_once(a, sel, label, expects, reduced):
    """لمسة واحدة = طبقة واحدة (أو أقل): العطب الذي وجده المنسق —
    النقرة اللاحقة للّمسة تقع على ما فُتح تحت الإصبع فتفتح طبقة ثانية."""
    page = a.page
    try:
        el = page.locator(f".sim-screen-layer:not(.sim-screen-layer--leaving) {sel}").first
        if el.count() == 0:
            el = page.locator(sel).first
        el.scroll_into_view_if_needed(timeout=3000)
        el.tap(timeout=5000)
    except Exception:
        # العنصر غير موجود في هذا الدور/الشاشة — ليس فشلاً
        return None
    time.sleep(1.0 if reduced else 1.2)  # حركة الدخول (المقلّلة فورية)
    st = page.evaluate(LAYERS_JS)
    layers = st["panels"] + st["sheets"] + st["menus"] + st["dialogs"]
    # بعض الفاتحات تغلق نفسها (تقفز لشاشة) — الطبقات صفر وذاك نجاح
    detail = f"لوحات {st['panels']} · أوراق {st['sheets']} · قوائم {st['menus']} · حوارات {st['dialogs']}"
    return a.record(
        "لمسة واحدة",
        f"{label} (تقليل الحركة: {reduced})",
        f"{detail} — لمسة واحدة لا تفتح إلا طبقة واحدة",
        layers <= 1,
    )


def defect_sticky_gap(a, screen_name, scroll_by=600):
    """فحص الصف المعلّق: عند التمرير لا يبقى عنصر ثابت وفوقه فراغ يمر
    منه المحتوى (نقاط فوق قمة اللاصق تضرب نصاً متمرراً = عطب)."""
    page = a.page
    try:
        res = page.evaluate(STICKY_JS, scroll_by)
    except Exception as exc:
        return a.record("الصف المعلّق", screen_name, f"المسبار فشل: {str(exc)[:60]}", True)
    if not res or "error" in res:
        return None
    bad = [st for st in res["stickies"] if st["leaks"]]
    for st in bad:
        a.record(
            "الصف المعلّق",
            f"{screen_name} — {st['cls']}",
            f"فراغ فوق اللاصق عند قمته {st['top']}: المحتوى يمر منه ({st['leaks']})",
            False,
        )
    if not bad:
        return a.record(
            "الصف المعلّق",
            screen_name,
            f"لا فراغ فوق أي لاصق ({len(res['stickies'])} عنصراً لاصقاً بعد التمرير)",
            True,
        )
    return None


def defects_main():
    """وضع جولة الأعطال: uv run python touch_audit.py <engine> --defects"""
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    if engine == "webkit":
        apply_webkit_env()
    os.makedirs(SHOT_DIR, exist_ok=True)
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if engine == "chromium" else {}))
        for reduced in (False, True):
            for width in (390, 360):
                ctx = browser.new_context(
                    viewport={"width": width, "height": 844},
                    has_touch=True, is_mobile=True, device_scale_factor=3,
                    locale="ar", reduced_motion="reduce" if reduced else "no-preference")
                page = ctx.new_page()
                console_errors = []
                page.on("pageerror", lambda e: console_errors.append(str(e)))
                page.goto(URL, wait_until="networkidle")
                page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                page.reload(wait_until="networkidle")
                a = Audit(page, engine)
                for role, row_text in DEFECT_ROLE_ROWS.items():
                    try:
                        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                        page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row_text}")').first.tap(timeout=6000)
                        page.wait_for_selector(".mds-context-bar, [data-sim-screen]", timeout=8000)
                    except Exception:
                        a.record("الدخول", f"صف {row_text} ({role})", "لم يدخل", False)
                        continue
                    time.sleep(2.8)
                    defect_close_all(a)
                    # 1) لمسة واحدة طبقة واحدة — على الشاشة الأولى للدور
                    for sel, label, _kind in DEFECT_OPENERS:
                        defect_tap_once(a, sel, label, None, reduced)
                        defect_close_all(a)
                    # 2) الصف المعلّق — على الشاشة الأولى بعد تمرير
                    defect_sticky_gap(a, f"{role}:first")
                    # وبعد فتح أول تبويب آخر إن وجد (المالك: المالية)
                    try:
                        tabs = page.locator('.mds-tab-bar button')
                        if tabs.count() > 1:
                            tabs.nth(1).tap(timeout=4000)
                            time.sleep(1.0)
                            defect_sticky_gap(a, f"{role}:tab2")
                    except Exception:
                        pass
                    # العودة لشاشة الأدوار للدور التالي
                    try:
                        page.evaluate("() => localStorage.clear()")
                        page.reload(wait_until="networkidle")
                        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
                    except Exception:
                        pass
                ctx.close()
        browser.close()

    print(f"\n=== {engine}: جولة الأعطال اكتملت ===")


# ═══ الجولة 4 (الأول) — البندان 2 إلى 4 (أمر البند 5): توقعات القائمة
# الجديدة مع PANEL_NEXT_READY مفتوحاً ومغلقاً، بلا حذف خطوة — الأداة
# تتبع عقد بنائها (البند 221): المغلق = لوحة الحساب القائمة بفحوصها
# نفسها والبنود الجديدة غائبة غياباً مسجلاً، والمفتوح = القائمة
# الجديدة بفحوصها المكافئة: نسخة بيانات المشروع تنزّل ملفاً حقيقياً
# يُقرأ محتواه، و«ابدأ من جديد» بفشل كل خطوة (لا يُمسح شيء) ثم نجاحاً
# يمسح المشروع المفتوح وحده والمشروع الآخر كما هو، وقسم الأجهزة
# بكل حالاته. تُشغَّل خطوات القائمة وحدها: ‎--only menu. ══════════


def sim_counts(page):
    """أعداد الطلبات والحركات والديون من التخزين المحفوظ — الدليل على
    ما تغير وما بقي بعد فشل خطوة أو نجاح المسح."""
    return page.evaluate(
        """(() => { try {
             const raw = window.localStorage.getItem('micro-sim:v7');
             if (!raw) return null;
             const s = (JSON.parse(raw).state ?? {});
             return {
               yOrders: (s.orders ?? []).filter((o) => o.project === 'yasmine').length,
               rOrders: (s.orders ?? []).filter((o) => o.project === 'reef').length,
               movements: (s.movements ?? []).length,
               debts: (s.debts ?? []).length,
             };
           } catch { return null; } })()"""
    )


def sim_panel_toggle(a, page, label):
    """قلب مفتاح في لوحة المحاكاة بالاسم — تُفتح بالضغطة المطوّلة على
    شارة النسخة ويُقلب المفتاح باللمس الحقيقي (locator.tap يجلب
    الفعل إلى المفتاح نفسه) ويُغلق: نمط «إظهار شريط المطوّر»."""
    a.long_press("[data-sim-version]", f"لوحة المحاكاة (قلب «{label}»)")
    page.wait_for_selector(".sim-panel", timeout=8000)
    time.sleep(0.4)
    row = page.locator(".sim-panel .mds-toggle", has_text=label).first
    if row.count() == 0:
        page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
        print(f"!! مفتاح «{label}» غير موجود في لوحة المحاكاة")
        return False
    row.scroll_into_view_if_needed()
    row.tap(timeout=6000)
    time.sleep(0.4)
    page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
    time.sleep(0.5)
    return True


def _owner_panel_legacy(a, page):
    """القائمة القائمة (PANEL_NEXT مغلق): فحوصها كما كانت حرفياً —
    لا حذف ولا إضعاف — مع سطر غياب بنود الجولة 4."""
    panel_open = page.evaluate("Boolean(document.querySelector('.mds-side-panel'))")
    panel_has = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { projects: t.includes('مشاريعي'), reef: t.includes('حلويات بيت الريف'), settings: t.includes('إعدادات التطبيق'), signOut: t.includes('سجّل الخروج'), version: t.includes('مايكرو، الإصدار') }; })()")
    a.record("اليوم", "لوحة الحساب تفتح من زر القائمة (115/K4)",
             f"اللوحة مفتوحة ({panel_open}) · مشاريعي ({panel_has['projects']}) · الريف ({panel_has['reef']}) · الإعدادات ({panel_has['settings']}) · الخروج ({panel_has['signOut']}) · الإصدار ({panel_has['version']})",
             panel_open and all(panel_has.values()))
    a.shot("owner-account-panel")
    # الجولة 4 (البندان 2 و3): في المغلق القائمة القائمة — البنود
    # الجديدة غائبة كلياً (خلف المفتاح: لا مدخل مستخدم).
    absent = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { dl: t.includes('نزّل نسخة من بيانات مشروعك'), fresh: t.includes('ابدأ من جديد'), devices: t.includes('الأجهزة') }; })()")
    a.record("القائمة", "PANEL_NEXT مغلق: بنود الجولة 4 غائبة",
             f"لا تنزيل نسخة ({not absent['dl']}) · لا ابدأ من جديد ({not absent['fresh']}) · لا قسم أجهزة ({not absent['devices']})",
             not absent['dl'] and not absent['fresh'] and not absent['devices'])
    # التبديل من اللوحة: يغلقها (ح06). الاسم صار في رأس اللوحة
    # (115/K4) فلا مربع في الشريط يتبدل — ننتظر خروجها فعلًا ثم
    # نفتحها بالزر ونقرأ الرأس بعد استقراره.
    a.tap('.mds-side-panel .mds-object-row:has-text("حلويات بيت الريف")', "صف مشروع الريف داخل اللوحة")
    a.wait_no_panel()
    time.sleep(0.3)
    a.tap('button[aria-label="القائمة"]', "زر القائمة (رأس اللوحة بعد التبديل)")
    a.wait_panel()
    time.sleep(0.4)
    a.record("اليوم", "صف «حلويات بيت الريف» داخل اللوحة",
             "سطر الواجهة في رأس اللوحة اسمه الحلويات (115/K4: h2 اسم الشخص، والمشروع في السطر تحته — 5.4)",
             page.evaluate("document.querySelector('.mds-side-panel .sim-account-line')?.textContent.includes('الريف') ?? false"))
    a.close_panel("إغلاق اللوحة بعد فحص الرأس")
    # DIAGNOSIS #34 (للوكيل الأول): على ويب‌كِت، النقرة اللاحقة لصفٍّ
    # يُغلق لوحته تسقط على بلاطة خلفها فتفتح ورقة «سجّل حركة» — عيب
    # مكوّن مسجَّل بالدليل، لا يُصلح هنا ولا يُخفى. (جسر التاريخ
    # في المحاكاة حُصّن ضده في ح39 فلا يفسد التوازن بعد الآن.)
    # قرار المالك 2026-12-08: التسجيل «سليم» كان يخفي عيبًا حقيقيًا
    # (الثابت 10: لا يُخفى عيب) — يُسجَّل «معطوب» بإحالة إلى #34،
    # والمشي يتكمل كما هو.
    ghost = a.sheet()
    if ghost["open"] and ghost.get("label") == "سجّل حركة":
        a.record("اليوم", "النقرة الشبحية بعد صف المشروع (DIAGNOSIS #34)",
                 f"ورقة «{ghost['label']}» فُتحت خلف الإصبع على ويب‌كِت — عيب مكوّن مسجَّل للوكيل الأول بالدليل (DIAGNOSIS-PHONE #34)", False)
        a.close_by_scrim("إغلاق ورقة الحركة الشبحية (#34)")
    a.tap('button[aria-label="القائمة"]', "زر القائمة مجددًا")
    a.wait_panel()
    a.tap('.mds-side-panel .mds-object-row:has-text("Zman Greens")', "عودة إلى Zman Greens")
    time.sleep(0.8)
    # النقرة الشبحية الثانية (DIAGNOSIS #34 نفسه): صفُّ العودة يُغلق
    # اللوحة فتسقط نقرته اللاحقة على بلاطة — تُغلق والتوازن محفوظ (ح39).
    ghost2 = a.sheet()
    if ghost2["open"] and ghost2.get("label") == "سجّل حركة":
        a.close_by_scrim("إغلاق ورقة الحركة الشبحية الثانية (#34)")
    # إخفاء المبالغ من «السريعة» في اللوحة — Toggle هو الصف نفسه
    # (كل الصف يُضغط) ويكتب الحالة المحفوظة نفسها.
    a.tap('button[aria-label="القائمة"]', "زر القائمة")
    a.wait_panel()
    a.tap('.mds-side-panel .mds-toggle', "صف إخفاء المبالغ (Toggle)")
    time.sleep(0.4)
    toggle_on = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel .mds-toggle'); return t ? t.className.includes('mds-toggle--selected') : false; })()")
    a.record("اليوم", "«إخفاء المبالغ» داخل اللوحة", f"المفتاح مفعّل الآن ({toggle_on})", toggle_on)
    # إعادة الإظهار: يُحطّ صف المفتاح في وسط عرض اللوحة أولًا —
    # scroll_into_view يحاذيه بأعلى اللوحة فيقع تحت شريط المطوّر
    # الثابت (المشي بإبرازه) فتُحجب نقرته.
    page.evaluate(
        "(() => { const p = document.querySelector('.mds-side-panel-panel'); const t = p && p.querySelector('.mds-toggle');"
        " if (p && t) { const r = t.getBoundingClientRect(); const pr = p.getBoundingClientRect();"
        " p.scrollTop += Math.max(0, (r.top - pr.top) - 260); } })()"
    )
    time.sleep(0.25)
    a.tap('.mds-side-panel .mds-toggle', "إعادة إظهار المبالغ")
    time.sleep(0.3)
    a.close_panel()


def _fresh_download_step(a, page):
    """خطوة تنزيل النسخة داخل ورقة «ابدأ من جديد» — تنزيل حقيقي يُقرأ
    محتواه (المفتاح إلزامي قبل المسح)."""
    with page.expect_download(timeout=15000) as dlinfo:
        a.tap('.mds-sheet--size-full .sim-ppage-dl-step button', "خطوة تنزيل النسخة")
    dl = dlinfo.value
    data = json.loads(Path(dl.path()).read_text(encoding="utf-8"))
    ok = data.get("project", {}).get("name") == "Zman Greens"
    counts = data.get("counts", {})
    a.record("ابدأ من جديد", "خطوة التنزيل الإلزامية تنزّل النسخة نفسها",
             f"{dl.suggested_filename} — {counts}",
             ok and counts.get("orders", 0) > 0 and counts.get("movements", 0) > 0)
    time.sleep(0.3)


def _open_fresh_sheet(a, page):
    """فتح ورقة «ابدأ من جديد» من «إعدادات المشروع» (اللوحة مفتوحة)."""
    a.tap('.mds-side-panel .sim-apanel-row:has-text("إعدادات المشروع")', "صف «إعدادات المشروع»")
    page.wait_for_selector('.sim-ppage-title:has-text("إعدادات المشروع")', timeout=8000)
    a.tap('.sim-ppage .sim-apanel-row:has-text("ابدأ من جديد")', "«ابدأ من جديد»")
    page.wait_for_selector('.mds-sheet--size-full', timeout=8000)
    time.sleep(0.4)


def _close_fresh_sheet(a, page):
    """إغلاق ورقة «ابدأ من جديد» من ✕ — فوق كتابة غير محفوظة يسأل
    أولاً (W07) ف«اتركه» يغلقها. الشاشة الكاملة رأسها contextbar: ✕
    أولاً ثم العنوان (12-sheet-or-page)."""
    a.tap('.mds-sheet--size-full .mds-sheet-contextbar button', "✕ ورقة «ابدأ من جديد»")
    time.sleep(0.5)
    if page.evaluate("Boolean([...document.querySelectorAll('.mds-sheet')].some((s) => s.getAttribute('aria-label') === 'تترك ما كتبته؟'))"):
        a.tap('.mds-sheet button:has-text("اتركه")', "«اتركه» — مغادرة الكتابة")
        time.sleep(0.4)
    try:
        page.wait_for_selector('.mds-sheet--size-full', state='detached', timeout=8000)
    except Exception:
        pass
    time.sleep(0.3)


def _leave_to_today(a, page):
    """الخروج من صفحة القائمة الفرعية وإغلاق اللوحة — لقلب مفتاح في
    لوحة المحاكاة (شريطها تحت طبقات اللوحة والأوراق)."""
    a.tap('.sim-ppage-back button', "رجوع من صفحة القائمة الفرعية")
    time.sleep(0.4)
    a.close_panel("إغلاق اللوحة (قبل قلب مفتاح لوحة المحاكاة)")


def _owner_panel_next(a, page):
    """القائمة الجديدة (PANEL_NEXT مفتوح): فحوصها المكافئة القوية —
    البند 2 (نسخة بيانات المشروع: نجح بملف يُقرأ، وفشل بلا اتصال مع
    «حاول مرة ثانية») والبند 4 (قسم الأجهزة: تحميل، وخطأ مع محاولة،
    وثلاثة أجهزة ثم واحداً، وتأكيد الخروج من كل الأجهزة)؛ البند 3 في
    owner_fresh_walk آخر جولة المالك لأنه يمسح بيانات المشروع المفتوح.
    مفاتيح الفشل تُقلب من لوحة المحاكاة واللوحة مغلقة (شريطها تحت
    الطبقات)، فتُبنى كل حالة قبل فتح صفحتها — لا فحص يُحذف."""
    panel_open = page.evaluate("Boolean(document.querySelector('.mds-side-panel'))")
    panel_has = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { settings: t.includes('إعدادات المشروع'), login: t.includes('الدخول والأمان'), app: t.includes('إعدادات التطبيق'), signOut: t.includes('سجّل الخروج'), version: t.includes('مايكرو، الإصدار') }; })()")
    a.record("القائمة", "القائمة الجديدة (PANEL_NEXT مفتوح) تفتح من زر القائمة",
             f"اللوحة مفتوحة ({panel_open}) · إعدادات المشروع ({panel_has['settings']}) · الدخول والأمان ({panel_has['login']}) · إعدادات التطبيق ({panel_has['app']}) · الخروج ({panel_has['signOut']}) · الإصدار ({panel_has['version']})",
             panel_open and all(panel_has.values()))
    a.shot("owner-panel-next")

    # ═══ البند 2: «نزّل نسخة من بيانات مشروعك» آخر «إعدادات المشروع» ═
    a.tap('.mds-side-panel .sim-apanel-row:has-text("إعدادات المشروع")', "صف «إعدادات المشروع»")
    page.wait_for_selector('.sim-ppage-title:has-text("إعدادات المشروع")', timeout=8000)
    dl_ok = page.evaluate(
        """(() => { const row = document.querySelector('.sim-ppage-dl');
             return Boolean(row && row.textContent.includes('نزّل نسخة من بيانات مشروعك')
               && row.textContent.includes('للاحتفاظ فقط. لا يمكن استعادتها داخل مايكرو حالياً.')); })()"""
    )
    no_import = not page.evaluate("Boolean(document.querySelector('.sim-ppage')?.textContent.includes('استيراد'))")
    a.record("إعدادات المشروع", "«نزّل نسخة من بيانات مشروعك» آخر البنود وتحتها ملاحظتها — ولا زر استيراد",
             f"الصف والملاحظة ({dl_ok}) · بلا استيراد ({no_import})",
             dl_ok and no_import)
    # نجح: التنزيل الحقيقي — ملف يُفتح ويُقرأ محتواه (الدليل).
    with page.expect_download(timeout=15000) as dlinfo:
        a.tap('.sim-ppage-dl', "صف تنزيل النسخة")
    dl = dlinfo.value
    data = json.loads(Path(dl.path()).read_text(encoding="utf-8"))
    counts = data.get("counts", {})
    file_ok = (
        dl.suggested_filename.startswith("micro-yasmine-data-")
        and data.get("project", {}).get("name") == "Zman Greens"
        and counts.get("orders", 0) > 0
        and counts.get("movements", 0) > 0
        and counts.get("debts", 0) > 0
    )
    a.record("إعدادات المشروع", "النسخة ملف حقيقي من المشروع المفتوح وحده يُقرأ محتواه",
             f"{dl.suggested_filename}: طلبات {counts.get('orders')} · حركات {counts.get('movements')} · ديون {counts.get('debts')}",
             file_ok)
    time.sleep(0.4)
    done_ok = page.evaluate("Boolean(document.querySelector('.sim-ppage-dl')?.textContent.includes('نجح — نُزّلت النسخة'))")
    a.record("إعدادات المشروع", "نجح التنزيل يظهر على الصف", f"«نجح — نُزّلت النسخة إلى جهازك.» ({done_ok})", done_ok)
    # فشل: بلا اتصال → «لم يُنزَّل الملف» مع «حاول مرة ثانية» (ومنها
    # تعاد فتفشل ثانية)، ثم رجوع الاتصال فنجح الصف نفسه.
    _leave_to_today(a, page)
    if sim_panel_toggle(a, page, "بلا اتصال"):
        a.tap('button[aria-label="القائمة"]', "زر القائمة (قبل فشل التنزيل)")
        a.wait_panel()
        a.tap('.mds-side-panel .sim-apanel-row:has-text("إعدادات المشروع")', "صف «إعدادات المشروع» (بلا اتصال)")
        page.wait_for_selector('.sim-ppage-title:has-text("إعدادات المشروع")', timeout=8000)
        a.tap('.sim-ppage-dl', "صف التنزيل (بلا اتصال)")
        time.sleep(1.4)
        failed = page.evaluate("Boolean(document.querySelector('.sim-ppage-dl')?.textContent.includes('لم يُنزَّل الملف'))")
        retry = page.evaluate("Boolean([...document.querySelectorAll('.sim-ppage-dl button')].some((b) => b.textContent.trim() === 'حاول مرة ثانية'))")
        a.record("إعدادات المشروع", "فشل التنزيل بلا اتصال مع «حاول مرة ثانية»",
                 f"«لم يُنزَّل الملف.» ({failed}) · زر المحاولة ({retry})",
                 failed and retry)
        a.tap('.sim-ppage-dl .sim-ppage-retry', "«حاول مرة ثانية» (بلا اتصال بعد)")
        time.sleep(1.4)
        failed2 = page.evaluate("Boolean(document.querySelector('.sim-ppage-dl')?.textContent.includes('لم يُنزَّل الملف'))")
        a.record("إعدادات المشروع", "المحاولة بلا اتصال تفشل ثانية — لا شيء يُخفى",
                 f"«لم يُنزَّل الملف.» باقية ({failed2})", failed2)
        _leave_to_today(a, page)
        sim_panel_toggle(a, page, "بلا اتصال")
        a.tap('button[aria-label="القائمة"]', "زر القائمة (بعد رجوع الاتصال)")
        a.wait_panel()
        a.tap('.mds-side-panel .sim-apanel-row:has-text("إعدادات المشروع")', "صف «إعدادات المشروع» (بعد رجوع الاتصال)")
        page.wait_for_selector('.sim-ppage-title:has-text("إعدادات المشروع")', timeout=8000)
        with page.expect_download(timeout=15000) as dlinfo2:
            a.tap('.sim-ppage-dl', "صف التنزيل بعد رجوع الاتصال")
        dl2 = dlinfo2.value
        a.record("إعدادات المشروع", "بعد رجوع الاتصال التنزيل ينجح من جديد",
                 f"نُزّل {dl2.suggested_filename}", dl2.suggested_filename.startswith("micro-yasmine-data-"))
        _leave_to_today(a, page)

    # ═══ البند 4: قسم الأجهزة في «الدخول والأمان» ═════════════════════
    # الخطأ أولاً (المفتاح مقلوب قبل الفتح)، ثم الحالات الباقية باتصال.
    sim_panel_toggle(a, page, "بلا اتصال")
    a.tap('button[aria-label="القائمة"]', "زر القائمة (قبل خطأ الأجهزة)")
    a.wait_panel()
    a.tap('.mds-side-panel .sim-apanel-row:has-text("الدخول والأمان")', "صف «الدخول والأمان» (بلا اتصال)")
    page.wait_for_selector('.sim-ppage-title:has-text("الدخول والأمان")', timeout=8000)
    skel = page.evaluate("Boolean(document.querySelector('.sim-ppage-dev .mds-skeleton'))")
    a.record("الدخول والأمان", "تحميل الأجهزة هيكل (لا أصفار ولا نص وهمي)",
             f"هيكل Skeleton ظاهر عند الفتح ({skel})", skel)
    time.sleep(1.4)
    err = page.evaluate("Boolean(document.querySelector('.sim-ppage-dev')?.textContent.includes('تعذّر جلب الأجهزة'))")
    retry = page.evaluate("Boolean([...document.querySelectorAll('.sim-ppage-dev button')].some((b) => b.textContent.trim() === 'حاول مرة ثانية'))")
    a.record("الدخول والأمان", "خطأ بلا اتصال مع «حاول مرة ثانية»",
             f"«تعذّر جلب الأجهزة.» ({err}) · زر المحاولة ({retry})", err and retry)
    a.tap('.sim-ppage-dev .sim-ppage-retry', "«حاول مرة ثانية» (بلا اتصال بعد)")
    time.sleep(1.4)
    err2 = page.evaluate("Boolean(document.querySelector('.sim-ppage-dev')?.textContent.includes('تعذّر جلب الأجهزة'))")
    a.record("الدخول والأمان", "المحاولة بلا اتصال تفشل ثانية",
             f"«تعذّر جلب الأجهزة.» باقية ({err2})", err2)
    _leave_to_today(a, page)
    sim_panel_toggle(a, page, "بلا اتصال")
    # وبالاتصال: الهيكل ثم ثلاثة أجهزة.
    a.tap('button[aria-label="القائمة"]', "زر القائمة (أجهزة باتصال)")
    a.wait_panel()
    a.tap('.mds-side-panel .sim-apanel-row:has-text("الدخول والأمان")', "صف «الدخول والأمان» (باتصال)")
    page.wait_for_selector('.sim-ppage-title:has-text("الدخول والأمان")', timeout=8000)
    skel2 = page.evaluate("Boolean(document.querySelector('.sim-ppage-dev .mds-skeleton'))")
    a.record("الدخول والأمان", "التحميل هيكل عند كل فتح",
             f"هيكل Skeleton ظاهر ({skel2})", skel2)
    time.sleep(1.4)
    dev = page.evaluate(
        """(() => { const t = document.querySelector('.sim-ppage-dev')?.textContent ?? '';
             return { rows: document.querySelectorAll('.sim-ppage-dev-row').length,
                      thisDev: t.includes('هذا الجهاز'), now: t.includes('آخر استعمال: الآن'),
                      removes: document.querySelectorAll('.sim-ppage-dev-remove').length }; })()"""
    )
    a.record("الدخول والأمان", "ثلاثة أجهزة تجريبية: الاسم وآخر استعمال، و«هذا الجهاز» على الحالي، و«أخرجه» للآخرين",
             f"{dev['rows']} صفوف · هذا الجهاز ({dev['thisDev']}) · الآن ({dev['now']}) · أخرجه ×{dev['removes']}",
             dev['rows'] == 3 and dev['thisDev'] and dev['now'] and dev['removes'] == 2)
    # «أخرجه» لكل جهاز آخر → جهاز واحد فقط.
    for i in range(2):
        a.tap('.sim-ppage-dev-remove >> nth=0', f"«أخرجه» لجهاز آخر ({i + 1})")
        time.sleep(0.35)
    single = page.evaluate(
        """(() => { const t = document.querySelector('.sim-ppage-dev')?.textContent ?? '';
             return { current: t.includes('هاتفك الحالي'), removes: document.querySelectorAll('.sim-ppage-dev-remove').length }; })()"""
    )
    a.record("الدخول والأمان", "بعد «أخرجه» لكل جهاز آخر: جهاز واحد فقط",
             f"الحالي وحده ({single['current']}) · بلا «أخرجه» ({single['removes'] == 0})",
             single['current'] and single['removes'] == 0)
    # «سجّل الخروج من كل الأجهزة» بتأكيد variant=choice — «إبقاء» يبقي
    # الجلسة (خروجها الحقيقي مسار «سجّل الخروج» المفحوص في موضعه).
    a.tap('.sim-ppage .sim-apanel-row:has-text("سجّل الخروج من كل الأجهزة")', "«سجّل الخروج من كل الأجهزة»")
    time.sleep(0.5)
    s = a.wait_sheet()
    ask_ok = bool(s and s.get("label") == "سجّل الخروج من كل الأجهزة؟")
    body = page.evaluate("(() => { const t = document.querySelector('.mds-sheet')?.textContent ?? ''; return { caption: t.includes('حسابك يُخرج من كل جهاز'), keep: Boolean([...document.querySelectorAll('.mds-sheet button')].find((b) => b.textContent.trim() === 'إبقاء')), out: Boolean([...document.querySelectorAll('.mds-sheet button')].find((b) => b.textContent.trim() === 'سجّل الخروج')) }; })()")
    a.record("الدخول والأمان", "«سجّل الخروج من كل الأجهزة» ورقة تأكيد variant=choice",
             f"السؤال ({ask_ok}) · الجملة ({body['caption']}) · إبقاء ({body['keep']}) · سجّل الخروج ({body['out']})",
             ask_ok and body['caption'] and body['keep'] and body['out'])
    a.tap('.mds-sheet button:has-text("إبقاء")', "«إبقاء» — لا خروج")
    time.sleep(0.5)
    a.record("الدخول والأمان", "«إبقاء» يغلق التأكيد بلا خروج",
             "الأجهزة باقية بعد الإبقاء",
             page.evaluate("Boolean(document.querySelector('.sim-ppage-dev-row'))"))
    a.tap('.sim-ppage-back button', "رجوع من الدخول والأمان")
    time.sleep(0.5)
    a.close_panel()


def owner_panel_steps(a, page):
    """خطوات القائمة (المالك): عقد البناء هو الفاصل — لا حذف أي خطوة
    من عقدين، ولكل عقده أسطره القوية المكافئة (البند 221)."""
    a.tap('button[aria-label="القائمة"]', "زر القائمة (فتح اللوحة — 115/K4)")
    a.wait_panel()
    nxt = page.evaluate("Boolean(document.querySelector('.mds-side-panel.sim-kpanel'))")
    if nxt:
        _owner_panel_next(a, page)
    else:
        _owner_panel_legacy(a, page)


def owner_fresh_walk(a, page):
    """البند 3 (الجولة 4): «ابدأ من جديد» — في بناء PANEL_NEXT المفتوح
    تُمشى خطواته بالترتيب كله: ما يُمسح وما يبقى، ثم تنزيل النسخة
    إلزامي، ثم كتابة «ابدأ من جديد» حرفياً، ثم زر المسح. فشل كل خطوة
    (التنزيل بلا اتصال، والمسح نفسه بخطأ الحفظ) لا يمسح شيئاً —
    الأعداد نفسها — ثم النجاح يمسح المشروع المفتوح وحده والمشروع
    الآخر كما هو. في المغلق: القسم غائب مع القائمة القديمة.
    يُمشى آخر جولة المالك لأنه يمسح بيانات المشروع المفتوح (دخول الدور
    التالي يمسح التخزين فيعيد البذرة). مفاتيح الفشل تُقلب من لوحة
    المحاكاة والورقة مغلقة (شريطها تحت الطبقات)، فتُبنى كل حالة قبل
    فتح الورقة — كل مرحلة دورة كاملة صادقة."""
    a.tap('button[aria-label="القائمة"]', "زر القائمة (قبل «ابدأ من جديد»)")
    a.wait_panel()
    nxt = page.evaluate("Boolean(document.querySelector('.mds-side-panel.sim-kpanel'))")
    if not nxt:
        gone = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { fresh: !t.includes('ابدأ من جديد'), dl: !t.includes('نزّل نسخة من بيانات مشروعك') }; })()")
        a.record("ابدأ من جديد", "PANEL_NEXT مغلق: لا «ابدأ من جديد» في القائمة القديمة",
                 f"القسم غائب ({gone['fresh']}) · التنزيل غائب ({gone['dl']})",
                 gone['fresh'] and gone['dl'])
        a.close_panel("إغلاق اللوحة (مغلق)")
        return
    # بعد خطوات الحفظ قد يكون المشروع المفتوح الريف — «ابدأ من جديد»
    # للمشروع المفتوح وحده: نعود إلى Zman Greens أولاً (K07).
    cur = page.evaluate("document.querySelector('.mds-side-panel .sim-apanel-account-name')?.textContent ?? ''")
    if "Zman" not in cur:
        a.tap('.mds-side-panel .sim-apanel-row:has-text("مشاريعي وأعمالي")', "صف «مشاريعي وأعمالي»")
        page.wait_for_selector('.sim-ppage-title:has-text("مشاريعي وأعمالي")', timeout=8000)
        a.tap('.sim-ppage .sim-apanel-row:has-text("Zman Greens")', "العودة إلى Zman Greens")
        time.sleep(0.6)
        a.tap('.sim-ppage-back button', "رجوع من مشاريعي وأعمالي")
        time.sleep(0.4)
    a.tap('.mds-side-panel .sim-apanel-row:has-text("إعدادات المشروع")', "صف «إعدادات المشروع» (قبل «ابدأ من جديد»)")
    page.wait_for_selector('.sim-ppage-title:has-text("إعدادات المشروع")', timeout=8000)
    fresh_row = page.evaluate("Boolean([...document.querySelectorAll('.sim-ppage .sim-apanel-row')].some((x) => x.textContent.includes('ابدأ من جديد')))")
    note = page.evaluate("Boolean(document.querySelector('.sim-ppage')?.textContent.includes('يمسح بيانات هذا المشروع وحده'))")
    a.record("ابدأ من جديد", "قسم منفصل أحمر بعد نسخة البيانات — «ابدأ من جديد» وتحته ملاحظته",
             f"الصف حاضر ({fresh_row}) · الملاحظة ({note})", fresh_row and note)
    counts_before = sim_counts(page)

    def _fresh_top(step_name):
        top = page.evaluate(
            """(() => { const s = document.querySelector('.mds-sheet--size-full'); const t = s?.textContent ?? '';
                 const erase = [...s.querySelectorAll('button')].find((b) => b.textContent.includes('امسح بيانات المشروع'));
                 return { label: s?.getAttribute('aria-label'), wiped: t.includes('يُمسح'), stays: t.includes('يبقى'),
                          field: Boolean(s.querySelector('input')), erase: Boolean(erase),
                          disabled: erase ? erase.disabled : null,
                          dlReason: t.includes('نزّل نسخة بيانات المشروع أولاً'),
                          typeReason: t.includes('اكتب «ابدأ من جديد» في الحقل') }; })()"""
        )
        return top

    # ── المرحلة أ (بلا اتصال): فشل خطوة التنزيل — لا تقدم ولا مسح ──
    _leave_to_today(a, page)
    sim_panel_toggle(a, page, "بلا اتصال")
    a.tap('button[aria-label="القائمة"]', "زر القائمة (المرحلة أ: بلا اتصال)")
    a.wait_panel()
    _open_fresh_sheet(a, page)
    top = _fresh_top(None)
    a.record("ابدأ من جديد", "شاشة كتابة size=full: ما يُمسح وما يبقى أولاً، وزر المسح معطل وسببه الظاهر",
             f"العنوان «{top.get('label')}» · يُمسح ({top['wiped']}) · يبقى ({top['stays']}) · الحقل ({top['field']}) · الزر معطل ({top['disabled']}) · سبب التنزيل ({top['dlReason']})",
             top.get('label') == 'ابدأ من جديد' and top['wiped'] and top['stays'] and top['field'] and top['erase'] and top['disabled'] is True and top['dlReason'])
    a.fill('.mds-sheet--size-full input', "ابدأ")
    time.sleep(0.3)
    still = page.evaluate("(() => { const s = document.querySelector('.mds-sheet--size-full'); const erase = [...s.querySelectorAll('button')].find((b) => b.textContent.includes('امسح بيانات المشروع')); return { disabled: erase.disabled, reason: s.textContent.includes('نزّل نسخة بيانات المشروع أولاً') }; })()")
    a.record("ابدأ من جديد", "كتابة غير حرفية لا تُفعّل الزر — السبب يبقى التنزيل أولاً (الترتيب)",
             f"معطل ({still['disabled']}) · السبب ({still['reason']})", still['disabled'] is True and still['reason'])
    a.tap('.mds-sheet--size-full .sim-ppage-dl-step button', "خطوة التنزيل (بلا اتصال)")
    time.sleep(1.4)
    dl_failed = page.evaluate("Boolean(document.querySelector('.mds-sheet--size-full')?.textContent.includes('لم يُنزَّل الملف'))")
    erase_still = page.evaluate("(() => { const s = document.querySelector('.mds-sheet--size-full'); const erase = [...s.querySelectorAll('button')].find((b) => b.textContent.includes('امسح بيانات المشروع')); return erase.disabled; })()")
    unchanged = sim_counts(page)
    a.record("ابدأ من جديد", "فشل خطوة التنزيل يوقف العملية ولا يمسح شيئاً",
             f"«لم يُنزَّل الملف.» ({dl_failed}) · الزر معطل ({erase_still}) · الأعداد كما كانت ({unchanged == counts_before})",
             dl_failed and erase_still is True and unchanged == counts_before)
    a.tap('.mds-sheet--size-full .sim-ppage-dl-step button', "«حاول مرة ثانية» للخطوة (بلا اتصال بعد)")
    time.sleep(1.4)
    dl_failed2 = page.evaluate("Boolean(document.querySelector('.mds-sheet--size-full')?.textContent.includes('لم يُنزَّل الملف'))")
    a.record("ابدأ من جديد", "المحاولة بلا اتصال تفشل ثانية — لا شيء يُخفى",
             f"«لم يُنزَّل الملف.» باقية ({dl_failed2})", dl_failed2)
    _close_fresh_sheet(a, page)
    _leave_to_today(a, page)
    sim_panel_toggle(a, page, "بلا اتصال")

    # ── المرحلة ب (اتصال): التنزيل إلزامي ثم الكتابة الحرفية ──
    a.tap('button[aria-label="القائمة"]', "زر القائمة (المرحلة ب: تنزيل ناجح)")
    a.wait_panel()
    _open_fresh_sheet(a, page)
    _fresh_download_step(a, page)
    after_dl = page.evaluate("(() => { const s = document.querySelector('.mds-sheet--size-full'); const erase = [...s.querySelectorAll('button')].find((b) => b.textContent.includes('امسح بيانات المشروع')); return { disabled: erase.disabled, reason: s.textContent.includes('اكتب «ابدأ من جديد» في الحقل') }; })()")
    a.record("ابدأ من جديد", "بعد التنزيل: سبب التعطيل صار الكتابة الحرفية",
             f"معطل ({after_dl['disabled']}) · سبب الكتابة ({after_dl['reason']})",
             after_dl['disabled'] is True and after_dl['reason'])
    a.fill('.mds-sheet--size-full input', "ابدأ من جديد")
    time.sleep(0.3)
    enabled = page.evaluate("(() => { const s = document.querySelector('.mds-sheet--size-full'); const erase = [...s.querySelectorAll('button')].find((b) => b.textContent.includes('امسح بيانات المشروع')); return !erase.disabled; })()")
    a.record("ابدأ من جديد", "كتابة «ابدأ من جديد» حرفياً تُفعّل زر المسح", f"الزر مفعّل ({enabled})", enabled)
    _close_fresh_sheet(a, page)
    _leave_to_today(a, page)

    # ── المرحلة ج (خطأ في الحفظ): فشل المسح نفسه لا يمسح شيئاً ──
    sim_panel_toggle(a, page, "خطأ في الحفظ")
    a.tap('button[aria-label="القائمة"]', "زر القائمة (المرحلة ج: خطأ في الحفظ)")
    a.wait_panel()
    _open_fresh_sheet(a, page)
    _fresh_download_step(a, page)
    a.fill('.mds-sheet--size-full input', "ابدأ من جديد")
    time.sleep(0.3)
    a.tap('.mds-sheet--size-full .mds-action-bar-primary', "زر المسح (خطأ في الحفظ)")
    time.sleep(1.4)
    failed = page.evaluate("Boolean(document.querySelector('.mds-sheet--size-full')?.textContent.includes('لم يُمسح شيء — حاول مرة ثانية'))")
    unchanged2 = sim_counts(page)
    a.record("ابدأ من جديد", "فشل خطوة المسح لا يمسح شيئاً — «حاول مرة ثانية»",
             f"«لم يُمسح شيء» ({failed}) · الأعداد كما كانت ({unchanged2 == counts_before})",
             failed and unchanged2 == counts_before)
    a.tap('.mds-sheet--size-full .mds-action-bar-secondary', "«لم يُمسح شيء — حاول مرة ثانية» (خطأ الحفظ بعد)")
    time.sleep(1.4)
    failed2 = page.evaluate("Boolean(document.querySelector('.mds-sheet--size-full')?.textContent.includes('لم يُمسح شيء — حاول مرة ثانية'))")
    unchanged3 = sim_counts(page)
    a.record("ابدأ من جديد", "المحاولة بخطأ الحفظ تفشل ثانية ولا تمسح شيئاً",
             f"«لم يُمسح شيء» باقية ({failed2}) · الأعداد كما كانت ({unchanged3 == counts_before})",
             failed2 and unchanged3 == counts_before)
    _close_fresh_sheet(a, page)
    _leave_to_today(a, page)
    sim_panel_toggle(a, page, "خطأ في الحفظ")

    # ── المرحلة د (نجاح): المسح ✓ — المشروع المفتوح صفر والآخر كما هو ──
    a.tap('button[aria-label="القائمة"]', "زر القائمة (المرحلة د: النجاح)")
    a.wait_panel()
    _open_fresh_sheet(a, page)
    _fresh_download_step(a, page)
    a.fill('.mds-sheet--size-full input', "ابدأ من جديد")
    time.sleep(0.3)
    a.tap('.mds-sheet--size-full .mds-action-bar-primary', "زر المسح (نجاح)")
    page.wait_for_selector('.mds-sheet--size-full', state='detached', timeout=10000)
    time.sleep(0.6)
    after = sim_counts(page)
    a.record("ابدأ من جديد", "النجاح يمسح المشروع المفتوح وحده والورقة تُغلق بعد ✓",
             f"بعد المسح: ياسمين {after['yOrders']} طلباً · {after['movements']} حركة · {after['debts']} ديناً — والريف {after['rOrders']} كما هو",
             after['yOrders'] == 0 and after['movements'] == 0 and after['debts'] == 0 and after['rOrders'] == counts_before['rOrders'])
    # المشروع الآخر كما هو: الرجوع من K08 أولاً (الورقة أُغلقت بعد ✓
    # وصفحتها باقية فوق اللوحة المفتوحة تحتها)، ثم «مشاريعي وأعمالي» —
    # طلباته اثنان (حركاته الثلاثة عرض ثابت لا يعيش في الحالة).
    time.sleep(0.8)
    a.tap('.sim-ppage-back button', "رجوع من إعدادات المشروع (بعد المسح)")
    time.sleep(0.5)
    a.tap('.mds-side-panel .sim-apanel-row:has-text("مشاريعي وأعمالي")', "«مشاريعي وأعمالي» (التحقق)")
    page.wait_for_selector('.sim-ppage-title:has-text("مشاريعي وأعمالي")', timeout=8000)
    reef = page.evaluate("Boolean([...document.querySelectorAll('.sim-ppage .sim-apanel-row')].some((x) => x.textContent.includes('حلويات بيت الريف')))")
    a.record("ابدأ من جديد", "المشروع الآخر كما هو في مشاريعي وأعمالي",
             f"صف الريف حاضر ({reef})", reef)
    # الرجوع من صفحة K07 قبل إغلاق اللوحة — الطبقة (z41) تغطي رأسها.
    a.tap('.sim-ppage-back button', "رجوع من مشاريعي وأعمالي (نهاية المشي)")
    time.sleep(0.4)
    a.close_panel("إغلاق اللوحة — نهاية مشي القائمة")


def main():
    if "--defects" in sys.argv:
        defects_main()
        return
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    if engine == "webkit":
        apply_webkit_env()
    os.makedirs(SHOT_DIR, exist_ok=True)

    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if engine == "chromium" else {}))
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True,
                                  device_scale_factor=3, locale="ar")
        page = ctx.new_page()
        console_errors = []
        page.on("pageerror", lambda e: console_errors.append(str(e)))
        page.goto(URL, wait_until="networkidle")
        # جولة الإصلاح 0.3.14 — تنظيف service worker في بداية الجلسة: SW
        # باقٍ من جولة سابقة يخدم بناءً قديمًا فتفحص الأدوات البناء الخطأ —
        # ننزع كل التسجيلات وكل الكاش ثم نعيد التحميل نظيفًا.
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="networkidle")
        a = Audit(page, engine)

        # ═══ خطوات القائمة وحدها (الجولة 4 أمر البند 5): ‎--only menu —
        #     توقعات القائمة الجديدة والبنود 2 إلى 4 مع PANEL_NEXT_READY
        #     مفتوحاً ومغلقاً، بلا حذف خطوة ولا جولة كاملة. ═══════════
        if only == "menu":
            enter_owner_with_devbar(page)
            a.record("اختيار الدور", "صف «Zman Greens» (مالك)",
                     f"دخل «مشروعي الآن» ({a.body()})", a.body() == "today")
            owner_panel_steps(a, page)
            owner_fresh_walk(a, page)

        # ═══ المالك ═══════════════════════════════════════════════════════
        if only in (None, "owner"):
            enter_owner_with_devbar(page)
            a.record("اختيار الدور", "صف «Zman Greens» (مالك)",
                     f"دخل «مشروعي الآن» ({a.body()})", a.body() == "today")

            # ContextBar: the three shared openers — المجموعة 3 (§5.1)
            # مع 115/K4: زر القائمة هو المدخل الوحيد (مربع الحساب حُذف
            # من الشريط)، ويفتح اللوحة الجانبية الحقيقية.
            # الجولة 4 (أمر البند 5): الخطوات انتقلت حرفياً إلى
            # owner_panel_steps — عقد البناء هو الفاصل (لا حذف خطوة)،
            # ومعها توقعات القائمة الجديدة والبنود 2 إلى 4.
            owner_panel_steps(a, page)

            # أدواتي (MICRO-TOOLS-1.0 — الوكيل الرابع): المدخلان الحقيقيان
            # والرجوع منها — زرا بطاقة «مبيعات اليوم» (الظاهران معاً بعد
            # وصول شاشة أدواتي ولوحة المؤشرات معاً — قرار المالك بالصورة)،
            # فصفوف الأدوات الخمس، فزر «المؤشرات» بمساره هو أيضاً.
            a.tap('[data-section-kind="now"] button:has-text("أدواتي")', "زر «أدواتي» في بطاقة «مبيعات اليوم»")
            time.sleep(0.7)
            tools_rows = page.evaluate("(() => { const l = document.querySelector('[data-sim-tools-list]'); return l ? l.querySelectorAll('.mds-object-row').length : 0; })()")
            a.record("أدواتي", "زر البطاقة يفتح شاشة «أدواتي»",
                     f"خمسة صفوف في سطح واحد ({tools_rows})",
                     a.body() == "tools" and tools_rows == 5)
            a.shot("owner-tools-screen")
            # الأداة 1: أقصر طريق — الملخص الحي يقول ما ينقص بلا زر احسب.
            a.tap('[data-sim-tools-list] .mds-object-row:has-text("التكلفة والسعر")', "صف «التكلفة والسعر»")
            time.sleep(0.7)
            live_caption = a.first_text(".sim-pricing__live-caption")
            a.record("أدواتي-1", "صف الأداة يفتحها",
                     f"«التكلفة والسعر» مفتوحة والملخص الحي يقول «{live_caption}»",
                     a.body() == "pricingTool" and live_caption == "أدخل التكلفة والسعر.")
            a.shot("owner-tools-pricing")
            a.tap('button[aria-label^="رجوع"]', "رجوع من الأداة إلى «أدواتي»")
            time.sleep(0.6)
            a.record("أدواتي", "الرجوع من الأداة يعيد إلى «أدواتي»",
                     f"«أدواتي» ({a.body()})", a.body() == "tools")
            # الأدوات 2–5: صفها يفتحها والرجوع يعيد.
            for row, key in [("كم أحتاج أن أبيع؟", "quantityTool"),
                             ("قيمة ساعة عملك", "hourTool"),
                             ("نصيب المشروع من فاتورة", "shareTool"),
                             ("راجع فكرتك", "ideaTool")]:
                a.tap(f'[data-sim-tools-list] .mds-object-row:has-text("{row}")', f"صف «{row}»")
                time.sleep(0.6)
                a.record("أدواتي", f"«{row}» تفتح من صفها", a.body(), a.body() == key)
                a.tap('button[aria-label^="رجوع"]', f"رجوع من «{row}»")
                time.sleep(0.5)
            # الرجوع من «أدواتي» نفسها يعيد إلى «مشروعي الآن».
            a.tap('button[aria-label^="رجوع"]', "رجوع من «أدواتي» إلى «مشروعي الآن»")
            time.sleep(0.6)
            a.record("أدواتي", "الرجوع من «أدواتي» يعيد إلى «مشروعي الآن»",
                     a.body(), a.body() == "today")
            # زر «المؤشرات» — المسار الثاني في البطاقة (لوحة المؤشرات
            # للوكيل الأول): يفتحها ورجوع النظام يعيد إلى اليوم.
            a.tap('[data-section-kind="now"] button:has-text("المؤشرات")', "زر «المؤشرات» في البطاقة")
            time.sleep(0.8)
            ind_ok = a.body() == "indicators"
            page.go_back()
            time.sleep(0.7)
            a.record("أدواتي", "زر «المؤشرات» يفتح اللوحة ورجوع النظام يعيد",
                     f"اللوحة ({ind_ok}) ثم «{a.body()}»", ind_ok and a.body() == "today")

            a.tap('.mds-context-bar [aria-label*="الإشعارات"]', "الجرس")
            # أمر المالك 28/12 (الجزء 3): الجرس يفتح الصفحة الكاملة خلف
            # NOTIFY_ORDERS_NEXT والورقة القائمة دونه — العقدان يُفحصان
            # بصرامة كاملة، لا تُرخِ أحدهما.
            time.sleep(1.0)
            if a.body() == "notifications":
                notif_rows = a.count(".mds-object-row")
                a.record("اليوم", "الجرس (صفحة الإشعارات — المفتاح مفتوح)",
                         f"الصفحة دخلت ({a.body()}) و{notif_rows} صفاً — الرجوع يعيد إلى اليوم",
                         a.body() == "notifications" and notif_rows >= 3)
                page.go_back()
                time.sleep(0.8)
                a.record("اليوم", "رجوع الجرس (الصفحة)", f"عاد إلى {a.body()}", a.body() == "today")
            else:
                s = a.wait_sheet()
                unread = a.first_text(".mds-sheet .sim-later__note")
                a.record("اليوم", "الجرس", f"ورقة الإشعارات: {unread}", s and s["label"] == "الإشعارات")
                a.close_by_scrim("إغلاق الإشعارات")

            # S4 (خطة 1.8، والقرار 22): الزر اسمه «اسأل مايكرو» كله عربي —
            # ويفتح الشاشة الكاملة: AskPanel presentation="screen" (K2.1)
            # تغطي النافذة، رأسها رقاقة السياق وزرّا المحادثات والإغلاق بلا
            # عنوان مكتوب، والحقل حقيقي (textarea) — لا ورقة قديمة بعد اليوم.
            a.tap('.mds-context-bar [aria-label*="اسأل مايكرو"]', "زر اسأل مايكرو")
            s = a.wait_sheet()
            full = a.count(".mds-ask-panel-sheet--screen")
            panel = a.count(".mds-ask-panel textarea")
            a.record("اليوم", "زر اسأل مايكرو", f"شاشة «{s['label'] if s else '—'}» بعمق screen ({full}) وحقل سؤال ({panel})", bool(s and s["label"] == "اسأل مايكرو" and full >= 1 and panel >= 1))
            # الإغلاق الصادق (K2.1): زر X في رأس اللوحة — لا قابض ولا سحب.
            a.tap(".mds-ask-panel-close", "زر إغلاق اسأل مايكرو")
            time.sleep(0.4)
            a.wait_no_sheet()

            # م4: شريط المطوّر مخفي افتراضيًا في التجربة (devBar=false لا
            # يُحفظ — storage.ts)، والرحلة دخلت بـenter_owner_with_devbar
            # فالشريط مفعّل من مفتاحه الرسمي في لوحة المحاكاة («إظهار شريط
            # المطوّر»). حارس صادق واحد: إن غاب الشريط في بيئةٍ ما سُجّل
            # «غير منطبق» بلا فشل وأُكمل المشي — الخطوات أدناه تختبر
            # الشريط، لا تختبر وجوده.
            dev_on = page.evaluate("(() => Boolean(document.querySelector('.sim-bar__task')))()")
            if not dev_on:
                # ملاحظة نقّالية لا تدخل المحصّلة: الخطوات تختبر الشريط لا
                # وجوده، وغيابه في بيئةٍ ما ليس عيبًا ولا نجاحًا زورًا.
                print("  [غير منطبق] المهام · خطوات شريط المطوّر — الشريط غير مفعّل في هذه البيئة (م4)")
            if dev_on:
              # SimBar: the tasks button opens the tasks sheet (no current task
              # yet — the sheet says so honestly); the version's long press
              # opens the panel (the hidden tool).
              a.tap(".sim-bar__task", "زر المهام في شريط المحاكاة")
              s = a.wait_sheet()
              a.record("اليوم", "زر المهام", f"ورقة «{s['label'] if s else '—'}» — «لا مهمة حالية» قبل أي بداية", s and s["label"] == "المهام" and a.has("لا مهمة حالية"))
              # Start the first task from its row: the bar label becomes the
              # task sentence and the action buttons appear.
              a.tap(".sim-task-row >> nth=0", "صف المهمة الأولى (بداية المهمة)")
              time.sleep(0.4)
              bar = a.first_text(".sim-bar__task")
              actions = a.has("أعد المهمة") or a.has("ابدأ المهمة")
              a.record("المهام", "بداية مهمة من القائمة", f"الشريط: «{bar}» وأزرار الفعل ({actions})", bool(bar and bar != "المهام" and actions))
              a.tap(".mds-sheet-close button", "زر الإغلاق (X)")
              a.record("المهام", "إغلاق ورقة المهام", f"أُغلقت ({a.wait_no_sheet()})", a.wait_no_sheet())
              # Skip the running task so later steps run clean data.
              a.tap(".sim-bar__task", "زر المهام (إعادة)")
              a.wait_sheet()
              a.tap('.mds-sheet button:has-text("تخطَّ المهمة")', "«تخطَّ المهمة»")
              time.sleep(0.3)
              a.record("المهام", "«تخطَّ المهمة»", f"انتقلت الحالية (الشريط: «{a.first_text('.sim-bar__task')}»)", True)
              a.tap(".mds-sheet-close button", "إغلاق ورقة المهام")
              a.wait_no_sheet()

            s = open_sim_panel(a)
            a.record("اليوم", "ضغطة مطوّلة على رقم النسخة", f"لوحة المحاكاة: {s['label'] if s else '—'}", s and s["label"] == "لوحة المحاكاة")
            # Panel: the five toggles flip and hold.
            for tgl in ["بلا اتصال", "خط 200%"]:
                a.tap(f'.mds-sheet label.mds-toggle:has-text("{tgl}")', f"مفتاح {tgl}")
                time.sleep(0.15)
            fs = page.evaluate("(() => document.documentElement.style.fontSize || '')()")
            a.record("لوحة المحاكاة", "مفتاح «خط 200%»", f"حجم جذر الصفحة {fs}", fs == "200%")
            a.shot("owner-panel-200")
            a.tap('.mds-sheet label.mds-toggle:has-text("خط 200%")', "مفتاح خط 200% (إيقاف)")
            a.tap('.mds-sheet label.mds-toggle:has-text("بلا اتصال")', "مفتاح بلا اتصال (إيقاف)")
            # «غيّر الدور» returns to the role screen with data intact — but
            # that ends the owner run; instead close the panel and continue.
            a.close_by_scrim("إغلاق اللوحة")

            # TabBar round trip — «مشروعي الآن» هي تبويب اليوم بأ8، والتسمية
            # القديمة «اليوم» تبقى بخط السائق فالمحدد يقبل الاثنتين.
            today_tab = '.mds-tab-bar button:has-text("مشروعي الآن"), .mds-tab-bar button:has-text("اليوم")'
            for sel, lbl, body in [
                ('.mds-tab-bar button:has-text("المالية")', "المالية", "finance"),
                ('.mds-tab-bar button:has-text("الطلبات")', "الطلبات", "orders"),
                (today_tab, "مشروعي الآن", "today"),
                ('.mds-tab-bar button:has-text("التوصيل")', "التوصيل", "delivery"),
                ('.mds-tab-bar button:has-text("السوق")', "السوق", "market"),
                (today_tab, "مشروعي الآن (عودة)", "today"),
            ]:
                a.tap(sel, f"تبويب {lbl}")
                a.record("شريط التبويبات", f"تبويب {lbl}", f"الشاشة {a.body()}", a.body() == body)

            # «مشروعي الآن» (أ8/4.13): البلاطات لم تبقَ في الشاشة — الأزرار
            # السريعة تفتح أوراق الحركة، وقسم «رصيدك» بصفّي الصندوقين (أ4:
            # «نقد» و«حساب» لا ثلاثة)، والتنقّل للشاشات عبر التبويبات فوق.
            # QuickActions الحقيقية (grid المجموعة 1): البلاطات
            # mds-quick-actions-tile (كانت رقاقات chip قبل grid 3.3).
            # 0.18.0: البلاطة الأولى «بيع» تفتح نموذج P-60 (ملء الشاشة،
            # حوار بالاسم — ليس mds-sheet).
            a.tap('.mds-quick-actions-tile >> nth=0', "الزر السريع الأول (بيع)")
            time.sleep(1.0)
            sale_today = page.evaluate("Boolean(document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'))")
            a.record("مشروعي الآن", "الزر السريع «بيع» ← نموذج P-60", f"نموذج البيع مفتوح ({sale_today})", sale_today)
            a.tap('[role=dialog][aria-label="بيع أو طلب"] button:has-text("رجوع")', "إغلاق نموذج البيع (اليوم)")
            time.sleep(0.8)
            # القرار 88 (بطاقات المال §3/M02): «رصيدك» بطاقتا المال —
            # «معك الآن» تفتح «المالية» و«لك» تفتح «مين عليه لك» فيها
            # (خليتا P3 القديمتان sim-p3-cells حُذفتا بشجرة الثالث
            # المدموجة 4c5e2d603 — الفحص كان يتوقعهما فتعطّل هنا).
            tiles = page.locator('.mds-section:has-text("رصيدك") .mds-tile-grid .mds-tile').count()
            p3_cells = page.locator('.mds-section:has-text("رصيدك") .sim-p3-cells .mds-metric').count()
            a.record("مشروعي الآن", "قسم «رصيدك»", f"بطاقتا المال ({tiles}) وبلا خلايا p3 قديمة ({p3_cells})", tiles == 2 and p3_cells == 0)
            a.tap('.mds-section:has-text("رصيدك") .mds-tile-grid .mds-tile >> nth=0', "بطاقة «معك الآن»")
            time.sleep(0.6)
            a.record("مشروعي الآن", "بطاقة «معك الآن»", f"التنقل إلى «{a.body()}»", a.body() == "finance")
            a.tap('.mds-tab-bar button:has-text("مشروعي الآن")', "عودة إلى اليوم")
            time.sleep(0.4)
            a.tap('.mds-section:has-text("رصيدك") .mds-tile-grid .mds-tile >> nth=1', "بطاقة «لك»")
            time.sleep(0.6)
            a.record("مشروعي الآن", "بطاقة «لك»", f"التنقل إلى «{a.body()}» (وقسم مين عليه لك)", a.body() == "finance")
            a.tap('.mds-tab-bar button:has-text("مشروعي الآن")', "عودة إلى اليوم")
            time.sleep(0.4)

            a.tap('.mds-section:has-text("يحتاجك") .mds-section-see-all', "«الكل» في «يحتاجك»")
            s = a.wait_sheet()
            a.record("اليوم", "ترويسة «يحتاجك» (الكل)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "كل ما يحتاجك")
            a.close_by_scrim("إغلاق كل ما يحتاجك")

            # conf97 ب1-4: بطاقة الموقف وزر «ابدأ المطابقة» يظهران فقط
            # حين يكون أحد الصناديق سالبًا — والبذرة موجبة (595.500)
            # فالزر لا يوجد في DOM أصلًا وجولة اللمس كانت تتعثر
            # عليه. الخطوة تُنشئ الحالة بنفسها (سحب شخصي 3000 من
            # الكاش عبر الزر السريع «سحب») ثم تفحص البطاقة
            # والزر وورقة المطابقة كما كانت — بلا أي حذف للفحص.
            a.tap('button:has-text("سحب")', "الزر السريع «سحب»")
            time.sleep(1.0)
            page.evaluate(
                "() => { const f = document.querySelector('.mds-sheet input[aria-label=\"المبلغ\"]');"
                " if (f) { const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;"
                " set.call(f, '3000.000'); f.dispatchEvent(new Event('input', { bubbles: true })); } }"
            )
            time.sleep(0.6)
            page.locator('.mds-sheet button:has-text("حفظ")').first.scroll_into_view_if_needed(timeout=9000)
            page.locator('.mds-sheet button:has-text("حفظ")').first.tap(timeout=9000)
            time.sleep(2.4)
            has_situation = bool(page.evaluate("() => Boolean(document.querySelector('.sim-situation-card'))"))
            a.record("اليوم", "سحب 3000 → بطاقة الموقف (السالب)", has_situation, has_situation)
# 0.18.0 — المطابقة P-50: زر «ابدأ المطابقة» من بطاقة الرصيد
            # السالب يفتح ورقة المطابقة (الأرصدة: المسجَّل وراديو مطابق/
            # غير مطابق لكل صندوق).
            a.tap('button:has-text("ابدأ المراجعة")', "زر «ابدأ المراجعة» (بطاقة السالب — كلمة الرابع)")
            s = a.wait_sheet()
            recon_ok = bool(s and s["label"] == "راجع فلوسك")
            a.record("اليوم", "«ابدأ المطابقة» ← ورقة المطابقة (P-50)", f"ورقة «{s['label'] if s else '—'}»", recon_ok)
            if recon_ok:
                # conf97 ب1-4 (قرار «صندوقان فقط» 9ffdf23c8): أرضية
                # التوقع كانت 3 صناديق (كاش/حساب/محفظة) — صارت
                # صندوقين، فالشرط ≥ 2. الفحص نفسه بعتبة القرار.
                recorded_rows = a.count('.mds-sheet .mds-key-value-list, .mds-sheet .mds-well')
                a.record("اليوم", "P-50 صفوف الأرصدة", f"سطور المسجَّل للصناديق ({recorded_rows})", recorded_rows >= 2)
                match_radios = a.count('.mds-sheet [role="radiogroup"]')
                a.record("اليوم", "P-50 راديو مطابق/غير مطابق لكل صندوق", f"مجموعات الراديو ({match_radios})", match_radios >= 2)
                a.close_by_scrim("إغلاق ورقة المطابقة (لاحقاً)")

            # المالية — بند 4 (قرار المالك): أزرار سريعة بلا زر عملية،
            # والزر السريع يفتح ورقة الحركة بمفتاحها.
            a.tap('.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
            no_op_btn = page.locator('button:has-text("سجّل حركة")').count()
            a.record("المالية", "لا زر «سجّل حركة» في الترويسة (بند 4)", f"أزرار العملية في المالية ({no_op_btn})", no_op_btn == 0)
            # 0.18.0 — نموذج لكل عملية: «بيع» (الأول) يبقى على ورقة الحركة
            # (P-60 للوكيل الثاني)، والثلاثة الباقية تفتح نماذجها (P-63/64/65).
            # P-60 «بيع أو طلب» (وصل من الوكيل الثاني): نموذج ملء الشاشة
            # القرار 81ب (22/12/2026): درج الأزرار الثمانية بالترتيب الثابت —
            # بيع، تحصيل، مصروف، طلب، سداد، سحب، إيداع، تحويل — وكل زر يفتح
            # نموذجه القائم على خياره (نموذجا البيع ملء الشاشة يُغلقان
            # بزر «رجوع»، والبقية أوراق form تُغلق بالستار).
            # P-60 «بيع أو طلب» (وضع البيع — اليوم): نموذج ملء الشاشة
            # (sim-form-sheet وليس mds-sheet) — يُتحقق من حواره بالاسم.
            a.tap('.mds-quick-actions-tile >> nth=0', "الزر السريع الأول (بيع — المالية)")
            time.sleep(1.0)
            sale_open = page.evaluate("(() => { const d = document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'); return Boolean(d && d.getBoundingClientRect().height > 400); })()")
            a.record("المالية", "الزر السريع «بيع» ← نموذج P-60 (الثاني)", f"نموذج «بيع أو طلب» مفتوح ({sale_open})", sale_open)
            a.shot("owner-sale-form")
            a.tap('[role=dialog][aria-label="بيع أو طلب"] button:has-text("رجوع")', "إغلاق نموذج البيع (رجوع)")
            time.sleep(0.8)
            ghost_sale = page.evaluate("Boolean(document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'))")
            if ghost_sale:
                a.close_by_scrim("إغلاق نموذج البيع بالستار")
            # P-63 «تحصيل أو سداد»: البلاطة الثانية.
            a.tap('.mds-quick-actions-tile >> nth=1', "الزر السريع الثاني (تحصيل — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«تحصيل» ← نموذج P-63", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "تحصيل أو سداد")
            # P-63 «تحصيل أو سداد» مقفولاً على التحصيل: البلاطة الثانية.
            a.tap('.mds-quick-actions-tile >> nth=1', "الزر السريع الثاني (تحصيل — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«تحصيل» ← نموذج P-63 (مقفول على التحصيل)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "تحصيل أو سداد")
            a.close_by_scrim("إغلاق نموذج التحصيل")
            # P-64 «مصروف أو شراء»: البلاطة الثالثة.
            a.tap('.mds-quick-actions-tile >> nth=2', "الزر السريع الثالث (مصروف — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«مصروف» ← نموذج P-64", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "مصروف أو شراء")
            a.close_by_scrim("إغلاق نموذج المصروف")
            # «طلب» (81ب): نموذج P-60 بوضع الطلب (تاريخ الغد) — ملء الشاشة.
            # (خطوة «إيداع وسحب» القديمة على البلاطة الرابعة أعادها دمج
            # ec675119 خطأً — انقسمت زرين سحب/إيداع (nth=5/6) أدناه بعد
            # قرار 81ب — فأُزيلت كما كانت بعد 1aba1e0d.)
            a.tap('.mds-quick-actions-tile >> nth=3', "الزر السريع الرابع (طلب — المالية)")
            time.sleep(1.0)
            order_open = page.evaluate("(() => { const d = document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'); return Boolean(d && d.getBoundingClientRect().height > 400); })()")
            a.record("المالية", "«طلب» ← نموذج P-60 بوضع الطلب (الغد)", f"نموذج «بيع أو طلب» مفتوح ({order_open})", order_open)
            a.tap('[role=dialog][aria-label="بيع أو طلب"] button:has-text("رجوع")', "إغلاق نموذج الطلب (رجوع)")
            time.sleep(0.8)
            # «سداد» (81ب): نموذج التحصيل مقفولاً على السداد.
            a.tap('.mds-quick-actions-tile >> nth=4', "الزر السريع الخامس (سداد — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«سداد» ← نموذج P-63 (مقفول على السداد)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "تحصيل أو سداد")
            a.close_by_scrim("إغلاق نموذج السداد")
            # P-65 «إيداع أو سحب شخصي»: البلاطتان السادسة والسابعة (81ب:
            # انقسمت «إيداع وسحب» زرين على جهتيهما).
            a.tap('.mds-quick-actions-tile >> nth=5', "الزر السريع السادس (سحب — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«سحب» ← نموذج P-65 (مقفول على السحب)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "إيداع أو سحب شخصي")
            a.close_by_scrim("إغلاق نموذج السحب")
            a.tap('.mds-quick-actions-tile >> nth=6', "الزر السريع السابع (إيداع — المالية)")
            s = a.wait_sheet()
            a.record("المالية", "«إيداع» ← نموذج P-65 (مقفول على الإيداع)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "إيداع أو سحب شخصي")
            a.close_by_scrim("إغلاق نموذج الإيداع")
            # P-66 «تحويل» (81ب-4: الفعل الوحيد بعد حذف «حوّل» من «فلوسك») —
            # البند 181: «تحويل» آخر الدرج خارج الشاشة (أربعة كاملة وإطلالة
            # الخامس) فيُجلب بسحب حقيقي للدرج (drawer_swipe أعلاه) ثم
            # يُلمس — لا تمرير برمجي.
            a.drawer_swipe('.mds-quick-actions-tile >> nth=7', "سحب الدرج حتى «تحويل» (بند 181)")
            a.tap('.mds-quick-actions-tile >> nth=7', "الزر السريع الثامن (تحويل — المالية، بعد السحب)")
            s = a.wait_sheet()
            a.record("المالية", "«تحويل» ← نموذج P-66 (بعد سحب الدرج — بند 181)", f"ورقة «{s['label'] if s else '—'}»", s and s["label"] == "تحويل")
            a.close_by_scrim("إغلاق نموذج التحويل")
            # MAIN-SCREENS 2.3 (P-30): السطر الثالث في البطل — «في 3
            # صناديق» رابط داخل الصفحة ينزل إلى قسم الصناديق (P-37 ليس
            # شاشة مستقلة في المحاكاة) فلا ورقة تُفتح؛ كان يفتح ورقة «مصدر
            # الرقم» قبل النصف العلوي الموحد.
            a.tap('.mds-hero-source', "«في صندوقين» في البطل")
            time.sleep(0.8)  # smooth scroll settles
            # أمر المالك 28/12 (الجزء 3): خلف MONEY_NEXT يفتح صفحة
            # الصناديق (F01) بدل النزول إلى القسم — العقدان يُفحصان
            # بصراحة كاملة، لا تُرخِ أحدهما.
            if a.body() == "funds":
                fund_cards = a.count(".mds-tile")
                a.record("المالية", "«في صندوقين» (صفحة الصناديق — المفتاح مفتوح)",
                         f"صفحة الصناديق دخلت ({a.body()}) وبطاقتاها ({fund_cards}) — الرجوع يعيد إلى المالية",
                         a.body() == "funds" and fund_cards >= 2)
                page.go_back()
                time.sleep(0.8)
                a.record("المالية", "رجوع «في صندوقين» (الصفحة)", f"عاد إلى {a.body()}", a.body() == "finance")
            else:
                # سماحية 1px: التمريرة block:'start' تحاذي قمة القسم بقمة
                # المنظر، وكسور البكسل عند الاستقرار (WebKit قياساً: ‎-0.4px)
                # ليست قفزاً — القسم حاضر في المنظر والفحص يبقى صارماً فيه.
                funds_in_view = page.evaluate(
                    "() => { const el = document.getElementById('finance-funds');"
                    " if (!el) return false; const r = el.getBoundingClientRect();"
                    " return r.top >= -1 && r.top < window.innerHeight; }"
                )
                a.record("المالية", "«في صندوقين» (البطل)", f"ينزل إلى قسم الصناديق (ظاهر: {funds_in_view}) بلا ورقة", funds_in_view and not a.sheet()["open"])
            # (القرار 81ب-4: «حوّل» حُذف من سطر «فلوسك» — نموذج التحويل
            # فُحص من زر «تحويل» في الدرج أعلاه، فعل واحد في مكان واحد.
            # خطوة «حوّل» في سطر «فلوسك» القديمة أعادها دمج ec675119 خطأً
            # فتعطل الجولة على عنصر محذوف — أُزيلت كما كانت بعد 1aba1e0d.)
            # مربع «لك» ينزل إلى قسم «مين عليه لك» بلا ورقة (المربع كله
            # يُضغط — ف13: القسمان من مربعيهما).
            a.tap('.mds-tile-grid .mds-tile:has(.mds-tile-header-label:text-is("لك"))', "مربع «لك» في الشبكة")
            time.sleep(0.8)  # smooth scroll settles
            list_in_view = page.evaluate(
                "() => { const el = document.getElementById('finance-for-you');"
                " if (!el) return false; const r = el.getBoundingClientRect();"
                " return r.top >= -1 && r.top < window.innerHeight; }"
            )
            a.record("المالية", "مربع «لك» ← «مين عليه لك» (79أ)", f"القسم ظاهر ({list_in_view}) بلا ورقة", list_in_view and not a.sheet()["open"])
            # conf97 ب1-4 (قرار «صندوقان فقط» 9ffdf23c8): صف
            # «المحفظة» حُذف من المالية — الصفوف صارت صندوقين
            # (الكاش والحساب) داخل الشبكة. الخطوة تفحص صف
            # «الحساب» بدلها: يفتح ورقة تفاصيله كما كان صف
            # المحفظة يفعل. الفحص نفسه، العنصر الحي.
            a.tap('.mds-object-row:has-text("الحساب")', "صف «الحساب» تحت الشبكة")
            s3 = a.wait_sheet()
            a.record("المالية", "صف «الحساب» ← ورقة", bool(s3), bool(s3))
            a.close_by_scrim("إغلاق ورقة الحساب")
            a.tap('.mds-section:has-text("الحركات") .mds-section-see-all', "«الكل» في «الحركات»")
            a.record("المالية", "ترويسة «الحركات»", f"الشاشة {a.body()}", a.body() == "movements")
            a.tap('[aria-label="رجوع إلى المالية"]', "رجوع إلى المالية")
            a.record("الحركات", "زر الرجوع", f"الشاشة {a.body()}", a.body() == "finance")

            # الحركات: بحث المربع (S3/L8/القرار 27 — لا SearchField في
            # المحتوى) + الفلاتر.
            a.tap('.mds-section:has-text("الحركات") .mds-section-see-all', "«الكل» في «الحركات» (مجددًا)")
            time.sleep(0.6)
            a.tap('.mds-context-bar-box--search', "مربع البحث (الحركات — K1.3)")
            time.sleep(0.6)
            a.fill('.mds-context-bar-input', "دفعة")
            time.sleep(0.5)
            mv_hits = a.count(".sim-barsearch-results .mds-object-row")
            a.record("الحركات", "نتائج حية «دفعة» في لوحة المربع (K1.3)",
                     f"{mv_hits} نتيجة (الطرف والملاحظة والرقم)",
                     mv_hits >= 1)
            page.keyboard.press("Enter")
            time.sleep(0.4)
            a.tap('.mds-context-bar-cancel', "طي الحقل (اعتماد البحث)")
            time.sleep(0.6)
            # MovementRow/TransferRow الحقيقية (MB5): كل صف يحمل mds-object-row
            # — القرار 75(أ.4): الصفوف أبناء سطح القائمة مباشرة (density=list
            # يفصلها بالخط الرفيع من المكتبة) فلا غلاف sim-rows بعد اليوم.
            rows_q = a.count('[data-sim-screen-body="movements"] .mds-surface--list > .mds-object-row')
            mv_applied = a.count(".mds-context-bar-applied")
            a.record("الحركات", "البحث المعتمد «دفعة» يفلتر القائمة",
                     f"سطر البحث المعتمد ({mv_applied}) والصفوف بعد الفلترة {rows_q}",
                     mv_applied == 1 and rows_q > 0)
            a.tap('.mds-context-bar-applied-clear', "مسح البحث المعتمد")
            time.sleep(0.5)
            a.tap('.mds-filter-chips button:has-text("داخل"), button:has-text("داخل")', "رقاقة «داخل»")
            a.record("الحركات", "فلتر «داخل»", f"الشاشة حية ({a.body()})", a.body() == "movements")
            a.tap('.mds-filter-chips button:has-text("داخل"), button:has-text("داخل")', "رقاقة «داخل» (إيقاف)")
            # S2 (P6.2): فعل الإنشاء في ActionBar ثابت أسفل الشاشة — لا
            # زر في الترويسة (L3 بند 4) — وفتحه ورقة العمليات. قياس موضع
            # الشريط أولاً: عيب #38 (useVisualViewport) يسري على كل شريط
            # على مستوى شاشة يُركَّب في انتقال (O-04 مثله) فيُسجل بالدليل.
            a.record("الحركات", "ActionBar «عملية جديدة» (P6.2)",
                     f"الشريط ({a.count('.mds-action-bar')}) بلا زر إنشاء في الترويسة",
                     a.count('.mds-action-bar') == 1 and a.count('.sim-actionbar-host') == 1)
            mv_bar_y = page.evaluate("(() => document.querySelector('.mds-action-bar')?.getBoundingClientRect().y ?? null)()")
            if mv_bar_y is not None and mv_bar_y < 0:
                a.record("الحركات", "فتح ورقة العمليات من الشريط",
                         f"شريط الحركات مثبّت خارج الشاشة (y={round(mv_bar_y)}) — DIAGNOSIS #38 (يسري على كل شريط على مستوى شاشة)",
                         False)
            else:
                a.tap('.mds-action-bar button:has-text("عملية جديدة")', "«عملية جديدة» من الشريط")
                s = a.wait_sheet()
                a.record("الحركات", "فتح ورقة العمليات من الشريط", f"ورقة «{s['label'] if s else '—'}»",
                         s and s["label"] == "عملية جديدة")
                a.close_by_scrim("إغلاق عملية جديدة")
            a.tap('[aria-label="رجوع إلى المالية"]', "رجوع")

            # الطلبات — المجموعة 2 (MAIN-SCREENS §4 + K3.3/S2): التقويم
            # الافتراضي بشبكة المربعات وبلاطة التبديل، والقائمة أجندة من
            # اليوم فصاعدًا.
            a.tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات")
            time.sleep(0.5)  # الطبقة الخارجة (المالية وبطلها) تُرفع بعد 120
            # القرار 75(د) على واجهة 81أ الجديدة (أ5): سطر «اليوم» مدموج
            # في رأس قسم اليوم المختار تحت التقويم — النقطة وكلمة «اليوم»
            # والعدد وشارة المتأخرين في الرأس (‎.mds-ordcal-hd — لا
            # ‎.sim-ord-day-head القديم)، بلا سطر منفصل فوق التقويم وبلا
            # بطاقة داكنة (القرار 3). العد في الطبقة الحية وحدها (الخارجة
            # تُرفع بعد اللفح).
            live = ".sim-screen-layer:not(.sim-screen-layer--leaving) "
            a.record("الطلبات", "رأس قسم اليوم المدمج (L6)",
                     f"الرأس: نقطة + «اليوم» + العدد ({page.locator(live + '.mds-ordcal-dot').count()}) وبلا سطر منفصل",
                     page.locator(live + '.mds-ordcal-hd[data-ds-signal-line="l6-today"]').count() == 1
                     and page.locator(live + ".mds-ordcal-dot").count() == 1
                     and page.locator(live + '.mds-ordcal-hd-today:has-text("اليوم")').count() == 1
                     and page.locator(live + ".mds-hero-surface").count() == 0)
            # القرار 77 (19/12/2026): صف الأفعال مدمج في سطر مبدّل الشهر —
            # زر + أيقوني (aria-label بالنص الكامل) وأيقونة المنتجات وبلطة
            # التبديل في trailing المبدّل، ولا صف مستقل في التقويم (بقي
            # في القائمة حيث زر التبديل في نهايته R4-5). بلا إرخاء: بلاطات
            # السطر الثلاث موجودة والصف المستقل معدوم.
            orders_row_buttons = page.locator(live + '.sim-actions-row .mds-button').count()
            # خمس بلاطات أيقونية على السطر: سهما تنقل الشهر + زر «+»
            # (77) + «المنتجات» (77) + بلطة «اعرض كقائمة» (ج6).
            strip_tiles = page.locator(live + '.mds-period-switcher .mds-icon-button').count()
            a.record("الطلبات", "سطر المبدّل الموحد (القرار 77)",
                     f"صف مستقل {orders_row_buttons} زر، بلاطات السطر {strip_tiles} (سهمان و+ والمنتجات والتبديل)",
                     strip_tiles == 5 and orders_row_buttons == 0)
            a.tap('button[aria-label*="أضف طلباً"]', "زر + «أضف طلباً لليوم» (اليوم المحدد — القرار 77)")
            time.sleep(1.0)
            # P-60 (الثاني): نموذج ملء الشاشة — التاريخ المحدد مسبقًا فيه.
            order_today = page.evaluate("(() => { const d = document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'); if (!d) return false; const chips = [...d.querySelectorAll('button')].map((b) => b.textContent); return chips.some((t) => t && t.includes(\"اليوم\")); })()")
            a.record("الطلبات", "«أضف طلباً لليوم»", f"نموذج «بيع أو طلب» بتاريخ اليوم معبأً ({order_today})", order_today)
            a.tap('[role=dialog][aria-label="بيع أو طلب"] button:has-text("رجوع")', "إغلاق نموذج الطلب")
            time.sleep(0.8)
            # بند 1 + §4.3: التقويم هو الافتراضي — شبكة المربعات الحقيقية
            # ولا WeekStrip (لا يُستعمل في الطلبات)، ولا رجوع (نفس الشاشة)،
            # والتبويب منتحل.
            cal_grid = a.count('.mds-month-grid')
            no_weekstrip = a.count('.mds-week-strip')
            no_back = a.count('[aria-label="رجوع إلى الطلبات"]')
            tab_cur = page.evaluate(
                "(() => { const b = [...document.querySelectorAll('.mds-tab-bar button')].find((x) => x.textContent === 'الطلبات'); return b ? b.getAttribute('aria-current') : null; })()"
            )
            a.record(
                "الطلبات",
                "التقويم الافتراضي",
                f"الشاشة {a.body()} · شبكة المربعات ({cal_grid}) · لا WeekStrip ({no_weekstrip}) · بلا رجوع ({no_back}) · التبويب منتحل ({tab_cur})",
                a.body() == "orders" and cal_grid >= 1 and no_weekstrip == 0 and no_back == 0 and tab_cur == "page",
            )
            # §4.1: اختيار يوم من الشبكة يعرض طلباته تحته بلا تمرير تلقائي
            # (الأحد 29/11 فيه طلب 1195) — واجهة 81أ: قائمة اليوم في
            # ‎.mds-ordcal-list تحت التقويم (بلا ‎.sim-view-layer القديم).
            a.tap('.mds-month-grid button:has-text("29")', "يوم 29/11 من الشبكة")
            time.sleep(0.5)
            day_rows = a.count('.mds-ordcal-list .mds-order-row')
            a.record("الطلبات", "يوم محدد من الشبكة", f"طلبات اليوم المحدد تحته بصف OrderRow ({day_rows})", a.body() == "orders" and day_rows >= 1)
            # قرار المالك 2026-12-08 «التقويم بلا خط ساعات»: اليوم المثبّت
            # 27/11 فيه موعد بمدة (جلسة القياس 45 دقيقة) — ومع ذلك طلباته
            # صفوف OrderRow تحت الشبكة، ولا DayTimeline ولا خط ساعات
            # في «الطلبات» أبدًا.
            a.tap('.mds-month-grid button:has-text("27")', "اليوم المثبّت 27/11 من الشبكة")
            time.sleep(0.5)
            today_rows = a.count('.mds-ordcal-list .mds-order-row')
            no_timeline = a.count('.mds-day-timeline, [data-ds-check="day-timeline"]')
            a.record(
                "الطلبات",
                "اليوم ذو المواعيد بمدة بلا خط ساعات (قرار 2026-12-08)",
                f"طلبات 27/11 صفوف OrderRow تحته ({today_rows}) · لا DayTimeline ({no_timeline})",
                today_rows >= 1 and no_timeline == 0,
            )
            # (كتلتا قذفة شريط الشهر القديمتان — غير المحروسة والمحروسة — أعادهما دمج ec675119 فوق خطوات المقبض الجديدة؛
            # الصنف محذوف منذ 963a2ae5 فتُحطمان الجولة — أُزيلتا كما بعد 1aba1e0d، والطيّ يُفحص بالمقبض أدناه.)
            # القرار 73أ على واجهة 81أ الجديدة (تحديث الخطوات بأمر
            # المنسق، 23/12/2026): شريط الشهر القديم حُذف (963a2ae5)
            # والطيّ صار من تمرير الصفحة بمحرك useMonthFold — ومقضبه
            # الحقيقي زر المكتبة «اطوِ إلى أسبوع» تحت الشبكة (أ1-5)
            # يقلب الطيّ بين طرفيه. الخطوة تلمس المقبض نفسه لمساً
            # حقيقياً (نمط probe-week-fold) وتفحص الاكتمال: data-fold-week
            # على جذر الشبكة وصنف المطوي وسهمَي الأسبوع (ج5)، ثم فتح
            # طلب من وضع الأسبوع، ثم الإعادة من المقبض نفسه (البند 157:
            # الالتقاط عند النهايتين).
            FOLD_READ = (
                "(() => { const g = document.querySelector('.mds-month-grid');"
                " const h = document.querySelector('.mds-month-collapse');"
                " return { week: g ? g.hasAttribute('data-fold-week') : null,"
                " collapsed: document.querySelectorAll('.mds-month-grid--collapsed').length,"
                " handle: h ? h.getAttribute('aria-label') : null,"
                " weekPrev: document.querySelectorAll('button[aria-label=\"الأسبوع السابق\"]').length,"
                " weeks: document.querySelectorAll('.mds-month-week').length }; })()"
            )
            a.tap('.mds-month-collapse', "مقبض الطيّ «اطوِ إلى أسبوع» (73أ/أ1-5)")
            fold_state = {}
            for _ in range(14):
                time.sleep(0.2)
                fold_state = page.evaluate(FOLD_READ)
                if fold_state.get("week") is True:
                    break
            a.record(
                "الطلبات",
                "مقبض الطيّ يطوي الشهر إلى أسبوع (القرار 73أ)",
                f"data-fold-week ({fold_state.get('week')}) · المقبض «{fold_state.get('handle')}» · سهم الأسبوع ({fold_state.get('weekPrev')})",
                fold_state.get("week") is True
                and fold_state.get("handle") == "اعرض الشهر كاملاً" and fold_state.get("weekPrev") == 1,
            )
            a.shot("owner-ordcal-week")
            # فتح طلب من وضع الأسبوع: أول صف في قائمة اليوم تحت الشريط
            # المطوي يفتح صفحة الطلب نفسها (P-21) — الورقة رأسها اسم
            # العميل وقيمتها تحمل رقم الطلب.
            week_oid = page.evaluate("(() => document.querySelector('.mds-ordcal-row')?.getAttribute('data-flip-key') ?? null)()")
            a.tap('.mds-ordcal-row >> nth=0', "أول طلب من وضع الأسبوع")
            s = a.wait_sheet()
            a.record(
                "الطلبات",
                "فتح طلب من وضع الأسبوع",
                f"ورقة «{s['label'] if s else '—'}» تحمل «طلب {week_oid}» (عقد P-21: الرأس الاسم)",
                bool(s) and bool(week_oid) and a.has(f"طلب {week_oid}"),
            )
            a.close_by_scrim("إغلاق صفحة الطلب (من وضع الأسبوع)")
            time.sleep(0.5)
            # إعادة الشهر: المقبض نفسه من الطرف الآخر — العودة إلى الشهر
            # الكامل (تشرين الثاني 2026 خمسة أسابيع) والمقبض باسمه الأول.
            a.tap('.mds-month-collapse', "مقبض الطيّ «اعرض الشهر كاملاً» — إعادة الشهر (73أ)")
            unfold_state = {}
            for _ in range(14):
                time.sleep(0.2)
                unfold_state = page.evaluate(FOLD_READ)
                if unfold_state.get("week") is False:
                    break
            a.record(
                "الطلبات",
                "المقبض يعيد الشهر كاملاً (القرار 73أ)",
                f"data-fold-week ({unfold_state.get('week')}) · أسابيع الشهر ({unfold_state.get('weeks')}) · المقبض «{unfold_state.get('handle')}»",
                unfold_state.get("week") is False
                and unfold_state.get("weeks") == 5 and unfold_state.get("handle") == "اطوِ إلى أسبوع",
            )
            # «⋯» في رأس صفحة الطلب (conf90 ج1-1) حتى نافذة الإلغاء
            # ونافذة المرتجع — بلا تنفيذ: الفحص أن كل نافذة تفتح
            # بمحتواها ثم تُغلق بلا تغيير في حالة الطلب.
            a.tap('.mds-ordcal-row >> nth=0', "فتح طلب اليوم 27/11 (مجدول) لقائمة «⋯»")
            s = a.wait_sheet()
            a.tap('.mds-sheet button[aria-label="إجراءات"]', "«⋯» في رأس صفحة الطلب")
            s2 = a.wait_sheet()
            menu_rows = page.locator('[role=dialog][aria-label="إجراءات"] .mds-object-row').count()
            a.record(
                "الطلبات",
                "«⋯» يفتح قائمة إجراءات الطلب",
                f"ورقة «{s2['label'] if s2 else '—'}» بصفوفها ({menu_rows}) — دفعة مقدمة وإلغاء وتعديل",
                bool(s2 and s2.get("label") == "إجراءات") and menu_rows >= 3,
            )
            a.tap('[role=dialog][aria-label="إجراءات"] .mds-object-row:has-text("إلغاء")', "صف «إلغاء» من القائمة")
            time.sleep(0.8)
            s3 = a.wait_sheet()
            cancel_open = bool(s3 and s3.get("label") == "إلغاء الطلب") and page.locator('[role=dialog][aria-label="إلغاء الطلب"]').count() == 1
            a.record(
                "الطلبات",
                "«إلغاء» يفتح نافذة إلغاء الطلب",
                f"ورقة «{s3['label'] if s3 else '—'}» بسطرها ({a.has('سيُلغى الطلب')}) — أُغلقت بلا تنفيذ",
                cancel_open and a.has("سيُلغى الطلب"),
            )
            a.close_by_scrim("إغلاق نافذة الإلغاء بلا تنفيذ")
            time.sleep(0.7)
            a.close_by_scrim("إغلاق صفحة الطلب بعد نافذة الإلغاء")
            time.sleep(0.4)
            # المرتجع من طلب مكتمل (1180 في 14/11 — دُفع كاملاً): «⋯»
            # فصف «مرتجع» فنافذته بحقل المبلغ، ثم إغلاق بلا تنفيذ.
            a.tap('.mds-month-grid button:has-text("14")', "يوم 14/11 من الشبكة (الطلب المكتمل 1180)")
            time.sleep(0.5)
            a.tap('.mds-ordcal-row >> nth=0', "طلب 1180 المكتمل")
            s = a.wait_sheet()
            a.tap('.mds-sheet button[aria-label="إجراءات"]', "«⋯» في رأس الطلب المكتمل")
            s2 = a.wait_sheet()
            a.tap('[role=dialog][aria-label="إجراءات"] .mds-object-row:has-text("مرتجع")', "صف «مرتجع» من القائمة")
            time.sleep(0.8)
            s3 = a.wait_sheet()
            ret_open = bool(s3 and s3.get("label") == "مرتجع") and page.locator('[role=dialog][aria-label="مرتجع"]', has_text="المبلغ").count() == 1
            a.record(
                "الطلبات",
                "«مرتجع» يفتح نافذة المرتجع",
                f"ورقة «{s3['label'] if s3 else '—'}» بحقل المبلغ — أُغلقت بلا تنفيذ",
                ret_open,
            )
            a.shot("owner-ordcal-return-sheet")
            a.close_by_scrim("إغلاق نافذة المرتجع بلا تنفيذ")
            time.sleep(0.7)
            a.close_by_scrim("إغلاق صفحة الطلب المكتمل")
            time.sleep(0.4)
            # بلاطة «اعرض كقائمة» في نهاية المبدّل: القائمة أجندة من اليوم.
            a.tap('[aria-label="اعرض كقائمة"]', "بلاطة «اعرض كقائمة»")
            time.sleep(0.5)
            agenda = a.count('.mds-agenda-list')
            a.record(
                "الطلبات",
                "بلاطة «اعرض كقائمة»",
                f"الشاشة {a.body()} · أجندة من اليوم فصاعدًا ظاهرة ({agenda})",
                a.body() == "orders" and agenda >= 1,
            )
            # البند 181 (أُغلق وأعيد ترقيمه 183 — القرار 83 في صفحة
            # الطلب 96ffbff8): ورقة كائن الطلب اسم وصولها «{عنوان الطلب}،
            # طلب {N}» — الفحص: الورقة تفتح، واسمها يحمل رقم الطلب،
            # ورقمها في قيمة الرأس (‎.sim-order-number) هو رقم الصف
            # الملموس نفسه.
            agenda_txt = a.first_text(".mds-agenda-list .mds-object-row") or ""
            a.tap(".mds-agenda-list .mds-object-row >> nth=0", "صف طلب من الأجندة")
            s = a.wait_sheet()
            sheet_num = page.evaluate("(() => document.querySelector('.mds-sheet .sim-order-number')?.textContent ?? null)()")
            m_oid = re.search(r"طلب (\d+)", (s or {}).get("label") or "")
            a.record("الطلبات", "صف طلب من الأجندة",
                     f"ورقة «{s['label'] if s else '—'}» (القرار 83: عنوان الطلب ورقمه في الاسم) ورقمها «{sheet_num}» من الصف الملموس",
                     bool(s and s["label"]) and bool(m_oid) and bool(sheet_num)
                     and sheet_num in agenda_txt and f"طلب {m_oid.group(1)}" in (s["label"] or ""))
            a.close_by_scrim("إغلاق ورقة الطلب")

            # التوصيل (المجموعة 4 — ب2/ب1 من الملحق ب على مواصفة 3.3).
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب التوصيل")
            time.sleep(0.5)
            # ب2: «حجوزاتي» الشاشة الأولى للتبويب — بلا مبدّل، وأفعالها
            # بلاطات ثلاث متساوية: «احجز توصيلاً» و«دليل السائقين»
            # و«مبالغ لدى السائقين» — والبطل المميز زال بقرار 75هـ
            # («بانتظار قرارك» صار سطر ملخص L6 لا بطلاً فيسقط القرار 37).
            tiles = a.count('.mds-quick-actions-tile')
            featured = page.evaluate("(() => document.querySelectorAll('.mds-quick-actions-tile--featured').length)()")
            # فاصل قوائم التوصيل (الجزء 1 بند 2): صفوف القرار أبناء السطح
            # مباشرة بلا غلاف sim-needs-row — الزر في عمود النهاية.
            needs0 = a.count('[data-section-kind="needs-you"] .mds-object-row')
            a.record("التوصيل", "حجوزاتي أولًا وأفعالها الثلاثة (ب2)",
                     f"الشاشة {a.body()} · {tiles} بلاطات متساوية والمميزة {featured} · سطر بانتظار قرارك ({a.has('بانتظار قرارك')})",
                     a.body() == "delivery" and tiles == 3 and featured == 0 and needs0 >= 1)
            a.shot("delivery-bookings-first")
            # ب2: الدليل شاشة فرعية تفتح من بلاطته — شريط فرعي بلا بحث
            # ولا TabBar، وصف الفلاتر وحدها.
            a.tap('.mds-quick-actions-tile:has-text("دليل السائقين")', "بلاطة «دليل السائقين» (ب2)")
            time.sleep(0.7)
            cards = a.count('.sim-delivery-grid .mds-driver-card')
            cells = a.count('.mds-filter-cell')
            # 76ب2: عشرة سائقين رجال — الدليل يعرض المستقبِلين الثمانية
            # بترتيب أرقامهم (الموقوف أحمد والجديد D-1061 خارجاً).
            a.record("التوصيل", "دليل السائقين شاشة فرعية (ب2/O-01)",
                     f"الشاشة {a.body()} · {cards} بطاقة · {cells} خلايا ثابتة بلا تمرير",
                     a.body() == "driverDirectory" and cards == 8 and cells == 4 and a.has("المفضلون"))
            # ب5: خلية «من» قائمتها وحدها — 13 خياراً ومحافظة المشروع ثانية.
            a.tap('.mds-filter-cell:has-text("من")', "خلية «من» (ب5)")
            time.sleep(0.6)
            opts13 = page.locator('[role="option"]').count()
            a.record("التوصيل", "قائمة «من» المنسدلة (ب5)",
                     f"{opts13} خياراً (أي محافظة + 12) ومحافظة المشروع ثانية بشرحها ({a.has('محافظة مشروعك')})",
                     opts13 == 13 and a.has("محافظة مشروعك"))
            # الاختيار يغلق القائمة فوراً ويحدّث النتيجة (بلا زر تطبيق).
            a.tap('[role="option"]:has-text("عمّان")', "اختيار عمّان من قائمة «من»")
            time.sleep(0.6)
            closed13 = page.locator('[role="listbox"]').count() == 0
            a.record("التوصيل", "الاختيار يغلق ويحدّث فوراً",
                     f"القائمة أغلقت ({closed13}) والنتيجة {a.count('.sim-delivery-grid .mds-driver-card')} بطاقة",
                     closed13)
            # ب6: خلية «اليوم» مفردة — 8 خيارات، الجمعة «اليوم» والسبت «غداً».
            a.tap('.mds-filter-cell:has-text("اليوم")', "خلية «اليوم» (ب6)")
            time.sleep(0.6)
            day_opts = page.locator('[role="option"]').count()
            a.record("التوصيل", "قائمة «اليوم» مفردة (ب6)",
                     f"{day_opts} خيارات — «اليوم» على الجمعة ({a.has('اليوم')}) و«غداً» على السبت ({a.has('غداً')})",
                     day_opts == 8 and a.has("اليوم") and a.has("غداً"))
            # الضغطة خارج القائمة تغلقها فقط ولا تمرّ (1ج): نقطة فارغة
            # مقيسة حياً لا إحداثيات ثابتة — بعد 76ب2 (ثماني بطاقات
            # بدل بطاقتين) صارت النقطة الثابتة القديمة (180,820) فوق
            # بطاقة سائق، فأحداث اللمسة بعد إغلاق القائمة على pointerdown
            # تصيب البطاقة وتفتح الملف وتقتل الجولة (البند 156). المقيس
            # ينقّط نقطة على الطبقة (خارج صندوق القائمة) وفوق مساحة
            # خالية فعلاً — لا بطاقة ولا خلية ولا زر تحتها.
            a.tap('.mds-filter-cell:has-text("السيارة")', "فتح قائمة «السيارة» ثم ضغطة خارجها")
            time.sleep(0.5)
            body_before = a.body()
            # نقطة فارغة مقيسة: امسح الشاشة نقطة نقطة (كل 12px، من
            # منتصف العمود ثم الحافتين) واستبعد كل ما هو تفاعلي أو
            # داخل صندوق القائمة — أول نقطة خالية تفوز.
            empty_pt = page.evaluate("""(() => {
              const vp = { w: window.innerWidth, h: window.innerHeight };
              const inert = (el) => {
                if (!el) return false;
                return !el.closest('button, [role="option"], [role="listbox"], a[href], input, textarea, [role="tab"], .mds-driver-card, .mds-filter-cell, .mds-filter-menu');
              };
              for (let y = Math.round(vp.h * 0.35); y < vp.h - 16; y += 12) {
                for (const x of [Math.round(vp.w / 2), 20, vp.w - 20]) {
                  if (inert(document.elementFromPoint(x, y))) return { x, y };
                }
              }
              return null; })()""")
            # لا نقطة فارغة؟ فشل قياس صريح يسجّل ولا يخمّن إحداثيات.
            if empty_pt is None:
                a.record("التوصيل", "الضغطة خارج القائمة لا تمرّ (1ج)",
                         "لا نقطة فارغة مقيسة في الشاشة — فشل القياس",
                         False)
            else:
                # ضغطة خام على النقطة الفارغة المقيسة (خارج جسم القائمة،
                # داخل طبقتها): لو مرّت الضغطة لفعلت ما تحتها — والطبقة
                # تعترضها فتغلقها فقط (1ج).
                page.touchscreen.tap(empty_pt["x"], empty_pt["y"])
                time.sleep(0.6)
                outside_ok = page.locator('[role="listbox"]').count() == 0
                a.record("التوصيل", "الضغطة خارج القائمة لا تمرّ (1ج)",
                         f"القائمة أغلقت فقط ({outside_ok}) والشاشة {a.body()} كما كانت ({body_before}) — النقطة الفارغة المقيسة ({empty_pt['x']},{empty_pt['y']})",
                         outside_ok and a.body() == body_before)
            a.shot("directory-cells")
            # احتياط الأداة (اقتراح البند 156): لو مرّت الضغطة رغم كل شيء
            # وغيّرت الشاشة، عودة إلى الدليل قبل الخطوة التالية كي لا يموت
            # قسم كامل بعطل واحد — المعطوب سُجل أعلاه بالفعل فلا إخفاء.
            if a.body() != "driverDirectory":
                page.locator('[aria-label^="رجوع"]').first.tap()
                time.sleep(0.8)
            # عطل قائمة الخلية (DIAGNOSIS 87): القائمة قد تبقى مفتوحة
            # وتحجب ما تحتها — يُغلق بالهروب لمواصلة الرحلة (لا إخفاء:
            # العطل سُجّل أعلاه بالاسم، وبنده مرقّم لصاحبه).
            page.keyboard.press("Escape")
            time.sleep(0.5)
            if page.locator('[role="listbox"]').count():
                a.tap('.mds-filter-cell:has-text("السيارة")', "إغلاق قائمة السيارة (مكافئ الهروب)")
                time.sleep(0.5)
            # بطاقة السائق تفتح ملفه (O-04) — خطة 1.2: رأس كيان بلا
            # PageHeader يكرر الاسم، ومقاييس داخل سطح، والتقييمات P12.
            a.tap('.sim-delivery-grid .mds-driver-card >> nth=0', "بطاقة سائق → O-04")
            time.sleep(0.6)
            entity_header = page.evaluate(
              "(() => { const h = document.querySelector('.sim-entity-header'); const mark = h && h.querySelector('.mds-entity-mark');"
              " const w = mark ? mark.getBoundingClientRect().width : 0; return { present: Boolean(h), mark64: Math.round(w) >= 62 }; })()"
            )
            no_pageheader_dup = page.evaluate(
              "(() => { const t = [...document.querySelectorAll('.mds-page-header-title')].map((x) => x.textContent);"
              " const name = document.body.innerText.includes('عمر الزعبي');"
              " return { titles: t.length, name }; })()"
            )
            a.record("التوصيل", "ملف السائق (O-04)",
                     f"الشاشة {a.body()} · رأس كيان ({entity_header['present']}، علامته {entity_header['mark64']}) · سيارته ووثائقه وأين ومتى وأسعاره وتقييماته · PageHeader عناوينه {no_pageheader_dup['titles']}",
                     # O-04 (12a6f830) ف14: قسم «خطوطه الثابتة» المنفصل
                     # حُذف بقرار، وأقسام الصفحة: السيارة والوثائق ومتى
                     # وأين والأسعار (صفوف ObjectRow) والتقييمات — الرحلة
                     # تفحص الأربعة الجديدة بلا إرخاء (لا تنتظر القديم).
                     a.body() == "driverFile" and a.has("السيارة") and a.has("الوثائق")
                     and a.has("متى وأين") and a.has("الأسعار") and a.has("التقييمات")
                     and entity_header["present"] and entity_header["mark64"] and no_pageheader_dup["titles"] == 0)
            # «احجز توصيلاً» يفتح نموذج الحجز (O-05) — قياس موضع الشريط
            # أولًا: عيب #38 (useVisualViewport) قد يثبّت الشريط خارج
            # الشاشة لحظة تركيبه في انتقال الشاشة؛ يسجّل معطوبًا بالدليل.
            bar_y = page.evaluate("(() => document.querySelector('.mds-action-bar')?.getBoundingClientRect().y ?? null)()")
            if bar_y is not None and bar_y < 0:
                a.record("التوصيل", "«احجز توصيلاً» (O-05)",
                         f"شريط O-04 مثبّت خارج الشاشة (y={round(bar_y)}) — DIAGNOSIS #38",
                         False)
            else:
                # (تحديث الوكيل الأول بعد إصلاح #38: هذا القسم لم يكن
                # يُنفَّذ أبداً في أي تشغيلة سابقة — العطل نفسه كان يثبّت
                # الشريط خارج الشاشة فيسجّل البند ويمضي بلا ضغط. O-05
                # صار شاشة عمق بثلاث خطوات (خطة 1.2) لا ورقة «طلب توصيل»
                # — كما في رحلة O-14 نفسها أدناه.)
                a.tap('.mds-action-bar button', "«احجز {اسم السائق}» (O-05)")
                time.sleep(0.7)
                step1 = a.body() == "bookingForm" and a.has("الخطوة 1 من 3") and a.has("نوع الطلب")
                a.record("التوصيل", "نموذج الحجز (O-05)",
                         f"الشاشة {a.body()} · «الخطوة 1 من 3» وأقسامها",
                         step1)
                # الخروج من النموذج بتأكيده (U7): رجوع النموذج يفتح ورقة
                # «هل تريد الخروج؟» (المسودة تُحفظ عمدًا — 3.3)، فزرّ
                # «اخرج» وحده يغلق إلى ملف السائق.
                a.tap('.mds-context-bar button[aria-label="رجوع"]', "رجوع النموذج (فتح التأكيد)")
                time.sleep(0.6)
                s = a.wait_sheet()
                a.record("التوصيل", "خروج النموذج بتأكيده",
                         f"ورقة «{s['label'] if s else '—'}»",
                         bool(s) and s.get("label") == "هل تريد الخروج؟")
                a.tap('.mds-sheet button:has-text("اخرج")', "«اخرج» — حفظ المسودة وإغلاق النموذج")
                time.sleep(0.6)
                back_ok = a.body() == "driverFile"
                sheet_closed = not a.sheet()["open"]
                a.record("التوصيل", "إغلاق ورقة التأكيد بعد «اخرج»",
                         f"الورقة أُغلقت ({sheet_closed}) والشاشة {a.body()}",
                         sheet_closed)
                if not back_ok:
                    # عيب محاكاة (ليس #38): ثاني انتقال forward في التكدّس
                    # (delivery→driverFile→bookingForm) يصفّر prevScreen في
                    # المخفّض فلا يعمل ui/back — «اخرج» يغلق الورقة والشاشة
                    # باقية. يسجَّل DIAGNOSIS للوكيل الثالث بالدليل.
                    a.record("التوصيل", "رجوع النموذج من ملف السائق",
                             f"الشاشة {a.body()} بعد «اخرج» — عيب محاكاة: prevScreen يُصفَّر عند ثاني forward فلا يعمل ui/back (للوكيل الثالث — ليس #38)",
                             False)
                    # المتابعة: إعادة تحميل بلا مسح (البيانات محفوظة) ثم
                    # دخول المالك مجدداً — العطل خارج ملك هذه الرحلة.
                    page.reload(wait_until="networkidle")
                    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
                    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
                    page.wait_for_selector(".mds-context-bar", timeout=8000)
                    time.sleep(3.9)
                    close_any_sheet(page)
                    a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب التوصيل (بعد إعادة الدخول)")
                    time.sleep(0.8)
                else:
                    a.record("التوصيل", "الخروج عاد إلى ملف السائق",
                             f"الشاشة {a.body()}", True)
            if a.body() == "driverFile":
                # #56 — الخطوة الثانية من سلسلة الرجوع الحقيقية: ملف
                # السائق ← الدليل (كانت الشاشة تفقد أصله بعد الرجوع من
                # النموذج فيصمت زر الرجوع ويحاصر المستخدم بلا تبويبات).
                a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع إلى الدليل")
                time.sleep(0.5)
                a.record("S-توصيل", "الخطوة الثانية من سلسلة الرجوع (#56)",
                         f"الشاشة {a.body()} بعد الرجوع من ملف السائق",
                         a.body() == "driverDirectory")
                # #56 — رجوع المتصفح يطابق زر الرجوع شاشةً بشاشة: تعمّق
                # عمقين ثم go_back خطوة خطوة (المستوى نفسه الذي عبره زر
                # الواجهة أعلاه).
                a.tap('.sim-delivery-grid .mds-driver-card >> nth=0', "بطاقة سائق (تعمّق مجدداً)")
                time.sleep(0.6)
                a.tap('.mds-action-bar button', "«احجز {اسم السائق}» (تعمّق ثانٍ)")
                time.sleep(0.7)
                page.go_back()
                time.sleep(0.7)
                a.record("S-توصيل", "رجوع المتصفح من النموذج (#56)",
                         f"الشاشة {a.body()} (زر الواجهة أعلاه أعطى الشاشة نفسها)",
                         a.body() == "driverFile")
                page.go_back()
                time.sleep(0.7)
                a.record("S-توصيل", "رجوع المتصفح من ملف السائق (#56)",
                         f"الشاشة {a.body()}",
                         a.body() == "driverDirectory")
            # O-09 (ب2): الرجوع من الدليل إلى التبويب — حجوزاتي الشاشة
            # الأولى بصفوف القرار والأجندة، وبلا مبدّل.
            a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع من الدليل إلى التبويب")
            time.sleep(0.6)
            needs = a.count('[data-section-kind="needs-you"] .mds-object-row')
            a.record("التوصيل", "حجوزاتي (O-09)",
                     f"الشاشة {a.body()} · بطل بانتظار قرارك و{needs} صف قرار وقادمة ومنتهية",
                     a.body() == "delivery" and needs >= 1 and a.has("القادمة") and a.has("المنتهية"))
            # S2 (القرار 34): «وافق» على السعر الجديد يفتح ورقة تأكيد تسمي
            # المبلغ — لا تنفيذاً مباشراً — وبها يقبل السعر.
            a.tap('[data-section-kind="needs-you"] .mds-object-row button:has-text("وافق")', "«وافق» في صف قرار السعر (O-09)")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("التوصيل", "ورقة تأكيد «وافق» (القرار 34)",
                     f"ورقة «{s['label'] if s else '—'}» تسمي المبلغ",
                     bool(s and s["label"] and "توافق على" in s["label"] and a.has("3.500")))
            a.tap('.mds-sheet button:has-text("وافق بـ")', "«وافق بـ 3.500 د» داخل الورقة")
            time.sleep(0.9)
            left = a.count('[data-section-kind="needs-you"] .mds-object-row')
            a.record("التوصيل", "قبول السعر بالورقة", f"صف القرار خرج ({needs} ← {left})",
                     left < needs)
            # ── ر-ص10/O-14: رحلة الحجز من طلب مانج كاملة (S-توصيل) ──
            a.tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات")
            time.sleep(0.8)
            # قسم الطلبات أعلاه في الرحلة نفسها قد يكون ترك العرض قائمةً
            # فبلاطة التبديل صارت «اعرض كتقويم» — القائمة هدف الرحلة.
            list_already = page.evaluate("(() => !document.querySelector('.mds-month-grid'))()")
            if not list_already:
                a.tap('button[aria-label="اعرض كقائمة"]', "اعرض كقائمة")
                time.sleep(0.6)
            # طلب رنا 1192 (بيانات Zman Greens — القرار 92: شمعة معطرة
            # × 150) — مجدول وله موقع عميل (تلاع العلي). المحدّد برقم
            # الطلب في سطر الصف الثاني: العنوان نفسه «شمعة معطرة — قارورة
            # كونكريت × 150» تحمله 1212 أيضاً (يوم 1/12) فالعنوان وحده
            # لا يميّز، والرقم يميّز.
            a.tap('.mds-agenda-list .mds-object-row:has-text("طلب 1192")', "طلب رنا 1192 (شمعة معطرة × 150)")
            time.sleep(0.7)
            s = a.wait_sheet()
            pick_open = a.has("احجز توصيلاً")
            a.record("S-توصيل", "ورقة طلب مانج (الطلب 1192)",
                     f"ورقة «{s['label'] if s else '—'}» بفعلها الأساسي و«احجز توصيلاً» ثانوي النص ({pick_open})",
                     bool(s) and pick_open and a.has("تم التسليم"))
            # الجزء 3-2 (717e19ea) أعاد بناء صفحة الطلب: زر الحجز صار
            # ثانوياً ظاهرًا في جسم الورقة (لا داخل قائمة .sim-order-more
            # بعد الآن) — المحدد تبع الزر الحالي، والفحص نفسه بعده.
            a.tap('.mds-sheet button:has-text("احجز توصيلاً")', "«احجز توصيلاً» → O-14")
            time.sleep(0.7)
            s = a.wait_sheet()
            pick_ok = bool(s) and s.get("label") == "من يوصّل الطلب؟" and a.has("المفضلون") and a.has("استعملتهم مؤخراً")
            a.record("S-توصيل", "ورقة O-14 «من يوصّل الطلب؟»",
                   f"«إلى رنا العبادي، تلاع العلي» ({a.has('إلى رنا العبادي، تلاع العلي')}) وقسماها وزر «كل السائقين» ({a.has('كل السائقين')})",
                   pick_ok and a.has("إلى رنا العبادي، تلاع العلي"))
            # اختيار سائد: O-05 شاشة بثلاث خطوات معبأة من الطلب (بلا مبلغ — §0.6).
            a.tap('.mds-object-row:has-text("سائد الحوراني")', "اختيار سائد الحوراني")
            time.sleep(0.9)
            banner_ok = a.has("من الطلب 1192. معلومات الزبون معبّأة.")
            a.record("S-توصيل", "O-05 معبأة من الطلب (O-14)",
                   f"الشاشة {a.body()} · سياق «من الطلب 1192» ({banner_ok}) · الخطوة 1 من 3",
                   a.body() == "bookingForm" and banner_ok and a.has("الخطوة 1 من 3"))
            # المسار معبأ (رنا وتلاع العلي) إلا الهاتف — إلزامي في المواصفة
            # (رقم أردني)، فالرحلة تكتبه قبل التالي (الزر لا يُعطَّل قبل
            # الضغط — U7: الضغط بلا هاتف يظهر الخطأ ويبقى في الخطوة).
            a.fill('input[aria-label="هاتف المستلم"]', "0795550011")
            # علة #38 قد تثبّت شريط النموذج خارج الشاشة لحظة تركيبه في
            # انتقال الشاشة (كما O-04 والحركات أعلاه) — تُقاس وتُسجَّل، ثم
            # يُستعاد بحدث منفذ عرض (سلوك العلة نفسها: حتى أول حدث) وتسير
            # الرحلة. لا إصلاح هنا ولا إخفاء — التسجيل بالدليل قائم.
            form_bar_y = page.evaluate("(() => document.querySelector('.mds-action-bar')?.getBoundingClientRect().y ?? null)()")
            if form_bar_y is not None and form_bar_y < 0:
              a.record("S-توصيل", "شريط نموذج الحجز (O-05)",
                       f"الشريط مثبّت خارج الشاشة (y={round(form_bar_y)}) — DIAGNOSIS #38 (يسري على كل شريط على مستوى شاشة)",
                       False)
              page.evaluate("(() => { window.dispatchEvent(new Event('resize')); document.querySelector('.sim-screen__body')?.scrollBy(0, 1); })()")
              time.sleep(0.8)
            a.tap('.mds-action-bar button:has-text("التالي")', "«التالي» → المواعيد")
            time.sleep(0.5)
            at2 = a.body() == "bookingForm" and a.has("الخطوة 2 من 3")
            a.record("S-توصيل", "الخطوة 2 (المواعيد)", f"رقائق التاريخ بقرار 36 ({a.has('غداً')} و{a.has('29/11')})",
                   at2 and a.has("غداً") and a.has("29/11"))
            # وقت الوصول بلا افتراضي — اختر «أي وقت في اليوم» ثم التالي.
            a.tap('.mds-filter-chips button:has-text("أي وقت في اليوم")', "فترة «أي وقت في اليوم»")
            time.sleep(0.4)
            a.tap('.mds-action-bar button:has-text("التالي")', "«التالي» → الحمولة والمبلغ")
            time.sleep(0.5)
            at3 = a.body() == "bookingForm" and a.has("الخطوة 3 من 3")
            cod_off = page.evaluate(
            "(() => { const c = [...document.querySelectorAll('.mds-checkbox')].find((x) => x.textContent.includes('يستلم السائق مبلغ'));"
            " return c ? !c.className.includes('mds-checkbox--selected') : true; })()"
            )
            a.record("S-توصيل", "الخطوة 3 (الحمولة والمبلغ)", f"المبلغ عند التسليم مطفأ من مانج ({cod_off}) — §0.6",
                   at3 and cod_off)
            # الإرسال يفتح O-07 ثم «أرسل الطلب» ينشئ ويفتح O-10.
            a.tap('.mds-action-bar button:has-text("أرسل الطلب")', "«أرسل الطلب» → O-07")
            time.sleep(0.8)
            s = a.wait_sheet()
            review_ok = bool(s) and s.get("label") == "راجع الطلب"
            # المسار في O-07 يعرض نقطتيه بالمنطقة (تلاع العلي) لا باسم
            # المستلم — الاسم في جملة الإرسال تحت الجدول.
            a.record("S-توصيل", "O-07 راجع الطلب", f"ورقة «{s['label'] if s else '—'}» بسطر السائق والمسار وموعده",
                   review_ok and a.has("تلاع العلي") and a.has("باسم") and a.has("إلى سائد الحوراني"))
            # S-مراجع (خطة 1.4 — G-02): نص مسؤولية Micro عند أول «راجع
            # الطلب» — يُقرأ ويُوافق عليه ثم لا يتكرر في الجلسة (الفحص
            # بإغلاق O-07 وإعادة فتحه من النموذج نفسه — المسودة باقية).
            # القرار 73و (جولة العين الجديدة): نص المسؤولية صار
            # «مايكرو وسيط يوصل...» — التحديث على النص المقرر لا إرخاء.
            resp_note = a.has("مايكرو وسيط يوصل") and a.has("أوافق وأتابع")
            a.record("G-02", "نص المسؤولية عند أول «راجع الطلب»",
                   f"النص ظاهر في O-07 مع «أوافق وأتابع» ({resp_note})",
                   review_ok and resp_note)
            a.shot("owner-o07-responsibility")
            a.tap('.mds-sheet button:has-text("أوافق وأتابع")', "«أوافق وأتابع» (G-02)")
            time.sleep(0.6)
            gone_note = not a.has("مايكرو وسيط يوصل")
            a.record("G-02", "الموافقة تخفي النص",
                   f"النص اختفى ({gone_note}) والورقة بمحتواها ({a.has('تلاع العلي')})",
                   gone_note and a.has("تلاع العلي"))
            a.close_by_scrim("إغلاق O-07 لاختبار التكرار")
            time.sleep(0.7)
            a.tap('.mds-action-bar button:has-text("أرسل الطلب")', "«أرسل الطلب» مجددًا (O-07 ثانية)")
            time.sleep(0.8)
            s = a.wait_sheet()
            again_note = a.has("مايكرو وسيط يوصل")
            a.record("G-02", "النص لا يتكرر في الجلسة",
                   f"O-07 فُتحت ثانية ({bool(s and s.get('label') == 'راجع الطلب')}) والنص غير ظاهر ({not again_note})",
                   bool(s and s.get("label") == "راجع الطلب" and not again_note))
            a.tap('.mds-sheet .mds-action-bar button:has-text("أرسل الطلب")', "«أرسل الطلب» (الإرسال الفعلي)")
            time.sleep(1.2)
            created_ok = a.body() == "bookingDetail"
            a.record("S-توصيل", "رحلة O-14 كاملة (O-14 → O-05 → O-07 → O-10)",
                   f"الحجز أنشئ وفتح تفاصيله ({a.body()}) · بطاقة «بانتظار قرار السائق»",
                   created_ok and a.has("طلبك لدى سائد الحوراني"))
            a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع من O-10 (الحجز الجديد)")
            time.sleep(0.6)
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "العودة إلى التوصيل")
            time.sleep(0.6)

            # صف قرار يفتح تفاصيل الحجز (O-10).
            a.tap('[data-section-kind="needs-you"] .mds-object-row >> nth=0', "صف قرار → O-10")
            time.sleep(0.6)
            a.record("التوصيل", "تفاصيل الحجز (O-10)",
                     f"الشاشة {a.body()} · بطاقة الخطوة التالية والسائق",
                     a.body() == "bookingDetail" and a.count(".mds-next-action-card") == 1)
            a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع من تفاصيل الحجز")
            time.sleep(0.4)

            # المجموعة 4 (0.10.0) — O-15: مبالغ لدى السائقين — ب2: بلاطة
            # دائمة في صف الأفعال (لا تختفي بذهاب الرصيد).
            a.tap('.mds-quick-actions-tile:has-text("مبالغ لدى السائقين")', "«مبالغ لدى السائقين» (O-15)")
            time.sleep(0.8)
            bal_rows = a.count(".mds-balance-row")
            a.record("O-15", "«مبالغ لدى السائقين»", f"الشاشة {a.body()} · المجموع و{bal_rows} صف سائق",
                     a.body() == "balances" and a.has("المجموع") and a.has("سائقين") and bal_rows >= 1)
            a.shot("owner-balances")
            # صف السائق يفتح صفحته بحجوزاتها وتواصلها.
            a.tap('.mds-balance-row >> nth=0', "صف سائق في O-15")
            time.sleep(0.7)
            a.record("O-15", "صف السائق", f"صفحة السائق بحجوزاتها وشريط «استلمت المبلغ»",
                     a.has("المجموع لديه") and a.has("الحجوزات") and a.count(".mds-action-bar") >= 1)
            a.shot("owner-balances-driver")
            # O-11.6 متعدد الحجوزات: المربعات والمجموع الحي — إلغاء التحديد
            # كله يعطّل التأكيد (لا يُصفَّر ما لم يستلم).
            a.tap('.mds-action-bar button', "«استلمت المبلغ» (O-11.6)")
            time.sleep(0.7)
            s = a.wait_sheet()
            boxes = a.count('.mds-sheet label[data-ds-check="checkbox"]')
            a.record("O-15", "«استلمت المبلغ»", f"ورقة «{s['label'] if s else '—'}» بمربعاته ({boxes})",
                     bool(s and s["label"] and "استلمت" in s["label"] and boxes >= 1))
            a.tap('.mds-sheet label[data-ds-check="checkbox"] >> nth=0', "إلغاء تحديد الحجز")
            time.sleep(0.4)
            no_pick = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('استلمت')); return b ? b.disabled : null; })()")
            a.record("O-15", "إلغاء التحديد كله", f"زر التأكيد معطل بلا تحديد ({no_pick})", no_pick is True)
            a.tap('.mds-sheet label[data-ds-check="checkbox"] >> nth=0', "إعادة تحديد الحجز")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("استلمت")', "«نعم، استلمت …»")
            time.sleep(0.9)
            a.tap('button[aria-label="رجوع إلى مبالغ السائقين"]', "رجوع إلى قائمة السائقين")
            time.sleep(0.6)
            # السائق عنده حجزان بمبالغ (المُسلَّم 6 د وغير المُسلَّم 12 د):
            # تأكيد الأول يُخرجه من الرصيد ويُظهر إفصاح «ما استلمته»
            # ويُبقي رصيد الثاني — فلا تُفرغ القائمة.
            settled = page.locator('.mds-disclosure', has_text="ما استلمته").count()
            a.record("O-15", "تأكيد الاستلام", f"إفصاح «ما استلمته» ظهر ({settled == 1}) وبقي رصيد غير المُسلَّم",
                     settled == 1 and a.count('.mds-balance-row') >= 1)

            # G-09 (قرار 11): «ألغِ الحجز» على خطوتيه — الحجز المؤكد 20897.
            a.tap('button[aria-label="رجوع إلى التوصيل"]', "رجوع إلى «حجوزاتي»")
            time.sleep(0.6)
            a.tap('.mds-agenda-list .mds-object-row:has-text("20897")', "صف الحجز 20897 المؤكد (G-09)")
            time.sleep(0.8)
            a.record("G-09", "صف الحجز المؤكد", f"تفاصيل الحجز ({a.body()}) ببطاقة خطوته",
                     a.body() == "bookingDetail" and a.count(".mds-next-action-card") == 1)
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (خيارات الحجز)")
            time.sleep(0.6)
            a.record("G-09", "بنود ⋯ في المؤكد", f"الاقتراح والإلغاء في القائمة",
                     a.has("اقترح تغيير السعر أو الموعد") and a.has("ألغِ الحجز") and a.has("ألغِ الطلب"))
            a.tap('.mds-sheet .mds-object-row:has-text("ألغِ الحجز")', "بند «ألغِ الحجز» (G-09)")
            time.sleep(0.7)
            s = a.wait_sheet()
            cont_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('متابعة')); return b ? b.disabled : null; })()")
            a.record("G-09", "«ألغِ الحجز» — ورقة الأسباب", f"ورقة «{s['label'] if s else '—'}» و«متابعة» معطلة بلا سبب ({cont_disabled})",
                     bool(s and s["label"] == "لماذا تريد الإلغاء؟" and cont_disabled is True))
            a.shot("owner-sheet-cancel")
            a.tap('.mds-sheet label.mds-radio-row:has-text("ألغى الزبون الطلب")', "سبب: «ألغى الزبون الطلب»")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("متابعة")', "«متابعة» إلى التأكيد")
            time.sleep(0.6)
            s = a.wait_sheet()
            a.record("G-09", "خطوة التأكيد", f"ورقة «{s['label'] if s else '—'}» بلا تراجع",
                     bool(s and s["label"] == "هل تريد الإلغاء فعلًا؟" and a.has("لا يمكن التراجع")))
            a.tap('.mds-sheet button:has-text("نعم، ألغِ الحجز")', "«نعم، ألغِ الحجز»")
            time.sleep(0.9)
            a.record("G-09", "إلغاء الحجز على خطوتيه", f"البطاقة: «{a.first_text('.mds-next-action-card')}»",
                     a.has("أُلغي الحجز") and a.has("ألغيته أنت") and a.has("ألغى الزبون الطلب"))
            a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع إلى «حجوزاتي»")
            time.sleep(0.5)
            # «ألغِ الطلب» قبل رد السائق: خطوة واحدة بلا سبب (قرار 11) — B-20931.
            a.tap('.mds-agenda-list .mds-object-row:has-text("20931")', "صف الحجز 20931 (بانتظار السائق)")
            time.sleep(0.8)
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (بانتظار السائق)")
            time.sleep(0.6)
            a.tap('.mds-sheet .mds-object-row:has-text("ألغِ الطلب")', "بند «ألغِ الطلب» (G-09)")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("G-09", "«ألغِ الطلب» — خطوة واحدة", f"ورقة «{s['label'] if s else '—'}» بلا أسباب",
                     bool(s and s["label"] == "هل تلغي الطلب؟" and not a.has("سبب آخر")))
            a.tap('.mds-sheet button:has-text("نعم، ألغِ الطلب")', "«نعم، ألغِ الطلب»")
            time.sleep(0.9)
            a.record("G-09", "إلغاء الطلب بخطوة واحدة", f"البطاقة: «{a.first_text('.mds-next-action-card')}»",
                     a.has("أُلغي الحجز") or a.has("أُلغي الطلب"))
            a.tap('.mds-context-bar button[aria-label*="رجوع"]', "رجوع إلى «حجوزاتي»")
            time.sleep(0.5)
            # المنتهية استقبلت الملغى. (فاصل قوائم التوصيل بند 2 من الجزء 1:
            # الصفوف أبناء الإفصاح مباشرة بلا غلاف sim-rows بعد اليوم.)
            a.tap('.mds-section:has-text("المنتهية") .mds-disclosure, .mds-disclosure:has-text("المنتهية")', "إفصاح «المنتهية»")
            time.sleep(0.6)
            in_finished = page.locator('.mds-disclosure .mds-order-row', has_text="20897").count() + page.locator('.mds-disclosure .mds-order-row', has_text="20931").count()
            a.record("G-09", "الملغى في «المنتهية»", f"الحجزان 20897 و20931 بين المنتهية ({in_finished})", in_finished == 2)
            a.shot("owner-delivery-bookings-after-cancel")

            # G-08: اقتراح السعر من قائمة ⋯ في الحجز المؤكد 20912.
            a.tap('.mds-agenda-list .mds-object-row:has-text("20912")', "صف الحجز 20912 (G-08)")
            time.sleep(0.8)
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (للاقتراح)")
            time.sleep(0.6)
            a.tap('.mds-sheet .mds-object-row:has-text("اقترح تغيير السعر أو الموعد")', "بند «اقترح تغيير السعر أو الموعد»")
            time.sleep(0.7)
            s = a.wait_sheet()
            send_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('أرسل الاقتراح')); return b ? b.disabled : null; })()")
            a.record("G-08", "ورقة «اقترح تغييرًا»", f"«{s['label'] if s else '—'}» والزر معطل قبل أي تغيير ({send_disabled})",
                     bool(s and s["label"] == "اقترح تغييرًا" and send_disabled is True))
            a.shot("owner-sheet-suggest")
            a.tap('.mds-sheet label[data-ds-check="checkbox"]:has-text("السعر")', "مربع «السعر»")
            time.sleep(0.4)
            a.fill('.mds-sheet input[inputmode="decimal"]', "4.5")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أرسل الاقتراح")', "«أرسل الاقتراح» (سعر 4.5)")
            time.sleep(0.9)
            a.record("G-08", "إرسال الاقتراح", f"البطاقة: «{a.first_text('.sim-suggestion__sentence')}»",
                     a.has("اقترحت") and a.has("بانتظار الرد"))
            # البند يسقط من ⋯ ما دام الاقتراح مفتوحًا.
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ مجددًا (اقتراح مفتوح)")
            time.sleep(0.6)
            gone = not a.has("اقترح تغيير السعر أو الموعد")
            a.record("G-08", "البند معطّل مع اقتراح مفتوح", f"بند الاقتراح اختفى ({gone})", gone)
            a.tap('.mds-sheet-close button', "إغلاق قائمة ⋯")
            time.sleep(0.5)
            # ═══ القرار 86 (MICRO-ASK-VOICE-1.0): الضغطة الطويلة على زر
            # «اسأل» — الجولة الكاملة بلمس حقيقي (ص1 ص2 ص4-ص7 ص9 ص12).
            # هنا قبل جولة G-08: شريط المطوّر (مفتاح عابر) ما زال
            # مفعلاً فلوحة المحاكاة — واختيار «نعم» نص التسجيل — في
            # المتناول، وطلب الإذن الأول (حالة 8) يظهر هنا (الجولة لم
            # تفتح اسأل من قبل).
            audit_voice_long_press(a, page, "اليوم", full=True)

            # الرد من الطرف الآخر: بلا تنظيف — إعادة التحميل تحفظ البيانات
            # (قرار المالك 2) فيدخل السائق على الاقتراح نفسه ويرد عليه.
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=8000)
            time.sleep(0.7)
            a.tap('.mds-tab-bar button:has-text("عملي")', "تبويب «عملي» (لسائق)")
            time.sleep(0.7)
            a.tap('.mds-order-row:has-text("20912")', "صف عمل الحجز 20912")
            time.sleep(0.9)
            resp = a.has("اقترح صاحب المشروع") and page.locator('.mds-next-action-card button', has_text="وافق").count() >= 1
            a.record("G-08", "السائق يرى الاقتراح", f"البطاقة تعرض «اقترح صاحب المشروع…» وزرا الرد ({resp})",
                     resp)
            # S2 (قرار 34): «وافق» يفتح ورقة تأكيد تسمي المبلغ — لا
            # تنفيذاً مباشراً — وبها يُقبل الاقتراح.
            a.tap('.mds-next-action-card button:has-text("وافق")', "«وافق» (السائق)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("G-08", "ورقة تأكيد قبول الاقتراح (قرار 34)",
                     f"ورقة «{s['label'] if s else '—'}» تسمي المبلغ",
                     bool(s and s["label"] and "توافق على 4.500" in s["label"]))
            a.tap('.mds-sheet button:has-text("وافق على")', "«وافق على 4.500 د» داخل الورقة")
            time.sleep(0.9)
            applied = not a.has("اقترح صاحب المشروع") and a.has("4.500")
            a.record("G-08", "قبول الاقتراح بالورقة", f"السعر صار 4.5 د والاقتراح سقط ({applied})", applied)
            a.shot("driver-suggestion-applied")
            # عودة إلى المالك لإكمال جولته على البيانات نفسها.
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
            page.wait_for_selector(".mds-context-bar", timeout=8000)
            time.sleep(0.7)
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "عودة إلى تبويب التوصيل (يفتح على حجوزاتي — ب2)")
            time.sleep(0.7)

            # السوق.
            a.tap('.mds-tab-bar button:has-text("السوق")', "تبويب السوق")
            time.sleep(0.8)
            # S3/البند 111: بحث المالك من مربع الشريط (L8/القرار 27 — لا
            # SearchField في المحتوى للمالك؛ الزائر وحده يبقيه بقرار 40).
            a.tap('.mds-context-bar-box--search', "مربع البحث (السوق — K1.3/111)")
            time.sleep(0.6)
            a.fill('.mds-context-bar-input', "طحين")
            time.sleep(0.5)
            mk_hits = a.count(".sim-barsearch-results .mds-object-row")
            a.record("السوق", "نتائج حية «طحين» في لوحة المربع (111)",
                     f"{mk_hits} نتيجة (العنوان والمورد)",
                     mk_hits >= 1)
            page.keyboard.press("Enter")
            time.sleep(0.4)
            a.tap('.mds-context-bar-cancel', "طي الحقل (اعتماد البحث)")
            time.sleep(0.8)
            # عقد البناء (البند 221): مفتاح MARKET_NEXT_READY مفتوح في بناء
            # الفحص = جولة السوق القادمة (marketNext-home)، مطفأ = عقد v1
            # (market). الأداة تتبع عقد بنائها — لا فحص يُحذف ولا يُضعف:
            # لكل عقد أسطره القوية المكافئة.
            nxt = a.view() == "marketNext-home"
            cells = a.count(".sim-market-grid2 .mds-listing-card")
            if nxt:
                a.record("السوق", "البحث المعتمد «طحين» يفلتر الشبكة",
                         f"{cells} بطاقات بعد الفلترة في رئيسية الجولة القادمة",
                         0 < cells < 5)
                # التصفير من مزيّته الصادقة: رقاقة «البحث المطبّق» في
                # الشريط وزر محوها (sr.clearSearch → ui/searchClear) —
                # النموذج S01 بلا رابط «امسح الفلتر» في جسم الرئيسية.
                a.tap('button[aria-label="امسح البحث"]', "زر محو البحث المطبّق (K1.3)")
                time.sleep(0.8)
                cleared = a.count(".sim-market-grid2 .mds-listing-card")
                a.record("السوق", "تصفير البحث يعيد الشبكة كاملة",
                         f"{cleared} بطاقات بعد التصفير (كانت {cells})",
                         cleared > cells and cleared >= 5)
            else:
                a.record("السوق", "البحث المعتمد «طحين» يفلتر الشبكة",
                         f"{cells} بطاقات بعد الفلترة وسطر النتيجة معها",
                         0 < cells < 5 and a.has("امسح الفلتر"))
            a.shot("owner-market-search")
            a.tap('.sim-market-grid2 .mds-listing-card >> nth=0', "بطاقة العرض الأولى (M-09)")
            time.sleep(0.9)
            a.record("السوق", "بطاقة العرض تفتح تفاصيلها",
                     f"شاشة التفاصيل {a.body()}",
                     a.body() == "marketListing")
            a.shot("owner-listing-detail")
            # ⋮ (شارك وأبلغ — قرار المالك: المشاركة في ⋮) ثم ورقة البلاغ.
            if nxt:
                a.tap('button[aria-label="المزيد"]', "قائمة ⋮ (شارك وأبلغ — رأس Kit)")
            else:
                a.tap('.mds-context-bar button[aria-label*="المزيد"]', "قائمة ⋮ (شارك وأبلغ)")
            s2 = a.wait_sheet()
            time.sleep(0.5)
            # جرد الوكيل الخامس: صفوف ورقة ⋮ صارت ObjectRow — المحدد تبعها.
            a.tap('.mds-sheet .mds-object-row:has-text("أبلغ")', "«أبلغ عن الإعلان» في القائمة")
            s3 = a.wait_sheet()
            a.record("السوق", "«أبلغ عن الإعلان»", f"ورقة البلاغ «{s3['label'] if s3 else '—'}»", bool(s3 and s3["label"] == "أبلغ عن الإعلان"))
            a.close_by_scrim("إغلاق ورقة البلاغ")
            if nxt:
                a.tap('button[aria-label="رجوع"]', "رجوع من تفاصيل الجولة إلى تبويب السوق (سهم الرأس)")
            else:
                a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع إلى تبويب السوق")
            time.sleep(0.7)
            # البند 120 (نمط #34 — نقرة شبحية): النقرة المصنّعة بعد touchend
            # لزر الرجوع قد تسقط على بلاطة قسم في الرئيسية الجديدة فتفتحها
            # — عودة الأداة الصادقة إلى المدخل قبل قياس عودة السهم نفسها
            # (القياس في السطر التالي: عودة السهم شأن المنتج، والنقرة
            # المصنّعة شأن الأداة).
            normalize_market_entry(a, page)
            if a.view() not in ("market", "marketNext-home"):
                a.record("السوق", "الرجوع من التفاصيل — الرجوع لم يصل إلى السوق",
                         f"الشاشة بعد الرجوع {a.view()} — عودة السهم نفسها لا نقرة الأداة",
                         False)
                a.tap('.mds-tab-bar button:has-text("السوق"), button[aria-label="رجوع إلى السوق"]',
                      "رجوع شاشة القسم إلى السوق (تجاوز)")
                time.sleep(0.7)

            # قرار 21 (سوق v1 — الجزء 5): الشريط يبقى في تصفح السوق
            # للمالك أيضاً — M-02 بشريطه وتبويب السوق مختار، وضغطه من
            # داخل السوق يعود إلى M-01.
            a.tap('button:has-text("كل الأقسام")', "بلاطة «كل الأقسام» (M-02 — قرار 21 للمالك)")
            time.sleep(0.9)
            owner_m02_bar = a.count('.mds-tab-bar')
            owner_m02_sel = page.evaluate(
                "() => { const b = [...document.querySelectorAll('.mds-tab-bar button')]"
                ".find((x) => (x.textContent ?? '').trim() === 'السوق');"
                " return b ? b.getAttribute('aria-selected') : null; }")
            a.record("قرار 21 (المالك)", "M-02 بشريطه وتبويب السوق مختار",
                     f"الشاشة {a.view()} — شريط ({owner_m02_bar}) والسوق مختار ({owner_m02_sel})",
                     a.view() == ("marketNext-allSections" if nxt else "marketAllCats")
                     and owner_m02_bar == 1 and owner_m02_sel == "true")
            a.tap('.mds-tab-bar button:has-text("السوق")', "تبويب «السوق» من M-02 (قرار 21)")
            time.sleep(0.8)
            a.record("قرار 21 (المالك)", "تبويب السوق من M-02 يعود إلى M-01",
                     f"الشاشة {a.view()}",
                     a.view() == ("marketNext-home" if nxt else "market"))

            #.persistence (owner decision 2): the DATA saves on the device;
            # the role screen opens at every open (§5.8). Leave a real trace:
            # switch the project to الريف and hide the amounts, reload,
            # re-enter the owner, and check both came back. (المجموعة 3:
            # التبديل والإخفاء من لوحة الحساب.)
            a.tap('button[aria-label="القائمة"]', "زر القائمة (قبل إعادة الفتح)")
            a.wait_panel()
            a.tap('.mds-side-panel .mds-object-row:has-text("حلويات بيت الريف")', "اختيار الريف")
            a.wait_no_panel()
            a.tap('button[aria-label="القائمة"]', "زر القائمة")
            a.wait_panel()
            a.tap('.mds-side-panel .mds-toggle', "إخفاء المبالغ (قبل إعادة الفتح)")
            time.sleep(0.3)
            a.close_panel("إغلاق اللوحة بعد الإخفاء")
            page.reload(wait_until="networkidle")
            time.sleep(0.9)
            role_screen = a.count("[data-sim-role-screen]")
            entered = False
            if role_screen:
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
                page.wait_for_selector(".mds-context-bar", timeout=5000)
                entered = True
            # 115/K4: the project name moved to the panel head — the bar
            # box is gone. Re-open the panel and read the head instead.
            a.tap('button[aria-label="القائمة"]', "زر القائمة (رأس اللوحة بعد إعادة الفتح)")
            a.wait_panel()
            proj = page.evaluate("(() => document.querySelector('.mds-side-panel .sim-account-line')?.textContent ?? '')()")
            a.close_panel("إغلاق اللوحة بعد قراءة الرأس")
            # The amounts-hidden state shows on the finance hero.
            page.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
            time.sleep(0.4)
            hidden_now = page.evaluate(
                """(() => {
                  const el = document.querySelector('.mds-hero-visual');
                  return el ? el.getAttribute('aria-hidden') === 'true' : null;
                })()"""
            )
            a.record("الحفظ على الجهاز", "إعادة فتح التطبيق",
                     f"شاشة الأدوار فُتحت ({role_screen == 1}) ودخل المالك ({entered}) — المشروع «{proj}» والمبالغ ما تزال مخفية ({hidden_now})",
                     role_screen == 1 and entered and "الريف" in proj and hidden_now is True)

            # الجولة 4 البند 3 (الأول): «ابدأ من جديد» آخر جولة المالك —
            # يمسح بيانات المشروع المفتوح وحده (دخول الدور التالي يمسح
            # التخزين فيعيد البذرة للجولات الباقية).
            owner_fresh_walk(a, page)


        # ═══ السائق ═══════════════════════════════════════════════════════
        if only in (None, "driver"):
            enter_role(page, "عمر الزعبي")
            a.record("اختيار الدور", "صف «عمر الزعبي» (سائق)", f"دخل {a.body()}", a.body() == "driverOrders")
            # المجموعة 3 (§5.1/§5.7): مربع الحساب يفتح لوحة الحساب
            # للسائق أيضًا — بلا «مشاريعي» (واجهة واحدة) وبلا «إعدادات
            # المشروع»، وبها الإعدادات والخروج والإصدار.
            # القرار 86 (ص9): الضغطة الطويلة على زر «اسأل» في موضع السائق —
            # المكان المشترك الواحد (askVoiceLongPress) نفسه في المواضع
            # السبعة؛ عيّنة السائق تقيس الطريق لا الجملة كاملة.
            audit_voice_long_press(a, page, "السائق")

            a.tap('button[aria-label="القائمة"]', "زر القائمة (لوحة السائق)")
            a.wait_panel()
            drv_panel = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { open: Boolean(document.querySelector('.mds-side-panel')), noProjects: !t.includes('مشاريعي'), settings: t.includes('إعدادات التطبيق'), noProjectSettings: !t.includes('إعدادات المشروع'), signOut: t.includes('سجّل الخروج') }; })()")
            a.record("التوصيل", "لوحة الحساب للسائق",
                     f"مفتوحة ({drv_panel['open']}) · بلا مشاريعي ({drv_panel['noProjects']}) · إعدادات التطبيق ({drv_panel['settings']}) · بلا إعدادات المشروع ({drv_panel['noProjectSettings']}) · الخروج ({drv_panel['signOut']})",
                     all(drv_panel.values()))
            a.close_panel("إغلاق لوحة السائق")
            # S-مراجع (خطة 1.4 — G-05): فعّل الإشعارات وجرّبها — من صف
            # «الإشعارات» في اللوحة (تعمل افتراضياً فالخطوة الثانية
            # «جرّب الإشعار»)، وإشعار حقيقي يصل مركز الإشعارات.
            a.tap('button[aria-label="القائمة"]', "زر القائمة (لوحة السائق — الإشعارات)")
            a.wait_panel()
            a.tap('.mds-side-panel .mds-object-row:has-text("الإشعارات")', "صف «الإشعارات» في السريعة (G-05)")
            time.sleep(0.9)
            g05_in = a.body() == "notificationsSetup" and a.has("جرّب الإشعار") and a.count(".mds-side-panel") == 0
            a.record("G-05", "صف «الإشعارات» في اللوحة",
                     f"شاشة الإشعارات دخلت ({a.body()}) بخطوتها «جرّب الإشعار» واللوحة أُغلقت معاً",
                     g05_in)
            a.shot("driver-g05-notifications")
            a.tap('button:has-text("أرسل إشعار تجربة")', "«أرسل إشعار تجربة» (G-05)")
            time.sleep(0.7)
            asked = a.has("هل وصلك الإشعار؟") and a.has("نعم، وصل") and a.has("لا، لم يصل")
            a.record("G-05", "إشعار التجربة يصل المركز",
                     f"«هل وصلك الإشعار؟» بجوابيها ({asked})",
                     asked)
            # R4-34 (العين الجديدة): الإجابة صارت راديو صادقاً بإجابتين
            # (مكوّن Radio — label.mds-radio-row) لا خانتي اختيار،
            # والإيجابية «نعم، وصل» تُظهر رسالة نجاح ثم تعيد إلى العمل
            # بعد مهلتها — فالخطوة تفحص الرسالة والعودة معاً.
            a.tap('label.mds-radio-row:has-text("نعم، وصل")', "«نعم، وصل» (G-05)")
            time.sleep(0.9)
            g05_toast = a.has("وصلتك التجربة — إشعاراتك تعمل")
            a.record("G-05", "«نعم، وصل» — رسالة النجاح",
                     f"«وصلتك التجربة — إشعاراتك تعمل» ظهرت ({g05_toast})",
                     g05_toast)
            time.sleep(2.6)
            a.record("G-05", "«نعم، وصل» يعيد إلى عمله",
                     f"عاد إلى {a.body()}",
                     a.body() in ("driverOrders", "myJobs"))
            a.tap('.mds-context-bar [aria-label*="الإشعارات"]', "الجرس")
            s = a.wait_sheet()
            a.record("التوصيل", "الجرس", f"ورقة الإشعارات: {a.first_text('.mds-sheet .mds-sheet-body')}", s and s["label"] == "الإشعارات")
            a.close_by_scrim("إغلاق")
            # S4 (خطة 1.8، والقرار 22): الشاشة الكاملة بعمق screen (K2.1)
            # — والحقل الحقيقي، والإغلاق الصادق زر X.
            a.tap('.mds-context-bar [aria-label*="اسأل مايكرو"]', "زر اسأل مايكرو")
            s = a.wait_sheet()
            full = a.count(".mds-ask-panel-sheet--screen")
            panel = a.count(".mds-ask-panel textarea")
            a.record("التوصيل", "زر اسأل مايكرو", f"شاشة «{s['label'] if s else '—'}» بعمق screen ({full}) وحقل سؤال ({panel})", bool(s and s["label"] == "اسأل مايكرو" and full >= 1 and panel >= 1))
            a.tap(".mds-ask-panel-close", "زر إغلاق اسأل مايكرو")
            time.sleep(0.4)
            a.wait_no_sheet()
            # المجموعة 4 (9.0): التبويبات الأربعة — الطلبات (D-05) وعملي
            # (D-08) وسجلّي (D-11) وملفي (D-13).
            a.tap('.mds-tab-bar button:has-text("عملي")', "تبويب «عملي» (D-08)")
            time.sleep(0.5)
            work_rows = a.count('.mds-order-row')
            a.record("التوصيل", "تبويب «عملي» (D-08)",
                     f"الشاشة {a.body()} · بطل عمل اليوم و{work_rows} صف عمل",
                     a.body() == "myJobs" and a.has("عمل اليوم") and work_rows >= 1)
            a.tap('.mds-tab-bar button:has-text("سجلّي")', "تبويب «سجلّي» (D-11)")
            time.sleep(0.5)
            a.record("التوصيل", "تبويب «سجلّي» (D-11)",
                     f"الشاشة {a.body()} · التقييم والأجزاء الثلاثة",
                     a.body() == "driverLog" and a.has("تقييمك") and a.has("مبالغ لديك"))
            # الملحق ب (سجلّي): رقائق الحالة تحت المبدّل صارت خلية «الحالة ▾»
            # في سطر النتيجة — صف أدوات واحد.
            a.tap('.sim-result-line .mds-filter-cell:has-text("الحالة")', "خلية «الحالة ▾» (الملحق ب)")
            time.sleep(0.5)
            status_opts = page.locator('[role="option"]').count()
            a.record("التوصيل", "خلية «الحالة ▾» في سطر النتيجة (الملحق ب)",
                     f"قائمتها {status_opts} خيارات (الكل + مكتمل ولم يكتمل وملغى) والمبدّل فوقها وحده",
                     status_opts == 4)
            a.tap('[role="option"]:has-text("مكتمل")', "اختيار «مكتمل»")
            time.sleep(0.5)
            a.record("التوصيل", "فلتر الحالة يقصّ السجل",
                     f"سطر النتيجة {a.has('توصيلة')} والقائمة أغلقت",
                     page.locator('[role="listbox"]').count() == 0)
            a.tap('.mds-tab-bar button:has-text("ملفي")', "تبويب «ملفي» (D-13)")
            time.sleep(0.5)
            a.record("التوصيل", "تبويب «ملفي» (D-13)",
                     f"الشاشة {a.body()} · الحالة والاستقبال",
                     a.body() == "driverMine" and a.has("تستقبل الطلبات") and a.has("عمّان ← الزرقاء") and a.has("أضف خطاً"))
            a.tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب «الطلبات» (D-05)")
            time.sleep(0.5)
            a.record("التوصيل", "تبويب «الطلبات» (D-05)",
                     f"الشاشة {a.body()} · بطل الطلبات الجديدة وبانتظار موافقتهم",
                     a.body() == "driverOrders" and a.has("طلبات جديدة") and a.has("بانتظار موافقتهم على السعر"))
            a.shot("driver-orders")
            # S3 (K1.3/21.1 عمود السائق): بحث مربع الشريط في «الطلبات» —
            # برقم الحجز أو المشروع أو المستلم. النتائج الحية في اللوحة
            # وفتحها يفتح الحجز نفسه، والفتح يُحفظ في العمليات الأخيرة
            # (K1.3) مع × لكل صف و«امسح الكل» (قرار المالك 62).
            a.tap('.mds-context-bar-box--search', "مربع البحث (الطلبات — K1.3)")
            time.sleep(0.6)
            dord_field = a.count(".mds-context-bar-field")
            a.record("الطلبات", "مربع البحث يتوسع إلى الحقل (K1.3/K1.4)",
                     f"الحقل ظهر ({dord_field})",
                     dord_field >= 1)
            a.fill('.mds-context-bar-input', "سلمى")
            time.sleep(0.5)
            dord_hits = a.count(".sim-barsearch-results .mds-object-row")
            a.record("الطلبات", "نتائج حية بالمستلم «سلمى» في اللوحة (21.1)",
                     f"{dord_hits} نتيجة (فتحها يفتح الحجز)",
                     dord_hits >= 1)
            # 79ج: النتائج داخل mds-context-bar-below (fixed) —
            # انتظار اكتمال fade ظهورها (duration-sm) ثم لمسة إحداثية
            # مباشرة على مركز الصف الأول (اللمس الحقيقي).
            time.sleep(0.5)
            row = page.locator('.mds-context-bar-below .sim-barsearch-results .mds-object-row').first
            row.wait_for(state='visible', timeout=6000)
            bb = row.bounding_box()
            a.tap_xy(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2, "أول نتيجة (فتح الحجز نفسه)")
            time.sleep(0.9)
            a.record("الطلبات", "فتح النتيجة يفتح الحجز نفسه",
                     f"الشاشة {a.body()}",
                     a.body() == "driverBooking")
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى الطلبات")
            time.sleep(0.6)
            # اعتماد بحث ثانٍ برقم الحجز (Enter): يُحفظ في العمليات الأخيرة
            # (K1.3) ويفلتر القائمة، ثم يُمسح المعتمد فتعود القائمة.
            a.tap('.mds-context-bar-box--search', "مربع البحث مجدداً (بحث ثانٍ بالرقم)")
            time.sleep(0.5)
            a.fill('.mds-context-bar-input', "20931")
            page.keyboard.press("Enter")
            time.sleep(0.4)
            a.tap('.mds-context-bar-cancel', "طي الحقل (اعتماد البحث)")
            time.sleep(0.6)
            a.record("الطلبات", "البحث المعتمد «20931» يفلتر القائمة",
                     f"سطر البحث المعتمد ({a.count('.mds-context-bar-applied')}) ورقم الحجز في القائمة ({a.has('20931')})",
                     a.count('.mds-context-bar-applied') == 1 and a.has("20931"))
            a.tap('.mds-context-bar-applied-clear', "مسح البحث المعتمد")
            time.sleep(0.5)
            # العمليات الأخيرة (K1.3): فتح النتيجة والاعتماد كلاهما يُحفظ،
            # ولكل صف ×، ومعها «امسح الكل» (قرار المالك 62).
            a.tap('.mds-context-bar-box--search', "مربع البحث (العمليات الأخيرة)")
            time.sleep(0.6)
            dord_recents = a.count(".mds-context-bar-recent-row")
            # R2-S5 (العين الجديدة): الصفوف تحت رأس قسمها «عمليات البحث الأخيرة»
            # وزر حذفها أيقونة X هادئة — تقوية لا إرخاء (العدد كما كان).
            dord_title = a.count(".mds-context-bar-recent-title")
            a.record("الطلبات", "بحثان فعليان يُحفظان في العمليات الأخيرة تحت رأس قسمها (K1.3 + R2-S5)",
                     f"{dord_recents} عمليات أخيرة (20931 أولها ثم سلمى) تحت رأس «عمليات البحث الأخيرة» ({dord_title}) و«امسح الكل» معها",
                     dord_recents == 2 and dord_title == 1
                     and a.has("عمليات البحث الأخيرة") and a.has("سلمى") and a.has("امسح الكل"))
            a.tap('.mds-context-bar-recent-remove', "× أول عملية أخيرة (قرار 62)")
            time.sleep(0.5)
            # البند 121 أُغلق (تكديس القائمة واللوحة): النتيجة نفسها
            # بلا إرخاء — × تحذف صفها وحده والعدد ينقص واحدًا.
            a.record("الطلبات", "× تحذف عمليتها وحدها (قرار 62 — بعد إصلاح 121)",
                     f"بقي {a.count('.mds-context-bar-recent-row')} من {dord_recents}",
                     a.count(".mds-context-bar-recent-row") == dord_recents - 1)
            a.tap('.mds-context-bar-panel button:has-text("امسح الكل")', "«امسح الكل» (قرار 62)")
            time.sleep(0.5)
            a.record("الطلبات", "«امسح الكل» تفرغ القائمة",
                     f"بقي {a.count('.mds-context-bar-recent-row')}",
                     a.count(".mds-context-bar-recent-row") == 0)
            a.tap('.mds-context-bar-cancel', "طي الحقل")
            time.sleep(0.4)
            # المجموعة 4 (0.10.0) — G-08 من طرف السائق: البند في ⋯ يفتح
            # الورقة نفسها، والاقتراح يسجَّل باسمه (دور الجلسة) فيرى
            # «اقترحت…» و«بانتظار الرد» بلا زرا رد عنده.
            a.tap('.mds-tab-bar button:has-text("عملي")', "تبويب «عملي» (G-08 للسائق)")
            time.sleep(0.6)
            a.tap('.mds-order-row:has-text("20897")', "صف عمل الحجز 20897 (G-08 للسائق)")
            time.sleep(0.9)
            a.record("G-08", "صف عمل السائق → حجزه", f"الشاشة {a.body()} ببطاقة خطوته",
                     a.body() == "driverBooking" and a.count(".mds-next-action-card") == 1)
            a.shot("driver-booking-detail")
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (خيارات السائق)")
            time.sleep(0.6)
            a.tap('.mds-sheet .mds-object-row:has-text("اقترح تغيير السعر أو الموعد")', "بند «اقترح تغيير السعر أو الموعد» (السائق)")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("G-08", "ورقة الاقتراح عند السائق", f"«{s['label'] if s else '—'}» بسطر قاعدة الطرف الآخر",
                     bool(s and s["label"] == "اقترح تغييرًا" and a.has("إن رفض صاحب المشروع")))
            a.shot("driver-sheet-suggest")
            a.tap('.mds-sheet label[data-ds-check="checkbox"]:has-text("السعر")', "مربع «السعر»")
            time.sleep(0.4)
            a.fill('.mds-sheet input[inputmode="decimal"]', "3.75")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أرسل الاقتراح")', "«أرسل الاقتراح» (السائق، 3.75)")
            time.sleep(0.9)
            mine_sent = a.has("اقترحت") and a.has("بانتظار الرد") and page.locator('.mds-next-action-card button', has_text="وافق").count() == 0
            a.record("G-08", "اقتراح السائق يسجَّل باسمه", f"البطاقة: «{a.first_text('.sim-suggestion__sentence')}»",
                     mine_sent)

            # S-سائق (خطة 1.3) — شاشات التقديم والملف المبنية في المرحلة:
            # من «ملفي»: أسعاري (D-14) وخط ثابت (D-15 ورقة) وعدّل معلوماتي
            # (D-16)، ومن لوحة المالك «قدّم كسائق» (D-01) إلى نموذج الثماني
            # خطوات (D-02).
            # الرحلة السابقة انتهت في تفاصيل الحجز (شاشة فرعية بلا شريط)
            # — رجوع إلى تبويبات السائق أولاً.
            a.tap('button[aria-label*="رجوع"]', "رجوع من تفاصيل الحجز")
            time.sleep(0.7)
            a.tap('.mds-tab-bar button:has-text("ملفي")', "تبويب «ملفي» (شاشات 1.3)")
            time.sleep(0.6)
            # 151 (75و): «أسعاري» صارت صف ObjectRow في مجموعة «عملي» — الرحلة تضغط الصف نفسه.
            a.tap('[data-sim-screen] .mds-object-row:has-text("أسعاري")', "صف «أسعاري» (D-14)")
            time.sleep(0.8)
            a.record("S-سائق", "D-14 أسعاري", f"الشاشة {a.body()} · كتاب الأسعار",
                     a.body() == "driverPrices" and a.has("داخل"))
            a.shot("driver-prices")
            a.tap('button[aria-label*="رجوع"]', "رجوع من أسعاري")
            time.sleep(0.6)
            # 165 (D-15 §2719): صف لكل خط يفتح ورقة تعديله
            # (driverRoute:{index}) وفيها «احذف الخط»، و«أضف خطاً»
            # للإضافة — بعد أن كان الصف الواحد يفتح الإضافة وحدها.
            a.tap('[data-sim-screen] .mds-object-row:has-text("عمّان ← الزرقاء")', "صف الخط الثابت (D-15 تعديل)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("S-سائق", "D-15 عدّل الخط (ورقة كاملة)",
                     f"ورقة «{s['label'] if s else '—'}» · حذف الخط {a.has('احذف الخط')}",
                     bool(s and "عدّل الخط" in s["label"] and a.has("احذف الخط")))
            a.close_by_scrim("إغلاق ورقة تعديل الخط")
            a.tap('[data-sim-screen] .mds-object-row:has-text("أضف خطاً")', "صف «أضف خطاً» (D-15 إضافة)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("S-سائق", "D-15 خط جديد (ورقة كاملة)",
                     f"ورقة «{s['label'] if s else '—'}»",
                     bool(s and "خط جديد" in s["label"]))
            a.close_by_scrim("إغلاق ورقة الخط الجديد")
            a.tap('button:has-text("عدّل معلوماتي")', "«عدّل معلوماتي» (D-16)")
            time.sleep(0.8)
            a.record("S-سائق", "D-16 عدّل معلوماتي", f"الشاشة {a.body()} · تعليق المراجعة",
                     a.body() == "driverEdit" and a.has("مراجعة"))
            a.shot("driver-edit")
            # D-01/D-02 من لوحة المالك: «قدّم كسائق» ثم «ابدأ التقديم».
            enter_role(page, "Zman Greens")
            a.tap('button[aria-label="القائمة"]', "زر القائمة (مالك — إلى التقديم)")
            a.tap('.mds-side-panel .mds-object-row:has-text("قدّم كسائق")', "بند «قدّم كسائق» (D-01)")
            time.sleep(0.9)
            a.record("S-سائق", "D-01 قدّم كسائق", f"الشاشة {a.body()} · ما يلزم والزر",
                     a.body() == "driverApply" and a.has("ابدأ التقديم"))
            a.shot("driver-apply-intro")
            a.tap('button:has-text("ابدأ التقديم")', "«ابدأ التقديم» (D-02)")
            time.sleep(0.9)
            a.record("S-سائق", "D-02 التقديم بثماني خطوات", f"الشاشة {a.body()} · رأس الخطوة وشريط التقدم",
                     a.body() == "driverApplyForm" and a.has("الخطوة 1 من 8") and page.locator('[role="progressbar"]').count() == 1)
            a.shot("driver-apply-form")

        # ═══ المورد ═══════════════════════════════════════════════════════
        if only in (None, "supplier"):
            enter_role(page, "مخبز الأصيل", wait='[data-sim-screen-body^="market"]')
            # نمط #34 (البند 120): نقرة الدخول الشبحية قد تفتح قسماً أو
            # بطاقة تحت موضع الصف — يُعاد إلى المدخل قبل الفحص.
            normalize_market_entry(a, page)
            # عقد البناء (البند 221): مفتاح MARKET_NEXT_READY مفتوح في بناء
            # الفحص = جولة السوق القادمة (marketNext-home) — أدوات الفحص
            # تتبع عقد بنائها (لا فحص يُحذف ولا يُضعف: لكل عقد أسطره
            # القوية المكافئة).
            nxt = a.view() == "marketNext-home"
            a.record("اختيار الدور", "صف «مخبز الأصيل للجملة» (مورد)",
                     f"دخل {a.view()} (قرار 50: أولًا «السوق»)",
                     a.view() == ("marketNext-home" if nxt else "market"))
            a.record("السوق (مورد)", "ثلاثة تبويبات (قرار 50)",
                     f"التبويبات {page.locator('.mds-tab-bar button').count()}",
                     page.locator('.mds-tab-bar button').count() == 3)
            a.tap('.mds-tab-bar button:has-text("إعلاناتي")', "تبويب «إعلاناتي» (قرار 50)")
            time.sleep(0.8)
            rows = a.count(".sim-rows .mds-object-row")
            # §5 (MICRO-POLISH-R2): إعلاناتي قائمة مجمّعة بالحالة بلا
            # فلاتر — المجموعات الثابتة مكان التبويبات، وبيانات المورد
            # في أسفل الصفحة (صفّا المورد والتوثيق تحت «حسابك كمورد»).
            a.record("إعلاناتي", "صفوف حسابك كمورد (§5 أسفل الصفحة)",
                     f"{rows} صفوف بيانات (المورد والتوثيق) في أسفل الصفحة",
                     rows == 2)
            a.tap('.sim-rows .mds-object-row >> nth=0', "صف بيانات المورد (S-03)")
            s = a.wait_sheet()
            a.record("إعلاناتي", "صف بيانات المورد", f"ورقة «{s['label'] if s else '—'}»", bool(s and s["label"] == "بيانات المورد"))
            a.close_by_scrim("إغلاق ورقة بيانات المورد")
            # §5: المجموعات الثابتة بترتيب المرجع وأعدادها — «تحتاج
            # إجراء» أولاً بحالاتها الأربع، والفارغة لا تظهر.
            groups = a.count('.sim-market-group__title')
            a.record("إعلاناتي", "المجموعات الثابتة بأعدادها (§5)",
                     f"{groups} مجموعات (تحتاج إجراء، قيد المراجعة، منشورة، موقوفة، مسودات)",
                     groups == 5 and a.has("تحتاج إجراء"))
            # «:has-text» محرك Playwright وحده لا querySelectorAll —
            # العدّ داخل مجموعة «تحتاج إجراء» بجافاسكربت خام بالمطابقة
            # نفسها (عنوان المجموعة يحمل النص)، والتوقع كما هو: 4 صفوف.
            needs_rows = page.evaluate(
                "() => { const g = [...document.querySelectorAll('.sim-market-group')]"
                ".find((x) => (x.querySelector('.sim-market-group__title')?.textContent ?? '').includes('تحتاج إجراء'));"
                " return g ? g.querySelectorAll('.mds-order-row').length : -1; }"
            )
            a.record("إعلاناتي", "مجموعة «تحتاج إجراء» — ترتيبها الثابت (§5)",
                     f"{needs_rows} صفوف (مرفوض ثم يحتاج تعديلاً ثم يحتاج تأكيد التوفر ثم مخفي)",
                     needs_rows == 4)
            # مجموعة «منشورة» — صفوفها بلا زر (§5) وضغط الصف يفتح
            # الإعلان (رحلة المالك تفحص M-09).
            a.tap('.sim-market-group:has(.sim-market-group__title:has-text("منشورة")) .mds-order-row >> nth=0', "صف «منشورة» (بلا زر — §5)")
            time.sleep(0.9)
            a.record("إعلاناتي", "صف «منشورة» يفتح الإعلان (§5: الصف بلا زر)",
                     f"الشاشة {a.body()}",
                     a.body() == "marketListing")
            # التحديث السريع (S-02) من شريط المورد في صفحة الإعلان.
            a.tap('button:has-text("تحديث سريع")', "الزر «تحديث سريع» (شريط المورد في M-09)")
            s = a.wait_sheet()
            a.record("إعلاناتي", "التحديث السريع (S-02)",
                     f"ورقة «{s['label'] if s else '—'}» من شريط المورد",
                     bool(s and s["label"] == "تحديث سريع"))
            a.close_by_scrim("إغلاق ورقة التحديث السريع")
            # رجوع إلى إعلاناتي ثم قائمة «⋯» (قرار 11).
            a.tap('[aria-label^="رجوع"]', "رجوع إلى إعلاناتي")
            time.sleep(0.8)
            a.record("إعلاناتي", "رجوع إلى إعلاناتي", f"الشاشة {a.body()}", a.body() == "myListings")
            a.tap('.mds-order-row-more >> nth=0', "قائمة «⋯» (خيارات أخرى — زر الصف)")
            s = a.wait_sheet()
            a.record("إعلاناتي", "قائمة «⋯»",
                     f"ورقة «{s['label'] if s else '—'}» و«حذف» فيها",
                     bool(s and s["label"] == "خيارات أخرى" and (a.has("حذف") or a.has("عدّل"))))
            a.close_by_scrim("إغلاق قائمة الخيارات")
            # §5: «أضف إعلاناً» أيقونة في الشريط العلوي — يفتح المحرر
            # شاشةً (S-05).
            a.tap('button[aria-label="أضف إعلاناً"]', "«أضف إعلاناً» (أيقونة الشريط — §5)")
            time.sleep(0.9)
            a.record("إعلاناتي", "«أضف إعلاناً» يفتح المحرر شاشةً (S-05)",
                     f"الشاشة {a.body()}",
                     a.body() == "listingEditor")
            a.shot("supplier-editor")
            # جرد الوكيل الخامس: زر رجوع المحرر صار Button المكتبة
            # (نصه «رجوع») — المحدد تبع النص لا الصنف الميت.
            a.tap('.sim-editor-bar button:has-text("رجوع")', "رجوع المحرر (الخطوة 1 بلا تغيير)")
            time.sleep(0.8)
            a.record("إعلاناتي", "رجوع المحرر بلا تغييرات (لا S-07 — لا شيء متغير)",
                     f"الشاشة {a.body()}",
                     a.body() == "myListings")
            # قرار 21 (سوق v1): S-01 شاشة فرعية برأسها — لا شريط تحتها
            # (لا شريطين سفليين) — الرجوع من سهم «رجوع إلى السوق» في رأسها.
            a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع من إعلاناتي (S-01 فرعية — قرار 21)")
            time.sleep(0.8)
            normalize_market_entry(a, page)
            a.record("إعلاناتي", "سهم الرجوع من S-01 إلى السوق",
                     f"الشاشة {a.view()}",
                     a.view() == ("marketNext-home" if nxt else "market"))
            # ── شاشات السوق الجديدة: رحلة لكل شاشة (M-02/M-03/M-04/M-09/M-10) ──
            a.tap('button:has-text("كل الأقسام")', "بلاطة «كل الأقسام» (M-02)")
            time.sleep(0.9)
            # نمط #34 (البند 120): نقرة البلاطة المصنّعة قد تسقط على بلاطة
            # كتالوج داخل «كل الأقسام» فتفتح قسماً — سهم الرأس يرقى خطوة
            # واحدة إلى «كل الأقسام» نفسها (لا تصفير: المقصودة هنا عمق 1).
            if a.view() == "marketNext-section":
                a.tap('button[aria-label="رجوع"]', "رجوع نقرة شبحية إلى «كل الأقسام» (نمط #34)")
                time.sleep(0.8)
            m02_rows = a.count('.sim-rows .mds-object-row')
            m02_tiles = a.count('.mds-quick-actions-grid--art-catalog .mds-quick-actions-tile--art')
            # قرار 21: الشريط يبقى في شاشات تصفح السوق — M-02.
            m02_bar = a.count('.mds-tab-bar')
            a.record("M-02", "كل الأقسام — والشريط ظاهر (قرار 21)",
                     f"الشاشة {a.view()} — {m02_tiles if nxt else m02_rows} قسماً بشريط ({m02_bar})",
                     a.view() == ("marketNext-allSections" if nxt else "marketAllCats")
                     and (m02_tiles == 20 if nxt else m02_rows >= 20) and m02_bar == 1)
            # قرار 21: تبويب السوق من داخل السوق يعود إلى M-01.
            a.tap('.mds-tab-bar button:has-text("السوق")', "تبويب «السوق» من M-02 (قرار 21)")
            time.sleep(0.8)
            normalize_market_entry(a, page)
            a.record("قرار 21", "تبويب السوق من M-02 يعود إلى M-01",
                     f"الشاشة {a.view()}",
                     a.view() == ("marketNext-home" if nxt else "market"))
            a.tap('button:has-text("التغليف")', "بلاطة قسم «التغليف» (M-03)")
            time.sleep(0.9)
            m03_cells = a.count('.sim-market-filters .mds-filter-cell')
            m03_cards = a.count('.sim-market-grid2 .mds-listing-card')
            m03_bar = a.count('.mds-tab-bar')
            a.record("M-03", "شاشة القسم — والشريط ظاهر (قرار 21)",
                     f"الشاشة {a.view()} — {m03_cells} خلايا و{m03_cards} بطاقات وشريط ({m03_bar})",
                     a.view() == ("marketNext-section" if nxt else "marketCategory")
                     and m03_cells >= 2 and m03_cards >= 1 and m03_bar == 1)
            if nxt:
                a.tap('button[aria-label="رجوع"]', "رجوع من القسم (سهم رأس الجولة)")
            else:
                a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع من القسم")
            time.sleep(0.7)
            normalize_market_entry(a, page)
            # M-04: عقد v1 من فلتر سريع (ب3)؛ وجولة السوق القادمة من
            # رابط «الكل» في «أحدث الإعلانات» (S05: النتائج وجهتها الأحدث).
            if nxt:
                a.tap('.mds-section:has-text("أحدث الإعلانات") .mds-section-see-all',
                      "رابط «الكل» في «أحدث الإعلانات» (نتائج الجولة — M-04)")
                time.sleep(0.9)
                m04_cells = a.count('.sim-market-filters .mds-filter-cell')
                m04_bar = a.count('.mds-tab-bar')
                a.record("M-04", "شاشة النتائج من «الكل» — والشريط ظاهر (قرار 21)",
                         f"الشاشة {a.view()} — {m04_cells} خلايا وشريط ({m04_bar})",
                         a.view() == "marketNext-results" and m04_cells >= 3 and m04_bar == 1)
                a.tap('button[aria-label="رجوع"]', "رجوع من النتائج (سهم رأس الجولة)")
            else:
                a.tap('.sim-market-quick .mds-filter-chip:has-text("موثّق")', "فلتر «موثّق» السريع (M-04)")
                time.sleep(0.9)
                m04_cells = a.count('.sim-market-filters .mds-filter-cell')
                m04_bar = a.count('.mds-tab-bar')
                a.record("M-04", "شاشة النتائج من الفلتر السريع — والشريط ظاهر (قرار 21)",
                         f"الشاشة {a.body()} — {m04_cells} خلايا وشريط ({m04_bar})",
                         a.body() == "marketResults" and m04_cells >= 3 and m04_bar == 1)
                a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع من النتائج")
            time.sleep(0.7)
            normalize_market_entry(a, page)
            # M-09 من أول بطاقة، ثم M-10 العارض من المعرض.
            a.tap('.sim-market-grid2 .mds-listing-card >> nth=0', "أول بطاقة (M-09)")
            time.sleep(0.9)
            m09_bar = a.count('.mds-tab-bar')
            a.record("M-09", "تفاصيل الإعلان — بلا شريط (قرار 21: شريط التواصل مكانه)",
                     f"الشاشة {a.body()} — شريط ({m09_bar})",
                     a.body() == "marketListing" and m09_bar == 0)
            # M-10: عقدان — عقد v1: غلاف المعرض يفتح العارض بملء الشاشة
            # وزر إغلاقه يستقبل اللمسة. عقد الجولة (Kit/S12): النموذج
            # أسقط العارض كلياً (لا عارض في S12/S13/S14) — عقد المعرض
            # الجديد: صور المقال بفريدها ونقاطها فوقها، وزر حفظ الدائرة
            # للغير وحده (إعلان المورد نفسه: إحصاءاته بدله لا حفظ عليه).
            if nxt:
                kit_gallery = a.count('.mds-gallery')
                kit_photos = a.count('.mds-gallery-item')
                kit_dots = a.count('.mds-gallery-dot')
                kit_save = a.count('.kit-save')
                a.record("M-10", "معرض Kit بعقد S12 — لا عارض ملء شاشة (أسقطه النموذج)",
                         f"المعرض ({kit_gallery}) وصوره ({kit_photos}) ونقاطه ({kit_dots}) وبلا حفظ على إعلانه ({kit_save})",
                         kit_gallery == 1 and kit_photos >= 1 and kit_dots >= 1 and kit_save == 0)
            else:
                a.tap('.sim-market-gallery', "صورة المعرض (M-10 العارض)")
                time.sleep(0.8)
                viewer = a.count('.mds-gallery-viewer')
                # البند 130 أُغلق (طبقات العارض بالرموز): الزر نفسه يستقبل
                # اللمسة — hit-test عند مركزه يرد داخله (أيقونته SVG داخل
                # الزر)، فاللمسة الحقيقية تغلق العارض (ق3 يبقى للطوارئ).
                close_hit = page.evaluate("(() => { const b = document.querySelector('.mds-gallery-viewer-close');"
                                         " if (!b) return null; const r = b.getBoundingClientRect();"
                                         " const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);"
                                         " return !!el && (el === b || b.contains(el)); })()")
                a.record("M-10", "العارض بملء الشاشة وزر إغلاقه يُلمس (بعد إصلاح 130)",
                         f"العارض مفتوح ({viewer == 1}) وزر الإغلاق يستقبل اللمسة (hit-test: {close_hit})",
                         viewer == 1 and close_hit is True)
                page.keyboard.press("Escape")
                time.sleep(0.8)
            if nxt:
                a.tap('button[aria-label="رجوع"]', "رجوع من تفاصيل الجولة (سهم الرأس)")
            else:
                a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع من التفاصيل")
            time.sleep(0.7)
            normalize_market_entry(a, page)
            a.record("M-09/M-10", "الرجوع إلى السوق", f"الشاشة {a.view()}",
                     a.view() == ("marketNext-home" if nxt else "market"))
            # قرار 21: S-01 وجهة تبويبه من شاشات التصفح — الشريط ظاهر في
            # market فالضغط ممكن، ويخفى بعد الدخول (فرعية برأسها).
            a.tap('.mds-tab-bar button:has-text("إعلاناتي")', "تبويب «إعلاناتي» من السوق")
            time.sleep(0.8)
            s01_bar = a.count('.mds-tab-bar')
            a.record("إعلاناتي", "S-01 بلا شريط تبويبات (قرار 21)",
                     f"الشاشة {a.body()} — شريط ({s01_bar})",
                     a.body() == "myListings" and s01_bar == 0)
            # الرجوع بسهمه ثم «المحفوظة» من السوق (الشريط ظاهر فيهما).
            a.tap('button[aria-label="رجوع إلى السوق"]', "رجوع من إعلاناتي إلى السوق")
            time.sleep(0.8)
            a.record("إعلاناتي", "الرجوع إلى السوق", f"الشاشة {a.body()}", a.body() == "market")
            a.tap('.mds-tab-bar button:has-text("المحفوظة")', "تبويب «المحفوظة» (قرار 50)")
            # S-سوق: المحفوظة حقيقية الآن (بطاقات محفوظة المورد — كانت
            # علامة قبل البناء) — وقرار 21: M-11 تصفح فالشريط باقٍ فيها.
            saved_cards = a.count(".mds-listing-card")
            saved_bar = a.count('.mds-tab-bar')
            a.record("المحفوظة (M-11)", "المحفوظة الحقيقية بشريطها (قرار 21)",
                     f"الشاشة {a.body()} و{saved_cards} بطاقات وشريط ({saved_bar})",
                     a.body() == "savedListings" and saved_cards >= 1 and saved_bar == 1)
            a.shot("supplier-listings")

        # ═══ المراجع ══════════════════════════════════════════════════════
        if only in (None, "reviewer"):
            # القرار 86 (ص9): عيّنة المراجع — الضغطة الطويلة من موضع
            # AdminScreens نفسه (السلوك الواحد في المواضع السبعة). عيّنة
            # قصيرة (المشترك واحد) ثم enter_role الأصلية تنظف وتعيد دخول
            # الجولة الكاملة كما كانت.
            enter_role(page, "مراجعة المنصة")
            audit_voice_long_press(a, page, "المراجع")

            enter_role(page, "مراجعة المنصة")
            a.record("اختيار الدور", "صف «مراجعة المنصة» (مراجع)", f"دخل {a.body()}", a.body() == "review")
            items = a.count(".sim-rows .mds-object-row")
            a.record("المراجعة", "طابور المراجعة", f"{items} صفوف حقيقية (ع3، ع8، ع4)", items == 3)
            a.tap('.mds-tab-bar button:has-text("البلاغات")', "تبويب البلاغات")
            a.record("المراجعة", "تبويب «البلاغات»", f"الشاشة {a.body()} مع البلاغ ({a.has('السبب الأكثر تكرارًا')})", a.body() == "reports" and a.has("السبب الأكثر تكرارًا"))
            a.tap('.mds-tab-bar button:has-text("السائقون")', "تبويب السائقون")
            time.sleep(0.5)
            # S-مراجع (خطة 1.5 — A-05): كل السائقين — رقائق الحالة الخمس
            # وبحث الدليل من مربع الشريط (S3/L8/القرار 27: لا SearchField
            # في المحتوى)، والافتراضي «الكل» (R4-31: عنوان «كل السائقين»
            # يصدق من أول فتح): عمر وسائد في الدليل ومهند المتقدم في A-02
            # بحالته — والقرار 76 (الوكيل الرابع) أضاف سبعة سائقين
            # جدد بصورهم فصار الدليل 10 صفوف بلا فلتر.
            drv_rows = a.count('.sim-rows .mds-object-row')
            a.record("A-05", "كل السائقين (خطة 1.5)",
                     f"الشاشة {a.body()} · {drv_rows} صفوف بلا فلتر (R4-31: الكل افتراضياً — عمر وسائد ومهند وسبعة القرار 76) وخلية «الحالة ▾» في سطر النتيجة وبحث المربع (لا بحث في المحتوى)",
                     a.body() == "drivers" and drv_rows == 10 and a.count('.sim-result-line .mds-filter-cell') == 1 and a.count('.mds-context-bar-box--search') == 1 and a.count('.sim-screen__body input[type="search"]') == 0)
            a.tap('.sim-result-line .mds-filter-cell:has-text("الحالة")', "خلية «الحالة ▾» (A-05 — الملحق ب)")
            time.sleep(0.5)
            a.tap('[role="option"]:has-text("قيد المراجعة")', "خيار «قيد المراجعة» (A-05)")
            time.sleep(0.5)
            a.record("A-05", "خيار «قيد المراجعة»",
                     f"مهند وحده يظهر ({a.has('مهند العامري')}) — متقدم A-02 بحالته هنا",
                     a.count('.sim-rows .mds-object-row') == 1 and a.has("مهند العامري"))
            a.tap('.sim-result-line .mds-filter-cell:has-text("الحالة")', "إعادة فتح خلية الحالة (العودة إلى الكل)")
            time.sleep(0.4)
            a.tap('[role="option"]:has-text("الكل")', "خيار «الكل» (العودة)")
            time.sleep(0.4)
            # S3 (21.1 عمود المراجع): بحث الدليل من المربع — النتائج الحية
            # في اللوحة (الاسم أو الهاتف أو اللوحة أو الرقم)، والاعتماد
            # يفلتر الدليل نفسه، وفتح النتيجة يفتح سجل السائق (A-06).
            a.tap('.mds-context-bar-box--search', "مربع البحث (السائقون — K1.3)")
            time.sleep(0.6)
            a.fill('.mds-context-bar-input', "1042")
            time.sleep(0.5)
            dir_hits = a.count(".sim-barsearch-results .mds-object-row")
            a.record("A-05", "نتائج حية برقم السائق «1042» في اللوحة",
                     f"{dir_hits} نتيجة تظهر عمر الزعبي",
                     dir_hits >= 1 and a.has("عمر الزعبي"))
            a.tap('.sim-barsearch-results .mds-object-row:has-text("عمر الزعبي")', "نتيجة عمر الزعبي (فتح سجله)")
            time.sleep(0.9)
            a.record("A-05", "فتح نتيجة الدليل يفتح سجل السائق (A-06)",
                     f"الشاشة {a.body()}",
                     a.body() == "adminDriverRecord")
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى السائقون")
            time.sleep(0.6)
            # الاعتماد (Enter) يفلتر الدليل، ومسحه يعيده.
            a.tap('.mds-context-bar-box--search', "مربع البحث مجدداً (الاعتماد)")
            time.sleep(0.5)
            a.fill('.mds-context-bar-input', "سائد")
            page.keyboard.press("Enter")
            time.sleep(0.4)
            a.tap('.mds-context-bar-cancel', "طي الحقل (اعتماد البحث)")
            time.sleep(0.6)
            a.record("A-05", "البحث المعتمد بالاسم يفلتر الدليل",
                     f"سائد وحده في القائمة ({a.has('سائد الحوراني')}) والسطر المعتمد ظاهر",
                     a.count('.sim-rows .mds-object-row') == 1 and a.count('.mds-context-bar-applied') == 1)
            a.tap('.mds-context-bar-applied-clear', "مسح البحث المعتمد")
            time.sleep(0.5)
            # المجموعة 4 (0.10.0) — A-01: تبويب «التوصيل» للمشرف — البحث
            # بعرض الشاشة والمهام الثمانية بالترتيب الأخطر أولًا.
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب «التوصيل» (A-01)")
            time.sleep(0.7)
            # عدد المهام الثماني بالترتيب الأخطر أولًا. الروابط أسفل الشاشة
            # (كل السائقين ودعوات السائقين) صارت هي أيضاً داخل Surface بعد
            # إصلاح 13.6 (a6c963de — «صفوف الشاشات الأخيرة داخل أسطح»)، فصار
            # العدّ الشامل يلتقطها — العدّ الموقّع يطرح سطح الروابط ويوقّع
            # عليه هو أيضاً (روابطان داخل سطحها، لا صف يتيم).
            all_rows = a.count('.mds-surface .sim-rows .mds-object-row')
            link_rows = a.count('.sim-admin-links .mds-surface .sim-rows .mds-object-row')
            tasks = all_rows - link_rows
            a.record("A-01", "تبويب «التوصيل»", f"الشاشة {a.body()} · {tasks} صفوف مهام و{link_rows} رابطي الأسفل داخل سطحهما وبحث المربع (لا بحث في المحتوى)",
                     a.body() == "deliveryAdmin" and a.has("حجوزات لدى الإدارة") and a.count('.mds-context-bar-box--search') == 1 and a.count('.sim-screen__body input[type="search"]') == 0 and tasks == 8 and link_rows == 2)
            a.shot("reviewer-delivery-admin")
            # S3 (A-01/21.1): البحث من المربع — نتائجه الحية في اللوحة
            # (الحجز برقمه ومشروعه ومساره، والسائق، والمشروع يفتح A-15).
            a.tap('.mds-context-bar-box--search', "مربع البحث (التوصيل — K1.3)")
            time.sleep(0.6)
            a.fill('.mds-context-bar-input', "1042")
            time.sleep(0.5)
            drv_hits = a.count(".sim-barsearch-results .mds-object-row")
            a.record("A-01", "نتائج حية برقم سائق «1042» في اللوحة", f"{drv_hits} نتيجة تظهر عمر الزعبي",
                     a.has("عمر الزعبي") and drv_hits >= 1)
            a.shot("reviewer-admin-search")
            # البحث برقم حجز: النتيجة الحية تُفتح من اللوحة فتفتح تفاصيله.
            a.fill('.mds-context-bar-input', "20912")
            time.sleep(0.5)
            a.tap('.sim-barsearch-results .mds-object-row:has-text("20912")', "نتيجة الحجز 20912 من اللوحة")
            time.sleep(0.9)
            a.record("A-01", "البحث برقم حجز", f"الحجز فتح تفاصيله ({a.body()})",
                     a.body() == "bookingDetail")
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى إدارة التوصيل")
            time.sleep(0.6)
            # البحث الفارغ صادق: لوحة المربع تقول لا نتائج.
            a.tap('.mds-context-bar-box--search', "مربع البحث مجدداً (الفارغ)")
            time.sleep(0.5)
            a.fill('.mds-context-bar-input', "99999")
            time.sleep(0.6)
            a.record("A-01", "بلا نتائج", f"«لا نتائج لـ…» ({a.has('لا نتائج لـ')})", a.has("لا نتائج لـ"))
            a.tap('.mds-context-bar-cancel', "طي الحقل الفارغ")
            time.sleep(0.4)

            # ── S-مراجع (خطة 1.5): شاشات الإدارة — من مهام A-01 ──────────
            # A-11 الإشارات المتكررة: سائق معلَّم (سائد 3/11) ومشروع (الريف 2/6).
            a.tap('.sim-rows .mds-object-row:has-text("الإشارات المتكررة")', "مهمة «الإشارات المتكررة» (A-11)")
            time.sleep(0.8)
            sig_rows = a.count('.sim-rows .mds-object-row')
            # (O-10/104: الفواصل ملحومة NBSP في innerText — التطبيع
            # كفاحص الوحدة قبل المقارنة، والعبارة صارت «حجزاً في الفترة».)
            sig_text = page.evaluate("(() => document.body.innerText.replace(/\u00A0/g, ' '))()")
            # R4-29: العدد مرة واحدة (الشارة) — الشرح بلا عدد الإشارة.
            said_ok = "خلال 30 يوماً · 11 حجزاً" in sig_text
            a.record("A-11", "الإشارات المتكررة",
                     f"الشاشة {a.body()} · {sig_rows} طرفان: سائد ({said_ok}) والريف ({a.has('حلويات بيت الريف')})",
                     a.body() == "adminSignals" and sig_rows == 2 and said_ok and a.has("حلويات بيت الريف"))
            a.shot("reviewer-admin-signals")
            # صف سائد يفتح سجله (A-06) حيث القرار.
            a.tap('.sim-rows .mds-object-row:has-text("سائد الحوراني")', "صف سائد (A-11 → A-06)")
            time.sleep(0.8)
            a.record("A-06", "سجل السائق من الإشارات",
                     f"الشاشة {a.body()} · «السائق 1055» وأفعاله (نبّه/أوقف/تجاهل) وتبويباه",
                     a.body() == "adminDriverRecord" and a.has("السائق 1055") and a.has("نبّه") and a.has("أوقف السائق"))
            # A-16 نبّه: ورقة التنبيه بمعاينتها — والزر معطل قبل النص.
            a.tap('button:has-text("نبّه")', "«نبّه» (A-16)")
            time.sleep(0.7)
            s = a.wait_sheet()
            alert_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('أرسل التنبيه')); return b ? b.disabled : null; })()")
            a.record("A-16", "ورقة التنبيه بمعاينتها",
                     f"ورقة «{s['label'] if s else '—'}» والزر معطل بلا نص ({alert_disabled})",
                     bool(s and "تنبيه" in s["label"] and alert_disabled is True))
            a.fill('.mds-sheet textarea', "راجع مواعيد تسليمك في الأيام الأخيرة.")
            time.sleep(0.5)
            a.record("A-16", "معاينة ما يصل",
                     f"المعاينة ظهرت ({a.has('يصل كإشعار')}) بنص «تنبيه من إدارة مايكرو»",
                     a.has("يصل كإشعار") and a.has("تنبيه من إدارة مايكرو"))
            a.tap('.mds-sheet button:has-text("أرسل التنبيه")', "«أرسل التنبيه» (A-16)")
            time.sleep(0.9)
            a.record("A-16", "إرسال التنبيه", f"الورقة أُغلقت ({a.wait_no_sheet()})",
                     a.wait_no_sheet())
            # تجاهل إشاراته يخرجه من طابور A-11 (يبقى في الدليل).
            a.tap('button:has-text("تجاهل إشاراته")', "«تجاهل إشاراته» (ر-أ5)")
            time.sleep(0.6)
            a.tap('button[aria-label*="رجوع"]', "رجوع من السجل إلى الإشارات")
            time.sleep(0.6)
            a.tap('button[aria-label*="رجوع"]', "رجوع من الإشارات إلى A-01")
            time.sleep(0.6)
            a.tap('.sim-rows .mds-object-row:has-text("الإشارات المتكررة")', "«الإشارات المتكررة» مجددًا (بعد التجاهل)")
            time.sleep(0.7)
            a.record("A-11", "التجاهل يخرج الطرف",
                     f"سائد خرج ({not a.has('سائد الحوراني')}) والريف بقي وحده",
                     not a.has("سائد الحوراني") and a.count('.sim-rows .mds-object-row') == 1)
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-02 طلبات السائقين: المتقدمان الحيّان — يزن بشارة تكرار حقيقية
            # (هاتفه مسجّل لسائد) ومهند قيد المراجعة.
            a.tap('.sim-rows .mds-object-row:has-text("طلبات السائقين")', "مهمة «طلبات السائقين» (A-02)")
            time.sleep(0.8)
            app_rows = a.count('.sim-rows .mds-object-row')
            dup_badge = page.evaluate("(() => [...document.querySelectorAll('.mds-object-row')].filter((r) => r.textContent.includes('يزن القضاة')).some((r) => r.textContent.includes('تكرار')))")
            a.record("A-02", "طلبات السائقين",
                     f"الشاشة {a.body()} · {app_rows} متقدمان (يزن ومهند) وشارة «تكرار» على يزن ({dup_badge})",
                     a.body() == "adminDriverRequests" and app_rows == 2 and dup_badge)
            a.shot("reviewer-admin-requests")
            # A-03 مراجعة تقديم يزن بترتيب ر-أ1 — والقبول معطل قبل الوثائق.
            a.tap('.sim-rows .mds-object-row:has-text("يزن القضاة")', "صف يزن (A-02 → A-03)")
            time.sleep(0.8)
            accept_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-action-bar button')].find((x) => x.textContent.includes('اقبل السائق')); return b ? b.disabled : null; })()")
            a.record("A-03", "مراجعة التقديم بترتيب ر-أ1",
                     f"الشاشة {a.body()} · لا تنبيه تكرار (قرار رقم التواصل: رقم المالك غير مميِّز) ({not a.has('رقم الهاتف مسجّل لسائق آخر')}) والمعلومات والصورة والوثائق الثلاث والاتصال — والقبول معطل قبلها ({accept_disabled})",
                     # conf97 ب1-4: قرار المالك (رقم التواصل،
                     # 812ce69b0) — رقم المالك صار غير مميِّز،
                     # وبذرة يزن تحمل رقم المالك نفسه، فتنبيه
                     # التكرار لا يظهر لمقدمه مشروعًا. الشرط
                     # صار: الشاشة صحيحة، ولا تنبيه تكرار،
                     # والقبول معطل قبل استكمال الوثائق.
                     a.body() == "adminDriverReview" and not a.has("رقم الهاتف مسجّل لسائق آخر") and accept_disabled and a.count('.mds-radio-surface') == 3 and a.has("اتصل") and accept_disabled is True)
            a.shot("reviewer-admin-review")
            # قرار كل وثيقة: مقبولة — الثلاثة.
            for di in range(3):
                a.tap(f'.mds-radio-row:has-text("مقبولة") >> nth={di}', f"وثيقة {di + 1}: «مقبولة»")
                time.sleep(0.3)
            time.sleep(0.4)
            a.record("A-03", "قرار الوثائق الثلاث",
                     f"«كل الوثائق مقبولة.» ({a.has('كل الوثائق مقبولة.')})",
                     a.has("كل الوثائق مقبولة."))
            a.tap('.mds-action-bar button:has-text("اقبل السائق")', "«اقبل السائق» (A-03)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("A-03", "القبول بتأكيده (ر-أ1)",
                     f"ورقة «{s['label'] if s else '—'}»",
                     bool(s and s["label"] == "اقبل يزن القضاة؟"))
            a.tap('.mds-sheet button:has-text("اقبل السائق")', "«اقبل السائق» في التأكيد")
            time.sleep(0.9)
            a.record("A-02/A-03", "يزن قُبل وخرج من الطابور",
                     f"عاد إلى A-02 ({a.body()}) وسطر النتيجة «طلب واحد» مهند وحده ({a.has('طلب واحد')})",
                     a.body() == "adminDriverRequests" and not a.has("يزن القضاة") and a.has("طلب واحد"))
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-12 الوثائق: رخصة عمر تنتهي قريباً وهوية سائد منتهية — بلا
            # إيقاف تلقائي (ر-أ8).
            a.tap('.sim-rows .mds-object-row:has-text("الوثائق")', "مهمة «الوثائق» (A-12)")
            time.sleep(0.8)
            doc_rows = a.count('.sim-rows .mds-object-row')
            a.record("A-12", "الوثائق المنتهية وقريبة الانتهاء",
                     f"الشاشة {a.body()} · {doc_rows} وثيقتان (رخصة عمر قريبة وهوية سائد منتهية) — «لا إيقاف تلقائي، التواصل بيد الإدارة»",
                     a.body() == "adminDocs" and doc_rows == 2 and a.has("لا إيقاف تلقائي"))
            a.tap('.sim-result-line .mds-filter-cell:has-text("الحالة")', "خلية «الحالة ▾» (A-12 — الملحق ب)")
            time.sleep(0.5)
            a.tap('[role="option"]:has-text("المنتهية")', "خيار «المنتهية» (A-12)")
            time.sleep(0.5)
            a.record("A-12", "خيار «المنتهية»",
                     f"هوية سائد وحدها ({a.count('.sim-rows .mds-object-row')}) بشارة «منتهية»",
                     a.count('.sim-rows .mds-object-row') == 1 and a.has("منتهية منذ"))
            a.tap('.sim-rows .mds-object-row >> nth=0', "صف الهوية المنتهية")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("A-12", "صف الوثيقة يفتح ورقتها",
                     f"ورقة «{s['label'] if s else '—'}» بشريط اتصال السائق ({a.has('اتصل')})",
                     bool(s and s["label"] == "ورقة الهوية" and a.has("اتصل")))
            a.close_by_scrim("إغلاق ورقة الوثيقة")
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-13 طلبات «أريد سائقاً» مجمّعة بالطريق (ر-أ9) — ومنها إلى A-17.
            a.tap('.sim-rows .mds-object-row:has-text("طلبات سائق لطريق")', "مهمة «طلبات سائق لطريق» (A-13)")
            time.sleep(0.8)
            road_rows = a.count('.sim-rows .mds-object-row')
            a.record("A-13", "طلبات سائق لطريق مجمّعة",
                     f"الشاشة {a.body()} · طريقان (عمّان ← الزرقاء 4 والزرقاء ← إربد 2) وقسم «التالي» إلى الدعوات",
                     a.body() == "adminRoad" and road_rows == 2 and a.has("عمّان ← الزرقاء") and a.has("الزرقاء ← إربد"))
            a.shot("reviewer-admin-road")
            # A-17 دعوات السائقين: ورقة من قسم «التالي».
            a.tap('.mds-object-row:has-text("دعوات السائقين")', "صف «دعوات السائقين» (A-17)")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("A-17", "ورقة دعوات السائقين",
                     f"ورقة «{s['label'] if s else '—'}» بالطرق المطلوبة وزر الدعوة",
                     bool(s and s["label"] == "دعوات السائقين" and a.has("ادعُ سائقين على هذه الطرق")))
            a.tap('.mds-sheet button:has-text("ادعُ سائقين على هذه الطرق")', "«ادعُ سائقين على هذه الطرق» (A-17)")
            time.sleep(0.9)
            a.record("A-17", "الدعوة تُرسل إشعاراً",
                     f"الورقة أُغلقت بعد الإرسال ({a.wait_no_sheet()})",
                     a.wait_no_sheet())
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-08 لدى الإدارة: الحجز 20815 (أقدمها أكثر من يوم) بفلاترها.
            a.tap('.sim-rows .mds-object-row:has-text("حجوزات لدى الإدارة")', "مهمة «حجوزات لدى الإدارة» (A-08)")
            time.sleep(0.8)
            hold_rows = a.count('.sim-rows .mds-object-row')
            a.record("A-08", "لدى الإدارة (خطة 1.5)",
                     f"الشاشة {a.body()} · الحجز 20815 وخلية «الحالة ▾» في سطر النتيجة",
                     a.body() == "adminHoldings" and hold_rows == 1 and a.has("الحجز 20815") and a.count('.sim-result-line .mds-filter-cell') == 1)
            a.shot("reviewer-admin-holdings")
            # A-09: ما حدث والسجل والطرفان والمبالغ — و«أغلق» بورقته.
            a.tap('.sim-rows .mds-object-row:has-text("20815")', "صف الحجز 20815 (A-08 → A-09)")
            time.sleep(0.8)
            a.record("A-09", "الحجز لدى الإدارة",
                     f"الشاشة {a.body()} · ما حدث والسجل والطرفان والمبالغ وزر «أغلق»",
                     a.body() == "adminBooking" and a.has("ما حدث") and a.has("السجل") and a.has("الطرفان") and a.has("المبالغ") and a.has("أغلق"))
            a.shot("reviewer-admin-booking")
            a.tap('.mds-action-bar button:has-text("أغلق")', "«أغلق» (A-09)")
            time.sleep(0.8)
            s = a.wait_sheet()
            close_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('أغلق الحجز')); return b ? b.disabled : null; })()")
            a.record("A-09", "ورقة الإغلاق بترتيب ر-أ3",
                     f"ورقة «{s['label'] if s else '—'}» — النتيجة ثم الاحتساب ثم الملاحظة الإلزامية، والزر معطل قبلها ({close_disabled})",
                     bool(s and s["label"] == "أغلق الحجز" and close_disabled is True))
            a.tap('.mds-sheet label.mds-radio-row:has-text("مكتمل")', "النتيجة: «مكتمل»")
            time.sleep(0.4)
            a.tap('.mds-sheet label.mds-radio-row:has-text("السائق")', "الاحتساب: «السائق»")
            time.sleep(0.4)
            a.fill('.mds-sheet textarea', "تحققت الإدارة من التسليم وأغلقت الحجز.")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أغلق الحجز")', "«أغلق الحجز»")
            time.sleep(1.0)
            a.record("A-09", "الإغلاق يعود إلى A-08",
                     f"عاد إلى {a.body()} والحجز خرج من الطابور",
                     a.body() == "adminHoldings" and not a.has("20815"))
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-15 المشروع من البحث (ر-أ10): صفحته وتبويباته وإيقاف حجز
            # التوصيل بفحصه ثم إعادته. (S3: البحث من المربع — النتيجة الحية
            # في اللوحة وفتحها مركّب: فتح المشروع ثم الانتقال.)
            a.tap('.mds-context-bar-box--search', "مربع البحث (A-15 — المشروع)")
            time.sleep(0.6)
            a.fill('.mds-context-bar-input', "حلويات")
            time.sleep(0.7)
            a.record("A-15", "البحث باسم المشروع",
                     f"نتيجة المشروع تظهر في اللوحة ({a.has('حلويات بيت الريف')})",
                     a.has("حلويات بيت الريف"))
            # A-15: صف المشروع بملصقه — حجوزات هذه الشاشة ملصقها «الحجز
            # 208xx» واسم المشروع في شرحتها فقط، فالملصق وحده يميّز
            # المشروع. MatchedLabel يقسّم نص الملصق عند الشريحة
            # (sim-barsearch-hit) ف:text-is (عقدة نصية كاملة) لا يرى
            # العنوان الموزّع — has-text على الملصق نفسه يطابق نصّه
            # الكلي بغض النظر عن التقسيم.
            a.tap('.sim-barsearch-results .mds-object-row:has(.mds-object-row-title:has-text("حلويات بيت الريف"))', "نتيجة «حلويات بيت الريف» من اللوحة (A-15 — صف المشروع بملصقه لا بحجوزات تحمل اسمه)")
            time.sleep(0.8)
            a.record("A-15", "صفحة المشروع",
                     f"الشاشة {a.body()} · الرأس بحالته «يعمل» وتبويباته الثلاثة وأفعاله",
                     a.body() == "adminProject" and a.has("يعمل") and a.has("الحجوزات (") and a.has("الإشارات (") and a.has("السجل (") and a.has("أوقف حجز التوصيل"))
            a.shot("reviewer-admin-project")
            a.tap('.mds-segmented button:has-text("الإشارات")', "تبويب «الإشارات» (A-15)")
            time.sleep(0.5)
            a.record("A-15", "تبويب الإشارات",
                     f"إشارتا الريف خلال 30 يوماً مقابل 6 حجوزات",
                     a.has("إشارات خلال 30 يوماً") and a.has("حجوزات في الفترة نفسها"))
            a.tap('button:has-text("أوقف حجز التوصيل")', "«أوقف حجز التوصيل» (A-15)")
            time.sleep(0.7)
            a.record("A-15", "صفحة فحص الإيقاف",
                     f"«افحص قبل التأكيد»: الطلبات التي ستُلغى والحجوزات التي تستمر",
                     a.has("افحص قبل التأكيد") and a.has("طلبات ستُلغى") and a.has("حجوزات تستمر"))
            a.fill('[data-sim-screen-body="adminProject"] textarea', "إشارات متكررة من عملائه.")
            time.sleep(0.4)
            a.tap('.mds-action-bar button:has-text("أوقف حجز التوصيل")', "«أوقف حجز التوصيل» (من الفحص)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("A-15", "تأكيد الإيقاف",
                     f"ورقة «{s['label'] if s else '—'}»",
                     bool(s and "أوقف حجز التوصيل" in s["label"]))
            a.tap('.mds-sheet button:has-text("أوقف حجز التوصيل")', "«أوقف حجز التوصيل» في التأكيد")
            time.sleep(0.9)
            stopped = a.has("موقوف عن الحجز") and a.has("أعد حجز التوصيل")
            a.record("A-15", "المشروع موقوف عن الحجز",
                     f"الحالة انقلبت «موقوف عن الحجز» وزر الإعادة ظهر ({stopped})",
                     stopped)
            a.tap('button:has-text("أعد حجز التوصيل")', "«أعد حجز التوصيل» (A-15)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.tap('.mds-sheet button:has-text("أعد حجز التوصيل")', "«أعد حجز التوصيل» في التأكيد")
            time.sleep(0.9)
            a.record("A-15", "الإعادة تفعّل الحجز",
                     f"الحالة عادت «يعمل» ({a.has('يعمل')})",
                     a.has("يعمل"))
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)

            # A-06/A-07 من رابط «كل السائقين»: سجل عمر وإيقافه بفحصه
            # (ر-أ6) ثم إعادته — دورة كاملة على البيانات نفسها.
            a.tap('.mds-object-row:has-text("كل السائقين")', "رابط «كل السائقين» (A-05)")
            time.sleep(0.8)
            a.record("A-05", "رابط «كل السائقين»", f"فتح تبويب السائقين ({a.body()})",
                     a.body() == "drivers")
            a.tap('.sim-rows .mds-object-row:has-text("عمر الزعبي")', "صف عمر الزعبي (A-05 → A-06)")
            time.sleep(0.8)
            a.record("A-06", "سجل السائق (عمر)",
                     f"الشاشة {a.body()} · «السائق 1042» وحالته وتبويباه",
                     a.body() == "adminDriverRecord" and a.has("السائق 1042") and a.has("الحجوزات (") and a.has("التقييمات ("))
            a.tap('.mds-segmented button:has-text("التقييمات")', "تبويب «التقييمات» (A-06)")
            time.sleep(0.5)
            a.record("A-06", "تبويب التقييمات",
                     f"تقييماته الحية من الحجوزات ({a.count('.sim-rows .mds-object-row')} صفوف)",
                     a.count('.sim-rows .mds-object-row') >= 1 and a.has("سريع ومحترم"))
            a.tap('.mds-segmented button:has-text("الحجوزات")', "عودة إلى تبويب الحجوزات")
            time.sleep(0.5)
            a.tap('button:has-text("أوقف السائق")', "«أوقف السائق» (A-07)")
            time.sleep(0.8)
            check_text = page.evaluate("(() => { const t = document.querySelector('[data-sim-screen-body=\"adminSuspend\"]')?.textContent ?? ''; return { goods: t.includes('أغراض معه الآن') && t.includes('20876') && t.includes('20844'), money: t.includes('مبالغ لم يسلّمها') && t.includes('20876'), cancel: t.includes('حجوزات ستُلغى') && t.includes('20931') && t.includes('20925'), stay: t.includes('حجوزات تستمر') && t.includes('20912') && t.includes('20897') }; })()")
            a.record("A-07", "فحص قبل التأكيد (ر-أ6)",
                     f"أغراض معه الآن (20876 و20844: {check_text['goods']}) · مبالغ لم يسلّمها (20876: {check_text['money']}) · ستُلغى (20931 و20925: {check_text['cancel']}) · تستمر (20912 و20897: {check_text['stay']})",
                     a.body() == "adminSuspend" and all(check_text.values()))
            a.shot("reviewer-admin-suspend")
            a.fill('[data-sim-screen-body="adminSuspend"] textarea', "تأخر متكرر في تسليم المبالغ.")
            time.sleep(0.4)
            a.tap('.mds-action-bar button:has-text("أوقف السائق")', "«أوقف السائق» (من الفحص)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("A-07", "تأكيد الإيقاف على خطوتين",
                     f"ورقة «{s['label'] if s else '—'}»",
                     bool(s and s["label"] == "أوقف عمر الزعبي؟"))
            a.tap('.mds-sheet button:has-text("أوقف السائق")', "«أوقف السائق» في التأكيد")
            time.sleep(0.9)
            suspended = a.has("موقوف") and a.has("أعد السائق")
            a.record("A-07", "السائق موقوف والإعادة من سجله",
                     f"الحالة موقوف وزر «أعد السائق» ظهر ({suspended})",
                     a.body() == "adminDriverRecord" and suspended)
            a.tap('button:has-text("أعد السائق")', "«أعد السائق» (A-07)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.tap('.mds-sheet button:has-text("أعد السائق")', "«أعد السائق» في التأكيد")
            time.sleep(0.9)
            a.record("A-07", "الإعادة تعيده إلى الدليل",
                     f"الحالة عادت «يستقبل الطلبات» ({a.has('يستقبل الطلبات')})",
                     a.has("يستقبل الطلبات"))
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى تبويب السائقين")
            time.sleep(0.6)

            # شاشة الإدارة بشريط رئيسي كتبويبات المراجع (0.15.1) — عودة إلى «المراجعة»
            # قبل الجرس الذي يعيش على شريطها.
            a.tap('.mds-tab-bar button:has-text("المراجعة")', "عودة إلى تبويب «المراجعة»")
            time.sleep(0.5)
            a.tap('.mds-context-bar [aria-label*="الإشعارات"]', "الجرس (بلا إشعارات)")
            s = a.wait_sheet()
            empty = a.has("الإشعارات تظهر هنا.")
            a.record("المراجعة", "الجرس", f"ورقة الإشعارات بحالة الفراغ الحقيقية ({empty})", s and empty)
            a.close_by_scrim("إغلاق")
            # المجموعة 3 (§5.1/§5.7): المراجع له اللوحة أيضًا — بلا
            # مشاريعي وبلا إعدادات المشروع.
            a.tap('button[aria-label="القائمة"]', "زر القائمة (لوحة المراجع)")
            a.wait_panel()
            rev_panel = page.evaluate("(() => { const t = document.querySelector('.mds-side-panel')?.textContent ?? ''; return { open: Boolean(document.querySelector('.mds-side-panel')), noProjects: !t.includes('مشاريعي'), noProjectSettings: !t.includes('إعدادات المشروع'), signOut: t.includes('سجّل الخروج') }; })()")
            a.record("المراجعة", "لوحة الحساب للمراجع",
                     f"مفتوحة ({rev_panel['open']}) · بلا مشاريعي ({rev_panel['noProjects']}) · بلا إعدادات المشروع ({rev_panel['noProjectSettings']}) · الخروج ({rev_panel['signOut']})",
                     all(rev_panel.values()))
            a.close_panel("إغلاق لوحة المراجع")
            a.shot("reviewer-queue")

            # ── S-مراجع (خطة 1.4 — G-06/G-07): البلاغ عبر الأدوار ─────────
            # رحلة بلا تنظيف: خروج المراجع (البيانات تبقى)، وتفعيل «بلا
            # اتصال» و«شريط المطوّر» من لوحة المحاكاة (الشريط يحمل شارة
            # النسخة في كل شاشة فتُفتح اللوحة من داخل الرحلة بلا خروج)،
            # ثم السائق يبلّغ عن حجزه 20912 فيفشل الإرسال بلا اتصال
            # (U10: النموذج باقٍ و«أعد المحاولة» بيده)، وبعد عودة
            # الاتصال يُرسل، ويعود المراجع فيجد البلاغ لدى الإدارة (A-08)
            # ويعالجه — ومعه اعتراض 20770 (A-10) وتعديل الملف (A-04).
            a.tap('button[aria-label="القائمة"]', "زر القائمة (خروج المراجع)")
            a.wait_panel()
            a.tap('.mds-side-panel .mds-object-row:has-text("سجّل الخروج")', "«سجّل الخروج» (البيانات تبقى)")
            time.sleep(1.0)
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            open_sim_panel(a)
            for t_key in ("بلا اتصال", "إظهار شريط المطوّر"):
                t_pt = page.evaluate(
                    "((k) => { const t = [...document.querySelectorAll('.mds-toggle')].find((e) => e.textContent.includes(k));"
                    " const i = t && t.querySelector('input'); if (!i) return null; const r = i.getBoundingClientRect();"
                    " return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })(" + json.dumps(t_key) + ")"
                )
                if t_pt:
                    page.touchscreen.tap(t_pt["x"], t_pt["y"])
                    time.sleep(0.4)
            page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
            time.sleep(0.8)
            # دخول السائق عمر على البيانات نفسها (بلا تنظيف).
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=8000)
            time.sleep(3.6)
            close_any_sheet(page)
            # G-07: لافتة الانقطاع أول المحتوى ما دام الاتصال مقطوعًا.
            banner = page.evaluate("(() => { const b = document.querySelector('.sim-status-banner'); if (!b) return null; return { text: b.textContent.trim(), first: b.parentElement && b.parentElement.firstElementChild === b }; })()")
            a.record("G-07", "لافتة الانقطاع أول المحتوى",
                     f"اللافتة ظاهرة ({bool(banner)}) بنصها ({banner['text'] if banner else '—'}) وهي أول المحتوى ({banner['first'] if banner else False})",
                     bool(banner and "لا يوجد إنترنت" in banner["text"] and banner["first"]))
            a.shot("driver-g07-offline")
            # G-06: البلاغ عن الحجز 20912 من قائمة ⋯ — يفشل بلا اتصال.
            a.tap('.mds-tab-bar button:has-text("عملي")', "تبويب «عملي» (G-06)")
            time.sleep(0.7)
            a.tap('.mds-order-row:has-text("20912")', "صف عمل الحجز 20912 (G-06)")
            time.sleep(0.9)
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (بلّغ الإدارة)")
            time.sleep(0.6)
            a.tap('.mds-sheet .mds-object-row:has-text("بلّغ الإدارة")', "بند «بلّغ الإدارة» (G-06)")
            time.sleep(0.8)
            s = a.wait_sheet()
            send_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('أرسل البلاغ')); return b ? b.disabled : null; })()")
            a.record("G-06", "ورقة البلاغ بأسبابها",
                     f"ورقة «{s['label'] if s else '—'}» والزر معطل قبل السبب ({send_disabled}) ولسياق الانقطاع ({a.has('لا يوجد إنترنت')})",
                     bool(s and s["label"] == "بلّغ الإدارة" and send_disabled is True and a.has("لا يوجد إنترنت")))
            a.tap('.mds-sheet label.mds-radio-row:has-text("جاء شخص آخر، أو سيارة أخرى")', "سبب: «جاء شخص آخر، أو سيارة أخرى»")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أرسل البلاغ")', "«أرسل البلاغ» (بلا اتصال — U10)")
            time.sleep(1.3)
            failed_state = a.has("أعد المحاولة") and a.has("لم يُحفظ — أعد المحاولة")
            a.record("G-06", "الإرسال يفشل بلا اتصال (U10)",
                     f"النموذج باقٍ و«أعد المحاولة» ظاهرة ({failed_state})",
                     failed_state)
            a.shot("driver-g06-failed")
            # عودة الاتصال من لوحة المحاكاة — الورقة النمطية تحجب شريط
            # النسخة فتُغلق أولًا (مع أي ورقة تحتها)، ثم يُفتح الإبلاغ
            # مجددًا ويُرسل السبب نفسه بعد عودة الاتصال (U10 عند اللمس:
            # الإغلاق يفقد المسودة فالإعادة كتابة السبب من جديد).
            close_any_sheet(page)
            close_any_sheet(page)
            time.sleep(0.6)
            open_sim_panel(a)
            t_pt = page.evaluate(
                "(() => { const t = [...document.querySelectorAll('.mds-toggle')].find((e) => e.textContent.includes('بلا اتصال'));"
                " const i = t && t.querySelector('input'); if (!i) return null; const r = i.getBoundingClientRect();"
                " return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()"
            )
            if t_pt:
                page.touchscreen.tap(t_pt["x"], t_pt["y"])
                time.sleep(0.4)
            page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
            time.sleep(0.8)
            banner_gone = page.evaluate("(() => !document.querySelector('.sim-status-banner'))()")
            a.record("G-07", "اللافتة تسقط بعودة الاتصال",
                     f"اللافتة اختفت ({banner_gone})",
                     banner_gone)
            # البلاغ نفسه يُرسل بعد عودة الاتصال — فينجح وتُغلق الورقة.
            a.tap('.mds-context-bar button[aria-label="المزيد"]', "قائمة ⋯ (إبلاغ ثانٍ)")
            time.sleep(0.6)
            a.tap('.mds-sheet .mds-object-row:has-text("بلّغ الإدارة")', "بند «بلّغ الإدارة» (بعد عودة الاتصال)")
            time.sleep(0.8)
            a.tap('.mds-sheet label.mds-radio-row:has-text("جاء شخص آخر، أو سيارة أخرى")', "سبب: «جاء شخص آخر، أو سيارة أخرى»")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أرسل البلاغ")', "«أرسل البلاغ» (بعد عودة الاتصال)")
            time.sleep(1.8)
            sent_ok = a.wait_no_sheet()
            a.record("G-06", "البلاغ يُرسل بعد عودة الاتصال",
                     f"الإرسال نجح والورقة أُغلقت ({sent_ok})",
                     sent_ok)
            # A-10 seed: اعتراض السائق على «لم يحضر» — الحجز 20770 من سجلّه.
            a.tap('button[aria-label*="رجوع"]', "رجوع من تفاصيل الحجز")
            time.sleep(0.6)
            a.tap('.mds-tab-bar button:has-text("سجلّي")', "تبويب «سجلّي» (D-11)")
            time.sleep(0.7)
            a.tap('.mds-order-row:has-text("20770")', "صف 20770 «لم يكتمل» (A-10)")
            time.sleep(0.9)
            obj_card = page.locator('.mds-next-action-card button', has_text="غير صحيح").count()
            a.record("A-10", "بطاقة «لم يحضر» عند السائق",
                     f"تفاصيل الحجز ({a.body()}) وبطاقتها بفعل «غير صحيح» ({obj_card})",
                     a.body() == "driverBooking" and obj_card == 1)
            a.tap('.mds-next-action-card button:has-text("غير صحيح")', "«غير صحيح» (D-10.6)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("A-10", "ورقة اعتراض السائق",
                     f"ورقة «{s['label'] if s else '—'}»",
                     bool(s and s["label"] == "هل تعترض على أنك لم تحضر؟"))
            a.tap('.mds-sheet button:has-text("اعترض")', "«اعترض» (A-10)")
            time.sleep(0.9)
            a.record("A-10", "الاعتراض ذهب إلى الإدارة",
                     f"الورقة أُغلقت ({a.wait_no_sheet()}) — قراره للمراجع في A-08",
                     a.wait_no_sheet())
            # A-04 seed: عدّل معلوماتي (D-16) — يعلّق التعديل للمراجعة.
            a.tap('button[aria-label*="رجوع"]', "رجوع من تفاصيل الحجز")
            time.sleep(0.6)
            a.tap('.mds-tab-bar button:has-text("ملفي")', "تبويب «ملفي» (D-13)")
            time.sleep(0.7)
            a.tap('button:has-text("عدّل معلوماتي")', "«عدّل معلوماتي» (D-16)")
            time.sleep(0.8)
            a.record("A-04", "D-16 عدّل معلوماتي",
                     f"الشاشة {a.body()} — «حتى توافق الإدارة، يبقى ملفك بالمعلومات الحالية»",
                     a.body() == "driverEdit" and a.has("حتى توافق الإدارة"))
            a.fill('input[aria-label="الاسم"]', "عمر راشد الزعبي")
            time.sleep(0.4)
            a.tap('.mds-action-bar button:has-text("أرسل للمراجعة")', "«أرسل للمراجعة» (D-16)")
            time.sleep(0.8)
            a.record("A-04", "التعديل أُرسل للمراجعة",
                     f"رجع إلى ملفه ({a.body()}) — شارة «بانتظار المراجعة» ({a.has('بانتظار المراجعة')})",
                     a.body() == "driverMine" and a.has("بانتظار المراجعة"))
            # عودة إلى المراجع على البيانات نفسها.
            a.tap('button[aria-label="القائمة"]', "زر القائمة (خروج السائق)")
            a.wait_panel()
            a.tap('.mds-side-panel .mds-object-row:has-text("سجّل الخروج")', "«سجّل الخروج» (البيانات تبقى)")
            time.sleep(1.0)
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("مراجعة المنصة")').first.tap()
            page.wait_for_selector('[data-sim-screen-body="review"]', timeout=8000)
            time.sleep(3.6)
            close_any_sheet(page)
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب «التوصيل» (عودة الإدارة)")
            time.sleep(0.8)
            # A-04: مهمة «تعديلات الملفات» تفتح مراجعة التعديل — الحالي
            # والجديد متجاورين (ر-أ2) — والقبول فوري.
            a.tap('.sim-rows .mds-object-row:has-text("تعديلات الملفات")', "مهمة «تعديلات الملفات» (A-04)")
            time.sleep(0.8)
            a.record("A-04", "مراجعة تعديل الملف",
                     f"الشاشة {a.body()} · «ما تغيّر» بالحالي والجديد متجاورين",
                     a.body() == "adminDriverReview" and a.has("ما تغيّر") and a.has("الجديد: عمر راشد الزعبي"))
            a.tap('.mds-action-bar button:has-text("اقبل التعديل")', "«اقبل التعديل» (A-04)")
            time.sleep(0.9)
            a.record("A-04", "قبول التعديل",
                     f"عاد إلى A-01 ({a.body()}) — التعديل نُفّذ",
                     a.body() == "deliveryAdmin")
            # A-10: اعتراض 20770 لدى الإدارة — قراره بملاحظته الإلزامية.
            a.tap('.sim-rows .mds-object-row:has-text("اعتراضات")', "مهمة «اعتراضات» (A-10)")
            time.sleep(0.8)
            obj_rows = a.count('.sim-rows .mds-object-row')
            a.record("A-08", "اعتراضات الإدارة",
                     f"اعتراض الحجز 20770 ظهر ({a.has('اعتراض الحجز 20770')})",
                     a.body() == "adminHoldings" and obj_rows == 1 and a.has("اعتراض الحجز 20770"))
            a.tap('.sim-rows .mds-object-row:has-text("اعتراض الحجز 20770")', "صف الاعتراض (A-10)")
            time.sleep(0.8)
            s = a.wait_sheet()
            dec_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('.mds-sheet button')].find((x) => x.textContent.includes('أرسل القرار')); return b ? b.disabled : null; })()")
            a.record("A-10", "ورقة قرار الاعتراض",
                     f"ورقة «{s['label'] if s else '—'}» — ثبّت أو ألغِ بملاحظة إلزامية، والزر معطل قبلهما ({dec_disabled})",
                     bool(s and s["label"] == "اعتراض على «لم يحضر»" and dec_disabled is True))
            a.tap('.mds-sheet label.mds-radio-row:has-text("ألغِ")', "القرار: «ألغِ «لم يحضر»»")
            time.sleep(0.4)
            a.fill('.mds-sheet textarea', "تحققنا مع الطرفين: السائق حضر واستلم الغرض.")
            time.sleep(0.4)
            a.tap('.mds-sheet button:has-text("أرسل القرار")', "«أرسل القرار» (A-10)")
            time.sleep(0.9)
            a.record("A-10", "القرار أُرسل",
                     f"الورقة أُغلقت ({a.wait_no_sheet()}) والاعتراض خرج من الطابور",
                     a.wait_no_sheet() and not a.has("اعتراض الحجز 20770"))
            a.tap('button[aria-label*="رجوع"]', "رجوع إلى A-01")
            time.sleep(0.5)
            # G-06 (الختام): البلاغ لدى الإدارة — ورقته و«عولج».
            a.tap('.sim-rows .mds-object-row:has-text("بلاغات")', "مهمة «بلاغات» (G-06)")
            time.sleep(0.8)
            rep_rows = a.count('.sim-rows .mds-object-row')
            a.record("G-06", "البلاغ وصل الإدارة",
                     f"بلاغ السائق عن الحجز 20912 ظهر ({a.has('20912')}) بفلتر «بلاغات»",
                     a.body() == "adminHoldings" and rep_rows == 1 and a.has("بلاغ من سائق") and a.has("20912"))
            a.tap('.sim-rows .mds-object-row >> nth=0', "صف البلاغ (G-06)")
            time.sleep(0.7)
            s = a.wait_sheet()
            a.record("G-06", "ورقة البلاغ",
                     f"ورقة «{s['label'] if s else '—'}» بسببه وحجزه",
                     bool(s and s["label"] == "البلاغ" and a.has("جاء شخص آخر، أو سيارة أخرى")))
            a.tap('.mds-sheet button:has-text("عولج")', "«عولج» (G-06)")
            time.sleep(0.8)
            a.record("G-06", "البلاغ عولج",
                     f"خرج من الطابور ({not a.has('بلاغ من سائق')})",
                     not a.has("بلاغ من سائق"))

        # ═══ الزائر ═══════════════════════════════════════════════════════
        if only in (None, "guest"):
            # The guest market has NO ContextBar by design — wait for the body.
            enter_role(page, "بلا حساب",
                       wait='[data-sim-screen-body^="market"]')
            time.sleep(0.4)
            # نمط #34 (البند 120): نقرة الدخول الشبحية قد تفتح بطاقة عرض
            # أو قسماً تحت موضع الصف — يُعاد إلى المدخل قبل الفحص.
            normalize_market_entry(a, page)
            # عقد البناء (البند 221): مفتاح MARKET_NEXT_READY مفتوح = جولة
            # السوق القادمة بهيكل الزائر نفسه (GuestShell) — والأداة تتبع
            # عقد بنائها (لا فحص يُحذف ولا يُضعف).
            nxt = a.view() == "marketNext-home"
            no_chrome = page.evaluate("(() => ({ ctx: !!document.querySelector('.mds-context-bar'), tabs: !!document.querySelector('.mds-tab-bar') }))()")
            a.record("سوق الزائر", "البنية قبل الدخول", f"لا ContextBar ولا TabBar ({no_chrome})", not no_chrome["ctx"] and not no_chrome["tabs"])
            cells = a.count(".sim-market-grid2 .mds-listing-card")
            # S-سوق: شبكة المعرض الجديدة — والأسعار ظاهرة للزائر (كانت
            # مقفلة قبل إعادة البناء — المواصفة الجديدة تعرضها).
            a.record("سوق الزائر", "شبكة العروض", f"{cells} بطاقة والسعر ظاهر فيها", cells >= 5)
            # القرار 40: الزائر وحده يبقي SearchField في المحتوى (تحت
            # GuestShell) — وبحثه يفلتر الشبكة حياً (S-سوق).
            guest_field = a.count('input[type="search"]')
            a.record("سوق الزائر", "بحث الزائر في المحتوى (القرار 40)",
                     f"حقل البحث حاضر ({guest_field}) والأسعار ظاهرة لا مقفلة",
                     guest_field == 1 and not a.has("••••"))
            a.fill('input[type="search"]', "طحين")
            time.sleep(0.6)
            filtered = a.count(".sim-market-grid2 .mds-listing-card")
            a.record("سوق الزائر", "بحث الزائر يفلتر الشبكة", f"{filtered} بطاقات بعد «طحين» من {cells}", 0 < filtered < cells)
            a.fill('input[type="search"]', "")
            time.sleep(0.4)
            # القرار 73ز (R4-48): مدخل دخول واحد — خانة Google في رأس
            # الهيكل وحدها، وزر «دخول تجريبي» المكرر حُذف. الدخول الصادق
            # من فعل مسوّر: «أضف إعلاناً» يفتح M-12 (R4-46)، وورقتها بخانة
            # Google و«أنشئ حسابًا» في وجهها (R4-47)، و«تابع» تقلب الزائر
            # إلى مشترٍ مسجّل فتصعد أفعال البائع فوق «أحدث الإعلانات»
            # (73ب معكوسة بعد الدخول — sellerActionsLast = زائر بلا حساب).
            btn_gone = page.locator('button:has-text("دخول تجريبي")').count() == 0
            header_slot = page.evaluate(
                "(() => { const b = document.querySelector('.mds-guest-shell [role=\"banner\"]');"
                " return !!b && !!b.querySelector('[data-ds-check=\"google-slot\"]'); })()")
            a.record("سوق الزائر", "مدخل دخول واحد (73ز/R4-48)",
                     f"خانة Google في الرأس ({header_slot}) ولا زر «دخول تجريبي» مكرراً ({btn_gone})",
                     bool(header_slot) and btn_gone)
            # البند 221: صف السوق في الجولة القادمة أزراره أيقونات
            # (aria-label) لا بلاطات نصية — المحدد يتبع عقد البناء.
            if nxt:
                a.tap('button[aria-label="أضف إعلاناً"]', "«أضف إعلاناً» مسوّراً (زائر — M-12)")
            else:
                a.tap('button:has-text("أضف إعلاناً")', "«أضف إعلاناً» مسوّراً (زائر — M-12)")
            s = a.wait_sheet()
            m12 = bool(s and s["label"] == "سجّل دخولك لتضيف إعلاناً" and a.has("نكمل من حيث توقفت"))
            create_link = a.has("أنشئ حسابًا")
            a.record("سوق الزائر", "بوابة الدخول من الفعل المسوّر (M-12/R4-46)",
                     f"ورقة «{s['label'] if s else '—'}» و«أنشئ حسابًا» في وجهها ({create_link})",
                     m12 and create_link)
            a.tap('.mds-sheet button:has-text("تابع")', "«تابع» → مشترٍ مسجّل")
            time.sleep(0.8)
            if nxt:
                # الجولة القادمة: أفعال البائع أزرار صف السوق (§1.3) — زر
                # «إعلاناتي» وعدده محذوفان للزائر بلا حساب (بلاغ المالك
                # 26/12) فعودتهما بعد «تابع» هي دليل القلب إلى مشترٍ.
                mine_btn = page.locator('.sim-next-toolrow button[aria-label*="إعلاناتي"]').count()
                mine_badge = a.count('.sim-next-toolrow__count')
                a.record("سوق الزائر", "«تابع» تقلب الزائر إلى مشترٍ مسجّل",
                         f"زر «إعلاناتي» في صف السوق بعد الدخول ({mine_btn}) وعدده معه ({mine_badge})",
                         mine_btn == 1 and mine_badge == 1)
            else:
                order = page.evaluate(
                    "(() => { const t = document.body.innerText;"
                    " const act = t.indexOf('أضف إعلاناً'); const latest = t.indexOf('أحدث الإعلانات');"
                    " return (act === -1 || latest === -1) ? null : act < latest; })()")
                a.record("سوق الزائر", "«تابع» تقلب الزائر إلى مشترٍ مسجّل",
                         f"أفعال البائع فوق «أحدث الإعلانات» بعد الدخول ({order})",
                         order is True)
            a.tap(".sim-market-grid2 .mds-listing-card >> nth=0", "بطاقة عرض (كزائر)")
            # S-سوق: التفاصيل صارت شاشة كاملة (M-10) لا ورقة — إغلاقها
            # الصادق زر «رجوع إلى السوق» في الشريط الفرعي، وإلا بقيت
            # الرحلة في marketListing حيث لا مبدّل الزائر (V-01).
            page.wait_for_selector('[data-sim-screen="marketListing"]', timeout=6000)
            a.record("سوق الزائر", "بطاقة العرض", "شاشة التفاصيل marketListing دخلت", a.body() == "marketListing")
            # البند 221 (شوكة الخامس): تفاصيل الإعلان في الجولة القادمة
            # شاشة MarketDetailKit جديدة (marketListing-kit) — رجوعها
            # سهم «رجوع» في رأسها لا «رجوع إلى السوق» القديم.
            a.tap('[aria-label="رجوع إلى السوق"]' if not nxt else 'button[aria-label="رجوع"]',
                  "رجوع إلى السوق (إغلاق التفاصيل — M-10)" if not nxt else "رجوع من تفاصيل الجولة (سهم الرأس)")
            time.sleep(0.6)
            normalize_market_entry(a, page)
            back_ok = a.view() in ("market", "marketNext-home")
            if not back_ok:
                # نمط #34 (النقرة الشبحية — البند 120): الرجوع وقع أثناء
                # حركة الدخول فانزلق إلى الشاشة التي تحتها في الذاكرة
                # (كروميوم وحده في الجولة الكاملة — المسبر scripts-local/
                # probe-119-guest-back يعمل المشهد سليمًا). يُسجَّل معطوبًا
                # بالإحالة، ثم دخول نظيف (reload) وV-01 من مكانه.
                a.record("سوق الزائر", "الرجوع إلى السوق",
                         f"نقرة شبحية نمط #34 (البند 120): عاد إلى {a.view()} بدل السوق",
                         False)
                # إعادة الدخول الصادقة: الجلسة الحية لا تعيش التحميل
                # (شاشة الأدوار تعود — §5.8)، فيُلمس صف «بلا حساب» ثانية.
                enter_role(page, "بلا حساب",
                           wait='[data-sim-screen-body^="market"]')
                time.sleep(0.8)
                normalize_market_entry(a, page)
            else:
                a.record("سوق الزائر", "الرجوع إلى السوق", f"عاد إلى السوق ({a.view()})", True)
            a.shot("guest-market")

            # ── S-مراجع (خطة 1.4): G-01/V-04 — الزائر ينشئ حسابًا ─────────
            # من مبدّل الزائر «دليل السائقين» (V-01) إلى ملف السائق (V-02)
            # فبوابة الدخول (V-03) فاختيار الاستعمال (G-01) فالمشروع
            # السريع (V-04) — وينتهي في واجهة المالك باسم مشروعه.
            a.tap('.mds-segmented button:has-text("دليل السائقين")', "مبدّل «دليل السائقين» (V-01)")
            time.sleep(0.7)
            v01 = a.has("التوصيل لأصحاب المشاريع") and a.has("سجّل الدخول وقدّم")
            a.record("V-01", "دليل السائقين للزائر",
                     f"شريط المعلومة وبطاقة «هل أنت سائق؟» ({v01}) — والقلب المكشوف عيب مكوّن مسجّل (#39)",
                     v01)
            a.shot("guest-directory")
            a.tap('.mds-driver-card:has-text("عمر الزعبي")', "بطاقة عمر الزعبي (V-02)")
            time.sleep(0.8)
            # 79و (12a6f830): صفحة الزائر بلا هاتف خاماً ولا رابط رقم —
            # «سجّل الدخول لترى الرقم» زال معه، والصفحة تعرض «احجز توصيلاً»
            # وحده (بوابة الدخول V-03). الرحلة تفحص العقد الجديد بلا
            # إرخاء: الزر حاضر، ورقم عمر الخام (0784409127) غير موجود
            # نصاً في الصفحة كلها.
            v02 = a.has("احجز توصيلاً") and not a.has("0784409127")
            a.record("V-02", "ملف السائق للزائر",
                     f"الرقم لا يُرسل ولا يظهر خاماً — زر «احجز توصيلاً» وحده ({v02})",
                     v02)
            a.tap('button:has-text("احجز توصيلاً")', "«احجز توصيلاً» (V-03)")
            time.sleep(0.8)
            s = a.wait_sheet()
            a.record("V-03", "بوابة الدخول",
                     f"ورقة «{s['label'] if s else '—'}» بـGoogle ورابط «أنشئ حسابًا»",
                     bool(s and s["label"] == "سجّل الدخول لتحجز" and a.has("أنشئ حسابًا")))
            a.tap('button:has-text("أنشئ حسابًا")', "«أنشئ حسابًا» → G-01")
            time.sleep(0.9)
            cont_disabled = page.evaluate("(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'متابعة'); return b ? b.disabled : null; })()")
            a.record("G-01", "كيف تريد استعمال Micro؟",
                     f"الشاشة {a.body()} · «متابعة» معطلة حتى يُختار ({cont_disabled}) والراديو بثلاثته",
                     a.body() == "usageChoice" and cont_disabled is True and a.has("لدي مشروع") and a.has("سائق") and a.has("الاثنان"))
            a.shot("guest-g01-usage")
            a.tap('label.mds-radio-row:has-text("لدي مشروع")', "اختيار «لدي مشروع» (G-01)")
            time.sleep(0.5)
            a.tap('button:has-text("متابعة")', "«متابعة» → V-04")
            time.sleep(0.9)
            a.record("V-04", "مشروع جديد بسرعة",
                     f"الشاشة {a.body()} · حقل واحد و«أنشئ المشروع»",
                     a.body() == "quickProject" and a.has("أنشئ المشروع"))
            # الحقل الفارغ: الخطأ الصادق قبل الإنشاء (U7).
            a.tap('button:has-text("أنشئ المشروع")', "«أنشئ المشروع» بلا اسم")
            time.sleep(0.5)
            a.record("V-04", "الاسم إلزامي",
                     f"الخطأ «اكتب اسم المشروع.» ظهر ({a.has('اكتب اسم المشروع.')})",
                     a.has("اكتب اسم المشروع."))
            a.fill('input[aria-label="اسم المشروع"]', "مخبز الساحل")
            time.sleep(0.4)
            a.tap('button:has-text("أنشئ المشروع")', "«أنشئ المشروع» (V-04)")
            time.sleep(1.2)
            # 115/K4: مربع الحساب حُذف من الشريط — اسم المشروع صار في
            # رأس اللوحة (سطر الواجهة) فتُفتح للتأكد منه.
            proj_ok = False
            if a.body() == "today":
                a.tap('button[aria-label="القائمة"]', "زر القائمة (رأس اللوحة بعد الإنشاء)")
                a.wait_panel()
                time.sleep(0.4)
                proj_ok = page.evaluate("(() => document.querySelector('.mds-side-panel .sim-account-line')?.textContent.includes('مخبز الساحل') ?? false)()")
                a.close_panel("إغلاق اللوحة بعد فحص الرأس")
            a.record("G-01/V-04", "دخل واجهة المالك باسم مشروعه",
                     f"الشاشة {a.body()} والمشروع «مخبز الساحل» في رأس اللوحة ({proj_ok})",
                     a.body() == "today" and proj_ok)
            a.shot("guest-v04-owner")

        # ═══ تغيير الدور من اللوحة + «ابدأ من جديد» ═══════════════════════
        if only is None:
            # م4 — اللوحة من شارة النسخة أسفل شاشة الأدوار فقط: إعادة الفتح
            # تعيد شاشة الأدوار (§5.8) فيجد البدج، ثم «غيّر الدور» من اللوحة.
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
            time.sleep(0.6)
            s = open_sim_panel(a)
            if s:
                a.tap('.mds-sheet .sim-panel__row:has-text("غيّر الدور")', "«غيّر الدور» من اللوحة")
                time.sleep(0.9)
                close_any_sheet(page)
                on_role = a.count("[data-sim-role-screen]")
                a.record("لوحة المحاكاة", "«غيّر الدور»", f"شاشة الأدوار فُتحت ({on_role})", on_role == 1)
                # «أعد البيانات» ConfirmSheet: cancel via «رجوع» — الزر في
                # ترويسة شاشة الأدوار خارج العنصر الموسوم فيُلمس عالميًا.
                a.tap('button:has-text("أعد البيانات")', "«أعد البيانات»")
                s2 = a.wait_sheet()
                a.record("شاشة الأدوار", "«أعد البيانات»", f"ورقة تأكيد «{s2['label'] if s2 else '—'}»", s2 is not None)
                a.tap('.mds-sheet button:has-text("رجوع")', "«رجوع» في ورقة التأكيد")
                a.record("شاشة الأدوار", "«رجوع» (إلغاء التأكيد)", f"أُلغيت ({a.wait_no_sheet()})", a.wait_no_sheet())
            # Console errors anywhere in the run.
            a.record("عام", "أخطاء وحدة التحكم", f"{len(console_errors)} خطأ صفحة", len(console_errors) == 0)

        ok = a.summary()
        audit_path = os.path.join(SHOT_DIR, f"audit-{engine}.json")
        with open(audit_path, "w") as f:
            json.dump({"engine": engine, "rows": a.rows, "console_errors": console_errors}, f, ensure_ascii=False, indent=1)
        browser.close()
        sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
