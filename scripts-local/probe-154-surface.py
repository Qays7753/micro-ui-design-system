#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار البند 154 — عقد السطح القابل للضغط بالمحركين.

(أ) المختبر (عينة #surface-press-154): role="button" وtabIndex وحلقة
    التركيز من CSS، والاسم من aria-label المضيف (لا زر يلف السطح)؛
    ضغطة الجسد تفتح (العدداد +1)، وEnter من لوحة المفاتيح كذلك،
    والضغطة الناشئة داخل زر المصدر المدمج تقف عنده (لا تشعل السطح).
(ب) المحاكاة (شاشة today لعرض «رصيدك» الحالية): ضغط جسد السطح بلا
    انتقال — إعادة إنتاج الفجوة الموثقة حياً (السطح لا يستجيب حتى
    يتبنى الثالث onPress الجديد) — مقابل عمل أزرار المصدر المؤقتة.

الناتج: reports/review-phone/probe-154-surface.json
"""
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

_spec = importlib.util.spec_from_file_location("dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location("sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep); _sweep.loader.exec_module(sw)

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-154-surface.json"

LAB_STATE_JS = r"""
() => {
  const sec = document.querySelector('#surface-press-154');
  const surface = sec.querySelector('.mds-surface');
  const counter = sec.querySelectorAll('.lab-label')[1];
  return { role: surface.getAttribute('role'),
           tabIndex: surface.getAttribute('tabindex'),
           ariaLabel: surface.getAttribute('aria-label'),
           pressableClass: surface.classList.contains('mds-surface--pressable'),
           counter: counter ? counter.textContent : null,
           hasRing: !!surface.matches(':focus-visible') };
}
"""

LAB_COUNTER_RE = r"فتح المالية من جسد السطح: (\d+) مرة — ومن زر المصدر المدمج: (\d+) مرة"


def lab_measure(engine):
    rows = {"engine": engine}
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector("#surface-press-154", timeout=30000)
        page.wait_for_timeout(400)
        rows["contract"] = page.evaluate(LAB_STATE_JS)
        # ضغطة على جسد السطح (بعيداً عن زر المصدر المدمج)
        page.locator("#surface-press-154 .mds-surface").click(position={"x": 30, "y": 30})
        page.wait_for_timeout(300)
        rows["bodyPress"] = page.evaluate(LAB_STATE_JS)
        # Enter من لوحة المفاتيح
        page.locator("#surface-press-154 .mds-surface").focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(300)
        rows["keyboard"] = page.evaluate(LAB_STATE_JS)
        # الضغطة داخل زر المصدر المدمج (السطر الثالث في الخلية الأولى)
        src = page.locator("#surface-press-154 .mds-surface button").first
        src.click()
        page.wait_for_timeout(300)
        rows["nestedPress"] = page.evaluate(LAB_STATE_JS)
        page.close()
    return rows


def sim_measure(engine):
    out = {}
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session(engine) as session:
            page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                                has_touch=True, is_mobile=True)
            page.goto(url, wait_until="load")
            page.evaluate(
                "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                " for (const r of regs) await r.unregister();"
                " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            sw.enter_role_font(page, "owner", 100)
            ok = False
            try:
                ok = dsc._goto_screen(page, "owner", "today")
            except Exception:
                ok = False
            if not ok:
                out["reached"] = False
                page.close()
                return out
            page.wait_for_timeout(600)
            # سطح «رصيدك»: ابحث عن السطح الذي يضم خليتي P3 بعد قسم يحمل label «رصيدك»
            loc = page.locator("section:has(h2, h3):near(:root)").first  # placeholder — يُستبدل أدناه
            surface_js = """() => {
              const secs = [...document.querySelectorAll('[data-ds-check="section"], .mds-section, section')];
              for (const s of secs) {
                const h = s.querySelector('h2, h3, .mds-section-title, .mds-section-header');
                if (h && (h.textContent || '').includes('رصيدك')) {
                  const sf = s.querySelector('.mds-surface');
                  if (sf) return !!sf.getAttribute('data-ds-check') ? true : true;
                }
              }
              return null;
            }"""
            found = page.evaluate(surface_js)
            out["reached"] = True
            out["balanceSurfaceFound"] = found
            # اضغط جسد السطح (خارج أزرار المصدر) ثم انظر: هل انتقلت الشاشة؟
            js2 = """() => {
              const secs = [...document.querySelectorAll('[data-ds-check="section"], .mds-section, section')];
              for (const s of secs) {
                const h = s.querySelector('h2, h3, .mds-section-title, .mds-section-header');
                if (h && (h.textContent || '').includes('رصيدك')) {
                  const sf = s.querySelector('.mds-surface');
                  if (sf) {
                    const r = sf.getBoundingClientRect();
                    return { x: r.left + 8, y: r.top + r.height / 2,
                             role: sf.getAttribute('role'),
                             screen: (document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')) || null };
                  }
                }
              }
              return null;
            }"""
            info = page.evaluate(js2)
            out["surface"] = info
            if info:
                page.mouse.click(info["x"], info["y"])
                page.wait_for_timeout(700)
                out["screenAfterBodyPress"] = page.evaluate(
                    "() => (document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen')) || null")
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    return out


def judge(lab_rows, sim_row):
    import re
    bad = []
    for r in lab_rows:
        e = r["engine"]
        c = r["contract"]
        if c["role"] != "button":
            bad.append(f"{e}/role={c['role']}")
        if c["tabIndex"] != "0":
            bad.append(f"{e}/tabindex={c['tabIndex']}")
        if c["ariaLabel"] != "افتح المالية":
            bad.append(f"{e}/aria-label={c['ariaLabel']}")
        if not c["pressableClass"]:
            bad.append(f"{e}/pressable-class-missing")
        counts = []
        for key in ("bodyPress", "keyboard", "nestedPress"):
            m = re.search(LAB_COUNTER_RE, r[key]["counter"] or "")
            counts.append((int(m.group(1)), int(m.group(2))) if m else (None, None))
        if counts[0][0] != 1:
            bad.append(f"{e}/body-press={counts[0]} (المتوقع جسد=1)")
        if counts[1][0] != 2:
            bad.append(f"{e}/keyboard={counts[1]} (المتوقع جسد=2)")
        if counts[2] != (2, 1):
            bad.append(f"{e}/nested-press={counts[2]} (المتوقع جسد=2 والزر المدمج=1 — لا شحن مزدوج)")
    for e, s in sim_row.items():
        if not s.get("reached"):
            bad.append(f"{e}/sim-not-reached")
            continue
        if not s.get("balanceSurfaceFound"):
            bad.append(f"{e}/sim-balance-surface-not-found")
            continue
        if s["surface"]["role"] == "button":
            bad.append(f"{e}/sim-role=button (تبنّى الثالث؟ حدّث المسبار)")
        if s.get("screenAfterBodyPress") != "today":
            bad.append(f"{e}/sim-screen-after={s.get('screenAfterBodyPress')} (إعادة الإنتاج: الجسد لا يستجيب حتى الآن — المتوقع البقاء في today)")
    return bad


def main():
    lab_rows = [lab_measure(engine) for engine in ("chromium", "webkit")]
    sim_row = {engine: sim_measure(engine) for engine in ("chromium", "webkit")}
    bad = judge(lab_rows, sim_row)
    out = {"lab": lab_rows, "sim": sim_row, "bad": bad,
           "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for r in lab_rows:
        print(f"  lab {r['engine']}: role={r['contract']['role']} tabindex={r['contract']['tabIndex']} "
              f"counter: {r['bodyPress']['counter'][:40]} → {r['keyboard']['counter'][:40]} → {r['nestedPress']['counter'][:40]}")
    for e, s in sim_row.items():
        print(f"  sim {e}: reached={s.get('reached')} found={s.get('balanceSurfaceFound')} "
              f"role={s.get('surface', {}).get('role') if s.get('surface') else None} "
              f"screenAfter={s.get('screenAfterBodyPress')}")
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    raise SystemExit(main())
