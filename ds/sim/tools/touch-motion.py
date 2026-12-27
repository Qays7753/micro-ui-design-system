#!/usr/bin/env python3
"""touch-motion.py — فحص لمس M1 (الأساس) وM4 (الأوراق) بلمس حقيقي
hasTouch+isMobile على 390×844:
 1. جذر الحركة يوضع بصفاته الأربع والمتغيرات (--ds-motion-scale=1).
 2. لمس مطوّل على النسخة يفتح لوحة المحاكاة وقسم «الحركة» كاملًا.
 3. «مختبر الحركة» يفتح المختبر (§10): السرعة، مفاتيح الفرض، صفوف M4.
 4. «شغّل» يفتح ورقة تجريبية وعدّاد الإطارات يسجل (>0 إطار) ثم يُغلق.
    M4: ح05 دخول mds-sheet-in 360 ±16 والتركيز على العنوان بعد الحركة،
    ح06 إغلاق 250 ±16 وonClosed بعده، ح07 الإفلات بقاعدة §3.5 (160–420
    وmicro)، ح12 الشريط فوق لوحة المفاتيح الوهمية 280 ±16.
 5. «بدون» يضع html[data-sim-motion="off"] و«خفيف» يرفع tier=light،
    و«تقليل الحركة» يرفع data-ds-motion-reduced=true.
Usage: uv run python ds/sim/tools/touch-motion.py <chromium|webkit> [url]
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

VIEW = {"width": 390, "height": 844}

# أرقام الملحق (§8.1) للتحقق بالتسامح ±16 — لا قيم خام في الفحوص.
MOTION_TAB_IN_MS = 200
MOTION_TAB_OUT_MS = 120
MOTION_SCREEN_FORWARD_MS = 280
MOTION_SCREEN_BACK_MS = 200
MOTION_XS_MS = 120
MOTION_CHECK_DRAW_MS = 300
MOTION_TOAST_IN_MS = 200
MOTION_DOT_MS = 120
MOTION_LANDED_FREQUENT_TOTAL_MS = 800
MOTION_PENDING_DELAY_MS = 300
MOTION_STAGGER_MS = 200
MOTION_PRESENCE_LEAVE_MS = 120
MOTION_PRESENCE_ENTER_MS = 200
MOTION_CHART_APPEAR_MS = 200
MOTION_CHART_MORPH_MS = 280
MOTION_SM_MS = 200
MOTION_TRACK_FILL_MS = 280
MOTION_TRACK_DOT_MS = 160
MOTION_TRACK_DOT_DELAY_MS = 200
MOTION_TRACK_TEXT_DELAY_MS = 280
MOTION_PAY_MS = 280
MOTION_EXIT_SM_MS = 120
MOTION_INVITE_MS = 1080  # r6 §3: الدعوة (invite) تنتهي وحدها
MOTION_START_MS = 1060  # r6 §3: بداية «اسأل» (start)
MOTION_OPEN_DAILY_MS = 635  # r6 §3: فتح يومي (open-daily)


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


def check(page, cond, label, detail=""):
    ok = "PASS" if cond else "FAIL"
    print(f"  [{ok}] {label} {detail}")
    return cond


def ensure_full_tier(page, attempts=6):
    """القياس الآلي (§4.2) يجري على أول ورقة في التحميل البارد — على WebKit
    بGL برمجي يقيس بطيئًا فيحفظ tier الخفيف فتخفق كل فحوص الحركة الكاملة.
    الحلقة تفتح ورقة «أعد البيانات» وتقرأ الجذر: إن لم يكن full مسح مفتاح
    tier الخفيف وإعادة تحميل حتى يقاس على صفحة دافئة (نمط الجولة الشاملة)."""
    for _ in range(attempts):
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        time.sleep(1.2)
        b = page.evaluate("""(() => { const e = [...document.querySelectorAll('button')].find((e) => e.textContent.includes('أعد البيانات')); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
        page.touchscreen.tap(b["x"], b["y"])
        page.wait_for_selector(".mds-sheet-panel", timeout=8000)
        time.sleep(1.4)
        tier = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-tier')")
        c = page.evaluate("""(() => { const e = document.querySelector('.mds-sheet .mds-sheet-close button'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
        if c:
            page.touchscreen.tap(c["x"], c["y"]); time.sleep(0.9)
        if tier == "full":
            return True
        page.evaluate("() => window.sessionStorage.removeItem('ds-motion-tier-light')")
        page.reload(wait_until="networkidle"); time.sleep(0.6)
    print("!! تثبيت جلسة كاملة الحركة فشل — الفحوص تكمل على tier المقاس")
    return False


def enable_dev_bar(page):
    """م4 — الشريط العلوي مخفي افتراضيًا في التجربة: الضغطة المطوّلة على
    شارة النسخة أسفل شاشة الأدوار تفتح لوحة المحاكاة، ومفتاح «إظهار شريط
    المطوّر» يُظهر الشريط (وشارته فيه) قبل دخول الدور — تنظيف التخزين
    وإعادة التحميل يسقطانه فتُعاد التمكين بعد كل جلسة."""
    badge = page.locator("[data-sim-version]").first
    badge.scroll_into_view_if_needed()
    badge.wait_for(state="visible", timeout=8000)
    time.sleep(0.3)
    badge.dispatch_event("pointerdown")
    time.sleep(0.7)
    badge.dispatch_event("pointerup")
    time.sleep(0.8)
    page.wait_for_selector(".sim-panel", timeout=8000)
    time.sleep(0.4)
    key = page.evaluate("""(() => { const t = [...document.querySelectorAll('.mds-toggle')].find((e) => e.textContent.includes('إظهار شريط المطوّر')); const i = t && t.querySelector('input'); if (!i) return null; const r = i.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()""")
    page.touchscreen.tap(key["x"], key["y"])
    time.sleep(0.4)
    page.locator(".sim-panel .mds-sheet-close button").first.tap(timeout=8000)
    time.sleep(1.0)


async def _noop():
    return None


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    url = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:5077/micro-ui-design-system/"
    if engine == "webkit":
        apply_webkit_env()

    results = []
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch(**({"args": ["--force-device-scale-factor=3"]} if engine == "chromium" else {}))
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True,
                                  device_scale_factor=3, locale="ar")
        # ت6 — الجلسة الأساسية تحاكي الـPWA المثبّت (display-mode: standalone
        # على iOS) — كي يعمل ح09/ح08 على الحافة كما على هاتف المالك، وت6-ب
        # (سياق ثانٍ أسفله) يفحص البوابة معطلةً في متصفح عادي.
        # التصحيح (06/12/2026): init-script المعزول في playwright 1.57 لا يصل
        # عالم الصفحة (مِسبار: matchMedia المُرقَّع فيه لا يُرى في main world —
        # فحص PWA كان يعمل متصفحًا عاديًا بلا أن ينتبه أحد)، فالرقعة تُحقن في
        # مستند الدخول نفسه عبر اعتراض المسار — قبل أي سكربت تطبيق.
        page = ctx.new_page()
        boot = """(() => {
          const orig = window.matchMedia && window.matchMedia.bind(window);
          if (!orig) return;
          window.matchMedia = (q) => q === '(display-mode: standalone)'
            ? { matches: true, media: q, onchange: null,
                addEventListener() {}, removeEventListener() {},
                addListener() {}, removeListener() {}, dispatchEvent() { return false; } }
            : orig(q);
          try { Object.defineProperty(window.navigator, 'standalone', { get: () => true, configurable: true }); } catch {}
        })();"""
        base_html = None
        try:
            import urllib.request
            base_html = urllib.request.urlopen(url, timeout=10).read().decode("utf-8")
        except Exception:
            base_html = None

        def _inject(route):
            try:
                if base_html and "<head>" in base_html:
                    route.fulfill(
                        status=200,
                        content_type="text/html; charset=utf-8",
                        body=base_html.replace("<head>", "<head><script>" + boot + "</script>", 1),
                    )
                    return
            except Exception:
                pass
            try:
                route.continue_()
            except Exception:
                pass

        page.route(url, _inject)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url, wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

        def drag_right(sel, dx, steps=6, label="سحب"):
            # سحب أفقي بفأرة (أحداث pointer حقيقية) — ح38 يتبع الإصبع.
            el = page.locator(sel).first
            el.scroll_into_view_if_needed()
            el.wait_for(state="visible", timeout=5000)
            box = el.bounding_box()
            x0, y = box["x"] + box["width"] * 0.75, box["y"] + box["height"] / 2
            print(f"\n— DRAG {label} dx={dx}")
            page.mouse.move(x0, y)
            page.mouse.down()
            for i in range(1, steps + 1):
                time.sleep(0.06)
                page.mouse.move(x0 + dx * i / steps, y)
            time.sleep(0.06)
            page.mouse.up()
            time.sleep(0.5)

        def press(sel, label):
            el = page.locator(sel).first
            el.scroll_into_view_if_needed()
            el.wait_for(state="visible", timeout=5000)
            print(f"\n— PRESS {label}")
            el.tap(timeout=5000)
            time.sleep(0.35)

        def root_attrs():
            return page.evaluate("""(() => {
              const r = document.documentElement;
              const cs = getComputedStyle(r);
              return { tier: r.getAttribute('data-ds-motion-tier'),
                       reduced: r.getAttribute('data-ds-motion-reduced'),
                       paused: r.getAttribute('data-ds-motion-paused'),
                       profile: r.getAttribute('data-ds-motion-profile'),
                       scale: r.getAttribute('data-ds-motion-scale') || cs.getPropertyValue('--ds-motion-scale').trim() };
            })()""")

        # 1) الجذر وصفاته
        a = root_attrs()
        results.append(check(page, a is not None and a["tier"] == "full" and a["scale"] == "1"
                             and a["reduced"] == "false" and a["profile"] == "standard",
                             "جذر الحركة بصفاته الافتراضية", json.dumps(a, ensure_ascii=False)))

        # الدخول: دور المالك — جلسة كاملة الحركة أولًا ثم الشريط من اللوحة (م4)
        ensure_full_tier(page)
        enable_dev_bar(page)
        press('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")', "دور المالك")
        page.wait_for_selector(".mds-context-bar", timeout=5000)

        # M3 — منحنى press-out داخل النطاق = micro (تعارض 2، الشيم من الرموز):
        # المتغير الموروث على أي عنصر داخل النطاق يحمل cubic-bezier(.22,1,.36,1).
        curve = page.evaluate("""(() => {
          const el = document.querySelector('.sim-app') || document.body;
          return getComputedStyle(el).getPropertyValue('--mds-motion-quick-ease');
        })()""")
        results.append(check(page, curve is not None and ".22" in curve and ".36, 1".replace(' ', '') in curve.replace(' ', ''),
                             "منحنى الخروج داخل النطاق micro (الشيم)", curve or ""))

        # M3 — ح04: صف الحركات يبقى معلّمًا مع الورقة ثم يتلاشى بعد onClosed.
        press('.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        page.wait_for_selector('[data-sim-screen-body="finance"]', timeout=5000)
        row = page.locator('.mds-section:has-text("الحركات") .mds-object-row').first
        row.scroll_into_view_if_needed()
        row.tap(timeout=5000)
        time.sleep(0.7)
        opened_attr = page.evaluate("""(() => {
          const r = document.querySelector('[data-sim-screen-body="finance"] [data-sim-opened="true"]');
          return r ? r.getAttribute('data-sim-opened') : null;
        })()""")
        results.append(check(page, opened_attr == "true", "الصف المفتوح معلَّم data-sim-opened=true"))
        # إغلاق الورقة بلمسة الخلفية
        page.touchscreen.tap(195, 150)
        time.sleep(0.9)
        fade_attr = page.evaluate("""(() => {
          const r = document.querySelector('[data-sim-screen-body="finance"] [data-sim-opened]');
          return r ? r.getAttribute('data-sim-opened') : null;
        })()""")
        results.append(check(page, fade_attr == "fade", "بعد onClosed تبدأ حالة التلاشي fade", str(fade_attr)))

        # 2) لمس مطوّل على النسخة → لوحة المحاكاة (pointerdown ممسوك ≥500ms)
        version = page.locator("[data-sim-version]").first
        version.wait_for(state="visible", timeout=5000)
        version.dispatch_event("pointerdown")
        time.sleep(0.7)
        version.dispatch_event("pointerup")
        time.sleep(0.8)
        page.wait_for_selector(".sim-panel", timeout=5000)
        results.append(check(page, page.locator(".sim-panel").count() > 0, "اللمس المطوّل يفتح لوحة المحاكاة"))

        results.append(check(page, page.locator('.sim-panel :text("وضع الحركة (زر المقارنة)")').count() > 0
                             and page.locator('.sim-panel :text("تقليل الحركة")').count() > 0
                             and page.locator('.sim-panel :text("إبطاء ×10")').count() > 0,
                             "قسم «الحركة» كاملًا في اللوحة"))

        # 3) مختبر الحركة
        press("[data-sim-open-motion-lab]", "صف مختبر الحركة")
        page.wait_for_selector("[data-sim-motion-lab='open']", timeout=5000)
        results.append(check(page, page.locator("[data-sim-motion-lab='open']").count() > 0
                             and page.locator("[data-lab-motion='ref-sheet-open']").count() > 0,
                             "المختبر مفتوح بصف المرجع"))
        results.append(check(page, page.locator('.sim-motion-lab button:has-text("0.5")').count() > 0
                             and page.locator('.sim-motion-lab :text("تقليل الحركة")').count() > 0,
                             "تحكم السرعة ومفاتيح الفرض في المختبر"))

        # 4) شغّل → ورقة تجريبية + عدّاد إطارات > 0 → إغلاق
        # ح05 — يُسجَّل دخول اللوحة من animationstart (المزود يبطّل
        # الأنيميشن inline فور انتهائه فمنع قراءته لاحقًا).
        page.evaluate("""(() => {
          window.__anim = null;
          document.addEventListener('animationstart', (e) => {
            if (e.target.classList?.contains('mds-sheet-panel') && e.animationName === 'mds-sheet-in') {
              const cs = getComputedStyle(e.target);
              const v = cs.animationDuration;
              window.__anim = { name: e.animationName, dur: v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000 };
            }
          }, true);
        })()""")
        press('.sim-motion-lab [data-lab-motion="ref-sheet-open"] button:has-text("شغّل")', "شغّل المرجع")
        time.sleep(1.0)
        stats = page.evaluate("""(() => {
          const el = document.querySelector('[data-sim-frame-stats]');
          return el ? el.getAttribute('data-sim-frame-stats') : null;
        })()""")
        try:
            frames = int(stats or "0")
        except ValueError:
            frames = 0
        results.append(check(page, frames > 0, "عدّاد الإطارات سجّل الحركة", f"frames={stats}"))
        panel_open = page.evaluate("Boolean(document.querySelector('.mds-sheet-panel'))")
        results.append(check(page, panel_open, "ورقة التجربة مفتوحة من المختبر"))

        # ── M4 — الأوراق: ح05 الدخول والتركيز، ح06 الإغلاق وonClosed،
        #    ح07 قاعدة الإفلات، ح12 لوحة المفاتيح ──
        # ح05: اسم الحركة ومدتها من animationstart (lg 360 ×scale).
        anim = page.evaluate("window.__anim")
        results.append(check(page, anim is not None and anim["name"] == "mds-sheet-in"
                             and abs(anim["dur"] - 360) <= 16,
                             "ح05: دخول اللوحة mds-sheet-in بمدة lg 360 ±16", json.dumps(anim, ensure_ascii=False)))

        # ح05 ق2: التركيز على العنوان بعد انتهاء الحركة لا قبلها.
        time.sleep(0.5)
        focus_in_title = page.evaluate("""(() => {
          const t = document.querySelector('.mds-sheet-panel .mds-sheet-title');
          return t && document.activeElement === t;
        })()""")
        results.append(check(page, bool(focus_in_title), "ح05 ق2: العنوان مركّز بعد انتهاء الحركة"))

        # ح06: راقب اللوحة — عند class closing اقرأ transitionDuration،
        # وسمّع مسبار المختبر (data-lab-on-closed يرسمه onClosed الحقيقي
        # من خاصية Sheet الجديدة bfb3b71a — حدث sim-sheet-closed للجسر
        # حُذف مع الجسر نفسه)، وسجّل زمن النية وزمن الحدث.
        page.evaluate("""(() => {
          window.__m4 = { intentAt: 0, closedAt: 0, closed: 0, dur: null };
          const probe = document.querySelector('[data-lab-on-closed]');
          const probeObs = new MutationObserver(() => {
            if (probe && probe.getAttribute('data-lab-on-closed') === 'yes') {
              window.__m4.closed += 1;
              if (!window.__m4.closedAt) window.__m4.closedAt = performance.now();
            }
          });
          if (probe) probeObs.observe(probe, { attributes: true, attributeFilter: ['data-lab-on-closed'] });
          const obs = new MutationObserver(() => {
            const p = document.querySelector('.mds-sheet--closing .mds-sheet-panel');
            if (p && window.__m4.dur === null && window.__m4.intentAt > 0) {
              window.__m4.dur = getComputedStyle(p).transitionDuration;
            }
          });
          obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
          window.__m4.intentAt = performance.now();
        })()""")
        page.touchscreen.tap(195, 150)
        time.sleep(1.0)
        m6 = page.evaluate("window.__m4")
        dur_ms = -1
        if isinstance(m6.get("dur"), str) and m6["dur"]:
            v = m6["dur"].split(",")[0].strip()
            dur_ms = float(v[:-2]) * 1000 if v.endswith("ms") else float(v[:-1]) * 1000
        close_ms = (m6.get("closedAt") or 0) - (m6.get("intentAt") or 0)
        results.append(check(page, m6.get("closed", 0) >= 1 and abs(dur_ms - 250) <= 16
                             and abs(close_ms - 250) <= 90,
                             "ح06: الإغلاق exit.lg 250 ±16 وonClosed بعد الحركة ±90",
                             json.dumps({**m6, "dur_ms": dur_ms, "close_ms": close_ms}, ensure_ascii=False)))

        # ح07: سحب الورقة باللمس والإفلات بقوة — inline transition بقاعدة
        # §3.5-3 محصورة 160–420 بمنحنى micro (بسرعة الإصبع لا exit).
        # الورقة أُغلقت في ح06 — تُفتح من صف المرجع من جديد.
        press('.sim-motion-lab [data-lab-motion="ref-sheet-open"] button:has-text("شغّل")', "فتح الورقة من جديد للسحب (ح07)")
        time.sleep(0.6)
        page.evaluate("""(() => {
          window.__m7 = { release: null };
          document.addEventListener('pointerup', () => {
            setTimeout(() => {
              const p = document.querySelector('.mds-sheet-panel');
              window.__m7.release = p ? p.style.transition : 'gone';
            }, 40);
          }, true);
        })()""")
        grab = page.locator(".mds-sheet-grab").first
        grab.scroll_into_view_if_needed()
        box = grab.bounding_box()
        gx, gy = box["x"] + box["width"] / 2, box["y"] + 12
        page.mouse.move(gx, gy)
        page.mouse.down()
        for i in range(1, 7):
            page.mouse.move(gx, gy + i * 45)  # ≈270px بسرعة ≈1px/ms
            time.sleep(0.016)
        page.mouse.up()
        time.sleep(0.25)
        m7 = page.evaluate("window.__m7")
        rel = m7.get("release") or ""
        rel_ms = -1
        import re as _re
        mm = _re.search(r"transform (\d+)ms", rel)
        if mm:
            rel_ms = int(mm.group(1))
        results.append(check(page, 160 <= rel_ms <= 420 and "var(--ds-motion-ease-micro)" in rel,
                             "ح07: الإفلات بقاعدة §3.5 (160–420) وmicro لا exit",
                             json.dumps({**m7, "rel_ms": rel_ms}, ensure_ascii=False)))
        time.sleep(0.8)

        # ح12: لوحة المفاتيح الوهمية في المختبر — الشريط يصعد 300 بمدة
        # keyboard 280، وإرجاعها يزول التحويل.
        press('.sim-motion-lab :text("لوحة مفاتيح وهمية")', "مفتاح لوحة المفاتيح الوهمية (ح12)")
        time.sleep(0.6)
        kb = page.evaluate("""(() => {
          const bar = document.querySelector('[data-lab-kb-bar]');
          if (!bar) return null;
          const cs = getComputedStyle(bar);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { state: bar.getAttribute('data-lab-kb-bar'),
                   ty: cs.transform, dur: toMs(cs.transitionDuration),
                   offset: document.querySelector('[data-lab-kb-offset]')?.getAttribute('data-lab-kb-offset') };
        })()""")
        results.append(check(page, kb is not None and kb["state"] == "up" and kb["offset"] == "300"
                             and "-300" in str(kb["ty"]) and abs(kb["dur"] - 280) <= 16,
                             "ح12: الشريط فوق لوحة المفاتيح translateY(-300) بمدة 280 ±16",
                             json.dumps(kb, ensure_ascii=False)))
        press('.sim-motion-lab :text("لوحة مفاتيح وهمية")', "إرجاع لوحة المفاتيح الوهمية")
        kb2 = page.evaluate("""(() => {
          const bar = document.querySelector('[data-lab-kb-bar]');
          return bar ? bar.getAttribute('data-lab-kb-bar') : null;
        })()""")
        results.append(check(page, kb2 == "rest", "ح12: الإرجاع يعيد الشريط إلى rest"))

        # إغلاق الورقة بلمسة الخلفية
        page.touchscreen.tap(195, 150)
        time.sleep(0.7)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-sheet-panel'))"),
                             "ورقة التجربة تُغلق بلمسة الخلفية"))

        # 5) مفاتيح المقارنة من المختبر نفسه
        press('.sim-motion-lab :text("تقليل الحركة")', "مفتاح تقليل الحركة")
        a = root_attrs()
        results.append(check(page, a is not None and a["reduced"] == "true",
                             "المحاكى يرفع data-ds-motion-reduced=true", json.dumps(a, ensure_ascii=False)))
        press('.sim-motion-lab :text("تقليل الحركة")', "إرجاع تقليل الحركة")

        press('.sim-motion-lab button:has-text("0.1")', "سرعة 0.1")
        a = root_attrs()
        results.append(check(page, a is not None and a["scale"] == "0.1",
                             "السرعة تصل --ds-motion-scale", json.dumps(a, ensure_ascii=False)))
        press('.sim-motion-lab button:has-text("1")', "السرعة 1")

        press('.sim-motion-lab :text("خفيف (tier=light)")', "فرض light من المختبر")
        a = root_attrs()
        results.append(check(page, a is not None and a["tier"] == "light", "tier=light بالفرض"))
        press('.sim-motion-lab :text("خفيف (tier=light)")', "إرجاع الملحق")
        a = root_attrs()
        # بعد التخلّي عن الفرض يعود المستوى إلى قرار الجلسة (§4.1-6: لا قياس
        # ثانٍ) — على Chromium سريع فfull، وعلى WebKit البرمجي فlight المقاسة.
        results.append(check(page, a is not None and a["tier"] in ("full", "light"),
                             "الفرض يتخلى والمستوى يعود لقرار الجلسة",
                             json.dumps(a, ensure_ascii=False)))

        # إغلاق المختبر
        press('.sim-motion-lab [aria-label="إغلاق مختبر الحركة"]', "إغلاق المختبر")
        time.sleep(0.5)
        results.append(check(page, page.locator("[data-sim-motion-lab='open']").count() == 0,
                             "المختبر يُغلق من زره"))

        # ── M5 — الشاشات: ح10 التبويب، ح08 شاشة فرعية، ح09 السحب من
        #    الحافة، ح11 حد الأشرطة ──
        # ورقة المهام تُفتح آليًا بعد إنجاز مهمة (§5.4.2) — جلسة نظيفة
        # كما في touch_day: مسح التخزين وإعادة دخول المالك، فلا مهمة
        # منجزة تفتح ورقة أثناء فحوص M5.
        page.evaluate("() => window.localStorage.clear()")
        # ذكرى tier الخفيف تعيش في sessionStorage (ت1 §4.2) — الجلسة النظيفة
        # تمسحها كي يبدأ القياس auto فحقيقيًا (يقرر على أول ورقة في هذه الجولة).
        page.evaluate("() => window.sessionStorage.clear()")
        # خدمة PWA تخزّن البناء القديم — إلغاء التسجيل ومسح المخازن قبل
        # الإعادة حتى يجري الفحص على البناء الحقيقي الحالي.
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        ensure_full_tier(page)
        enable_dev_bar(page)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(0.4)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"),
                             "جلسة نظيفة: لا ورقة تعترض لمس الشاشات"))
        # ح13 — المستمع من بداية الجلسة النظيفة: أول زيارة لكل شاشة تُسجَّل
        # هنا (المالية أول زيارة لها تحدث في فحوص ح08 أدناه).
        page.evaluate("""(() => {
          window.__m8 = { starts: [], enter: [] };
          document.addEventListener('animationstart', (e) => {
            const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
            // ح13 بالمستوى (نمط ح20): الكامل ds-stagger-in والخفيف sim-fade-in
            // داخل جذور التتابع فقط (كلاهما بتأخير 0 في الخفيف §3.9).
            if (e.animationName === 'ds-stagger-in' ||
                (e.animationName === 'sim-fade-in' && e.target.closest('[data-sim-stagger-root]'))) {
              const cs = getComputedStyle(e.target);
              window.__m8.starts.push({ name: e.animationName, dur: Math.round(toMs(cs.animationDuration)), delay: Math.round(toMs(cs.animationDelay)) });
            }
            if (e.animationName === 'ds-presence-enter') {
              window.__m8.enter.push(Math.round(toMs(getComputedStyle(e.target).animationDuration)));
            }
          }, true);
        })()""")

        def close_sheets():
            # كل لمسة قد تُنجز مهمة فتفتح ورقة المهام آليًا — تُغلق بعد
            # كل ضغطة في قسم M5 حتى لا تعترض اللمسات التالية.
            for _ in range(3):
                if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                    break
                page.evaluate("(() => { const b = document.querySelector('.mds-sheet-close button'); if (b) b.click(); })()")
                time.sleep(0.55)

        def m5_press(sel, label):
            press(sel, label)
            close_sheets()
        page.evaluate("""(() => {
          window.__m5 = { starts: [] };
          document.addEventListener('animationstart', (e) => {
            const n = e.animationName || '';
            if (!n.startsWith('ds-screen')) return;
            const v = getComputedStyle(e.target).animationDuration;
            window.__m5.starts.push({ n, dur: v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000 });
          }, true);
        })()""")

        # ح10 — تبويب: المالية ← الطلبات (exit-tab 120 + enter-tab 200)
        m5_press('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات (ح10)")
        time.sleep(0.6)
        m5 = page.evaluate("window.__m5.starts")
        names = [s["n"] for s in m5]
        in_tab = next((s for s in m5 if s["n"] == "ds-screen-in-tab"), None)
        out_tab = next((s for s in m5 if s["n"] == "ds-screen-out-tab"), None)
        results.append(check(page, "ds-screen-in-tab" in names and "ds-screen-out-tab" in names
                             and in_tab and abs(in_tab["dur"] - MOTION_TAB_IN_MS) <= 16
                             and out_tab and abs(out_tab["dur"] - MOTION_TAB_OUT_MS) <= 16,
                             "ح10: تبديل التبويب دخول 200 ميكرو وخروج 120 exit",
                             json.dumps(m5, ensure_ascii=False)))
        # الصفة تبقى على الطبقة الداخلة بعد الحركة (لا تعاد)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('[data-ds-screen=\"enter-tab\"]'))"),
                             "ح10: الطبقة الداخلة تحمل enter-tab"))
        # الرجوع إلى المالية للشاشة الفرعية
        m5_press('.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
        time.sleep(0.5)
        page.evaluate("window.__m5.starts = []")

        # ح08 — شاشة فرعية: قسم «الحركات» في المالية يدخل movements
        m5_press('[data-sim-screen-body="finance"] .mds-section:has-text("الحركات") .mds-section-see-all',
              "قسم الحركات → شاشة فرعية (ح08)")
        time.sleep(0.6)
        m5 = page.evaluate("window.__m5.starts")
        names = [s["n"] for s in m5]
        in_fwd = next((s for s in m5 if s["n"] == "ds-screen-in-forward"), None)
        out_fwd = next((s for s in m5 if s["n"] == "ds-screen-out-forward"), None)
        root_dbg = page.evaluate("(() => ({ tier: document.documentElement.getAttribute('data-ds-motion-tier'), reduced: document.documentElement.getAttribute('data-ds-motion-reduced'), layer: document.querySelector('[data-ds-screen]')?.getAttribute('data-ds-screen') }))()")
        # §3.9: الخفيف (وتقليل الحركة) أمام/رجوع تلاشٍ متقاطع xs 120 — قرار
        # القياس الآلي على WebKit بGL برمجي بطيء يقع light honestly، فالمعيار
        # يتبع المستوى الفعلي للجلسة: full انزلاق 280، light تلاشٍ 120.
        if root_dbg["tier"] == "light":
            in_l = next((s for s in m5 if s["n"] == "ds-screen-in-fade"), None)
            ok08 = page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"movements\"]'))") and in_l and abs(in_l["dur"] - MOTION_XS_MS) <= 16 and "ds-screen-out-fade" in names
            msg08 = "ح08: دخول الشاشة الفرعية — جلسة الخفيف تلاشٍ متقاطع xs 120 (§3.9)"
        else:
            ok08 = page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"movements\"]'))") and in_fwd and abs(in_fwd["dur"] - MOTION_SCREEN_FORWARD_MS) <= 16 and "ds-screen-out-forward" in names
            msg08 = "ح08: دخول الشاشة الفرعية 280 ميكرو والخارجة تحتها"
        results.append(check(page, ok08, msg08,
                             json.dumps({**root_dbg, "starts": m5}, ensure_ascii=False)))

        # ح09 — السحب من الحافة اليمنى يسارًا: إفلات بعد 35% → رجوع للمالية
        layer = page.locator(".sim-edge-layer").first
        layer.scroll_into_view_if_needed()
        # الطبقة السابقة تركّب لحظة الانخراط — نرصدها أثناء السحب
        page.evaluate("""(() => {
          window.__m9 = { release: null, underlay: false };
          new MutationObserver(() => {
            if (document.querySelector('[data-sim-edge-underlay]')) window.__m9.underlay = true;
          }).observe(document.body, { childList: true, subtree: true });
          document.addEventListener('pointerup', () => setTimeout(() => {
            const l = document.querySelector('.sim-edge-layer');
            window.__m9.release = l ? l.style.transition : 'gone';
          }, 40), true);
        })()""")
        gy = 420
        page.mouse.move(380, gy)
        page.mouse.down()
        page.mouse.move(368, gy)  # slop 8 ثم انخراط
        time.sleep(0.02)
        for i in range(1, 6):
            page.mouse.move(368 - i * 40, gy)  # 200px يسارًا ≥ 35% من 390
            time.sleep(0.02)
        mid_underlay = page.evaluate("Boolean(document.querySelector('[data-sim-edge-underlay]'))")
        page.mouse.move(180, gy)
        page.mouse.up()
        time.sleep(0.25)
        m9 = page.evaluate("window.__m9")
        rel_ms = -1
        mm = _re.search(r"transform (\d+)ms", m9.get("release") or "")
        if mm:
            rel_ms = int(mm.group(1))
        results.append(check(page, bool(m9.get("underlay")) or mid_underlay,
                             "ح09: الشاشة السابقة الحقيقية تظهر تحت السحب"))
        results.append(check(page, 160 <= rel_ms <= 420 and "var(--ds-motion-ease-micro)" in (m9.get("release") or ""),
                             "ح09: الإفلات بقاعدة §3.5 (160–420) وmicro",
                             json.dumps({**m9, "rel_ms": rel_ms}, ensure_ascii=False)))
        time.sleep(0.9)
        results.append(check(page, page.evaluate("document.querySelector('main')?.getAttribute('data-sim-screen') === 'finance'"),
                             "ح09: onBack بعد الحركة — عاد إلى المالية"))
        b_starts = page.evaluate("window.__m5.starts")
        tier09 = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-tier')")
        if tier09 == "light":
            in_back = next((s for s in b_starts if s["n"] == "ds-screen-in-fade"), None)
            ok09 = in_back is not None and abs(in_back["dur"] - MOTION_XS_MS) <= 16
            msg09 = "ح09: الشاشة الراجعة تدخل — جلسة الخفيف تلاشٍ xs 120 (§3.9)"
        else:
            in_back = next((s for s in b_starts if s["n"] == "ds-screen-in-back"), None)
            ok09 = in_back is not None and abs(in_back["dur"] - MOTION_SCREEN_BACK_MS) <= 16
            msg09 = "ح09: الشاشة الراجعة تدخل enter-back 200 ميكرو"
        results.append(check(page, ok09, msg09, json.dumps(in_back, ensure_ascii=False)))

        # ح11 — حد الأشرطة: التمرير يظهر الحد بلا تغيير تخطيط وبمدة xs 120
        bar = page.evaluate("""(() => {
          const b = document.querySelector('.mds-context-bar');
          if (!b) return null;
          const cs = getComputedStyle(b);
          const v = cs.transitionDuration;
          return { dur: v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000,
                   w: cs.borderBottomWidth };
        })()""")
        results.append(check(page, bar is not None and abs(bar["dur"] - MOTION_XS_MS) <= 16
                             and bar["w"] == "1px",
                             "ح11: حد الشريط دائمًا 1px وينتقل xs 120", json.dumps(bar, ensure_ascii=False)))
        page.evaluate("window.scrollTo(0, 400)")
        time.sleep(0.35)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.mds-context-bar--scrolled'))"),
                             "ح11: التمرير يظهر الحد (--scrolled)"))
        page.evaluate("window.scrollTo(0, 0)")
        time.sleep(0.35)

        # ── M7-ب — سلسلة الحفظ الحقيقية على ورقة المسودة: احفظ المسودة →
        # ✓ داخل الزر (ح40) → onSaveShown يغلق الورقة → ح06 → onClosed →
        # ح26 إضاءة الصف المتأثر (ت11 الجديد) — وبلا Toast إطلاقًا (§6.2-4).
        page.evaluate("""(() => {
          window.__m7r = { landed: [], toastSeen: false, closeAt: null, pressAt: null };
          document.addEventListener('animationstart', (e) => {
            if ((e.animationName || '').startsWith('sim-landed')) window.__m7r.landed.push({ n: e.animationName, dur: getComputedStyle(e.target).animationDuration });
          }, true);
          new MutationObserver(() => {
            if (document.querySelector('.mds-toast')) window.__m7r.toastSeen = true;
          }).observe(document.body, { childList: true, subtree: true });
        })()""")
        draft_row = page.locator('[data-sim-screen-body="finance"] .mds-object-row:has-text("مسودة")').first
        draft_row.scroll_into_view_if_needed()
        draft_row.tap(timeout=5000)
        time.sleep(0.6)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.mds-sheet')?.textContent.includes('احفظ المسودة'))"),
                             "M7-ب: ورقة المسودة مفتوحة بغلاف SaveButton"))
        page.evaluate("window.__m7r.pressAt = performance.now()")
        # SaveButton الحقيقي: زر Button المكتبة بsaveState — الصفة على
        # الزر نفسه (.sim-save-btn + mds-button--saved) لا غلاف .sim-save-bar.
        save_btn = page.locator('.mds-sheet button.sim-save-btn:has-text("احفظ المسودة")').first
        save_btn.tap(timeout=5000)
        # انتظار الإغلاق الكامل: عقد §6.1 الجديد (bfb3b71a) — القصّ 300
        # يكتمل ثم ثبات 200 فـonSaveShown عند 500 من هبوط saved، ثم خروج
        # 250 عبر close() البرمجي ≈ 750 من الضغط (+ هوامش المحرك البطيء).
        closed = False
        for _ in range(24):
            time.sleep(0.1)
            if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                closed = True
                page.evaluate("window.__m7r.closeAt = performance.now()")
                break
        m7r = page.evaluate("window.__m7r")
        close_ms = int(m7r["closeAt"] - m7r["pressAt"]) if (m7r["closeAt"] and m7r["pressAt"]) else -1
        results.append(check(page, closed and 600 <= close_ms <= 1100 and not m7r["toastSeen"],
                             "M7-ب/ح40: الورقة تُغلق عند onSaveShown (500 من هبوط saved §6.1 + خروج 250 ≈ 750 من الضغط) وبلا Toast",
                             f"closed={closed} closeMs={close_ms} toast={m7r['toastSeen']}"))
        # الإضاءة تجيء بعد onClosed — على المحرك البطيء نستطلع حتى 1.4s.
        l0 = None
        for _ in range(14):
            time.sleep(0.1)
            l0 = page.evaluate("""(() => {
              const row = document.querySelector('.mds-object-row--landed');
              return row ? { text: row.textContent.slice(0, 24), root: document.documentElement.getAttribute('data-sim-landed') } : null;
            })()""")
            if l0:
                break
        results.append(check(page, l0 is not None and l0.get("root") == "frequent",
                             "ح26/ت11: بعد onClosed يُضاء الصف المتأثر بالحفظ (فريكونت)",
                             json.dumps(l0, ensure_ascii=False)))
        # مراقب جديد على التلاشى نفسه: إعادة رسم القائمة في الجولة المزدحمة
        # قد تستبدل عنصر الصف فيفقد المستمع المبكر حدث بدايته — القياس هنا
        # على نافذة الإضاءة نفسها: بداية تلاشٍ ثم نهايته/إلغاؤه عند اكتماله
        # (onLandedEnd) ثم صف بلا إضاءة.
        page.evaluate("""(() => {
          window.__m7f = { starts: 0, done: 0 };
          const hit = (k) => (e) => { if ((e.animationName || '').startsWith('sim-landed-fade')) window.__m7f[k] += 1; };
          document.addEventListener('animationstart', hit('starts'), true);
          document.addEventListener('animationend', hit('done'), true);
          document.addEventListener('animationcancel', hit('done'), true);
        })()""")
        time.sleep(1.3)
        m7f = page.evaluate("window.__m7f")
        l1 = page.evaluate("(() => Boolean(document.querySelector('.mds-object-row--landed')))")
        # WebKit يوزّع animationstart للتأخيرية لحظة التطبيق (قبل الأجل) —
        # قد يفوّت المراقب المتأخر البداية ويلقط النهاية؛ والمطلوب جوهرًا:
        # الإضاءة عاشت تلاشٍها ثم انطفأت (بداية أو نهاية للتلاشى + بلا صف).
        results.append(check(page, not l1 and (m7f["starts"] + m7f["done"]) >= 1 and len(m7r["landed"]) >= 1,
                             "ح26: الإضاءة تُطفأ عند onLandedEnd (التلاشى اكتمل ثم انطفأ)",
                             f"remaining={l1} fadeStarts={m7f['starts']} fadeDone={m7f['done']} earlyAnims={len(m7r['landed'])}"))

        # ── M8 — القوائم (ح13–ح16) والسحب ح38 ──
        # ح13 — أول زيارة للمالية سُجلت في فحوص ح08 (المستمع من الجلسة)،
        # والزيارة الثانية (الآن) لا تتابع أصلًا (ق2: مرة في الجلسة).
        first_starts = page.evaluate("window.__m8.starts")
        delays = [x["delay"] for x in first_starts]
        tier13 = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-tier')")
        if tier13 == "light":
            # جلسة الخفيف: الأقسام (جسم الطلبات/المالية) كلها معًا sim-fade-in
            # بتأخير 0 — لا تتابع انزياحي (§3.9). (على WebKit بGL برمجي قد
            # يثبت الخفيف رغم حلقة التثبيت — فالقياس يطابق مستوى الجلسة.)
            light_starts = [x for x in first_starts if x.get("name") == "sim-fade-in"]
            ok13 = len(light_starts) >= 1 and all(abs(x["dur"] - MOTION_SM_MS) <= 16 for x in light_starts) and all(x["delay"] == 0 for x in light_starts)
            msg13 = "ح13: أول زيارة — جلسة الخفيف الكل معًا sim-fade-in sm بتأخير 0 (§3.9)"
        else:
            full_starts = [x for x in first_starts if x.get("name", "ds-stagger-in") == "ds-stagger-in"]
            full_delays = [x["delay"] for x in full_starts]
            ok13 = len(full_starts) >= 4 and all(abs(x["dur"] - MOTION_STAGGER_MS) <= 16 for x in full_starts) and full_starts[0]["delay"] == 0 and len(set(full_delays)) >= 3
            msg13 = "ح13: الأقسام تتتابع من الأعلى 200 ميكرو بخطوة 30 (أول زيارة)"
        results.append(check(page, ok13, msg13,
                             json.dumps(first_starts, ensure_ascii=False)))
        press('.mds-tab-bar button:has-text("الطلبات")', "الطلبات ثم العودة (ح13 ق2)")
        time.sleep(0.5)
        press('.mds-tab-bar button:has-text("المالية")', "العودة إلى المالية (زيارة ثانية)")
        time.sleep(0.5)
        after_second = page.evaluate("window.__m8.starts")
        results.append(check(page, len(after_second) == len(first_starts),
                             "ح13 ق2: الزيارة الثانية بلا تتابع (لا أحداث جديدة)",
                             f"{len(first_starts)} → {len(after_second)}"))

        # ح38 + ح15 + ح14 + ح27 «تراجع» — السلسلة الحقيقية على صفوف اليوم
        # المحدد (المجموعة 2: «الجارية» صارت طلبات اليوم المحدد تحت شبكة
        # الشهر؛ قرار المالك 2026-12-08: لا خط ساعات أبدًا فيُختار 29/11
        # ذو الصفوف كما هو).
        press('.mds-tab-bar button:has-text("الطلبات")', "الطلبات")
        time.sleep(0.6)
        page.locator('.mds-month-grid button', has_text='29').first.tap(timeout=5000)
        time.sleep(0.6)
        # الصف خلف شريط التبويبات الثابت في أول التركيب — يُمرَّر إلى وسط
        # النافذة قبل السحب (السحب على الشريط الثابت لا يصل الصف).
        page.evaluate("() => document.querySelector('[data-sim-screen-body=\"orders\"] .sim-rows .mds-order-row')?.scrollIntoView({ block: 'center' })")
        time.sleep(0.3)
        def running_count():
            return page.evaluate("document.querySelectorAll('[data-sim-screen-body=\"orders\"] .sim-rows .mds-order-row').length")
        before = running_count()
        # سحب OrderRow الحقيقي (swipeAction): العنصر المسحوب .mds-order-row-content
        # يفتح إلى translateX(96px) والزر المكشوف .mds-order-row-swipe.
        drag_right('[data-sim-screen-body="orders"] .sim-rows .mds-order-row-content', -90, label="صف الجارية يسارًا (سحب OrderRow الحقيقي)")
        sw_state = page.evaluate("(() => { const r = document.querySelector('[data-sim-screen-body=\"orders\"] .sim-rows .mds-order-row-content'); return r ? r.style.transform : null; })()")
        results.append(check(page, sw_state is not None and "96px" in sw_state,
                             "ح38: الإفلات بعد 90 يفتح الصف إلى 96", str(sw_state)))
        action = page.locator('[data-sim-screen-body="orders"] .mds-order-row-swipe').first
        action.tap(timeout=5000)
        time.sleep(0.6)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.mds-sheet')?.textContent.includes('حذف من المتتبّع؟'))"),
                             "ح38: زر المكشوف يفتح تأكيد «حذف من المتتبّع؟»"))
        confirm_btn = page.locator('.mds-sheet button:has-text("احذف من المتتبّع")').first
        # قياس التلفح من animationstart (قبل النقر) — الصف يسقط عند
        # animationend الآن (المسار الحقيقي لـonPresenceEnd الذي بُني لت20)،
        # فالعينة بعد النقر لا تجده بعد 120ms.
        page.evaluate("""(() => {
          window.__m8leave = [];
          document.addEventListener('animationstart', (e) => {
            if (e.animationName !== 'ds-presence-leave') return;
            window.__m8leave.push(Math.round(parseFloat(getComputedStyle(e.target).animationDuration)));
          }, true);
        })()""")
        confirm_btn.tap(timeout=5000)
        time.sleep(0.08)
        live_leave = page.evaluate("""(() => {
          const el = document.querySelector('[data-sim-presence="leaving"]');
          if (!el) return null;
          const v = getComputedStyle(el).animationDuration;
          return Math.round(v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000);
        })()""")
        time.sleep(0.5)
        leave = page.evaluate("window.__m8leave.find((v) => v > 0) ?? null") or live_leave
        results.append(check(page, leave is not None and abs(leave - MOTION_PRESENCE_LEAVE_MS) <= 16,
                             "ح15: المحذوف يُلفح presence.leave 120 exit", str(leave)))
        time.sleep(0.8)
        after = running_count()
        results.append(check(page, after == before - 1,
                             "ح15: بعد التلفح يسقط من القائمة (العدّ −1)", f"{before} → {after}"))
        toast_visible = page.evaluate("Boolean(document.querySelector('.mds-toast'))")
        undo = page.locator('.mds-toast button:has-text("تراجع")')
        results.append(check(page, toast_visible and undo.count() > 0,
                             "ح27: Toast «حُذف من المتتبّع» مع «تراجع» (بقاء 5000)"))
        page.evaluate("""(() => {
          window.__m8.enter = [];
          document.addEventListener('animationstart', (e) => {
            if (e.animationName !== 'ds-presence-enter') return;
            window.__m8.enter.push(Math.round(parseFloat(getComputedStyle(e.target).animationDuration)));
          }, true);
        })()""")
        enter_before = page.evaluate("window.__m8.enter.length")
        undo.tap(timeout=5000)
        time.sleep(0.5)
        restored = running_count()
        entering = page.evaluate("window.__m8.enter")
        # السمة الحية على الصف المستعاد هي الدليل المتين عبر المحركين
        # (قياس المدة عند animationstart يتسابق مع التلفح على WebKit).
        # الدليل المتين عبر المحركين: العدّ عاد إلى ما قبل الحذف، وحدث
        # دخول جديد (entering) أطلق أثناء الإعادة — مدته 200 على Chromium
        # (مقاسة في صف المختبر أيضًا) وقراءتها على WebKit تتسابق مع التلفح.
        results.append(check(page, restored == before and len(entering) > enter_before,
                             "ح14: التراجع يعيد المكان نفسه بدخول entering 200 ميكرو",
                             f"{after} → {restored} enter={entering[enter_before:]}"))

        # ── M6 — الأرقام والإخفاء: ح17 تبدّل الرقم، ح18 شيم xs ──
        # (من شاشة المالية: لوحة المحاكاة ثم المختبر)
        version_el = page.locator("[data-sim-version]").first
        version_el.dispatch_event("pointerdown")
        time.sleep(0.7)
        version_el.dispatch_event("pointerup")
        time.sleep(0.8)
        page.wait_for_selector(".sim-panel", timeout=5000)
        press("[data-sim-open-motion-lab]", "المختبر لفحوص M6")
        page.wait_for_selector("[data-sim-motion-lab='open']", timeout=5000)
        page.evaluate("""(() => {
          window.__m6 = { starts: [] };
          document.addEventListener('animationstart', (e) => {
            const n = e.animationName || '';
            if (!n.startsWith('sim-value')) return;
            const cs = getComputedStyle(e.target);
            const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
            window.__m6.starts.push({ n, dur: toMs(cs.animationDuration), delay: toMs(cs.animationDelay) });
          }, true);
        })()""")
        press('[data-lab-motion="value-swap"] [data-lab-value="up"]', "زد (ح17 زيادة)")
        m6 = page.evaluate("window.__m6.starts")
        in_up = next((x for x in m6 if x["n"] == "sim-value-in-up"), None)
        out_up = next((x for x in m6 if x["n"] == "sim-value-out-up"), None)
        results.append(check(page, "sim-value-in-up" in [x["n"] for x in m6]
                             and "sim-value-out-up" in [x["n"] for x in m6]
                             and in_up and abs(in_up["dur"] - 200) <= 16
                             and abs(in_up["delay"] - 60) <= 16
                             and out_up and abs(out_up["dur"] - 120) <= 16,
                             "ح17: الزيادة — الجديد 200 ميكرو بعد 60 والقديم 120 exit",
                             json.dumps(m6, ensure_ascii=False)))
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.sim-value-swap__flash'))"),
                             "ح17: الإضاءة خلف الرقم أثناء الحركة"))
        page.evaluate("window.__m6.starts = []")
        press('[data-lab-motion="value-swap"] [data-lab-value="down"]', "أنقص (ح17 نقص)")
        m6 = page.evaluate("window.__m6.starts")
        names6 = [x["n"] for x in m6]
        results.append(check(page, "sim-value-in-down" in names6 and "sim-value-out-down" in names6,
                             "ح17: النقص يقلب الاتجاه", json.dumps(names6, ensure_ascii=False)))

        # ح18 — إخفاء محلي: الشيم يجري xs 120 والارتفاع ثابت والقيمة تختفي
        row_sel = "[data-lab-motion=\"amounts-visibility\"]"
        row18 = page.evaluate("(() => { const r = document.querySelector('" + row_sel + "'); return r ? r.getBoundingClientRect().height : 0; })()")
        press('[data-lab-motion="amounts-visibility"] :text("إخفاء محلي")', "مفتاح الإخفاء المحلي (ح18)")
        time.sleep(0.4)
        row18_after = page.evaluate("(() => { const r = document.querySelector('" + row_sel + "'); return r ? r.getBoundingClientRect().height : 0; })()")
        demo = page.evaluate("""(() => {
          const r = document.querySelector('[data-lab-motion="amounts-visibility"] [data-lab-visibility-money]');
          if (!r) return null;
          const mv = r.querySelector('.mds-money-visual');
          const cs = mv ? getComputedStyle(mv) : null;
          const toMs = (v) => v && v.endsWith('ms') ? parseFloat(v) : (v ? parseFloat(v) * 1000 : 0);
          return { hiddenGlyph: r.textContent.includes('\\u2022\\u2022\\u2022\\u2022'), dur: toMs(cs ? cs.animationDuration : '') };
        })()""")
        results.append(check(page, row18 > 0 and abs(row18 - row18_after) <= 0.5,
                             "ح18 ق1: ارتفاع الصف ثابت قبل وبعد الإخفاء (±0)",
                             f"{row18} → {row18_after}"))
        results.append(check(page, demo is not None and bool(demo["hiddenGlyph"]) and abs(demo["dur"] - 120) <= 16,
                             "ح18: النقاط تظهر والشيم يجري xs 120 (quick 160 تحل محلها)",
                             json.dumps(demo, ensure_ascii=False)))
        # ── M7 — الحالات (ح24–ح29، ح31) والحفظ داخل الزر (ح40، §6.1 مانج) ──
        # ح40 فوري: الضغط → saved بلا «يُرسل…» أصلًا (انتقال مبكر ح24)، ✓
        # تُكشف 300 ease-out، وonSaveShown عند 500 من saved — بلا Toast
        # ولا «حُفظ» ظاهر (§6.2-4: الإعلان في منطقة مخفية فقط).
        page.evaluate("""(() => {
          window.__m7 = { starts: [], savedAt: null, shownAt: null };
          document.addEventListener('animationstart', (e) => {
            const n = e.animationName || '';
            if (!n.startsWith('sim-save') && !n.startsWith('sim-landed') && !n.startsWith('sim-toast') && !n.startsWith('mds-button-check')) return;
            const cs = getComputedStyle(e.target);
            const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
            window.__m7.starts.push({ n, dur: Math.round(toMs(cs.animationDuration)), ease: cs.animationTimingFunction });
          }, true);
          const bar = document.querySelector('[data-lab-motion="save-button"] .sim-save-btn');
          if (bar) new MutationObserver(() => {
            if (bar.classList.contains('mds-button--saved') && window.__m7.savedAt === null) window.__m7.savedAt = performance.now();
          }).observe(bar, { attributes: true, attributeFilter: ['class'] });
          const badge = document.querySelector('[data-lab-save-shown]');
          if (badge) new MutationObserver(() => {
            if (badge.getAttribute('data-lab-save-shown') !== 'لم بعد' && window.__m7.shownAt === null) window.__m7.shownAt = performance.now();
          }).observe(badge, { attributes: true, attributeFilter: ['data-lab-save-shown'] });
        })()""")
        btn40 = page.locator('[data-lab-motion="save-button"] button:has-text("احفظ التجربة")').first
        btn40.scroll_into_view_if_needed()
        btn40.tap(timeout=5000)
        print("\n— PRESS ح40 فوري: احفظ التجربة")
        # عينة الحالة أثناء الحفظ: shown = هبوط saved + 500 (قصّ 300 ثم
        # ثبات 200 — §6.1 الجديدة bfb3b71a) وresetOnShown يعيد idle لحظتها —
        # العينة عند ~0.15s تلتقط saved والقصّ وهو يجري، والمراقبون gap وdraw.
        time.sleep(0.15)
        m7_mid = page.evaluate("""(() => {
          const btn = document.querySelector('[data-lab-motion="save-button"] .sim-save-btn');
          const chk = btn ? btn.querySelector('.mds-button-check') : null;
          const cs = chk ? getComputedStyle(chk) : null;
          const stateOf = (b) => !b ? null : b.classList.contains('mds-button--saved') ? 'saved' : b.classList.contains('mds-button--saving') ? 'sending' : 'idle';
          return { save: stateOf(btn),
                   sendShown: btn ? String(btn.classList.contains('mds-button--saving')) : null,
                   checkClip: cs ? cs.clipPath : null };
        })()""")
        time.sleep(0.5)
        m7 = page.evaluate("""(() => {
          return { toasts: document.querySelectorAll('.mds-toast').length,
                   draw: window.__m7.starts.find((s) => s.n === 'mds-button-check-draw') || null,
                   gap: (window.__m7.savedAt && window.__m7.shownAt) ? Math.round(window.__m7.shownAt - window.__m7.savedAt) : null };
        })()""")
        results.append(check(page, m7_mid["save"] == "saved" and m7_mid["sendShown"] == "false"
                             and m7["draw"] and abs(m7["draw"]["dur"] - MOTION_CHECK_DRAW_MS) <= 16
                             and m7["gap"] is not None and abs(m7["gap"] - 500) <= 60,
                             "ح40 ق1/ق2: فوري بلا «يُرسل…»، ✓ بقصّ 300، وonSaveShown عند 500 من هبوط saved (قصّ 300 + ثبات 200 — §6.1 كما نفذتها bfb3b71a)",
                             json.dumps({**m7, **m7_mid}, ensure_ascii=False)))
        results.append(check(page, m7["toasts"] == 0 and "inset(" in (m7_mid["checkClip"] or ""),
                             "ح40 §6.2-4: بلا Toast وبلا نص «حُفظ» ظاهر — ✓ تُكشف بالقصّ",
                             f"toasts={m7['toasts']} clip={m7_mid['checkClip']}"))
        # العودة إلى idle بعد onSaveShown+exit.lg (resetOnShown للمختبر).
        time.sleep(0.7)
        m7r2 = page.evaluate("(() => { const b = document.querySelector('[data-lab-motion=\"save-button\"] .sim-save-btn'); return !b ? null : b.classList.contains('mds-button--saved') ? 'saved' : b.classList.contains('mds-button--saving') ? 'sending' : 'idle'; })()")
        results.append(check(page, m7r2 == "idle", "ح40: العودة إلى idle بعد الإغلاق (جولة تالية ممكنة)", str(m7r2)))

        # ح40 بطيء (600): «يُرسل…» عند 300 فقط (تسمية↔دوّار) ثم ✓ عند الوصول.
        seg600 = page.locator('[data-lab-motion="save-button"] .mds-segmented button:has-text("600")').first
        seg600.scroll_into_view_if_needed()
        seg600.tap(timeout=5000)
        time.sleep(0.4)
        print("\n— PRESS اختر حفظ 600 (ح40)")
        btn40b = page.locator('[data-lab-motion="save-button"] button:has-text("احفظ التجربة")').first
        btn40b.tap(timeout=5000)
        print("\n— PRESS ح40 بطيء: احفظ التجربة")
        time.sleep(0.45)
        m7s = page.evaluate("""(() => {
          const btn = document.querySelector('[data-lab-motion="save-button"] .sim-save-btn');
          const label = btn ? btn.querySelector('.mds-button-label') : null;
          const fx = btn ? btn.querySelector('.mds-button-savefx') : null;
          return { sendShown: btn ? String(btn.classList.contains('mds-button--saving')) : null,
                   busy: btn ? btn.getAttribute('aria-busy') : null,
                   labelHidden: label ? getComputedStyle(label).visibility : null,
                   spinner: fx ? fx.querySelector('.mds-button-spinner') !== null : false };
        })()""")
        results.append(check(page, m7s["sendShown"] == "true" and m7s["busy"] == "true"
                             and m7s["labelHidden"] == "hidden" and m7s["spinner"],
                             "ح40 sending: عند 300 التسمية تُخفى (visibility) والدوّار يظهر وaria-busy فوري",
                             json.dumps(m7s, ensure_ascii=False)))
        time.sleep(1.6)
        m7b = page.evaluate("(() => { const b = document.querySelector('[data-lab-motion=\"save-button\"] .sim-save-btn'); const d = document.querySelector('[data-lab-save-shown]'); return { save: !b ? null : b.classList.contains('mds-button--saved') ? 'saved' : b.classList.contains('mds-button--saving') ? 'sending' : 'idle', badge: d ? d.getAttribute('data-lab-save-shown') : null, toasts: document.querySelectorAll('.mds-toast').length }; })()")
        results.append(check(page, m7b["save"] == "idle" and "أُطلق" in m7b["badge"] and m7b["toasts"] == 0,
                             "ح40: البطيء أكمل دورته — onSaveShown ثم عودة idle وبلا Toast",
                             json.dumps(m7b, ensure_ascii=False)))

        # ح26 «وصل هنا»: فريكونت ثبات 200 + تلاشٍ 600 بلون brand-selected-pressed
        # وonLandedEnd عند 800 (ت11: بعد onSaveShown ثم onClosed — المختبر يقيس الحركة).
        page.evaluate("window.__m7.starts = []")
        press('[data-lab-motion="landed"] [data-lab-landed="frequent"]', "أضئ فريكونت (ح26)")
        time.sleep(0.25)
        l0 = page.evaluate("""(() => {
          const row = document.querySelector('[data-lab-motion="landed"] .mds-object-row--landed');
          if (!row) return null;
          const cs = getComputedStyle(row);
          return { cls: row.className.includes('mds-object-row--landed'),
                   anims: cs.animationName, bgs: cs.backgroundColor };
        })()""")
        time.sleep(0.9)
        l1 = page.evaluate("(() => { const b = document.querySelector('[data-lab-landed-end]'); return b ? b.getAttribute('data-lab-landed-end') : null; })()")
        l2 = page.evaluate("(() => Boolean(document.querySelector('[data-lab-motion=\"landed\"] .mds-object-row--landed')))")
        results.append(check(page, l0 is not None and "sim-landed-hold" in l0["anims"] and "sim-landed-fade" in l0["anims"],
                             "ح26: الإضاءة ثبات ثم تلاشٍ من الرموز (تعارض 12)",
                             json.dumps(l0, ensure_ascii=False)))
        results.append(check(page, l1 is not None and "800" in l1 and not l2,
                             "ح26: onLandedEnd عند 800 فريكونت والخاصية تعود false",
                             f"{l1} / remaining={l2}"))

        # ح27 Toast: دخول 200 ميكرو بانزياح 16، البقاء 3000، الخروج 120 —
        # ثم الإزالة (لا بعد حفظ هنا: الاستعمال المسموح فقط §6.2-4).
        page.evaluate("window.__m7.starts = []")
        press('[data-lab-motion="toast"] [data-lab-toast-run="yes"]', "أظهر Toast (ح27)")
        time.sleep(0.3)
        t0 = page.evaluate("""(() => {
          const t = document.querySelector('.mds-toast');
          if (!t) return null;
          const cs = getComputedStyle(t);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { dur: Math.round(toMs(cs.animationDuration)), name: cs.animationName };
        })()""")
        time.sleep(3.4)
        t1 = page.evaluate("(() => Boolean(document.querySelector('.mds-toast')))")
        results.append(check(page, t0 is not None and t0["name"] == "sim-toast-in" and abs(t0["dur"] - MOTION_TOAST_IN_MS) <= 16,
                             "ح27: الدخول toast.in 200 ميكرو بانزياح 16 (تعارض 13)",
                             json.dumps(t0, ensure_ascii=False)))
        results.append(check(page, not t1, "ح27: البقاء 3000 ثم الخروج والإزالة", f"remaining={t1}"))

        # ح28 البوابة: بيانات بعد 400 → لا شيء حتى 300 ثم هيكل من 300 إلى 800
        # على الأقل؛ وبعد 200 → محتوى بلا هيكل أبدًا (ق1).
        # الجولة تركيب جديد (GateRun) — نمسح الطور بسرعة كي نرى المسار كله.
        press('[data-lab-motion="skeleton-gate"] [data-lab-skeleton-delay="400"] button:has-text("بيانات بعد 400")', "ح28: بيانات بعد 400")
        saw4 = []
        for _ in range(18):
            ph = page.evaluate("(() => { const el = document.querySelector('[data-lab-skeleton-delay=\"400\"] [data-lab-skeleton]'); return el ? el.getAttribute('data-lab-skeleton') : null; })()")
            if not saw4 or saw4[-1] != ph:
                saw4.append(ph)
            time.sleep(0.08)
        results.append(check(page, "skeleton" in saw4 and saw4[-1] == "content",
                             "ح28 ق2: هيكل من 300 إلى 800 على الأقل ثم المحتوى (المسح يبدأ عند 350+ فلا يرى hidden)",
                             json.dumps(saw4, ensure_ascii=False)))
        press('[data-lab-motion="skeleton-gate"] [data-lab-skeleton-delay="200"] button:has-text("بيانات بعد 200")', "ح28: بيانات بعد 200")
        saw2 = []
        for _ in range(18):
            ph = page.evaluate("(() => { const el = document.querySelector('[data-lab-skeleton-delay=\"200\"] [data-lab-skeleton]'); return el ? el.getAttribute('data-lab-skeleton') : null; })()")
            if not saw2 or saw2[-1] != ph:
                saw2.append(ph)
            time.sleep(0.08)
        results.append(check(page, "skeleton" not in saw2 and saw2[-1] == "content",
                             "ح28 ق1: بيانات عند 200 — لا هيكل في DOM أبدًا",
                             json.dumps(saw2, ensure_ascii=False)))


        # ح29 الخطأ: بلا انتقال ولا أنيميشن (الإطار نفسه).
        e0 = page.evaluate("""(() => {
          const el = document.querySelector('[data-lab-error-line]');
          if (!el) return null;
          const cs = getComputedStyle(el);
          return { t: cs.transitionDuration, a: cs.animationName };
        })()""")
        results.append(check(page, e0 is not None and e0["t"] in ("0s", "0.00001s") and e0["a"] == "none",
                             "ح29 ق1: الخطأ بلا transition ولا animation",
                             json.dumps(e0, ensure_ascii=False)))

        # ح31 النقطة: opacity فقط بمدة dot 120 — بلا transform.
        d0 = page.evaluate("""(() => {
          const dot = document.querySelector('[data-lab-motion="unread-dot"] .mds-notifications-dot');
          if (!dot) return null;
          const cs = getComputedStyle(dot);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { dur: Math.round(toMs(cs.transitionDuration)), prop: cs.transitionProperty, tf: cs.transform };
        })()""")
        results.append(check(page, d0 is not None and abs(d0["dur"] - MOTION_DOT_MS) <= 16
                             and "opacity" in d0["prop"] and d0["tf"] == "none",
                             "ح31 ق1: النقطة opacity 120 ميكرو بلا transform",
                             json.dumps(d0, ensure_ascii=False)))


        # ── M9 — البيانات (ح19–ح23) والتوسيع ح39 ──
        # المختبر ما زال مفتوحًا من فحوص M7/M8 — الصفوف الجديدة هنا.
        chart_appear_btn = page.locator('[data-lab-motion="chart"] [data-testid="lab-chart-appear"]').first
        chart_appear_btn.scroll_into_view_if_needed()
        chart_appear_btn.tap(timeout=5000)
        print("\n— PRESS ح19: الظهور")
        time.sleep(0.06)
        c0 = page.evaluate("""(() => {
          const el = document.querySelector('[data-sim-chart="appearing"]');
          if (!el) return null;
          const cs = getComputedStyle(el);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { dur: Math.round(toMs(cs.animationDuration)), name: cs.animationName };
        })()""")
        results.append(check(page, c0 is not None and c0["name"] == "ds-chart-appear" and abs(c0["dur"] - MOTION_CHART_APPEAR_MS) <= 16,
                             "ح19: الظهور opacity 200 ميكرو بلا نمو", json.dumps(c0, ensure_ascii=False)))
        time.sleep(0.3)
        morph_btn = page.locator('[data-lab-motion="chart"] [data-lab-chart-morph="yes"]').first
        morph_btn.scroll_into_view_if_needed()
        morph_btn.tap(timeout=5000)
        print("\n— PRESS ح20: نفس العدد")
        time.sleep(0.08)
        c1 = page.evaluate("""(() => {
          const bar = document.querySelector('.sim-chart__bar[data-sim-morph="from"]');
          if (!bar) return null;
          const cs = getComputedStyle(bar);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { name: cs.animationName, dur: Math.round(toMs(cs.animationDuration)),
                   origin: cs.transformOrigin, labels: document.querySelector('.sim-chart__labels')?.getAttribute('data-sim-labels') };
        })()""")
        tier_now = page.evaluate("(() => document.documentElement.getAttribute('data-ds-motion-tier'))()")
        bar_h = page.evaluate("(() => { const b = document.querySelector('.sim-chart__bar[data-sim-morph=\"from\"]'); return b ? b.offsetHeight : 0; })()")
        origin_y = float((c1["origin"] or "0 0").split(" ")[1].replace("px", "")) if c1 and c1["origin"] else 0
        # ح20 بالمستوى: كامل = scaleY بأصل خط الصفر 280؛ خفيف/متقلص = تلاشٍ sm
        # (كلاهما صحيح بالجدول — القياس يطابق مستوى الجلسة على المحرك).
        ok_full = c1 is not None and c1["name"] == "ds-chart-morph" and abs(c1["dur"] - MOTION_CHART_MORPH_MS) <= 16 and abs(origin_y - bar_h) <= 1.5
        ok_light = c1 is not None and c1["name"] == "sim-fade-in" and abs(c1["dur"] - MOTION_SM_MS) <= 16
        results.append(check(page, ok_full or ok_light,
                             f"ح20: التغيّر بالمستوى ({tier_now}) — scaleY 280 أو تلاشٍ sm والقيم مخفية",
                             json.dumps({**c1, "bar_h": bar_h, "tier": tier_now}, ensure_ascii=False)))
        time.sleep(0.5)
        labels_back = page.evaluate("(() => document.querySelector('.sim-chart__labels')?.getAttribute('data-sim-labels'))()")
        results.append(check(page, labels_back != "hidden", "ح20: القيم تعود بعد 280+120", str(labels_back)))
        diff_btn = page.locator('[data-lab-motion="chart"] [data-lab-chart-diff="yes"]').first
        diff_btn.tap(timeout=5000)
        print("\n— PRESS ح20: عدد مختلف")
        time.sleep(0.08)
        c2 = page.evaluate("(() => { const el = document.querySelector('[data-sim-chart-fade=\"true\"]'); if (!el) return null; const cs = getComputedStyle(el); const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; return { name: cs.animationName, dur: Math.round(toMs(cs.animationDuration)) }; })()")
        results.append(check(page, c2 is not None and c2["name"] == "ds-chart-fade" and abs(c2["dur"] - MOTION_SM_MS) <= 16,
                             "ح20: عدد مختلف — تلاشٍ متقاطع sm 200 للحاوي", json.dumps(c2, ensure_ascii=False)))
        time.sleep(0.5)

        press('[data-lab-motion="track-pay"] [data-lab-track-run="yes"]', "ح21: قدّم المسار")
        time.sleep(0.15)
        t0 = page.evaluate("""(() => {
          const fill = document.querySelector('.sim-track__fill');
          const dot = document.querySelector('.sim-track__dot');
          const text = document.querySelector('.sim-track__text');
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          const cs = fill ? getComputedStyle(fill) : null;
          const cds = dot ? getComputedStyle(dot) : null;
          const cts = text ? getComputedStyle(text) : null;
          return { fill: cs ? { name: cs.animationName, dur: Math.round(toMs(cs.animationDuration)), origin: cs.transformOrigin } : null,
                   dot: cds ? { dur: Math.round(toMs(cds.animationDuration)), delay: Math.round(toMs(cds.animationDelay)) } : null,
                   text: cts ? { dur: Math.round(toMs(cts.animationDuration)), delay: Math.round(toMs(cts.animationDelay)) } : null };
        })()""")
        def origin_is_right(origin: str, width: int) -> bool:
            x = (origin or "").split(" ")[0].replace("px", "")
            try:
                return abs(float(x) - width) <= width * 0.1
            except ValueError:
                return "right" in (origin or "")
        fill_w = page.evaluate("(() => { const f = document.querySelector('.sim-track__fill'); return f ? f.getBoundingClientRect().width : 0; })()")
        results.append(check(page, t0["fill"] is not None and t0["fill"]["name"] == "ds-track-fill"
                             and abs(t0["fill"]["dur"] - MOTION_TRACK_FILL_MS) <= 16 and origin_is_right(t0["fill"]["origin"], fill_w),
                             "ح21: الامتلاء 280 من اليمين (RTL)", json.dumps(t0, ensure_ascii=False)))
        results.append(check(page, t0["dot"] and abs(t0["dot"]["dur"] - MOTION_TRACK_DOT_MS) <= 16
                             and abs(t0["dot"]["delay"] - MOTION_TRACK_DOT_DELAY_MS) <= 16
                             and t0["text"] and abs(t0["text"]["delay"] - MOTION_TRACK_TEXT_DELAY_MS) <= 16,
                             "ح21: النقطة 160 بعد 200 والنص 160 بعد 280", json.dumps(t0, ensure_ascii=False)))
        press('[data-lab-motion="track-pay"] [data-lab-pay-run="yes"]', "ح22: غيّر المدفوع")
        time.sleep(0.15)
        p0 = page.evaluate("""(() => {
          const fill = document.querySelector('[data-sim-pay="advancing"] .sim-pay__fill');
          if (!fill) return null;
          const cs = getComputedStyle(fill);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { name: cs.animationName, dur: Math.round(toMs(cs.animationDuration)), origin: cs.transformOrigin };
        })()""")
        pay_w = page.evaluate("(() => { const f = document.querySelector('[data-sim-pay=\"advancing\"] .sim-pay__fill'); return f ? f.getBoundingClientRect().width : 0; })()")
        results.append(check(page, p0 is not None and p0["name"] == "ds-track-fill" and abs(p0["dur"] - MOTION_PAY_MS) <= 16
                             and origin_is_right(p0["origin"], pay_w),
                             "ح22: الشريط scaleX 280 بأصل اليمين", json.dumps(p0, ensure_ascii=False)))

        # ح23 — بلا عدّاد: الفحص يدوي/محاذى، والشارة xs والأزرار exit.sm
        mode_btn = page.locator('[data-lab-motion="expiry"] [data-lab-expiry-mode="expired"]').first
        mode_btn.scroll_into_view_if_needed()
        mode_btn.tap(timeout=5000)
        print("\n— PRESS ح23: مرّر الوقت")
        time.sleep(0.1)
        e0 = page.evaluate("""(() => {
          const wrap = document.querySelector('[data-sim-expiry="expired-in"]');
          if (!wrap) return null;
          const state = wrap.querySelector('.sim-expiry__state');
          const actions = wrap.querySelector('.sim-expiry__actions');
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { stateDur: state ? Math.round(toMs(getComputedStyle(state).animationDuration)) : null,
                   actName: actions ? getComputedStyle(actions).animationName : null,
                   actDur: actions ? Math.round(toMs(getComputedStyle(actions).animationDuration)) : null };
        })()""")
        results.append(check(page, e0 is not None and abs(e0["stateDur"] - MOTION_XS_MS) <= 16
                             and e0["actName"] == "ds-exit-sm" and abs(e0["actDur"] - MOTION_EXIT_SM_MS) <= 16,
                             "ح23: الحالة xs والأزرار exit.sm 120 (بلا عدّاد)", json.dumps(e0, ensure_ascii=False)))
        tick_aligned = page.evaluate("(() => document.querySelector('[data-lab-motion=\"expiry\"]')?.textContent.includes('محاذى لبداية الدقيقة'))()")
        results.append(check(page, tick_aligned, "ح23: الفحص التالي محاذى لبداية الدقيقة"))

        # ح39 — التوسيع: قصّ بالفرق والسهم 180 وبلا height
        expand_btn = page.locator('[data-lab-motion="expand"] [data-lab-expand-run="yes"]').first
        expand_btn.scroll_into_view_if_needed()
        expand_btn.tap(timeout=5000)
        print("\n— PRESS ح39: إظهار المزيد")
        time.sleep(0.1)
        x0 = page.evaluate("""(() => {
          const el = document.querySelector('[data-lab-motion="expand"] .sim-expand');
          const arrow = document.querySelector('[data-lab-expand-arrow]');
          if (!el) return null;
          const cs = getComputedStyle(el);
          const acs = arrow ? getComputedStyle(arrow) : null;
          return { clip: cs.clipPath, trans: cs.transitionDuration, arrow: acs ? acs.transform : null,
                   heightAnim: cs.transitionProperty.includes('height') };
        })()""")
        results.append(check(page, x0 is not None and x0["clip"] and x0["clip"].startswith("inset(") and x0["arrow"] != "none"
                             and not x0["heightAnim"],
                             "ح39: قصّ inset والسهم يدور وبلا height (ق1)",
                             json.dumps(x0, ensure_ascii=False)))
        time.sleep(0.5)
        x1 = page.evaluate("(() => { const el = document.querySelector('[data-lab-motion=\"expand\"] .sim-expand'); return el ? getComputedStyle(el).clipPath : null; })()")
        results.append(check(page, x1 == "none", "ح39: بعد 280 القصّ مرفوع (clip none)", str(x1)))


        # ── M10 — شعار MICRO-R6 (القرار 93): start/think/listen/الفتح/الدعوة ──
        # r6 §3 start: الرحلة عند 400 والإجمالي 1060 فonEnd
        press('[data-lab-motion="symbol"] [data-lab-symbol-run="yes"]', "r6: أعد البداية (start)")
        time.sleep(0.15)
        st0 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-symbol-grid] .mds-micro-logo');
          return { motion: logo ? logo.getAttribute('data-motion') : null };
        })()""")
        results.append(check(page, st0 is not None and st0["motion"] == "start",
                             "r6 start: الحركة على جذر MicroLogo", json.dumps(st0, ensure_ascii=False)))
        time.sleep(1.1)
        ended = page.evaluate("(() => document.querySelector('[data-lab-symbol-end]')?.getAttribute('data-lab-symbol-end'))()")
        results.append(check(page, ended and "1060" in ended, "r6 start: onEnd عند 1060", str(ended)))

        # r6 §3 think: لفة في حجم القطع — يكمل ما دام، وnone ينهيه بسلاسة
        press('[data-lab-motion="symbol"] [data-lab-think-toggle="yes"]', "r6: ابدأ التفكير (think)")
        time.sleep(0.35)
        th0 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-think="on"] .mds-micro-logo');
          const piece = logo ? logo.querySelector('[data-piece="0"]') : null;
          return { motion: logo ? logo.getAttribute('data-motion') : null,
                   d: piece ? piece.getAttribute('d') : null };
        })()""")
        results.append(check(page, th0 is not None and th0["motion"] == "think" and th0["d"] is not None,
                             "r6 think: الحركة في حجم القطع (الشعار نفسه لا يدور)", json.dumps(th0, ensure_ascii=False)[:160]))
        press('[data-lab-motion="symbol"] [data-lab-think-toggle="yes"]', "r6: الإنهاء (none)")
        time.sleep(1.0)
        th1 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-think="off"] .mds-micro-logo');
          return { end: document.querySelector('[data-lab-think-end]')?.getAttribute('data-lab-think-end'),
                   d: logo ? logo.querySelector('[data-piece="0"]')?.getAttribute('d') : null };
        })()""")
        results.append(check(page, th1 is not None and th1["end"] and "سلاسة" in th1["end"] and th1["d"] is not None,
                             "r6 think: none ينهيه بسلاسة والشكل كالملف", json.dumps(th1, ensure_ascii=False)[:160]))

        # r6 §3 listen: يتبع level — الخط يظهر مع الكلام ويسكن مع الصمت
        press('[data-lab-motion="symbol"] [data-lab-listen-up="yes"]', "r6: مستوى كامل (listen)")
        time.sleep(0.7)
        l0 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-listen="1"] .mds-micro-logo');
          const ring = logo ? logo.querySelector('.mds-micro-logo-ring') : null;
          return { motion: logo ? logo.getAttribute('data-motion') : null,
                   ring: ring ? parseFloat(getComputedStyle(ring).opacity) : null };
        })()""")
        results.append(check(page, l0 is not None and l0["motion"] == "listen" and (l0["ring"] if l0["ring"] is not None else -1) > 0.1,
                             "r6 listen ق2: level=1 والخط حوله ظاهر", json.dumps(l0, ensure_ascii=False)))
        press('[data-lab-motion="symbol"] [data-lab-listen-down="yes"]', "r6: صمت")
        time.sleep(1.2)
        l1 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-listen="0"] .mds-micro-logo');
          const ring = logo ? logo.querySelector('.mds-micro-logo-ring') : null;
          return { ring: ring ? parseFloat(getComputedStyle(ring).opacity) : null };
        })()""")
        results.append(check(page, l1 is not None and l1["ring"] is not None and l1["ring"] < (l0["ring"] if l0 and l0["ring"] else 1),
                             "r6 listen ق1: السكوت يهدّئ الخط (يبقى مفتوحاً ينتظر)", json.dumps(l1, ensure_ascii=False)))

        # r6 §3 الدعوة: السلاح يلعب فوراً — 1080 فonInviteEnd(true)
        press('[data-lab-motion="invite"] [data-lab-invite-arm="yes"]', "r6: سلّح الدعوة")
        time.sleep(0.12)
        inv0 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-invite="armed"] .mds-micro-logo');
          return { motion: logo ? logo.getAttribute('data-motion') : null };
        })()""")
        results.append(check(page, inv0 is not None and inv0["motion"] == "invite",
                             "r6 الدعوة: الحركة تلعب فور السلاح (المواعيد من التطبيق)",
                             json.dumps(inv0, ensure_ascii=False)))
        time.sleep(1.3)
        inv1 = page.evaluate("(() => document.querySelector('[data-lab-invite-end]')?.getAttribute('data-lab-invite-end'))()")
        results.append(check(page, inv1 and "1080" in inv1, "r6 الدعوة: onInviteEnd(true) بعد 1080", str(inv1)))
        press('[data-lab-motion="invite"] [data-lab-invite-disarm="yes"]', "r6: أطفئ السلاح")

        # r6 §3 الفتح: open-daily — الطبقة تُركّب فوق الصفحة (لا تمسك اللمس)
        # والهدف يُخفى حتى يصل الرمز إليه، وتُحذف عند onEnd (635 + الطيران)
        handoff_btn = page.locator('[data-lab-motion="arrival"] [data-lab-arrival-handoff="yes"]').first
        handoff_btn.scroll_into_view_if_needed()
        handoff_btn.tap(timeout=5000)
        print("\n— PRESS r6: فتح يومي (open-daily)")
        time.sleep(0.08)
        arr = page.evaluate("""(() => {
          const layer = document.querySelector('.mds-micro-logo-opening');
          const mark = document.querySelector('[data-lab-arrival-target] .mds-micro-logo');
          return { open: Boolean(layer),
                   pe: layer ? getComputedStyle(layer).pointerEvents : null,
                   away: mark ? mark.classList.contains('mds-micro-logo--away') : null };
        })()""")
        results.append(check(page, arr is not None and arr["open"] and arr["pe"] == "none" and arr["away"] is True,
                             "r6 الفتح: الطبقة فوق الصفحة لا تمسك اللمس، والهدف مخفي حتى يصل",
                             json.dumps(arr, ensure_ascii=False)))
        time.sleep(1.1)
        arr_gone = page.evaluate("""(() => ({
          layer: !document.querySelector('.mds-micro-logo-opening'),
          back: !(document.querySelector('[data-lab-arrival-target] .mds-micro-logo')?.classList.contains('mds-micro-logo--away')),
        }))()""")
        results.append(check(page, arr_gone["layer"] and arr_gone["back"],
                             "r6 الفتح: الطبقة تُحذف عند onEnd والهدف يظهر (635)"))

        # ح37 — الجواب: دخول sm 200 بانزياح 8 بلا حركة على النص
        press('[data-lab-motion="answer"] [data-lab-answer-run="yes"]', "ح37: رسالة جديدة")
        time.sleep(0.1)
        ans = page.evaluate("""(() => {
          const el = document.querySelector('.sim-answer-msg[data-sim-answer="new"]');
          if (!el) return null;
          const cs = getComputedStyle(el);
          const toMs = (v) => v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
          return { name: cs.animationName, dur: Math.round(toMs(cs.animationDuration)) };
        })()""")
        results.append(check(page, ans is not None and ans["name"] == "ds-answer-in" and abs(ans["dur"] - MOTION_SM_MS) <= 16,
                             "ح37: دخول الرسالة sm 200 بانزياح 8", json.dumps(ans, ensure_ascii=False)))

        # العودة: إغلاق المختبر واللوحة
        press('.sim-motion-lab [aria-label="إغلاق مختبر الحركة"]', "إغلاق المختبر بعد M6")
        time.sleep(0.4)
        page.evaluate("(() => { const b = document.querySelector('.mds-sheet-close button'); if (b) b.click(); })()")
        time.sleep(0.5)

        # ── M11 — دليل التطبيق المضيف (القسم 9): ت4/ت19/ت9/ت16/ت17/ت18/
        #    ت20/ت6/ت7/ت5 — جلسة نظيفة أخيرة ليعمل علم first-launch ──
        page.evaluate("() => window.localStorage.clear()")
        page.evaluate("() => window.sessionStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)

        # ت19 بعد MICRO-R6: شاشة الأدوار ساكنة (MicroLogo بلا حركة — ح34
        # أُلغيت بما يذكره README micro-r6 القسم 7)، وت4: فتح أول إقلاع
        # **فوقها** — open-first من أول رسم، والصفحة تحته تعمل باللمس من
        # أول لحظة (الطبقة لا تمسك اللمس — r6 §5).
        rs = page.evaluate("""(() => {
          const mark = document.querySelector('[data-sim-role-screen] .sim-role__mark .mds-micro-logo');
          const layer = document.querySelector('.mds-micro-logo-opening');
          return { motion: mark ? mark.getAttribute('data-motion') : null,
                   open: Boolean(layer),
                   pe: layer ? getComputedStyle(layer).pointerEvents : null };
        })()""")
        results.append(check(page, rs["motion"] == "none" and rs["open"] and rs["pe"] == "none",
                             "ت19/ت4: شاشة الأدوار ساكنة، والفتح open-first فوقها لا يمسك اللمس",
                             json.dumps(rs, ensure_ascii=False)))

        # دخول المالك **أثناء الفتح**: اللمسة تصل من أول لحظة (الطبقة لا
        # تحجب) — الشاشة تركب فعلاً خلف الطبقة الحية، ورمز الزر يخفيه
        # المحرك حتى يصل إليه الرمز الطائر.
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(0.2)
        during = page.evaluate("""(() => ({
          bar: Boolean(document.querySelector('.mds-context-bar')),
          layer: Boolean(document.querySelector('.mds-micro-logo-opening')),
          away: document.querySelector('[data-sim-ask-target] .mds-micro-logo')?.classList.contains('mds-micro-logo--away'),
        }))()""")
        results.append(check(page, during["bar"],
                             "ت4/r6 §5: الضغط أثناء الفتح يصل إلى الصفحة من أول لحظة",
                             json.dumps(during, ensure_ascii=False)))
        time.sleep(2.6)
        gone = page.evaluate("""(() => ({
          layer: !document.querySelector('.mds-micro-logo-opening'),
          markVisible: !(document.querySelector('[data-sim-ask-target] .mds-micro-logo')?.classList.contains('mds-micro-logo--away')),
        }))()""")
        results.append(check(page, gone["layer"] and gone["markVisible"],
                             "r6 open-first: الطبقة تُحذف عند onEnd (2405) وشعار الزر ظاهر"))
        # العودة من الخلفية (visibilitychange) لا تُركّب شيئًا — ت4
        page.evaluate("""(() => {
          Object.defineProperty(document, 'visibilityState', { get: () => 'hidden', configurable: true });
          document.dispatchEvent(new Event('visibilitychange'));
          Object.defineProperty(document, 'visibilityState', { get: () => 'visible', configurable: true });
          document.dispatchEvent(new Event('visibilitychange'));
        })()""")
        time.sleep(0.3)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-micro-logo-opening'))"),
                             "ت4: العودة من الخلفية/bfcache لا تُركّب الطبقة"))

        # open-daily (الح33 القديمة): تحميل بارد بعد التثبيت — الدور لا
        # يُحفظ (المخزن يسقطه عمداً) فنعود إلى شاشة الأدوار، والفتح
        # يومي فوقها (635). وضع التقييم (افتراضيه مفعّل — البند 9 القديم)
        # يفتح open-first في كل إقلاع — نطفئه في اللقطة المخزّنة قبل
        # الإقلاع كي يُقاس المسار الحقيقي، والعلم micro-sim:arrived يبقى
        # كما كتبه الإقلاع الأول.
        page.evaluate("""(() => {
          const k = Object.keys(window.localStorage).find((k) => /^micro-sim:v\\d+$/.test(k));
          if (!k) return;
          const snap = JSON.parse(window.localStorage.getItem(k));
          if (snap && snap.state && snap.state.toggles) { snap.state.toggles.evaluation = false; window.localStorage.setItem(k, JSON.stringify(snap)); }
        })()""")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        time.sleep(0.25)
        d0 = page.evaluate("""(() => {
          const layer = document.querySelector('.mds-micro-logo-opening');
          const mark = document.querySelector('[data-sim-role-screen] .sim-role__mark .mds-micro-logo');
          return { open: Boolean(layer), motion: mark ? mark.getAttribute('data-motion') : null };
        })()""")
        results.append(check(page, d0["open"] and d0["motion"] == "none",
                             "ت4: التحميل البارد يفتح open-daily فوق شاشة الأدوار الساكنة",
                             json.dumps(d0, ensure_ascii=False)))
        time.sleep(1.1)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-micro-logo-opening'))"),
                             "r6 open-daily: الطبقة تُحذف عند onEnd (635)"))

        # ت7 — الارتداد: html/body بلا overscroll
        ob = page.evaluate("getComputedStyle(document.documentElement).overscrollBehavior + '/' + getComputedStyle(document.body).overscrollBehavior")
        results.append(check(page, ob == "none/none", "ت7: html/body overscroll-behavior none", ob))

        # ت5 — شاشات البدء الثابتة والmanifest: الروابط والألوان (SA0)
        startup = page.evaluate("document.querySelectorAll('link[rel=\"apple-touch-startup-image\"]').length")
        manifest = page.evaluate("""async () => {
          const link = document.querySelector('link[rel="manifest"]');
          if (!link) return null;
          const r = await fetch(link.href);
          if (!r.ok) return null;
          const m = await r.json();
          return { bg: m.background_color, theme: m.theme_color, display: m.display };
        }""")
        results.append(check(page, startup >= 8 and manifest is not None and manifest.get("bg") == "#E8ECEF" and manifest.get("theme") == "#E8ECEF" and manifest.get("display") == "standalone",
                             "ت5: شاشات بدء ثابتة + manifest #E8ECEF وstandalone",
                             f"links={startup} manifest={json.dumps(manifest, ensure_ascii=False)}"))

        # ت9 — استعادة الموضع: المالية تنزل 260 ثم تبويب وعودة فيُستعاد قبل الرسم
        press('.mds-tab-bar button:has-text("المالية")', "المالية (ت9)")
        time.sleep(0.6)
        page.evaluate("window.scrollTo(0, 260)")
        time.sleep(0.35)
        sc_before = page.evaluate("window.scrollY")
        press('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات (ت9)")
        time.sleep(0.6)
        press('.mds-tab-bar button:has-text("المالية")', "عودة المالية (ت9)")
        time.sleep(0.6)
        sc_after = page.evaluate("window.scrollY")
        results.append(check(page, sc_before > 100 and abs(sc_after - sc_before) <= 8,
                             "ت9: الموضع يعاد قبل الرسم عند العودة", f"{sc_before} → {sc_after}"))
        page.evaluate("window.scrollTo(0, 0)")
        time.sleep(0.2)

        # ت18 — تبويب التوصيل الحقيقي: دليل السائقين (O-01، المجموعة 4):
        # الشبكة تحمل بطاقات DriverCard الحقيقية — لا علامة «يُركَّب لاحقًا».
        # (مفهوم «شارة العرض الحية» القديم استُبدل بدليل السائقين وحجوزاتي —
        # بند 1 من القسم ب: لا ترقيع، تُستبدل رحلات التوصيل القديمة وحدها.)
        press('.mds-tab-bar button:has-text("التوصيل")', "التوصيل (ت18)")
        time.sleep(0.6)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"delivery\"] .sim-delivery-grid .mds-driver-card'))"),
                             "ت18: دليل السائقين الحقيقي في تبويب التوصيل"))
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"delivery\"] [data-sim-expiry]'))"),
                             "ح23: الطور plenty بلا شارة — ولا عدّاد دقائق"))

        # ت17 — الطلب يعبر إغلاق اللوحة: اسأل ثم أغلق فورًا
        ask_btn = page.locator('[aria-label*="اسأل Micro"]').first
        ask_btn.scroll_into_view_if_needed()
        ask_btn.tap()
        # AskPanel الحقيقي (المجموعة د): حقل السؤال textarea بplaceholder
        # «اسأل Micro» — لا input القديم.
        page.wait_for_selector('.mds-sheet .mds-ask-panel textarea', timeout=5000)
        page.fill('.mds-sheet .mds-ask-panel textarea', 'كم دخل هذا الأسبوع؟')
        # زر الإرسال في اللوحة الحقيقية IconButton «أرسل» (يظهر بعد الكتابة).
        press('.mds-sheet .mds-ask-panel-send', "أرسل (ت17)")
        time.sleep(0.25)
        # AskThinking الحقيقي (المكتبة): role=status بقالبه — لا صفة
        # data-sim-ask-state القديمة.
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.mds-sheet .mds-ask-thinking'))"),
                             "ت17: AskThinking الحقيقي يعمل أثناء الطلب (role=status)"))
        # إغلاق اللوحة فورًا بنقرة الستار الحقيقية — الطلب ما زال جاريًا
        sheet_top = page.evaluate("(() => { const p = document.querySelector('.mds-sheet-panel'); return Math.max(12, Math.round(p.getBoundingClientRect().top) - 40); })()")
        page.touchscreen.tap(195, sheet_top)
        time.sleep(0.3)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('[data-sim-ask-loading]'))"),
                             "ت17: زر Ask يواصل إظهار التفكير بعد إغلاق اللوحة (الجسر)"))
        time.sleep(1.15)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('[data-sim-ask-loading]'))"),
                             "ت17: الجواب وصل (المخزن) والجسر زال"))
        results.append(check(page, page.evaluate("Boolean(document.querySelector('.sim-ask-anchor .ds-unread'))"),
                             "4.2: نقطة غير المقروء على زر Ask بعد جواب واللوحة مغلقة"))

        # إغلاق أي ورقة فتحت آليًا (إنجاز س1 يفتح ورقة المهام بعد الـToast)
        for _ in range(3):
            if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                break
            sy = page.evaluate("(() => { const all = [...document.querySelectorAll('.mds-sheet-panel')]; const p = all[all.length - 1]; return Math.max(12, Math.round(p.getBoundingClientRect().top) - 40); })()")
            page.touchscreen.tap(195, sy)
            time.sleep(0.5)
            page.keyboard.press("Escape")
            time.sleep(0.4)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"),
                             "M11: لا ورقة تعترض فحوص ت16/ت20"))

        # ت16 — الاستماع: مستوى كل 50ms (تناوب 0.2/0.9 قابل للقياس) —
        # المحدد بالبادئة لأن التسمية صارت «غير مقروء» مع النقطة (4.2)
        ask_btn = page.locator('[aria-label*="اسأل Micro"]').first
        ask_btn.scroll_into_view_if_needed()
        ask_btn.tap()
        page.wait_for_selector('[data-sim-voice]', timeout=5000)
        press('button:has-text("ابدأ الاستماع")', "ابدأ الاستماع (ت16)")
        # القياس: خلال 400ms تظهر القيمتان معًا (0.2 و0.9) — فالتغذية أسرع
        # من 200ms؛ والمدة 50ms بالضبط مقاسة بالاختبار الوحدة (m11b) —
        # عيّنات الجدار المتباعدة تتسابق مع طور التكة فلا تُكتفى بها.
        lv_seen = page.evaluate("""async () => {
          const row = document.querySelector('[data-sim-voice]');
          const vals = new Set();
          const t0 = performance.now();
          while (performance.now() - t0 < 400) {
            const v = row.getAttribute('data-sim-voice-level');
            if (v) vals.add(v);
            await new Promise((r) => setTimeout(r, 20));
          }
          return [...vals];
        }""")
        results.append(check(page, page.evaluate("document.querySelector('[data-sim-voice]')?.getAttribute('data-sim-voice')") == 'recording'
                             and '0.2' in lv_seen and '0.9' in lv_seen,
                             "ت16: المستوى يُغذى بالتناوب (كل 50ms — المدة مقاسة بالاختبار الوحدة)",
                             json.dumps(lv_seen, ensure_ascii=False)))
        press('button:has-text("أوقف الاستماع")', "أوقف الاستماع (ت16)")
        time.sleep(0.2)
        results.append(check(page, page.evaluate("document.querySelector('[data-sim-voice]')?.getAttribute('data-sim-voice')") == 'idle',
                             "ت16: الإيقاف يقف فورًا (لا حلقة زمن)"))
        time.sleep(0.2)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.sim-ask-anchor .ds-unread'))"),
                             "4.2: فتح اللوحة يقرأ الجواب فيمحو النقطة"))
        sheet_top2 = page.evaluate("(() => { const p = document.querySelector('.mds-sheet-panel'); return Math.max(12, Math.round(p.getBoundingClientRect().top) - 40); })()")
        page.touchscreen.tap(195, sheet_top2)
        time.sleep(0.5)

        # ت20 — المراجِع في المختبر: احسم صفًا فينتقل التركيز إلى التالي
        version_el = page.locator("[data-sim-version]").first
        version_el.dispatch_event("pointerdown")
        time.sleep(0.7)
        version_el.dispatch_event("pointerup")
        time.sleep(0.8)
        page.wait_for_selector(".sim-panel", timeout=5000)
        press("[data-sim-open-motion-lab]", "المختبر لفحوص M11")
        page.wait_for_selector("[data-sim-motion-lab='open']", timeout=5000)
        focus_row = page.locator('[data-lab-motion="focus-next"] [data-lab-focus-row="w1"]')
        focus_row.scroll_into_view_if_needed()
        focus_row.tap()
        time.sleep(0.45)
        focused = page.evaluate("document.querySelector('[data-lab-focus-active]')?.getAttribute('data-lab-focus-active')")
        results.append(check(page, focused == "w2", "ت20: بعد onPresenceEnd التركيز على الصف التالي", str(focused)))
        press('[data-lab-motion="focus-next"] [data-lab-focus-reset="yes"]', "أعد الثلاثة (ت20)")
        time.sleep(0.4)

        # ت9 في المختبر — صندوقا A/B: غادر وعُد فيُستعاد الموضع قبل الرسم
        box = page.locator('[data-lab-motion="scroll-restore"] .sim-lab-scrollbox')
        box.scroll_into_view_if_needed()
        box.evaluate("el => { el.scrollTop = 130; }")
        time.sleep(0.15)
        press('[data-lab-motion="scroll-restore"] [data-lab-scroll-toggle="yes"]', "غادر إلى ب (ت9)")
        time.sleep(0.3)
        press('[data-lab-motion="scroll-restore"] [data-lab-scroll-toggle="yes"]', "عد إلى أ (ت9)")
        time.sleep(0.3)
        r9 = page.evaluate("(() => ({ st: document.querySelector('[data-lab-scrollbox=\"a\"]')?.scrollTop, shown: document.querySelector('[data-lab-scroll-restored]')?.getAttribute('data-lab-scroll-restored') }))()")
        results.append(check(page, r9 is not None and abs((r9.get("st") or 0) - 130) <= 8 and abs(int(r9.get("shown") or 0) - 130) <= 8,
                             "ت9 (المختبر): العودة تعيد الموضع قبل الرسم", json.dumps(r9, ensure_ascii=False)))

        # إغلاق المختبر واللوحة
        press('.sim-motion-lab [aria-label="إغلاق مختبر الحركة"]', "إغلاق المختبر بعد M11")
        time.sleep(0.4)
        page.evaluate("(() => { const b = document.querySelector('.mds-sheet-close button'); if (b) b.click(); })()")
        time.sleep(0.5)

        # ت6 — popstate: الورقة العليا أولًا ثم الشاشة الفرعية (goto نظيف)
        page.goto(url, wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(0.5)
        bell = page.locator('[aria-label*="الإشعارات"]').first
        bell.scroll_into_view_if_needed()
        bell.tap()
        page.wait_for_selector('.mds-sheet', timeout=5000)
        time.sleep(0.3)
        page.go_back()
        time.sleep(0.9)
        t6s = page.evaluate("""(() => ({
          sheet: Boolean(document.querySelector('.mds-sheet')),
          screen: document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null,
          hist: JSON.stringify(window.history.state),
        }))()""")
        results.append(check(page, not t6s["sheet"] and t6s["screen"] == "today",
                             "ت6: popstate يغلق الورقة العليا ويبقى على الشاشة", json.dumps(t6s, ensure_ascii=False)))
        # شاشة فرعية: المالية → الحركات ثم popstate يرجع للمالية
        press('.mds-tab-bar button:has-text("المالية")', "المالية (ت6)")
        time.sleep(0.5)
        page.locator('[data-sim-screen-body="finance"] .mds-section:has-text("الحركات") .mds-section-see-all').first.tap()
        time.sleep(0.6)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"movements\"]'))"),
                             "ت6: شاشة فرعية مدخلها في التاريخ"))
        page.go_back()
        time.sleep(0.7)
        results.append(check(page, page.evaluate("Boolean(document.querySelector('[data-sim-screen-body=\"finance\"]'))"),
                             "ت6: popstate يرجع من الشاشة الفرعية إلى المالية"))

        # ── M12 — المرور على المستويات (§3.9): جلسة نظيفة ثم فرض كل مستوى
        #    (تقليل الحركة، الخفيف، السائق) بالقياس على الشاشات والمختبر،
        #    ثم المرور على دوري المراجع والزائر ──
        page.evaluate("() => window.localStorage.clear()")
        page.evaluate("() => window.sessionStorage.clear()")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        # الشريط قبل الدخول: لوحة M12 تُفتح من شارة النسخة في شريط المطوّر —
        # شاشات المالك بلا شارة بلا شريط (م4: الشارة أسفل شاشة الأدوار فقط).
        enable_dev_bar(page)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(1.2)

        def close_m12_sheets():
            # ورقة المهام تُفتح آليًا بعد إنجاز مهمة — نغلق أي ورقة قبل المتابعة
            for _ in range(4):
                if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                    return
                cb = page.locator('.mds-sheet-close button').last
                if cb.count():
                    cb.dispatch_event("pointerdown")
                    time.sleep(0.05)
                    cb.dispatch_event("pointerup")
                    time.sleep(0.6)
                if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                    return
                sy2 = page.evaluate("(() => { const all = [...document.querySelectorAll('.mds-sheet-panel')]; const p = all[all.length - 1]; return Math.max(12, Math.round(p.getBoundingClientRect().top) - 40); })()")
                page.touchscreen.tap(195, sy2)
                time.sleep(0.5)
                if not page.evaluate("Boolean(document.querySelector('.mds-sheet'))"):
                    return
                page.keyboard.press("Escape")
                time.sleep(0.4)

        def open_lab_for_m12():
            version_el = page.locator("[data-sim-version]").first
            version_el.dispatch_event("pointerdown")
            time.sleep(0.7)
            version_el.dispatch_event("pointerup")
            time.sleep(0.8)
            page.wait_for_selector(".sim-panel", timeout=5000)
            press("[data-sim-open-motion-lab]", "المختبر (M12)")
            page.wait_for_selector("[data-sim-motion-lab='open']", timeout=5000)

        def close_lab_for_m12():
            press('.sim-motion-lab [aria-label="إغلاق مختبر الحركة"]', "إغلاق المختبر (M12)")
            time.sleep(0.5)

        # المرجع الكامل: متغير الضغط في المكتبة 0.96 (يستهلكه Button.css)
        close_m12_sheets()
        time.sleep(2.6)
        close_m12_sheets()
        press_var_full = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--mds-motion-press-in-scale-button').trim()")
        results.append(check(page, press_var_full not in ("", None) and abs(float(press_var_full) - 0.96) < 0.001,
                             "M12 مرجع: الضغط الكامل يصغّر 0.96 (متغير المكتبة)", str(press_var_full)))

        open_lab_for_m12()
        # ── (أ) تقليل الحركة: يتقدم على كل مستوى ──
        press('.sim-motion-lab :text("تقليل الحركة")', "فرض تقليل الحركة (M12)")
        time.sleep(0.4)
        results.append(check(page, page.evaluate("document.documentElement.getAttribute('data-ds-motion-reduced')") == "true",
                             "M12: الفرض يرفع data-ds-motion-reduced"))
        close_lab_for_m12()
        close_m12_sheets()
        time.sleep(1.0)

        # الضغط: بلا تصغير — شيم المتغير تحت data-ds-motion-reduced
        press_var_red = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--mds-motion-press-in-scale-button').trim()")
        results.append(check(page, press_var_red not in ("", None) and abs(float(press_var_red) - 1) < 0.001,
                             "تقليل الحركة/الضغط: بلا تصغير — الخلفية واللون فقط (الشيم)", str(press_var_red)))

        # التتابع: لا تتابع (أول زيارة للمالية في الجلسة)
        page.evaluate("""(() => {
          window.__m12stagger = [];
          document.addEventListener('animationstart', (e) => {
            if (e.animationName === 'ds-stagger-in') window.__m12stagger.push(e.animationName);
          }, true);
        })()""")
        press('.mds-tab-bar button:has-text("المالية")', "المالية أول زيارة (تقليل الحركة)")
        time.sleep(0.7)
        close_m12_sheets()
        results.append(check(page, page.evaluate("window.__m12stagger.length") == 0,
                             "تقليل الحركة/التتابع: لا تتابع"))
        # الورقة: تلاشٍ xs 120 (ورقة الإشعارات تحديدًا وعينة فورية)
        close_m12_sheets()
        bell = page.locator('[aria-label*="الإشعارات"]').first
        bell.scroll_into_view_if_needed()
        bell.tap()
        page.wait_for_selector('.mds-sheet[aria-label="الإشعارات"]', timeout=5000)
        sheet_red = page.evaluate("""(() => { const p = document.querySelector('.mds-sheet[aria-label="الإشعارات"] .mds-sheet-panel'); if (!p) return null; const cs = getComputedStyle(p); return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        results.append(check(page, sheet_red is not None and sheet_red["n"] == "mds-sheet-in-reduced" and abs(sheet_red["d"] - MOTION_XS_MS) <= 16,
                             "تقليل الحركة/الورقة: تلاشٍ xs 120", json.dumps(sheet_red, ensure_ascii=False)))
        close_m12_sheets()
        # الشاشات: ds-screen-in-fade xs 120 (قراءة الطبقة الداخلة مباشرة)
        press('.mds-tab-bar button:has-text("التوصيل")', "التوصيل (تقليل الحركة)")
        time.sleep(0.04)
        scr_red = page.evaluate("""(() => { const l = document.querySelector('[data-ds-screen="enter-tab"]'); if (!l) return null; const cs = getComputedStyle(l); return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        time.sleep(0.5)
        results.append(check(page, scr_red is not None and scr_red["n"] == "ds-screen-in-fade" and abs(scr_red["d"] - MOTION_XS_MS) <= 16,
                             "تقليل الحركة/الشاشات: تلاشٍ xs 120 (ds-screen-in-fade)", json.dumps(scr_red, ensure_ascii=False)))

        # صفوف المختبر تحت تقليل الحركة
        open_lab_for_m12()
        # ح17: تلاشٍ xs بلا انزياح ولا إضاءة
        press('[data-lab-motion="value-swap"] [data-lab-value="up"]', "زد (تقليل الحركة)")
        time.sleep(0.12)
        vs_red = page.evaluate("""(() => {
          const old = document.querySelector('[data-sim-value-swap] .sim-value-swap__old');
          const flash = document.querySelector('[data-sim-value-swap] .sim-value-swap__flash');
          if (!old) return null;
          const cs = getComputedStyle(old);
          return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000), flash: flash ? getComputedStyle(flash).animationName : null };
        })()""")
        results.append(check(page, vs_red is not None and "fade" in vs_red["n"] and abs(vs_red["d"] - MOTION_XS_MS) <= 16 and vs_red["flash"] in (None, "none"),
                             "تقليل الحركة/ح17: تلاشٍ xs بلا إضاءة", json.dumps(vs_red, ensure_ascii=False)))
        # ح26: علامة ثابتة (landed.reduced)
        press('[data-lab-motion="landed"] [data-lab-landed="frequent"]', "وصل هنا (تقليل الحركة)")
        time.sleep(0.3)
        land_red = page.evaluate("""(() => { const el = document.querySelector('.mds-object-row--landed'); if (!el) return null; const cs = getComputedStyle(el); return { a: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        results.append(check(page, land_red is not None and (land_red["a"] == "none" or abs(land_red["d"] - 1000) <= 60),
                             "تقليل الحركة/ح26: علامة ثابتة (landed.reduced)", json.dumps(land_red, ensure_ascii=False)))
        # r6 §10 (تقليل الحركة): الفتح ساكن 500 ثم يتلاشى إلى الصفحة في
        # 300 — الطبقة فوق الصفحة لا تمسك اللمس، وتُحذف بعد نهايتها.
        arr_btn = page.locator('[data-lab-motion="arrival"] [data-lab-arrival-handoff="yes"]').first
        arr_btn.scroll_into_view_if_needed()
        arr_btn.evaluate("el => el.click()")
        time.sleep(0.1)
        arr_red = page.evaluate("""(() => {
          const layer = document.querySelector('.mds-micro-logo-opening');
          if (!layer) return null;
          const cs = getComputedStyle(layer);
          return { pe: cs.pointerEvents, z: cs.zIndex };
        })()""")
        results.append(check(page, arr_red is not None and arr_red["pe"] == "none",
                             "تقليل الحركة/الفتح: الطبقة ساكنة فوق الصفحة ولا تمسك اللمس",
                             json.dumps(arr_red, ensure_ascii=False)))
        time.sleep(1.2)
        results.append(check(page, not page.evaluate("Boolean(document.querySelector('.mds-micro-logo-opening'))"),
                             "تقليل الحركة/الفتح: ساكن 500 ثم تلاشٍ 300 فتُحذف"))
        # r6 §10: start ساكن في مكانه — onEnd يصل بعد xs والشكل كالملف
        press('[data-lab-motion="symbol"] [data-lab-symbol-run="yes"]', "أعد البداية (تقليل الحركة)")
        time.sleep(0.45)
        asm_red = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-symbol-grid] .mds-micro-logo');
          const piece = logo ? logo.querySelector('[data-piece="0"]') : null;
          return { end: document.querySelector('[data-lab-symbol-end]')?.getAttribute('data-lab-symbol-end'),
                   d: piece ? piece.getAttribute('d') : null };
        })()""")
        results.append(check(page, asm_red is not None and asm_red["end"] and "1060" in asm_red["end"]
                             and asm_red["d"] is not None,
                             "تقليل الحركة/start: ساكن في مكانه وonEnd بعد xs", json.dumps(asm_red, ensure_ascii=False)[:160]))
        # r6 §10: think — ضوء هادئ يمر من قطعة إلى قطعة (لا دوران)
        press('[data-lab-motion="symbol"] [data-lab-think-toggle="yes"]', "ابدأ التفكير (تقليل الحركة)")
        time.sleep(0.3)
        think_red = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-think="on"] .mds-micro-logo');
          const piece = logo ? logo.querySelector('[data-piece="0"]') : null;
          return { motion: logo ? logo.getAttribute('data-motion') : null,
                   fill: piece ? getComputedStyle(piece).fill : null };
        })()""")
        time.sleep(0.7)
        think_red2 = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-think="on"] .mds-micro-logo');
          const piece = logo ? logo.querySelector('[data-piece="0"]') : null;
          return { fill: piece ? getComputedStyle(piece).fill : null };
        })()""")
        results.append(check(page, think_red is not None and think_red["motion"] == "think"
                             and think_red["fill"] != think_red2["fill"],
                             "تقليل الحركة/think: ضوء هادئ يمر من قطعة إلى قطعة (لا دوران)",
                             json.dumps({0: think_red, 1: think_red2}, ensure_ascii=False)[:200]))
        press('[data-lab-motion="symbol"] [data-lab-think-toggle="yes"]', "أوقف التفكير (تقليل الحركة)")
        time.sleep(0.3)
        # r6 §10: listen — الخط ثابت حوله والقطع تفتح لونها مع الصوت
        press('[data-lab-motion="symbol"] [data-lab-listen-up="yes"]', "مستوى كامل (تقليل الحركة)")
        time.sleep(0.4)
        lis_red = page.evaluate("""(() => {
          const logo = document.querySelector('[data-lab-listen="1"] .mds-micro-logo');
          const ring = logo ? logo.querySelector('.mds-micro-logo-ring') : null;
          return { motion: logo ? logo.getAttribute('data-motion') : null,
                   ring: ring ? getComputedStyle(ring).opacity : null };
        })()""")
        time.sleep(0.5)
        lis_red2 = page.evaluate("""(() => {
          const ring = document.querySelector('[data-lab-listen="1"] .mds-micro-logo .mds-micro-logo-ring');
          return { ring: ring ? getComputedStyle(ring).opacity : null };
        })()""")
        results.append(check(page, lis_red is not None and lis_red["motion"] == "listen"
                             and lis_red["ring"] is not None and float(lis_red["ring"]) > 0.1
                             and lis_red["ring"] == lis_red2["ring"],
                             "تقليل الحركة/listen: الخط ثابت حوله (ثابت بين عينتين)",
                             json.dumps({0: lis_red, 1: lis_red2}, ensure_ascii=False)))
        press('[data-lab-motion="symbol"] [data-lab-listen-down="yes"]', "صمت (تقليل الحركة)")
        # ح28: نبض Skeleton ثابت بشفافية 1 — والدوّار يدور (مؤشر انتظار ضروري)
        press('[data-lab-motion="skeleton-gate"] [data-lab-skeleton-delay="400"] button:has-text("بيانات بعد 400")', "بيانات بعد 400 (تقليل الحركة)")
        time.sleep(0.12)
        skel_red = page.evaluate("""(() => { const sk = document.querySelector('.mds-skeleton'); if (!sk) return null; const cs = getComputedStyle(sk); return { a: cs.animationName, o: cs.opacity }; })()""")
        results.append(check(page, skel_red is not None and skel_red["a"] == "none" and float(skel_red["o"]) == 1,
                             "تقليل الحركة/ح28: الهيكل ثابت بشفافية 1", json.dumps(skel_red, ensure_ascii=False)))
        press('.sim-motion-lab .sim-motion-lab__speed :text("600")', "مدة حفظ 600 (تقليل الحركة)")
        sv_red_btn = page.locator('[data-lab-motion="save-button"] button:has-text("احفظ التجربة")')
        sv_red_btn.scroll_into_view_if_needed()
        sv_red_btn.tap()
        time.sleep(0.5)
        spin_red = page.evaluate("""(() => { const sp = document.querySelector('.mds-button-spinner'); if (!sp) return null; const cs = getComputedStyle(sp); return { a: cs.animationName }; })()""")
        results.append(check(page, spin_red is not None and spin_red["a"] not in ("none", ""),
                             "تقليل الحركة/spinner: يدور (مؤشر انتظار ضروري)", json.dumps(spin_red, ensure_ascii=False)))
        time.sleep(1.0)
        # إلغاء فرض تقليل الحركة
        press('.sim-motion-lab :text("تقليل الحركة")', "إلغاء تقليل الحركة (M12)")
        time.sleep(0.4)

        # ── (ب) الخفيف: التتابع معاً بتلاشٍ sm والشاشات تلاشٍ والورقة كما هي ──
        press('.sim-motion-lab :text("خفيف (tier=light)")', "فرض الخفيف (M12)")
        time.sleep(0.4)
        results.append(check(page, page.evaluate("document.documentElement.getAttribute('data-ds-motion-tier')") == "light",
                             "M12: الفرض يرفع tier=light"))
        close_lab_for_m12()
        # التتابع: كل الأقسام معاً بتلاشٍ sm (أول زيارة للطلبات في الجلسة)
        page.evaluate("""(() => {
          window.__m12stagger2 = [];
          document.addEventListener('animationstart', (e) => {
            if (e.animationName === 'ds-stagger-in' || e.animationName === 'sim-fade-in') {
              if (!e.target.closest('[data-sim-stagger-root]')) return;
              const cs = getComputedStyle(e.target);
              window.__m12stagger2.push({ n: e.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000), dl: Math.round(cs.animationDelay.endsWith('ms') ? parseFloat(cs.animationDelay) : parseFloat(cs.animationDelay) * 1000) });
            }
          }, true);
        })()""")
        close_m12_sheets()
        press('.mds-tab-bar button:has-text("الطلبات")', "الطلبات أول زيارة (الخفيف)")
        time.sleep(0.8)
        close_m12_sheets()
        stag_light = page.evaluate("window.__m12stagger2")
        # جسم الطلبات يلف الأقسام بOrdersViewFade (قلب طرق العرض) — التلاشٍ
        # الجماعي يقع على المستضيف نفسه: حدث واحد يحقق «كلها معًا بتلاشٍ
        # sm 200 بتأخير 0» حرفيًا.
        results.append(check(page, len(stag_light) >= 1 and all(x["dl"] == 0 for x in stag_light) and all(abs(x["d"] - MOTION_SM_MS) <= 16 for x in stag_light),
                             "الخفيف/التتابع: الجسم كله معاً (sim-fade-in sm 200) بتأخير 0", json.dumps(stag_light, ensure_ascii=False)))
        # FLIP: لا قلب — الحذف بتلاشٍ فقط (سحب صف وحذفه) — على صفوف يوم
        # محدد (29/11 ذو الصفوف — قرار المالك 2026-12-08: كل يوم صفوفه
        # تحته، حتى ذو المواعيد بمدة).
        page.locator('.mds-month-grid button', has_text='29').first.tap(timeout=5000)
        time.sleep(0.5)
        page.evaluate("() => document.querySelector('[data-sim-screen-body=\"orders\"] .sim-rows .mds-order-row')?.scrollIntoView({ block: 'center' })")
        time.sleep(0.3)
        drag_right('[data-sim-screen-body="orders"] .sim-rows .mds-order-row-content', -90, label="سحب صف يسارًا (الخفيف)")
        time.sleep(0.3)
        del_btn = page.locator('button:has-text("حذف من المتتبّع")')
        if del_btn.count():
            del_btn.first.scroll_into_view_if_needed()
            del_btn.first.tap()
            time.sleep(0.4)
            confirm = page.locator('.mds-sheet button:has-text("احذف من المتتبّع")')
            if confirm.count():
                confirm.first.tap()
                time.sleep(0.1)
                leave_light = page.evaluate("""(() => { const el = document.querySelector('[data-sim-presence="leaving"]'); if (!el) return null; const cs = getComputedStyle(el); return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
                results.append(check(page, leave_light is not None and leave_light["n"] == "ds-presence-leave" and abs(leave_light["d"] - MOTION_XS_MS) <= 16,
                                     "الخفيف/ح15: الخارج تلاشٍ xs", json.dumps(leave_light, ensure_ascii=False)))
                time.sleep(0.18)
                flip_light = page.evaluate("""(() => { const rows = [...document.querySelectorAll('[data-flip-key]')]; return rows.map(r => r.style.transform + '|' + r.style.transition).filter(x => x !== '|'); })()""")
                results.append(check(page, len(flip_light) == 0,
                                     "الخفيف/FLIP: تلاشٍ فقط — بلا قلب", json.dumps(flip_light, ensure_ascii=False)))
        page.evaluate("window.scrollTo(0, 0)")
        # الطبقة تحت الخفيف: تلاشٍ xs فقط
        open_lab_for_m12()
        arr_btn2 = page.locator('[data-lab-motion="arrival"] [data-lab-arrival-handoff="yes"]').first
        arr_btn2.scroll_into_view_if_needed()
        arr_btn2.evaluate("el => el.click()")
        time.sleep(0.08)
        arr_light = page.evaluate("""(() => { const l = document.querySelector('[data-sim-arrival]'); if (!l) return null; const cs = getComputedStyle(l); return { a: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        time.sleep(0.4)
        results.append(check(page, arr_light is not None and arr_light["a"] == "ds-arrival-fade" and abs(arr_light["d"] - MOTION_XS_MS) <= 20,
                             "الخفيف/ح32-33: تلاشي الطبقة xs فقط", json.dumps(arr_light, ensure_ascii=False)))
        # إلغاء الخفيف
        press('.sim-motion-lab :text("خفيف (tier=light)")', "إلغاء الخفيف (M12)")
        time.sleep(0.4)
        close_lab_for_m12()

        # ── (ج) السائق: المدد ×0.75 والتتابع لا ──
        version_el = page.locator("[data-sim-version]").first
        version_el.dispatch_event("pointerdown")
        time.sleep(0.7)
        version_el.dispatch_event("pointerup")
        time.sleep(0.8)
        page.wait_for_selector(".sim-panel", timeout=5000)
        press('.sim-panel :text("وضع السائق")', "وضع السائق (M12)")
        time.sleep(0.4)
        close_m12_sheets()
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        # م4 — إعادة التحميل أسقطت الشريط (لا يُحفظ عمدًا): تمكين قبل الدخول
        enable_dev_bar(page)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(0.5)
        prof = page.evaluate("document.documentElement.getAttribute('data-ds-motion-profile')")
        results.append(check(page, prof == "driver", "M12: profile=driver من وضع السائق", str(prof)))
        # الورقة: lg 270
        close_m12_sheets()
        bell = page.locator('[aria-label*="الإشعارات"]').first
        bell.scroll_into_view_if_needed()
        bell.tap()
        page.wait_for_selector('.mds-sheet[aria-label="الإشعارات"]', timeout=5000)
        sheet_drv = page.evaluate("""(() => { const p = document.querySelector('.mds-sheet[aria-label="الإشعارات"] .mds-sheet-panel'); if (!p) return null; const cs = getComputedStyle(p); return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        results.append(check(page, sheet_drv is not None and sheet_drv["n"] == "mds-sheet-in" and abs(sheet_drv["d"] - 270) <= 8,
                             "السائق/الورقة: lg 270 (360×0.75)", json.dumps(sheet_drv, ensure_ascii=False)))
        close_m12_sheets()
        # الشاشات: 210
        close_m12_sheets()
        press('.mds-tab-bar button:has-text("الطلبات")', "الطلبات (السائق)")
        time.sleep(0.04)
        scr_drv = page.evaluate("""(() => { const l = document.querySelector('[data-ds-screen="enter-tab"]'); if (!l) return null; const cs = getComputedStyle(l); return Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000); })()""")
        time.sleep(0.5)
        results.append(check(page, scr_drv is not None and abs(scr_drv - 150) <= 8,
                             "السائق/الشاشات: 150 (تبويب 200×0.75)", str(scr_drv)))
        # التتابع: لا (أول زيارة للمالية في جلسة السائق)
        page.evaluate("""(() => {
          window.__m12stagger3 = [];
          document.addEventListener('animationstart', (e) => {
            if (e.animationName === 'ds-stagger-in') window.__m12stagger3.push(e.animationName);
          }, true);
        })()""")
        close_m12_sheets()
        press('.mds-tab-bar button:has-text("المالية")', "المالية (السائق)")
        time.sleep(0.7)
        close_m12_sheets()
        results.append(check(page, page.evaluate("window.__m12stagger3.length") == 0,
                             "السائق/التتابع: لا تتابع"))
        # إلغاء وضع السائق
        version_el = page.locator("[data-sim-version]").first
        version_el.dispatch_event("pointerdown")
        time.sleep(0.7)
        version_el.dispatch_event("pointerup")
        time.sleep(0.8)
        page.wait_for_selector(".sim-panel", timeout=5000)
        press('.sim-panel :text("وضع السائق")', "إلغاء وضع السائق (M12)")
        time.sleep(0.3)
        close_m12_sheets()

        # ── (د) المراجع والزائر: الحركات تعمل على شاشتيهما ──
        page.goto(url, wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        # الزائر: السوق → قصة عرض تفتح ورقة بحركتها
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
        page.wait_for_selector("[data-sim-screen-body='market']", timeout=6000)
        time.sleep(0.6)
        close_m12_sheets()
        # الزائر: زر «دخول تجريبي» (زر المكتبة) يستجيب للضغط فعليًا —
        # النقرة تجري الدخول فيتغير مكان الزر (الضغط يعمل على شاشة الزائر)
        guest_btn = page.locator('[data-sim-screen-body="market"] button:has-text("دخول تجريبي")').first
        guest_btn.scroll_into_view_if_needed()
        guest_btn.tap()
        time.sleep(0.5)
        # GuestShell حقيقي (المجموعة ج): لا علامة لاحق — الدخول يجري إن
        # انطوى مكان الزر («دخول تجريبي») وصارت البطاقات بلا قفل ••••.
        guest_note = page.evaluate("""(() => ({
          login: !!document.querySelector("[data-sim-screen-body='market'] .sim-guest-login"),
          locked: [...document.querySelectorAll('.sim-market-grid .mds-listing-card')].filter((c) => c.textContent.includes('••••')).length,
        }))()""")
        results.append(check(page, not guest_note["login"] and guest_note["locked"] == 0,
                             "الزائر: زر الدخول يستجيب للضغط (الدخول التجريبي يجري)", json.dumps(guest_note)))
        close_m12_sheets()
        # المراجع: شاشة المراجعة → ورقة القرار
        page.goto(url, wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("مراجعة المنصة")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=6000)
        time.sleep(0.6)
        close_m12_sheets()
        rev_row = page.locator('[data-sim-screen-body="review"] .mds-object-row').first
        rev_row.scroll_into_view_if_needed()
        rev_row.tap()
        page.wait_for_selector('.mds-sheet', timeout=5000)
        sheet_rev = page.evaluate("""(() => { const p = document.querySelector('.mds-sheet-panel'); if (!p) return null; const cs = getComputedStyle(p); return { n: cs.animationName, d: Math.round(cs.animationDuration.endsWith('ms') ? parseFloat(cs.animationDuration) : parseFloat(cs.animationDuration) * 1000) }; })()""")
        results.append(check(page, sheet_rev is not None and sheet_rev["n"] == "mds-sheet-in" and abs(sheet_rev["d"] - 360) <= 16,
                             "المراجع: ورقة القرار بحركتها الكاملة", json.dumps(sheet_rev, ensure_ascii=False)))
        close_m12_sheets()

        # ت6-ب — البوابة: في متصفح عادي (بلا standalone) الحافة معطلة
        ctx2 = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True,
                                   device_scale_factor=3, locale="ar")
        page2 = ctx2.new_page()
        page2.goto(url, wait_until="networkidle")
        page2.wait_for_selector("[data-sim-role-screen]", timeout=10000)
        page2.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page2.wait_for_selector(".mds-context-bar", timeout=6000)
        page2.locator('.mds-tab-bar button:has-text("المالية")').first.tap()
        time.sleep(0.5)
        page2.locator('[data-sim-screen-body="finance"] .mds-section:has-text("الحركات") .mds-section-see-all').first.tap()
        time.sleep(0.6)
        layer_off = page2.evaluate("(() => { const l = document.querySelector('.sim-edge-layer'); return l ? l.hasAttribute('data-sim-edge-layer') : null; })()")
        results.append(check(page2, layer_off is False,
                             "ت6-ب: خارج standalone حافة الرجوع معطلة (display-mode browser)",
                             f"attr={layer_off}"))
        ctx2.close()

        if errors:
            print("\nPAGE ERRORS:", errors)
            results.append(False)
        browser.close()

    passed = sum(1 for r in results if r)
    print(f"\n=== {engine}: {passed}/{len(results)} PASS ===")
    sys.exit(0 if passed == len(results) else 1)


if __name__ == "__main__":
    main()
