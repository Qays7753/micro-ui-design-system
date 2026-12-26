#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""تشخيص فشل رحلة movements على chromium 360×200: ماذا ترى الشاشة
المالية عند الخط الكبير على العرض الأوسط بالضبط؟"""
import importlib.util
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location("dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location("sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep); _sweep.loader.exec_module(sw)


def main():
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session("chromium") as session:
            page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                                has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of await regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            sw.enter_role_font(page, "owner", 200)
            cur = dsc.current_screen(page)
            print("screen after enter:", cur)
            # اذهب إلى المالية يدوياً
            dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
            page.wait_for_timeout(1200)
            cur = dsc.current_screen(page)
            print("screen after finance tab:", cur)
            info = page.evaluate("""() => {
                const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || document;
                const secs = [...layer.querySelectorAll('.mds-section')].map(s => ({
                    kind: s.getAttribute('data-section-kind'),
                    title: (s.querySelector('.mds-section-title')?.textContent || '').trim().slice(0, 20),
                    seeAll: Boolean(s.querySelector('.mds-section-see-all')),
                }));
                const seeAll = layer.querySelector('[data-section-kind="history"] .mds-section-see-all');
                const r = seeAll ? seeAll.getBoundingClientRect() : null;
                return { screen: layer.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen'),
                         sections: secs, seeAllRect: r ? { top: Math.round(r.top), h: Math.round(r.height) } : null,
                         scrollH: document.documentElement.scrollHeight, innerH: window.innerHeight };
            }""")
            print("page info:", info)
            if info.get("seeAllRect"):
                try:
                    dsc.tap(page, '[data-section-kind="history"] .mds-section-see-all', "زر الكل في تاريخ الحركات")
                    page.wait_for_timeout(1500)
                    print("screen after tap:", dsc.current_screen(page))
                except Exception as exc:
                    print("TAP FAILED:", type(exc).__name__, str(exc)[:300])
            page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
