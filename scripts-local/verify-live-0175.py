#!/usr/bin/env python3
"""verify-live-0175.py — التحقق الحي بعد نشر 0.17.5 (الوكيل الثالث) — الفحوص السبعة:
(1) النسخة «0.17.5 · 19/12/2026»،
(2) صور السائقين التسعة وصور السيارات (O-04 وD-13) بلا 404،
(3) المالية: شبكة الصناديق 2×2 بخط 100%، وعمود واحد بخط 200%، وscrollWidth=360 فيهما،
(4) «اسأل» على خلفية بيضاء (surface — قرار 75ح/ز2)،
(5) التقويم بعرض الشاشة [0..360]،
(6) سعر «شرنك تغليف — رول 500 م» 18.900 د لا مضروباً بألف،
(7) صفر أخطاء كونسول.
chromium على الرابط المنشور مباشرة؛ وwebkit (المقيد بلا TLS — موثق في
2dc16143) على مرآة HTTP محلية للشجرة المنشورة نفسها (origin/gh-pages عند
نقطة النشر): البايتات نفسها التي على الرابط.
Usage: uv run python scripts-local/verify-live-0175.py <chromium|webkit> <URL>
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

DRIVERS = ["D-1042", "D-1047", "D-1050", "D-1053", "D-1055", "D-1058", "D-1064", "D-1068", "D-1072"]

results = {}
errors = []
failed_requests = []


def main():
    engine = sys.argv[1]
    url = sys.argv[2]

    def on_response(r):
        if r.status >= 400 and ("micro-ui-design-system" in r.url):
            failed_requests.append((r.url.split("micro-ui-design-system/")[-1], r.status))

    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", on_response)

        page.goto(url, wait_until="load")
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        page.wait_for_timeout(1500)

        # ── (1) النسخة ──
        version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
        results["version"] = version.startswith("0.17.5")
        print("LIVE_VERSION:", version, "—", "محققة" if results["version"] else "غير محققة!")

        # ── المالك بخط 100% ──
        dsc.enter_role(page, "owner", 100)
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1100)

        # ── (3أ) شبكة الصناديق 2×2 بخط 100% ──
        g100 = page.evaluate(
            """() => {
              const grid = document.querySelector('.sim-funds-grid');
              if (!grid) return { found: false };
              const tiles = [...grid.children].map(t => t.getBoundingClientRect());
              const lefts = [...new Set(tiles.map(r => Math.round(r.left)))].sort((a, b) => a - b);
              const clipped = tiles.some(r => r.right > window.innerWidth + 0.5 || r.left < -0.5);
              return { found: true, n: tiles.length, cols: lefts.length,
                       sw: document.documentElement.scrollWidth, iw: window.innerWidth,
                       clipped, labels: [...grid.children].map(c => c.textContent.trim().slice(0, 14)) };
            }""")
        results["finance_f100"] = bool(g100.get("found") and g100.get("n") == 4 and g100.get("cols") == 2
                                       and g100.get("sw") == 360 and not g100.get("clipped"))
        print("FINANCE_GRID_F100:", {k: g100.get(k) for k in ("n", "cols", "sw", "clipped")},
              "— 2×2 وscrollWidth 360 " + ("محقق" if results["finance_f100"] else "غير محقق!"))

        # ── (5) التقويم بعرض الشاشة [0..360] ──
        dsc.tap(page, '[role="tab"]:has-text("الطلبات")', "تبويب الطلبات")
        page.wait_for_timeout(1200)
        cal = page.evaluate(
            """() => {
              const g = document.querySelector('.mds-month-grid');
              if (!g) return { found: false };
              const r = g.getBoundingClientRect();
              return { found: true, left: Math.round(r.left * 10) / 10, right: Math.round(r.right * 10) / 10,
                       iw: window.innerWidth, sw: document.documentElement.scrollWidth,
                       weeks: g.querySelectorAll('.mds-month-week').length };
            }""")
        results["calendar"] = bool(cal.get("found") and abs(cal.get("left", 99)) <= 0.5
                                   and abs((cal.get("right", 0)) - 360) <= 0.5 and cal.get("sw") == 360)
        print("CALENDAR_FULLWIDTH:", {k: cal.get(k) for k in ("left", "right", "sw", "weeks")},
              "— [0..360] " + ("محقق" if results["calendar"] else "غير محقق!"))

        # ── (4) «اسأل» على خلفية بيضاء ──
        dsc.tap(page, '.mds-context-bar [aria-label*="اسأل مايكرو"]', "زر اسأل مايكرو")
        page.wait_for_timeout(1300)
        ask = page.evaluate(
            """() => {
              const p = document.querySelector('.mds-ask-panel-sheet--screen .mds-sheet-panel');
              if (!p) return { found: false };
              const bg = getComputedStyle(p).backgroundColor;
              const welcome = document.querySelector('.mds-ask-panel-welcome-text');
              return { found: true, bg, welcome: welcome ? welcome.textContent.trim() : null };
            }""")
        results["ask_white"] = bool(ask.get("found") and ask.get("bg") in ("rgb(255, 255, 255)", "#ffffff", "#fff"))
        print("ASK_WHITE_FLOOR:", ask, "— أرضية بيضاء " + ("محقق" if results["ask_white"] else "غير محقق!"))
        page.keyboard.press("Escape")
        page.wait_for_timeout(700)
        closer = page.evaluate("""() => { const s = document.querySelector('.mds-sheet');
             const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));
             if (b) b.click(); return Boolean(b); }""")
        page.wait_for_timeout(700)

        # ── (6) سعر شرنك التغليف 18.900 د ──
        dsc.tap(page, '[role="tab"]:has-text("السوق")', "تبويب السوق")
        page.wait_for_timeout(1400)
        roll = page.evaluate(
            """() => {
              const els = [...document.querySelectorAll('article, section, div')];
              const hit = els.find(d => (d.textContent || '').includes('شرنك تغليف') && (d.textContent || '').length < 400);
              return hit ? { text: hit.textContent.trim().slice(0, 200) } : { found: false };
            }""")
        price_ok = "18.900" in roll.get("text", "") and "18,900" not in roll.get("text", "") and "18900" not in roll.get("text", "")
        results["price"] = price_ok
        print("ROLL_PRICE:", (roll.get("text", "") or "")[:80].replace("\\n", " "),
              "— السعر الصحيح 18.900 د " + ("محقق" if price_ok else "غير محقق!"))

        # ── (2) الصور: O-04 معرض ملف السائق بصورة السيارة ──
        dsc.tap(page, '[role="tab"]:has-text("التوصيل")', "تبويب التوصيل")
        page.wait_for_timeout(1100)
        dsc.tap(page, '.mds-quick-actions-tile:has-text("دليل السائقين")', "بلاطة دليل السائقين")
        page.wait_for_timeout(1000)
        dsc.tap(page, '.sim-delivery-grid .mds-driver-card >> nth=0', "بطاقة أول سائق (O-04)")
        page.wait_for_timeout(1300)
        o04 = page.evaluate(
            """() => {
              const imgs = [...document.querySelectorAll('.mds-gallery img, [class*=gallery] img')];
              const loaded = imgs.filter(i => i.complete && i.naturalWidth > 0);
              const srcs = imgs.map(i => (i.currentSrc || i.src || '').split('/').slice(-2).join('/'));
              return { imgs: imgs.length, loaded: loaded.length, srcs: [...new Set(srcs)].slice(0, 3) };
            }""")
        results["o04_gallery"] = bool(o04.get("imgs") and o04.get("loaded") == o04.get("imgs"))
        print("O04_VEHICLE_GALLERY:", o04, "— صورة السيارة في الملف محمّلة " + ("محقق" if results["o04_gallery"] else "غير محقق!"))

        # ── (2) الصور: جلب مباشر للسائقين التسعة وسيارات gh-pages ──
        fetched = page.evaluate(
            """async (drivers) => {
              const out = { drivers: {}, vehicles: {} };
              for (const d of drivers) {
                const r = await fetch(`delivery/${d}.webp`);
                out.drivers[d] = r.status;
              }
              const r = await fetch('delivery/vehicles/CREDITS.md');
              const credits = await r.text();
              const files = [...credits.matchAll(/\\| (D-\\d{4}(?:-\\d)?\\.webp) \\|/g)].map(m => m[1]);
              for (const f of files) {
                const v = await fetch(`delivery/vehicles/${f}`);
                out.vehicles[f] = v.status;
              }
              return out;
            }""", DRIVERS)
        d_ok = all(s == 200 for s in fetched.get("drivers", {}).values()) and len(fetched.get("drivers", {})) == 9
        v_ok = all(s == 200 for s in fetched.get("vehicles", {}).values()) and len(fetched.get("vehicles", {})) >= 10
        results["images_fetch"] = bool(d_ok and v_ok)
        print("IMAGES_FETCH: drivers", len(fetched.get("drivers", {})), "ملفاً (كلها 200:" , d_ok, ") — vehicles",
              len(fetched.get("vehicles", {})), "ملفاً (كلها 200:", v_ok, ")",
              "— بلا 404 " + ("محقق" if results["images_fetch"] else "غير محقق!"))

        # ── (2) الصور: D-13 صف «سيارتي» بعلامة تحمل صورة ──
        dsc.enter_role(page, "driver", 100)
        page.wait_for_timeout(800)
        dsc.tap(page, '[role="tab"]:has-text("ملفي")', "تبويب ملفي (D-13)")
        page.wait_for_timeout(1000)
        d13 = page.evaluate(
            """() => {
              const sec = [...document.querySelectorAll('section, [class*=section]')].find(s => (s.textContent || '').includes('سيارتي') && (s.textContent || '').length < 300);
              if (!sec) return { found: false };
              const imgs = [...sec.querySelectorAll('img')];
              const withPhoto = imgs.filter(i => i.complete && i.naturalWidth > 0);
              return { found: true, imgs: imgs.length, loaded: withPhoto.length,
                       src: imgs.length ? (imgs[0].currentSrc || imgs[0].src || '').split('/').slice(-2).join('/') : null };
            }""")
        results["d13_vehicle_mark"] = bool(d13.get("found") and d13.get("loaded", 0) >= 1)
        print("D13_VEHICLE_MARK:", {k: d13.get(k) for k in ("found", "imgs", "loaded", "src")},
              "— علامة «سيارتي» بصورة السيارة " + ("محقق" if results["d13_vehicle_mark"] else "غير محقق!"))

        # ── (3ب) المالية بخط 200%: عمود واحد وscrollWidth=360 ──
        dsc.enter_role(page, "owner", 200)
        page.wait_for_timeout(700)
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية (خط 200%)")
        page.wait_for_timeout(1300)
        g200 = page.evaluate(
            """() => {
              const grid = document.querySelector('.sim-funds-grid');
              if (!grid) return { found: false };
              const tiles = [...grid.children].map(t => t.getBoundingClientRect());
              const lefts = [...new Set(tiles.map(r => Math.round(r.left)))].sort((a, b) => a - b);
              const clipped = tiles.some(r => r.right > window.innerWidth + 0.5 || r.left < -0.5);
              const rootFont = getComputedStyle(document.documentElement).fontSize;
              return { found: true, n: tiles.length, cols: lefts.length,
                       sw: document.documentElement.scrollWidth, clipped, rootFont };
            }""")
        results["finance_f200"] = bool(g200.get("found") and g200.get("cols") == 1
                                       and g200.get("sw") == 360 and not g200.get("clipped"))
        print("FINANCE_GRID_F200:", {k: g200.get(k) for k in ("n", "cols", "sw", "clipped", "rootFont")},
              "— عمود واحد وscrollWidth 360 " + ("محقق" if results["finance_f200"] else "غير محقق!"))

        # ── (7) صفر أخطاء كونسول ──
        results["console"] = len(errors) == 0 and len(failed_requests) == 0
        print("CONSOLE_ERRORS:", len(errors), "— فشل طلبات:", len(failed_requests),
              ("محقق صفر" if results["console"] else "غير محقق!"))
        for e in errors[:5]:
            print("  CONSOLE:", e[:160])
        for f in failed_requests[:5]:
            print("  REQUEST:", f)

    print("=== SUMMARY", engine, "===")
    for k, v in results.items():
        print(("PASS " if v else "FAIL ") + k)
    sys.exit(0 if all(results.values()) else 1)


if __name__ == "__main__":
    main()
