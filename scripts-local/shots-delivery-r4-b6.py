#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — القرار 76 ب6: لقطتا التحقق لصور المركبات بعد الربط.

المطلوب بالضبط (ب6): O-04 بمعرض السيارة، وD-13 بصف «سيارتي»، بخط 100
و200% — أربع لقطات، بـmd5 مختلف عن لقطات الجزء 4 (قبل صور المركبات)
فتثبت أنها جديدة. عمر (D-1042) معرضه صورتان (بكب أبيض بزاويتين).

ملاحظة الجولة السابقة (توقف «تكرار قبول مهن» في f200): هذه الجولة لا
تلمس A-02/A-03 ولا أي قبول أصلاً — قراءة فقط: المالك يفتح ملف عمر،
والسائق يفتح «ملفي». ولا حالة مشتركة بين الخططين.

Usage: .venv/bin/python scripts-local/shots-delivery-r4-b6.py
"""
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

OUT = REPO / "reports" / "delivery-photos-r4"


def _sim_version_args(font):
    """مفتاح التخزين الحي — يُقرأ من مصدر المحاكاة (DATA_VERSION في
    storage.ts) كما في shots-delivery-r4.py بعد إصلاح d82fa761."""
    import re as _re
    v = 2
    try:
        src = REPO / "ds" / "sim" / "src" / "state" / "storage.ts"
        m = _re.search(r"DATA_VERSION\s*=\s*(\d+)", src.read_text(encoding="utf-8"))
        if m:
            v = int(m.group(1))
    except Exception:
        pass
    return {"key": f"micro-sim:v{v}", "version": v, "font": font}


SET_FONT = """(args) => { const key = args.key;
  let env = { version: args.version, state: {} };
  try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def shot(page, name):
    OUT.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(OUT / f"{name}.png"))
    print(f"shot: {name}", flush=True)


def fresh(page, url, font):
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate(SET_FONT, _sim_version_args(font))
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.4)


def tab(page, label):
    page.locator(f'.mds-tab-bar .mds-tab:has-text("{label}")').first.tap()
    time.sleep(1.1)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="shots-b6-"))
    link = serve_root / "micro-ui-design-system"
    os_link = (REPO / "ds" / "sim" / "dist").resolve()
    import os as _os
    _os.symlink(os_link, link)
    server = LocalServer(serve_root)
    base = server.start()
    url = f"{base}/micro-ui-design-system/"
    try:
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 390, "height": 844},
                                device_scale_factor=2, has_touch=True, is_mobile=True)
            for font in (100, 200):
                # ── O-04: المالك ← التوصيل ← دليل السائقين ← بطاقة عمر
                #    (معرض 4:3 بصورتي البكب الأبيض بعد هوية السائق).
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة")').first.tap()
                time.sleep(1.6)
                tab(page, "التوصيل")
                page.locator('.mds-quick-actions-tile:has-text("دليل السائقين")').first.tap()
                time.sleep(1.4)
                page.locator(".mds-driver-card").first.tap()
                time.sleep(1.5)
                # المعرض تحت هوية السائق مباشرة — نثبته في الرؤية قبل اللقطة
                # (عند 200% ينزل عن الطية) وننتظر الصورة الفعلية لا الهيكل.
                page.locator(".sim-driverfile-vehicle .mds-gallery-photo").first.wait_for(
                    state="visible", timeout=8000)
                page.locator(".sim-driverfile-vehicle").first.scroll_into_view_if_needed()
                time.sleep(0.8)
                shot(page, f"b6-o04-vehicle-f{font}-390")

                # ── D-13: السائق عمر ← «ملفي» ← مجموعة «سيارتي» — أول صف
                #    «النوع واللوحة» بعلامة 44 بصورة البكب (لا حرف ولا
                #    أيقونة: عنده صورة) — نمرر الصف إلى الرؤية عند 200%.
                fresh(page, url, font)
                page.locator('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")').first.tap()
                time.sleep(1.6)
                tab(page, "ملفي")
                page.locator("text=سيارتي").first.scroll_into_view_if_needed()
                time.sleep(0.8)
                shot(page, f"b6-d13-mine-f{font}-390")
        print("done")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
