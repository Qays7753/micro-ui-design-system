#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""إكمال حالة chromium 360×200 الناقصة من probe-140s-close (الحركات)
بنمط الالتفاف الموثق (102) نفسه الذي أكمل به probe-144-retry360 حالته:
الرحلة القياسية تمرّر زر «الكل» تحت شريط التبويبات على كروميوم/360/200
فتصيب اللمسةُ الشريطَ (تفتح «التوصيل»). هنا نمرّر يدوياً بحيث يقف الزر
في وسط العرض الآمن ثم نلمسه، ثم نقيس بمقياس المسبار الأم نفسه
(sw.MEASURE_JS + EXTRA_JS) ونحدّث JSON الأم ونعيد توليد الحكم.

قبل أي قياس: تحقق خط الجذر — دخول المالك بخط 200 عبر enter_role_font
المصلَح (المفتاح الديناميكي micro-sim:v{ver}) يجب أن يجعل خط الجذر
32px (16px عند 100%). ويُوثَّق أثر المفتاح الميت: كتابة fontScale 200
على 'micro-sim:v2' القديم تُبقي خط الجذر 16px (البند 0 من جولة
الإنقاذ — الدليل على أن القياسات القديمة كانت على الخط الصغير).

الناتج: تحديث reports/review-phone/probe-140s-close.json (استبدال صف
الحالة الفاشلة) + إعادة توليد probe-140s-close-verdict.json + لقطة
مرجعية جديدة باسم المسبار الأم.
"""
import importlib.util
import json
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
_pspec = importlib.util.spec_from_file_location("p140", REPO / "scripts-local" / "probe-140s-close.py")
p140 = importlib.util.module_from_spec(_pspec); _pspec.loader.exec_module(p140)

ROOT_FONT_JS = "() => getComputedStyle(document.documentElement).fontSize"
DEAD_KEY_JS = """() => {
  const key = 'micro-sim:v2';
  const raw = localStorage.getItem(key);
  let env = { version: 2, state: {} };
  try { env = JSON.parse(raw) || env; } catch { }
  env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: 200 } };
  localStorage.setItem(key, JSON.stringify(env)); }"""


def fresh_page(session, url):
    page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                        has_touch=True, is_mobile=True)
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of await regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    return page


def main():
    out_dir = REPO / "reports" / "review-phone"
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    row = None
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session("chromium") as session:
            # ── الدليل أ: المفتاح الميت — كتابة 200 على micro-sim:v2 القديم
            page = fresh_page(session, url)
            page.evaluate("() => window.localStorage.clear()")
            page.evaluate(DEAD_KEY_JS)
            page.reload(wait_until="load")
            page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
            page.wait_for_timeout(700)
            dead_root = page.evaluate(ROOT_FONT_JS)
            print(f"  مفتاح v2 الميت بخط 200 مزعوم: خط الجذر = {dead_root} (المتوقع 16px)", flush=True)
            page.close()

            # ── الدليل ب: المفتاح الحي — enter_role_font المصلَح
            page = fresh_page(session, url)
            sw.enter_role_font(page, "owner", 200)
            live_root = page.evaluate(ROOT_FONT_JS)
            print(f"  enter_role_font المصلَح بخط 200: خط الجذر = {live_root} (المتوقع 32px)", flush=True)
            if live_root != "32px":
                print(f"FAILED: خط الجذر {live_root} وليس 32px — لا قياس قبل تصحيح دخول الخط")
                page.close()
                return 1

            # ── الحالة الناقصة: الدخول اليدوي الآمن إلى الحركات
            for attempt in range(3):
                try:
                    dsc.tap(page, '.mds-tab-bar button:has-text("المالية")', "تبويب المالية")
                    page.wait_for_timeout(900)
                    page.evaluate("""() => {
                        const el = document.querySelector('[data-section-kind="history"] .mds-section-see-all');
                        if (el) { const r = el.getBoundingClientRect();
                                  window.scrollBy(0, r.top - window.innerHeight * 0.5); }
                    }""")
                    page.wait_for_timeout(400)
                    dsc.tap(page, '[data-section-kind="history"] .mds-section-see-all', "زر الكل في الحركات")
                    page.wait_for_timeout(1500)
                except Exception as exc:
                    print(f"  attempt {attempt}: tap err {exc}", flush=True)
                    continue
                if dsc.current_screen(page) != "movements":
                    print(f"  attempt {attempt}: screen={dsc.current_screen(page)} (ليست movements)", flush=True)
                    continue
                data = page.evaluate(sw.MEASURE_JS)
                extra = page.evaluate(p140.EXTRA_JS)
                root_font = page.evaluate(ROOT_FONT_JS)
                shot = out_dir / "close-140s-owner-chromium-v360-f200-movements.png"
                try:
                    page.screenshot(path=str(shot))
                except Exception:
                    shot = None
                row = {"role": "owner", "engine": "chromium", "viewport": 360,
                       "font": 200, "screen": "movements", "reached": True,
                       "data": data, "extra": extra, "rootFontPx": root_font}
                mv = (extra or {}).get("movHeads") or []
                ends = (extra or {}).get("rowEnds") or []
                sh = (extra or {}).get("sectionHeads") or []
                print(f"  attempt {attempt}: وصلنا — رؤوس مجموعات={len(mv)} خانات نهاية={len(ends)} "
                      f"رؤوس أقسام={len(sh)} hscrollDoc={data.get('hscrollDoc')} خط الجذر={root_font}", flush=True)
                break
            page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)

    if not row:
        print("FAILED: لم تصل الحالة بعد المحاولات الثلاث")
        return 1

    path = out_dir / "probe-140s-close.json"
    rows = json.load(open(path))
    before = len(rows)
    rows = [r for r in rows if not (r["engine"] == "chromium" and r["role"] == "owner"
                                    and r["viewport"] == 360 and r["font"] == 200
                                    and r["screen"] == "movements")]
    rows.append(row)
    path.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    verdict = p140.judge(rows)
    vp = out_dir / "probe-140s-close-verdict.json"
    vp.write_text(json.dumps(verdict, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"JSON updated: {before} -> {len(rows)} rows")
    print("VERDICT:", json.dumps(verdict, ensure_ascii=False))
    print(f"EVIDENCE: deadKeyRootFont={dead_root} liveRootFont={live_root} caseRootFont={row['rootFontPx']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
