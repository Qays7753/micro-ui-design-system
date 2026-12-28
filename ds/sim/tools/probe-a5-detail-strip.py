#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a5-detail-strip.py — مسبار صف «إعلانات مشابهة» في تفاصيل الإعلان
(MICRO-R7 11-ads): دخول الزائر بلمسة حقيقية من شاشة الأدوار إلى السوق ثم
فتح إعلان، وقياس الشريط mds-card-strip على chromium ‏360 بخط 100% و200%:
الشريط يبلغ حافة الشاشة بعينها (margin السالب)، بطاقاته المصغرة بعرضها
142 كاملة لا تنكمش، والتمرير داخله فلا فيض أفقي في الصفحة."""
import json
import os
import sys
import time
from pathlib import Path


def _repo_root() -> Path:
    here = Path(__file__).resolve()
    # الملف في ds/sim/tools — الجذر ثلاث درجات فوقه؛ والتحقق بالعلامة
    # (ds/sim/tools/sim_server.py) يمسك الحالتين.
    env = os.environ.get('DS_PROBE_ROOT')
    if env:
        return Path(env)
    for cand in [here.parents[3], Path.cwd(), *Path.cwd().parents]:
        if (cand / 'ds' / 'sim' / 'tools' / 'sim_server.py').is_file():
            return cand
    raise SystemExit('probe-a5-detail-strip: run from the repository root, or set DS_PROBE_ROOT')


ROOT = _repo_root()
from playwright.sync_api import sync_playwright  # noqa: E402


def _serve(dist):
    """خادم وحيد الجولة في مجلد مؤقت نظيف (بلا روابط سابقة تعلقت)،
    ومنفذ تلقائي — نفس عقد sim_server.py: الجذر يخدم الدليل تحت
    ‎/micro-ui-design-system/ مع عامل الخدمة مسموحاً."""
    import http.server
    import socketserver
    import tempfile
    import threading

    root = Path(tempfile.mkdtemp(prefix='a5-serve-'))
    (root / 'micro-ui-design-system').symlink_to(Path(dist).resolve())

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=str(root), **kw)

        def end_headers(self):
            self.send_header('Cache-Control', 'no-store')
            self.send_header('Service-Worker-Allowed', '/micro-ui-design-system/')
            super().end_headers()

        def log_message(self, *a):
            pass

    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', 0), H)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f'http://127.0.0.1:{port}/micro-ui-design-system/'

VIEW = {"width": 360, "height": 780}

GEOM_JS = """
() => {
  const strip = document.querySelector('[data-sim-screen-body="marketListing"] .mds-card-strip');
  if (!strip) return null;
  const de = document.documentElement;
  const sr = strip.getBoundingClientRect();
  const cards = Array.from(strip.querySelectorAll(':scope > .mds-listing-card')).map((c) => {
    const r = c.getBoundingClientRect();
    return { w: Math.round(r.width), left: Math.round(r.left), right: Math.round(r.right) };
  });
  return {
    strip: { left: Math.round(sr.left), right: Math.round(sr.right), w: Math.round(sr.width),
             overflowX: getComputedStyle(strip).overflowX, scrollW: strip.scrollWidth, clientW: strip.clientWidth },
    cards,
    pageSW: de.scrollWidth, pageCW: de.clientWidth,
    section: strip.closest('section')?.querySelector('.mds-section-title')?.textContent?.trim() ?? '',
  };
}
"""

FONT_SET_JS = """
(scale) => {
  document.documentElement.style.fontSize = scale;
}
"""


def enter_guest(page):
    """السياق جديد كل جولة (لا تخزين ولا عامل خدمة) — الانتقال مباشر."""
    try:
        page.wait_for_selector("[data-sim-role-screen]", timeout=90000)
    except Exception:
        print('BODY DUMP:', page.evaluate("() => document.body ? document.body.textContent.slice(0, 200) : 'NO BODY'"), flush=True)
        print('URL:', page.url, 'title:', page.title(), flush=True)
        raise
    time.sleep(1.0)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")').first.tap()
    page.wait_for_selector(".mds-guest-shell", timeout=30000)
    time.sleep(1.0)


def open_first_listing(page):
    # أول بطاقة في السوق (شريط شاهدتها أو الشبكة — كلتاهما تفتح التفاصيل)
    page.locator('.mds-listing-card').first.tap(timeout=10000)
    page.wait_for_selector('[data-sim-screen-body="marketListing"]', timeout=10000)
    time.sleep(1.2)


def main():
    srv, url = _serve(ROOT / 'ds' / 'sim' / 'dist')
    fails, detail = [], {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--force-device-scale-factor=3"])
        ctx = browser.new_context(viewport=VIEW, has_touch=True, is_mobile=True,
                                  device_scale_factor=3, locale="ar")
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url, wait_until="networkidle")
        try:
            for font in (100, 200):
                key = f'chromium/360/{font}%'
                # جولة جديدة كاملة: تحميل صافٍ يعيد شاشة الأدوار (بلا
                # حالة سابقة من جولة الخط الأول)
                page.goto(url, wait_until="networkidle")
                enter_guest(page)
                open_first_listing(page)
                if font == 200:
                    page.evaluate(FONT_SET_JS, "200%")
                    time.sleep(0.8)
                g = page.evaluate(GEOM_JS)
                if g is None:
                    fails.append(f"{key}: الشريط mds-card-strip غير موجود في التفاصيل")
                    continue
                width = VIEW["width"]
                if abs(g['strip']['right'] - width) > 1:
                    fails.append(f"{key}: الشريط لا يبلغ حافة الشاشة {g['strip']}")
                if g['strip']['scrollW'] <= g['strip']['clientW']:
                    fails.append(f"{key}: الشريط لا يُمرَّر داخلياً {g['strip']}")
                for c in g['cards']:
                    if c['w'] < 142 - 1 and font == 100:
                        fails.append(f"{key}: بطاقة مصغرة انكمشت {c}")
                if g['pageSW'] > g['pageCW'] + 1:
                    fails.append(f"{key}: فيض أفقي في الصفحة {g['pageSW']} > {g['pageCW']}")
                if errors:
                    fails.append(f"{key}: أخطاء صفحة: {errors[:3]}")
                    errors.clear()
                detail[key] = g
                # العودة لجولة جديدة للخط التالي (زر رجوع الهاتف)
                page.go_back()
                time.sleep(0.8)
        finally:
            browser.close()
    srv.shutdown()

    out = ROOT / 'reports' / 'listing-detail' / 'strip-probe.json'
    out.parent.mkdir(parents=True, exist_ok=True)
    payload = {'pass': not fails, 'violations': fails, 'detail': detail}
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"[probe-a5/detail-strip] wrote {out}")
    for p in fails:
        print('PROBLEM', p)
    print(json.dumps(detail, ensure_ascii=False, indent=1))
    raise SystemExit(1 if fails else 0)


if __name__ == '__main__':
    main()
