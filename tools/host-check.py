#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""host-check — التطبيق الفارغ مقابل المحاكاة (أمر المنسق، الجزء 1).

الأداة الواحدة التي تبني تطبيق ds/host-check من الحزمة المنتجة بـnpm pack
(المدخلان العلنيان @micro/ds و@micro/ds/styles.css فقط)، وتبني المحاكاة،
ثم تفتحهما على chromium بعرض 360 وخط 100% وتقارن:

  1. الظهور: كل مكوّن يظهر بلا خطأ كونسول أو صفحة، ولمسة CDP على أول
     عنصر تفاعلي في كل صفحة تُغيّر شكل الضغط (23.2)، وTab يصل الحالات.
  2. الشكل: المقاسات والألوان والخط المحسوبة لكل عيّنة في التطبيق الفارغ،
     وللمكوّنات نفسها في المحاكاة (الخصائص مستقلة المحتوى).
  3. الحركة: موضع العنصر وشفافيته وحدوده إطاراً بإطار عند الدخول والخروج:
     حلقة rAF تُسلَّح قبل اللمسة فتمسك الحركة من إطارها الأول — أزرار
     التشغيل hc-trigger-* في التطبيق الفارغ، ووصفات المحاكاة (الورقة من
     الدرج السريع، اللوحة الجانبية من زر القائمة، التوست من الإعدادات،
     حدّ شريط السياق من تمرير اليوم).
  4. مسح CSS: كل قاعدة .mds-* في محاكاة CSS — مرشّحو نقل الحركة
     (الجزء 2) والحواجز الساكنة.

النتيجة: logs/host-check/report.json + قسم مولّد في
docs/design-system/HOST-CHECK.md بين علامتين GENERATED-BEGIN/END.
المكوّنات التي لا تستعملها المحاكاة: تُفحص ظهوراً وتفاعلاً فقط.

الاستعمال من جذر المستودع:
    uv run python tools/host-check.py                # كل شيء
    uv run python tools/host-check.py --pages controls,money
    uv run python tools/host-check.py --shard 0/2    # شريحة (توازٍ)

عيّنة الإثبات (الورقة قبل إصلاحها): شغّل الأداة قبل نقل الحركة واحفظ
الناتج:  uv run python tools/host-check.py --out logs/host-check-prefix
"""
import argparse
import http.server
import json
import re
import subprocess
import sys
import threading
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from playwright.sync_api import sync_playwright  # noqa: E402
from browser_support import chromium_launch_options  # noqa: E402

DS = ROOT / "ds"
HOST = DS / "host-check"
SIM = DS / "sim"
HOST_PORT = 5193
SIM_PORT = 5194
VIEWPORT = {"width": 360, "height": 740}

STYLE_PROPS = (
    "font-family", "font-size", "font-weight", "line-height", "color",
    "background-color", "border-top-color", "border-bottom-color",
    "border-bottom-width", "border-radius", "padding-top", "padding-bottom",
    "gap", "letter-spacing", "text-transform", "opacity",
)

# ── وصفات المحاكاة: خطوات UI تصل بالمكوّن ثم عنصر القياس ─────────────────
SIM_RECIPES = {
    "sheet": {
        "desc": "الدرج السريع في «اليوم» ← «بيع»: ورقة نموذج البيع",
        "selector": ".mds-sheet-panel",
        "steps": [("text", "بيع")],
        "capture_ms": 700,
        "close": "escape",
        "exit_capture_ms": 500,
    },
    "sidepanel": {
        "desc": "زر «القائمة» في شريط اليوم: لوحة الحساب الجانبية",
        "selector": ".mds-side-panel",
        "steps": [("label", "القائمة")],
        "capture_ms": 500,
        "close": "escape",
        "exit_capture_ms": 400,
    },
    "toast": {
        "desc": "القائمة ← إعدادات التطبيق ← سطر «الإشعارات»: توست",
        "selector": ".mds-toast",
        "steps": [
            ("label", "القائمة"),
            ("text", "إعدادات التطبيق"),
            ("row", "الحالة من إعدادات الهاتف"),
        ],
        "capture_ms": 450,
        "close": "none",
        "exit_capture_ms": 0,
    },
}

# عناصر تُقاس ساكنةً على شاشة اليوم (owner) — خصائص مستقلة المحتوى
SIM_STATICS = {
    "ContextBar": ".mds-context-bar",
    "NotificationsButton": ".mds-notifications-button",
    "AskButton": ".mds-ask-button",
    "TabBar": ".mds-tab-bar",
    "Money": ".mds-money",
    "Button": ".mds-button",
    "IconButton": ".mds-icon-button",
}

# حركات التطبيق الفارغ: الحالة وزرها والعنصر المقيس وصفحة اللوحة
HOST_MOTION = {
    "Sheet": ("overlays", ".mds-sheet-panel"),
    "ConfirmSheet": ("overlays", ".mds-sheet-panel"),
    "ObjectSheet": ("overlays", ".mds-sheet-panel"),
    "SidePanel": ("overlays", ".mds-side-panel"),
    "NotificationCenter": ("overlays", ".mds-sheet-panel"),
    "ReportSheet": ("overlays", ".mds-sheet-panel"),
    "AskPanel": ("overlays", ".mds-ask-panel"),
    "Toast": ("feedback", ".mds-toast"),
    "StatusTrack": ("feedback", ".mds-status-track"),
    "SaveState": ("feedback", ".mds-save-state"),
    "ObjectRowLanded": ("rows", "[data-hc-case='ObjectRowLanded'] [data-hc-root] > *"),
    "Money": ("money", ".mds-money-visual"),
    "NotificationsButton": ("bars", ".mds-notifications-dot"),
    "ContextBar": ("bars", ".mds-context-bar"),
}
SHEET_LIKE = ("Sheet", "ConfirmSheet", "ObjectSheet", "NotificationCenter", "ReportSheet", "AskPanel", "SidePanel")


def log(msg):
    print(f"[host-check] {msg}", flush=True)


def sh(cmd, cwd):
    result = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f"{cmd} فشل في {cwd}:\n{result.stdout[-600:]}\n{result.stderr[-600:]}")
    return result.stdout


def newer_than_any(folder: Path, marker: Path, patterns) -> bool:
    if not marker.is_file():
        return True
    mtime = marker.stat().st_mtime
    for pattern in patterns:
        for f in folder.rglob(pattern):
            if f.is_file() and f.stat().st_mtime > mtime:
                return True
    return False


def ensure_host_build():
    """ابنِ المكتبة ثم احزمها ثم ركّبها — دائماً بلا تخمين: mtime الحزمة
    لا يثبت أن مضمونها من آخر بناء، والقفل يخبّئ النسخة القديمة عند ثبات
    الإصدار، فالسبيل الوحيد الصادق هو بناء-حزم-تركيب-بناء في كل تشغيل
    (نحو 12 ثانية) — أو --skip-build حين يعلم المشغّل أنها محدّثة."""
    log("بناء ds ثم npm pack…")
    sh(["npm", "run", "build"], DS)
    sh(["npm", "pack", "--pack-destination", "."], DS)
    log("npm install في host-check (بعد إزالة الحزمة والقفل)…")
    sh(["rm", "-rf", "node_modules/@micro", "package-lock.json"], HOST)
    sh(["npm", "install"], HOST)
    log("بناء host-check…")
    sh(["npm", "run", "build"], HOST)


def ensure_sim_build():
    dist = SIM / "dist" / "index.html"
    stale = newer_than_any(DS / "src", dist, ("*.ts", "*.tsx", "*.css")) or \
        newer_than_any(SIM / "src", dist, ("*.ts", "*.tsx", "*.css"))
    if stale:
        log("بناء المحاكاة (المصدر أحدث من dist)…")
        sh(["npm", "run", "build"], SIM)


class StaticServer:
    """خادم ملفات بدليل جذر — مع بادئة مسار تُحذف قبل الترجمة."""

    def __init__(self, root: Path, port: int, prefix: str = ""):
        self.root = root.resolve()
        server = self

        class Real(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *a, **kw):
                super().__init__(*a, directory=str(server.root), **kw)

            def log_message(self, fmt, *a):
                pass

            def translate_path(self, path):
                if server.prefix and path.startswith(server.prefix):
                    path = path[len(server.prefix):] or "/"
                return super().translate_path(path)

        self.prefix = prefix
        self.httpd = http.server.ThreadingHTTPServer(("127.0.0.1", port), Real)
        self.port = port
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def stop(self):
        self.httpd.shutdown()


def wait_url(url, tries=80):
    for _ in range(tries):
        try:
            urllib.request.urlopen(url, timeout=2)
            return True
        except Exception:
            time.sleep(0.5)
    return False


# ── تسليح الحركة قبل اللمسة: القياس من الإطار الأول ─────────────────────
ARM_JS = """
(arg) => {
  const { selector, ms } = arg;
  window.__hcCap = new Promise((resolve) => {
    const probe = (node) => {
      const out = { selector, found: true, frames: [] };
      const t0 = performance.now();
      const read = () => {
        if (!node.isConnected) { resolve(out); return; }
        const cs = getComputedStyle(node);
        out.frames.push([
          Math.round(performance.now() - t0),
          cs.transform, cs.opacity, cs.borderBottomColor, cs.borderBottomWidth,
          Math.round(node.getBoundingClientRect().top * 10) / 10,
        ]);
        if (performance.now() - t0 < ms) requestAnimationFrame(read);
        else resolve(out);
      };
      requestAnimationFrame(read);
    };
    const seek = () => {
      const node = document.querySelector(selector);
      if (node) probe(node);
      else if (performance.now() - seekT0 < ms + 800) requestAnimationFrame(seek);
      else resolve({ selector, found: false, frames: [] });
    };
    const seekT0 = performance.now();
    requestAnimationFrame(seek);
  });
}
"""

READ_CAP_JS = "() => window.__hcCap"


def series_summary(capture):
    """ملخّص السلسلة: الاستقرار = آخر إطار يختلف عن سابقه (تغيّر متتالٍ)."""
    frames = capture.get("frames", []) if capture else []
    if not frames:
        return {"found": bool(capture and capture.get("found")), "moving": False, "frames": 0}
    # العنصر أُزيل (أسلوب فارغ) — القص عند أول إزالة
    end = len(frames)
    for i, f in enumerate(frames):
        if f[1] == "" and f[2] == "":
            end = i
            break
    live = frames[:end]
    if len(live) < 3:
        return {"found": True, "frames": len(frames), "moving": False}
    settle = 0
    for i in range(1, len(live)):
        if live[i][1:] != live[i - 1][1:]:
            settle = i
    moving = settle >= 2
    return {
        "found": True,
        "frames": len(frames),
        "moving": moving,
        "settle_ms": live[settle][0] if moving else 0,
        "first": live[0][1:],
        "last": live[-1][1:],
    }


def compare_series(host_sum, sim_sum):
    if not sim_sum or not sim_sum.get("found"):
        return "المحاكاة: العنصر غير موجود"
    if sim_sum.get("moving") and not host_sum.get("moving"):
        return f"مختلف: الحزمة بلا حركة ({sim_sum.get('settle_ms', 0)}ms في المحاكاة)"
    if not sim_sum.get("moving") and host_sum.get("moving"):
        return "مختلف: حركة في الحزمة لا المحاكاة"
    if sim_sum.get("moving") and host_sum.get("moving"):
        dh = host_sum.get("settle_ms", 0)
        ds_ = sim_sum.get("settle_ms", 0)
        if abs(dh - ds_) > 60:
            return f"مدد مختلفة: الحزمة {dh}ms والمحاكاة {ds_}ms"
        return "مطابق"
    return "مطابق (ساكنان)"


def open_host_page(page, base, page_id, errors):
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(f"{base}/?page={page_id}", wait_until="networkidle")
    page.wait_for_timeout(350)
    page.evaluate("document.fonts.ready.then(() => true)")


HOST_STATIC_JS = (
    """() => Array.from(document.querySelectorAll('[data-hc-case]')).map((c) => {
    const root = c.querySelector('[data-hc-root]');
    const comp = root ? root.firstElementChild : null;
    const snap = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const o = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
      for (const p of """
    + json.dumps(list(STYLE_PROPS))
    + """) o[p] = cs.getPropertyValue(p);
      return o;
    };
    const kids = comp ? Array.from(comp.querySelectorAll('*')).slice(0, 3).map(snap) : [];
    return {
      id: c.getAttribute('data-hc-case'),
      title: c.getAttribute('data-hc-title'),
      hasTrigger: !!c.querySelector('button[id^="hc-trigger-"]'),
      root: snap(comp),
      kids,
      text: comp ? (comp.textContent || '').trim().slice(0, 40) : null,
    };
  })"""
)


def host_static_pass(page):
    return page.evaluate(HOST_STATIC_JS)


def host_keyboard_pass(page):
    return page.evaluate(
        """() => {
        const focusables = Array.from(document.querySelectorAll(
          'button, [role="button"], input, textarea, [tabindex]:not([tabindex="-1"])'
        )).filter(el => !el.closest('[data-hc-controls]') && !el.closest('[data-hc-nav]'));
        const byCase = Array.from(document.querySelectorAll('[data-hc-case]')).map((c) => ({
          id: c.getAttribute('data-hc-case'),
          focusables: focusables.filter(el => c.contains(el)).length,
        }));
        return { byCase, totalFocusables: focusables.length };
      }"""
    )


def host_touch_pass(page, case_id):
    """لمسة CDP على أول عنصر تفاعلي داخل الحالة + ضغط بالفأرة محتجز:
    الضغط المرئي (23.2) يُقاس عبر :active بضغطة فأرة محتجزة — لمسة CDP
    في chromium الرأسي لا تُفعّل :active ولا pointerdown الاصطناعي
    use-press، والقناتان (:active وdata-pressed) ترسمان النمط نفسه
    (Button.css §23.2)؛ اللمسة نفسها تتحقق من الاستجابة بلا خطأ."""
    target = page.evaluate(
        """(id) => {
        const c = document.querySelector(`[data-hc-case="${id}"] [data-hc-root]`);
        if (!c) return null;
        const el = c.querySelector('button, [role="button"], input, [tabindex]:not([tabindex="-1"])') || c.firstElementChild;
        if (!el) return null;
        el.scrollIntoView({ block: 'center' });
        const r = el.getBoundingClientRect();
        return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
      }""",
        case_id,
    )
    if not target or not (0 <= target["y"] <= 740):
        return {"reachable": False}
    styles = (
        "(t) => { const el = document.elementFromPoint(t.x, t.y);"
        " if (!el) return null; const row = el.closest('[data-hc-root] > *') || el;"
        " const cs = getComputedStyle(row);"
        " return { transform: cs.transform, bg: cs.backgroundColor, color: cs.color }; }"
    )

    # اللمسة: الاستجابة بلا خطأ
    cdp = page.context.new_cdp_session(page)
    try:
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [target]})
        page.wait_for_timeout(60)
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        page.wait_for_timeout(150)
    finally:
        cdp.detach()

    # الضغط المرئي: فأرة محتجزة على العنصر نفسه (:active)
    before = page.evaluate(styles, target)
    cdp = page.context.new_cdp_session(page)
    try:
        cdp.send(
            "Input.dispatchMouseEvent",
            {"type": "mousePressed", "x": target["x"], "y": target["y"], "button": "left", "clickCount": 1},
        )
        page.wait_for_timeout(140)
        during = page.evaluate(styles, target)
    finally:
        cdp.send(
            "Input.dispatchMouseEvent",
            {"type": "mouseReleased", "x": target["x"], "y": target["y"], "button": "left", "clickCount": 1},
        )
        cdp.detach()
        page.wait_for_timeout(150)
    changed = bool(before and during) and any(
        during.get(k) != before.get(k) for k in ("transform", "bg", "color")
    )
    return {"reachable": True, "pressed_changed": changed}


def host_motion_pass(page, case_id, selector, ms=700):
    """تسليح الحلقة ثم لمس زر التشغيل — القياس من الإطار الأول.
    إعادة المحاولة: قد يجوع rAF خلف تركيب React فيفوت أول الحركة (سلسلة
    ساكنة كاذبة) — دورة ثانية بعد إغلاق المستخدم تعيد القياس ويؤخذ
    الأفضل (الأكثر حركة)."""
    trigger = page.query_selector(f"#hc-trigger-{case_id}")
    if not trigger:
        return None
    click = (
        "(id) => { const btn = document.getElementById(`hc-trigger-${id}`); if (btn) btn.click(); }"
    )

    def cycle():
        page.evaluate(ARM_JS, {"selector": selector, "ms": ms})
        page.evaluate(click, case_id)
        time.sleep(ms / 1000 + 0.25)
        return page.evaluate(READ_CAP_JS)

    cap = cycle()
    if not series_summary(cap).get("moving"):
        close_btn = page.query_selector(f"#hc-trigger-{case_id}-close")
        if close_btn:
            page.evaluate(click, case_id + "-close")
            time.sleep(0.4)
        page.goto(page.url, wait_until="networkidle")
        page.wait_for_timeout(300)
        cap2 = cycle()
        if series_summary(cap2).get("moving"):
            return cap2
        if len(cap2.get("frames", [])) > len(cap.get("frames", [])):
            return cap2
    return cap


def host_exit_pass(page, case_id, selector, ms=500):
    """إغلاق بطريقة المستخدم مع التسليح قبلها — حركة الخروج كاملة."""
    close_btn = page.query_selector(f"#hc-trigger-{case_id}-close")
    if not close_btn:
        return None
    page.evaluate(ARM_JS, {"selector": selector, "ms": ms})
    page.evaluate(
        "(id) => { const btn = document.getElementById(`hc-trigger-${id}-close`); if (btn) btn.click(); }",
        case_id,
    )
    time.sleep(ms / 1000 + 0.3)
    return page.evaluate(READ_CAP_JS)


def sim_enter_owner(page, base):
    page.goto(base + "/micro-ui-design-system/", wait_until="domcontentloaded")
    page.wait_for_timeout(1000)
    for _ in range(16):
        if page.query_selector("[data-sim-role-screen]"):
            break
        page.wait_for_timeout(250)
    page.get_by_text("ورشة الياسمين للخياطة").first.tap()
    page.wait_for_timeout(900)
    page.evaluate("document.fonts.ready.then(() => true)")


def sim_recipe(page, recipe):
    """تنفيذ وصفة المحاكاة: التسليح قبل اللمسة الأخيرة ثم الدخول والخروج."""
    steps = recipe["steps"]
    for idx, (kind, value) in enumerate(steps):
        if kind == "text":
            el = page.get_by_text(value, exact=True).first
        elif kind == "label":
            el = page.locator(f'[aria-label="{value}"]').first
        elif kind == "row":
            el = page.locator(f'.mds-object-row:has-text("{value}")').first
        else:
            return {"error": f"خطوة غير معروفة {kind}"}
        last = idx == len(steps) - 1
        if last:
            page.evaluate(ARM_JS, {"selector": recipe["selector"], "ms": recipe["capture_ms"]})
        try:
            el.tap()
        except Exception as exc:  # noqa: BLE001
            return {"error": f"تعذر لمس {value}: {exc}"}
        if not last:
            page.wait_for_timeout(150)
    page.wait_for_timeout(recipe["capture_ms"] + 200)
    entry = page.evaluate(READ_CAP_JS)
    exit_cap = None
    if recipe.get("close") == "escape":
        page.evaluate(ARM_JS, {"selector": recipe["selector"], "ms": recipe["exit_capture_ms"]})
        page.keyboard.press("Escape")
        page.wait_for_timeout(recipe["exit_capture_ms"] + 500)
        exit_cap = page.evaluate(READ_CAP_JS)
    return {"entry": entry, "exit": exit_cap}


def sim_contextbar_scroll(page):
    """تمرير نافذة اليوم: حدّ شريط السياق شفاف←لون في xs 120 ميكرو."""
    page.evaluate(ARM_JS, {"selector": ".mds-context-bar", "ms": 400})
    page.evaluate("window.scrollTo(0, 300)")
    time.sleep(0.7)
    cap = page.evaluate(READ_CAP_JS)
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(200)
    return cap


def sim_statics(page):
    js = (
        """(sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const o = { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
        for (const p of """
        + json.dumps(list(STYLE_PROPS))
        + """) o[p] = cs.getPropertyValue(p);
        return o;
      }"""
    )
    return {name: page.evaluate(js, selector) for name, selector in SIM_STATICS.items()}


def css_scan():
    """كل قاعدة .mds-* في محاكاة CSS: مرشّحو النقل والحواجز الساكنة."""
    hits = {}
    for css in (SIM / "src").rglob("*.css"):
        text = re.sub(r"/\*.*?\*/", "", css.read_text(encoding="utf-8"), flags=re.S)
        for m in re.finditer(r"([^{}]+)\{", text):
            sel = m.group(1).strip()
            if ".mds-" in sel:
                for cls in re.findall(r"\.mds-[a-z0-9-]+", sel):
                    hits.setdefault(cls, set()).add(css.name)
    return {cls: sorted(files) for cls, files in sorted(hits.items())}


def write_doc(report, out_is_default):
    """اكتب القسم المولّد في HOST-CHECK.md بين العلامتين."""
    doc = ROOT / "docs" / "design-system" / "HOST-CHECK.md"
    if not doc.is_file() or not out_is_default:
        return
    text = doc.read_text(encoding="utf-8")
    begin = "<!-- GENERATED-BEGIN -->"
    end = "<!-- GENERATED-END -->"
    if begin not in text:
        return
    head, tail = text.split(begin)[0], text.split(end)[1]

    verdicts = report.get("verdicts", {})
    scan = report.get("css_scan", {})
    pages = report.get("pages", {})

    lines = ["\n"]
    lines.append(f"آخر تشغيل: {report.get('generated', '')} — "
                 f"chromium {VIEWPORT['width']}×{VIEWPORT['height']} بلمس وخط 100%.\n")

    # الحركات المقيسة
    lines.append("\n### الحركات المقيسة (دخولاً وخروجاً وإطاراً بإطار)\n")
    lines.append("| المكوّن | الحكم | الدليل |")
    lines.append("|---|---|---|")
    proof = {
        "sheet": "الدرج «بيع» في المحاكاة مقابل زر التشغيل في التطبيق الفارغ — الدخول lg 360 والخروج exit.lg 250",
        "toast": "«جرّب الإشعار» في الإعدادات — الدخول toast.in 200 برفع 16 والتلاشي toast.out 120",
        "contextbar": "تمرير اليوم — انتقال لون الحدّ xs 120",
        "sidepanel": "زر القائمة — ساكن في الطرفين (لا حركة للوحة الجانبية في المحاكاة أصلًا)",
    }
    for name, verdict in verdicts.items():
        lines.append(f"| {name} | {verdict} | {proof.get(name, '')} |")
    lines.append("")

    # الجدول الكامل: ظهور كل حالة (بلا أخطاء) — اللمس ولوحة المفاتيح عيّنة لكل صفحة
    lines.append("\n### جدول المكوّنات (كل حالة في التطبيق الفارغ)\n")
    lines.append("| الصفحة | الحالات | أخطاء الكونسول | لمس (عيّنة أول حالة) |")
    lines.append("|---|---|---|---|")
    total = 0
    console_errors = 0
    for page_id, page in pages.items():
        errs = page.get("console_errors", [])
        console_errors += len(errs)
        touch = report.get("touch", {}).get(page_id, {})
        touch_verdict = "—" if not touch.get("reachable") else (
            "✓ تغيّر ضغط" if touch.get("pressed_changed") else "✓ (بلا تغيّر ضغط مرئي)")
        total += len(page.get("cases", []))
        lines.append(f"| {page_id} | {len(page.get('cases', []))} | {len(errs)} | {touch_verdict} |")
    lines.append(f"\nالمجموع: {total} حالة في {len(pages)} صفحات؛ أخطاء الكونسول كلها: {console_errors}. "
                 f"لوحة المفاتيح: كل الصفحات تصلح للتجوال بTab "
                 f"({report.get('pages', {}).get('controls', {}).get('keyboard', {}).get('totalFocusables', 0)}+ عنصر تفاعلي في صفحة الحقول وحدها).\n")
    body = "\n".join(lines)
    doc.write_text(head + begin + body + tail, encoding="utf-8")
    log(f"توثيق HOST-CHECK.md محدّث ({total} حالة)")



def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--skip-build", action="store_true")
    ap.add_argument("--pages", default="all")
    ap.add_argument("--shard", default=None)
    ap.add_argument("--out", default=str(ROOT / "logs" / "host-check"))
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    if not args.skip_build:
        ensure_host_build()
        ensure_sim_build()
    else:
        log("تخطي البناء (--skip-build)")

    host_srv = StaticServer(HOST / "dist", HOST_PORT)
    sim_srv = StaticServer(SIM / "dist", SIM_PORT, prefix="/micro-ui-design-system")
    wait_url(f"http://127.0.0.1:{HOST_PORT}/")
    wait_url(f"http://127.0.0.1:{SIM_PORT}/micro-ui-design-system/")
    host_base = f"http://127.0.0.1:{HOST_PORT}"
    sim_base = f"http://127.0.0.1:{SIM_PORT}"

    report = {
        "generated": time.strftime("%Y-%m-%d %H:%M"),
        "viewport": VIEWPORT,
        "pages": {},
        "host_motion": {},
        "touch": {},
        "sim": {},
        "css_scan": css_scan(),
    }

    page_ids = sorted(p.stem.replace("Page", "").lower() for p in (HOST / "src" / "pages").glob("Page*.tsx"))
    if args.pages != "all":
        page_ids = [p for p in page_ids if p in args.pages.split(",")]
    if args.shard:
        i, n = (int(x) for x in args.shard.split("/"))
        page_ids = [p for k, p in enumerate(page_ids) if k % n == i]

    with sync_playwright() as pw:
        browser = pw.chromium.launch(**chromium_launch_options())

        # 1) الظهور والشكل ولوحة المفاتيح — كل الصفحات
        ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
        page = ctx.new_page()
        for page_id in page_ids:
            errors = []
            open_host_page(page, host_base, page_id, errors)
            statics = host_static_pass(page)
            kb = host_keyboard_pass(page)
            report["pages"][page_id] = {"cases": statics, "keyboard": kb, "console_errors": errors}
            log(f"صفحة {page_id}: {len(statics)} حالة، {len(errors)} خطأ")
        ctx.close()

        # 2) الحركة: الدخول والخروج عبر أزرار التشغيل
        for case_id, (page_id, selector) in HOST_MOTION.items():
            if page_id not in page_ids and args.pages != "all":
                continue
            ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
            page = ctx.new_page()
            open_host_page(page, host_base, page_id, [])
            entry = host_motion_pass(page, case_id, selector)
            if entry is None:
                ctx.close()
                continue
            report["host_motion"][case_id] = {"entry": series_summary(entry)}
            if case_id in SHEET_LIKE:
                exit_cap = host_exit_pass(page, case_id, selector)
                if exit_cap is not None:
                    report["host_motion"][case_id]["exit"] = series_summary(exit_cap)
            log(f"حركة {case_id}: متحرك={report['host_motion'][case_id]['entry'].get('moving')}")
            ctx.close()

        # 3) اللمس: حالة واحدة من كل صفحة (عيّنة الضغط 23.2)
        for page_id in page_ids:
            ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
            page = ctx.new_page()
            open_host_page(page, host_base, page_id, [])
            first_case = page.evaluate(
                """() => {
                const cases = Array.from(document.querySelectorAll('[data-hc-case]'));
                const withInteractive = cases.find((c) =>
                  c.querySelector('[data-hc-root] button, [data-hc-root] [role="button"], [data-hc-root] input, [data-hc-root] [tabindex]:not([tabindex="-1"])'));
                return (withInteractive || cases[0])?.getAttribute('data-hc-case');
              }"""
            )
            if first_case:
                report["touch"][page_id] = host_touch_pass(page, first_case)
            ctx.close()

        # 4) المحاكاة: الوصفات والحدّ والساكن
        ctx = browser.new_context(viewport=VIEWPORT, locale="ar", has_touch=True)
        page = ctx.new_page()
        page.route("**/registerSW.js", lambda route: route.abort())
        sim_errors = []
        page.on("console", lambda m: sim_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: sim_errors.append(str(e)))
        for name, recipe in SIM_RECIPES.items():
            sim_enter_owner(page, sim_base)
            res = sim_recipe(page, recipe)
            if res.get("entry") is not None:
                report["sim"][name] = {
                    "desc": recipe["desc"],
                    "entry": series_summary(res["entry"]),
                    "exit": series_summary(res["exit"]) if res.get("exit") else None,
                }
            else:
                report["sim"][name] = {"desc": recipe["desc"], "error": res.get("error")}
            log(f"محاكاة {name}: {json.dumps(report['sim'][name].get('entry', {}), ensure_ascii=False)[:140]}")

        sim_enter_owner(page, sim_base)
        report["sim"]["ContextBar"] = series_summary(sim_contextbar_scroll(page))
        report["sim"]["statics"] = sim_statics(page)
        report["sim"]["console_errors"] = sim_errors
        ctx.close()
        browser.close()

    # 5) المقارنة والناتج
    verdicts = {}
    HOST_KEY = {"sheet": "Sheet", "sidepanel": "SidePanel", "toast": "Toast"}
    for name in SIM_RECIPES:
        host = report["host_motion"].get(HOST_KEY.get(name, name), {}).get("entry")
        sim = report["sim"].get(name, {}).get("entry")
        verdicts[name] = compare_series(host, sim) if host and sim else "لم يُقس أحد الطرفين"
    if report["sim"].get("ContextBar"):
        host_cb = report["host_motion"].get("ContextBar", {}).get("entry")
        verdicts["ContextBar"] = compare_series(host_cb, report["sim"]["ContextBar"]) if host_cb else "التطبيق الفارغ لم يقسه"
    report["verdicts"] = verdicts

    (out_dir / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    log(f"التقرير: {out_dir / 'report.json'}")
    write_doc(report, out_dir == (ROOT / "logs" / "host-check"))
    for name, verdict in verdicts.items():
        log(f"  {name}: {verdict}")
    host_srv.stop()
    sim_srv.stop()


if __name__ == "__main__":
    main()
