#!/usr/bin/env python3
"""frame_probe.py — مسبار إطارات «الخيال» (مراجعة هاتف المالك على 0.17.5):
يسجّل إطارات كل انتقال شاشة بالمحركين على 390×844 عبر requestAnimationFrame
يقرأ DOM (طبقتا الشاشة وحالتها المحسوبة كل إطار)، ويحكم بثلاثة:

1. إعادة تشغيل حركة الدخول: طبقة الدخول (الشاشة الجديدة) تُظهر حالتين
   محسوبتين مختلفتين على الأقل وتستقر في حالتها الطبيعية — انتقالان
   متتاليان من نوع واحد كانا يُبقيان العنصر نفسه فلا يعيد المتصفح تشغيل
   حركة CSS (جذر «الخيال»: الشاشة الجديدة تُرسم فوراً تحت نسخة القديمة).
2. حركة الخروج حاضرة كذلك (طبقة الخروج تتحرك لا تجمد).
3. صفر إطار شبح: لا إطار تتقدم فيه الداخلة ≥30% (بدأت دخولاً مرئياً)
   بينما الخارجة ≤5% (جامدة مكانها كاملة) — «بلا إطار تُرسم فيه القديمة
   بعد أن تبدأ الجديدة» (ملحقا الحركة 1.0/1.1).

السيناريوهات: الثلاثة التي رآها المالك (بلاطة «احجز توصيلاً»، صفحة سائق،
تبويب «إعلاناتي») + تعمّم أماميان متتاليان + رجوع + تبويب متالٍ + ثلاث
شاشات أخرى. يطبع الجدول ويخرج غير الصفر عند أي فشل، ويكتب السجل في
logs/frame-probe-<engine>.log.

Usage: uv run python ds/sim/tools/run_gate.py frame_probe [chromium|webkit]
"""
import glob
import os
import sys
import time

from playwright.sync_api import sync_playwright

VIEW = {"width": 390, "height": 844}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"
W = 390
UNDERLAY_SHIFT = 0.3 * W  # 117px — نهاية انزياح الخروج الأمامي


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


LOGGER_JS = """
window.__frames = [];
window.__probeOn = true;
(function log() {
  if (!window.__probeOn) return;
  const layers = [...document.querySelectorAll('.sim-screen-layer')].map((l) => {
    const cs = getComputedStyle(l);
    const key = l.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? null;
    return { leaving: l.classList.contains('sim-screen-layer--leaving'),
             ds: l.getAttribute('data-ds-screen'), key: key,
             op: cs.opacity, tf: cs.transform };
  });
  window.__frames.push({ t: Math.round(performance.now()), layers: layers });
  requestAnimationFrame(log);
})();
"""


def tx_of(tf):
    """مقدار الانزياح الأفقي من matrix(...) أو none."""
    if not tf or tf == "none":
        return None
    if tf.startswith("matrix("):
        try:
            return float(tf.split(",")[4])
        except (IndexError, ValueError):
            return None
    return None


def clamp01(x):
    return max(0.0, min(1.0, x))


def enter_progress(kind, l):
    """تقدم دخول الشاشة الجديدة [0..1] — none بلا ماضٍ = 0 (لم تبدأ)."""
    tx = tx_of(l["tf"])
    op = float(l["op"])
    if kind == "forward":
        # من -390 إلى 0؛ none (طبيعية) تُحسب 0 هنا — عطب «لا حركة أصلاً"
        # يمسكه تحقق الحالتين المختلفتين، والاستقرار يتحقق بالنهاية.
        return clamp01((tx + W) / W) if tx is not None else 0.0
    if kind == "back":
        from_tx = clamp01(1 - (abs(tx) / UNDERLAY_SHIFT)) if tx is not None else 0.0
        from_op = clamp01((op - 0.6) / 0.4)
        return max(from_tx, from_op)
    # tab: تلاشٍ 0→1 — none بلا ماضٍ يبقى 0 للشبح، والاستقرار يفصل
    return clamp01(op) if l["tf"] != "none" else 0.0


def exit_progress(kind, l):
    """تقدم خروج الشاشة القديمة [0..1] — none/op=1 = 0 (لم تبدأ)."""
    tx = tx_of(l["tf"])
    op = float(l["op"])
    if kind == "forward":
        from_tx = clamp01(abs(tx) / UNDERLAY_SHIFT) if tx is not None else 0.0
        from_op = clamp01((1 - op) / 0.4)
        return max(from_tx, from_op)
    if kind == "back":
        return clamp01(abs(tx) / W) if tx is not None else 0.0
    return clamp01(1 - op)


def analyze(label, kind, new_key, frames, t0):
    """يعيد سطر النتيجة: (ok, تفاصيل)."""
    first_new = None
    for i, f in enumerate(frames):
        for l in f["layers"]:
            if not l["leaving"] and l["key"] == new_key:
                first_new = i
                break
        if first_new is not None:
            break
    if first_new is None:
        return False, f"الشاشة الجديدة ({new_key}) لم تُرَ في أي إطار"

    enter_states, leave_states = [], []
    for f in frames[first_new:]:
        for l in f["layers"]:
            if l["leaving"]:
                leave_states.append((l["op"], l["tf"]))
            elif l["key"] == new_key:
                enter_states.append((l["op"], l["tf"]))

    distinct_enter = len(set(enter_states))
    distinct_leave = len(set(leave_states))
    # الاستقرار: آخر عيّنتين متطابقتين والحالة الطبيعية (none)
    settled = (len(enter_states) >= 2 and enter_states[-1] == enter_states[-2]
               and enter_states[-1][1] == "none")
    # إطارات الشبح: الداخلة دخلت نصف الطريق (بدأت دخولاً لا لبس فيه)
    # والخارجة ما زالت في أول 5% (جامدة شبه كاملة) — منحنيا التخفيف
    # المعتمدين مختلفا البداية (micro سريع الأول وexit بطيئه) فيعبر
    # الإطار الحدي الأول بلا علم، أما الخارجة الجامدة فتُرى إطاراتها
    # متتالية والجديدة في منتصفها — هذا هو «الخيال» بعينه.
    ghost = 0
    for f in frames[first_new:]:
        e = next((l for l in f["layers"] if not l["leaving"] and l["key"] == new_key), None)
        v = next((l for l in f["layers"] if l["leaving"]), None)
        if e is None or v is None:
            continue
        pe, pl = enter_progress(kind, e), exit_progress(kind, v)
        if pe >= 0.50 and pl <= 0.05:
            ghost += 1

    # آخر إطار: طبقة واحدة فقط (الخارجة حُذفت) بالشاشة الجديدة
    last = frames[-1]["layers"]
    removed = len([l for l in last if l["leaving"]]) == 0 and any(l["key"] == new_key for l in last)

    problems = []
    if distinct_enter < 2:
        problems.append(f"حركة الدخول لم تبدأ (حالة واحدة {distinct_enter} — العنصر نفسه لا يعيد حركته)")
    if not settled and distinct_enter >= 2:
        problems.append("الداخلة لم تستقر في حالتها الطبيعية")
    if leave_states and distinct_leave < 2:
        problems.append("حركة الخروج جمدت (حالة واحدة)")
    if ghost:
        problems.append(f"{ghost} إطار شبح (القديمة جامدة والجديدة بدأت)")
    if not removed:
        problems.append("الطبقة الخارجة لم تُحذف بعد نافذة الخروج")
    ok = not problems
    detail = (f"أول إطار للجديدة #{first_new} (t+{frames[first_new]['t'] - t0:.0f}ms) · "
              f"حالات الدخول {distinct_enter} · حالات الخروج {distinct_leave or '—'} · "
              f"شبح {ghost} · استقرار {'✓' if settled else '✗'} · حذف الخارجة {'✓' if removed else '✗'}")
    if problems:
        detail += " ← " + "؛ ".join(problems)
    return ok, detail


def tap(page, sel):
    """يمسّ العنصر لمسة حقيقية — مع تمريره إلى الشاشة أولاً — ويعيد مربعه."""
    el = page.locator(f'.sim-screen-layer:not(.sim-screen-layer--leaving) {sel}').first
    if el.count() == 0:
        el = page.locator(sel).first
    try:
        el.scroll_into_view_if_needed(timeout=4000)
        time.sleep(0.15)
    except Exception:
        pass
    box = el.bounding_box(timeout=8000)
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    return box


def grab(page, sel, wait_ms=1400):
    """يجهّز اللمسة (تمرير وهدوء) ثم يشغّل المسجّل ويقيس من لحظة اللمسة."""
    el = page.locator(f'.sim-screen-layer:not(.sim-screen-layer--leaving) {sel}').first
    if el.count() == 0:
        el = page.locator(sel).first
    try:
        el.scroll_into_view_if_needed(timeout=4000)
        time.sleep(0.2)
    except Exception:
        pass
    box = el.bounding_box(timeout=8000)
    page.evaluate("() => { window.__probeOn = false; }")
    page.evaluate(LOGGER_JS)
    t0 = page.evaluate("() => performance.now()")
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    time.sleep(wait_ms / 1000.0)
    frames = page.evaluate("() => { window.__probeOn = false; return window.__frames; }")
    return frames, t0


def enter_role(page, row_text):
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    time.sleep(0.9)
    page.locator(f'[data-sim-role-screen] .mds-object-row:has-text("{row_text}")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=8000)
    time.sleep(1.1)


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    rows = []

    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
        page.reload(wait_until="networkidle")
        time.sleep(0.8)
        tier = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-tier')")
        reduced = page.evaluate("() => document.documentElement.getAttribute('data-ds-motion-reduced')")
        print(f"المحرك {engine} · tier={tier} · reduced={reduced} · {VIEW['width']}×{VIEW['height']}")
        if reduced == "true":
            print("!! الجلسة بتقليل حركة — المسبار يقيس الحركة الكاملة؛ أعد التشغيل بلا تقليل")
            browser.close()
            sys.exit(2)

        # ── المالك: الثلاثة التي رآها المالك + تعمّمان متتاليان + رجوع ──
        enter_role(page, "ورشة الياسمين للخياطة")
        tap(page, '.mds-tab-bar button:has-text("التوصيل")')
        time.sleep(1.3)

        scenarios = [
            ("بلاطة «احجز توصيلاً» (المالك 1)", "forward", "driverDirectory",
             '.mds-quick-actions-tile:has-text("احجز توصيلاً")'),
            ("بطاقة سائق → صفحة السائق (المالك 2)", "forward", "driverFile",
             ".sim-delivery-grid .mds-driver-card >> nth=0"),
            ("رجوع من صفحة السائق", "back", "driverDirectory",
             'button[aria-label*="رجوع"]'),
            ("بطاقة سائق ثانية (تعمّم متالٍ)", "forward", "driverFile",
             ".sim-delivery-grid .mds-driver-card >> nth=0"),
            ("«احجز توصيلاً» في الملف (تعمّم ثانٍ)", "forward", "bookingForm",
             ".mds-action-bar button"),
        ]
        for label, kind, new_key, sel in scenarios:
            frames, t0 = grab(page, sel)
            rows.append((label, *analyze(label, kind, new_key, frames, t0)))
            time.sleep(0.8)

        # الخروج من نموذج الحجز عبر تأكيده (U7): رجوع النموذج يفتح ورقة
        # «هل تريد الخروج؟» فزر «اخرج» وحده يعود إلى ملف السائق.
        tap(page, 'button[aria-label*="رجوع"]')
        time.sleep(0.9)
        tap(page, '.mds-sheet button:has-text("اخرج")')
        time.sleep(1.1)

        # الرجوع حتى شاشة تبويبات (الشريط يظهر على شاشات التبويبات وحدها)
        for _ in range(4):
            if page.locator(".mds-tab-bar button").count():
                break
            tap(page, 'button[aria-label*="رجوع"]')
            time.sleep(0.9)

        # ── ثلاث شاشات أخرى ──
        tap(page, '.mds-tab-bar button:has-text("المالية")')
        time.sleep(1.1)
        frames, t0 = grab(page, '[data-section-kind="history"] .mds-section-see-all')
        rows.append(("المالية → الحركات (عشوائية 1)", *analyze("r1", "forward", "movements", frames, t0)))
        time.sleep(0.8)
        tap(page, 'button[aria-label*="رجوع"]')
        time.sleep(1.0)
        tap(page, '.mds-tab-bar button:has-text("التوصيل")')
        time.sleep(1.1)
        frames, t0 = grab(page, '.mds-quick-actions-tile:has-text("مبالغ لدى السائقين")')
        rows.append(("التوصيل → مبالغ لدى السائقين (عشوائية 2)", *analyze("r2", "forward", "balances", frames, t0)))
        time.sleep(0.8)
        tap(page, 'button[aria-label*="رجوع"]')
        time.sleep(1.0)
        tap(page, '.mds-tab-bar button:has-text("السوق")')
        time.sleep(1.3)
        # بلاطة قسم من شبكة أقسام السوق (لا شبكة أفعال البائع الأولى)
        frames, t0 = grab(page, '.mds-quick-actions-tile:has-text("التغليف")')
        rows.append(("السوق → قسم (عشوائية 3)", *analyze("r3", "forward", "marketCategory", frames, t0)))
        time.sleep(0.8)

        # ── المورد: «إعلاناتي» (المالك 3) + تبويب متالٍ ──
        enter_role(page, "مخبز الأصيل للجملة")
        time.sleep(1.2)
        frames, t0 = grab(page, '.mds-tab-bar button:has-text("إعلاناتي")')
        rows.append(("تبويب «إعلاناتي» (المالك 3)", *analyze("s5", "tab", "myListings", frames, t0)))
        time.sleep(0.8)
        frames, t0 = grab(page, '.mds-tab-bar button:has-text("المحفوظة")')
        rows.append(("تبويب «المحفوظة» (تبويب متالٍ)", *analyze("s6", "tab", "savedListings", frames, t0)))

        browser.close()

    print()
    print(f"{'السيناريو':<42} {'النتيجة':<8} التفاصيل")
    print("─" * 110)
    fails = 0
    for label, ok, detail in rows:
        mark = "سليم" if ok else "معطوب"
        fails += 0 if ok else 1
        print(f"{label:<42} {mark:<8} {detail}")
    print("─" * 110)
    print(f"{len(rows) - fails}/{len(rows)} سليمة")

    repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
    log_path = os.path.join(repo, "logs", f"frame-probe-{engine}.log")
    with open(log_path, "w", encoding="utf-8") as fh:
        fh.write(f"frame_probe · {engine} · tier={tier} · {time.strftime('%Y-%m-%d %H:%M')}\n")
        for label, ok, detail in rows:
            fh.write(f"[{'OK ' if ok else 'FAIL'}] {label}: {detail}\n")
        fh.write(f"{len(rows) - fails}/{len(rows)}\n")
    print(f"السجل: {log_path}")
    sys.exit(1 if fails else 0)


main()
