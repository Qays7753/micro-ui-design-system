#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسح الجاني للتمرير الأفقي في M-01 على 360 بخط 130% — من العناصر
يكسر عرض الصفحة؟ (elem.getBoundingClientRect خارج clientWidth أو
scrollWidth أكبر). يعمل على بناء المحاكاة الحالي (قبل أي إصلاح)."""
import importlib.util
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)

SCAN_JS = r"""
() => {
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const sx = window.scrollX;   // سالب في RTL
  const scrollW = doc.scrollWidth;
  const out = [];
  const all = [...document.querySelectorAll('*')];
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(el);
    // إحداثيات المستند (الfixed يبقى نسبة للإطار)
    const isFixed = cs.position === 'fixed';
    const dLeft = isFixed ? r.left : r.left + sx;
    const dRight = isFixed ? r.right : r.right + sx;
    if (dRight > vw + 1 || dLeft < -1) {
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && typeof el.className === 'string')
          ? el.className.split(' ').slice(0, 3).join('.') : '',
        dLeft: Math.round(dLeft), dRight: Math.round(dRight),
        w: Math.round(r.width), h: Math.round(r.height),
        pos: cs.position, isFixed,
        text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24),
      });
    }
  }
  return { vw, sx, scrollW, n: out.length, offenders: out.slice(0, 20) };
}
"""


def enter_role_font(page, role, font):
    """مفتاح التخزين يُقرأ ديناميكياً (dsc.sim_data_version) لأن الكتابة
    الحرفية 'micro-sim:v2' صارت بعد القرار 75ج (قفزة الإصدار 2←3)
    قبراً صامتاً: الكتابة تذهب إلى مفتاح لم يعد يقرؤه التطبيق فيبقى خط
    الجذر 100% في كل جلسة «بخط 200%» مزعومة (16px بدل 32px)."""
    _ver = dsc.sim_data_version()
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """(args) => { const key = args.key;
             const raw = localStorage.getItem(key);
             let env = { version: args.version, state: {} };
             try { env = JSON.parse(raw) || env; } catch { }
             env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
             localStorage.setItem(key, JSON.stringify(env)); }""",
        {"key": f"micro-sim:v{_ver}", "version": _ver, "font": font})
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_timeout(600)
    dsc.tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{dsc.ROLE_ROWS[role]}")', role)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    import time as _t
    t0 = _t.time()
    while _t.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(3500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


CASES = [("chromium", 360, 780, 130), ("chromium", 320, 690, 115),
         ("webkit", 360, 780, 130)]


def main():
    sim_dist = REPO / "ds" / "sim" / "dist"
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine, w, h, font in CASES:
            with browser_session(engine) as session:
                page = session.page(viewport={"width": w, "height": h},
                                    device_scale_factor=3, has_touch=True, is_mobile=True)
                page.goto(url, wait_until="load")
                page.evaluate(
                    "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                    " for (const r of await regs) await r.unregister();"
                    " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                enter_role_font(page, "owner", font)
                dsc._goto_screen(page, "owner", "market")
                data = page.evaluate(SCAN_JS)
                print(f"== {engine} {w}x{h} f{font}: vw={data['vw']} sx={data['sx']} "
                      f"scrollW={data['scrollW']} n={data['n']}")
                for o in data["offenders"]:
                    print(f"   {o['tag']}.{o['cls']} pos={o['pos']} dLeft={o['dLeft']} "
                          f"dRight={o['dRight']} w={o['w']} h={o['h']} «{o['text']}»")
                page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
