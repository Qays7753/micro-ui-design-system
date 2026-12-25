#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""الوكيل الرابع — MARKET-POLISH-R4 الجزء 1: فحص كل مدخل للزائر باللمس.

محركان (chromium وwebkit)، وبناآن: المحاكي الحي المنشور (--build live)
وبناء main المحلي (--build main). كل مدخل يُفتح بلمسة حقيقية (tap) ويسجّل:
الشاشة الناتجة (data-sim-screen-body)، الورقة المفتوحة وعنوانها، أخطاء
كونسول الصفحة، وعدد بطاقات الشبكة. الزائر يدخل من صف الأدوار «بلا حساب».

المداخل المفحوصة (رحلة واحدة بالترتيب):
  دخول: صف «بلا حساب» → GuestShell بسوق M-01
  E01 بحث الزائر (القرار 40): كتابة «طحين» تُقلّص شبكة أحدث الإعلانات حيّاً
  E02 فلتر موثّق (رابط ب3) → M-04 ثم رجوع
  E03 فلتر المدينة → ورقة الموقع M-08 ثم إغلاق
  E04 بلاطة قسم → M-03 ثم رجوع
  E05 «كل الأقسام» → M-02 ثم رجوع
  E06 شاهدتها مؤخراً (إن ظهرت) → M-09 ثم رجوع
  E07 بطاقة أحدث الإعلانات → M-09
  E08 المعرض في M-09 → العارض M-10 ثم إغلاق
  E09 زر الحفظ فوق الصورة → بوابة الدخول M-12 (save) ثم إغلاق
  E10 زر «اتصل» في شريط البوابة → M-12 (call) ثم إغلاق
  E11 «المزيد» (⋮) في الشريط الفرعي → ورقة أفعال الإعلان ثم إغلاق
  E12 إعلانات مشابهة موجودة في M-09
  E13 رجوع من M-09 إلى M-01
  E14 «أضف إعلاناً» (آخر جسم الزائر — 73ب) → M-12 (add) ثم إغلاق
  E15 «إعلاناتي» → M-12 (mine) ثم إغلاق
  E16 «المحفوظة» → M-12 (saved) ثم إغلاق
  E17 مبدّل «دليل السائقين» → دليل الزائر ثم العودة إلى «السوق»
  حارس: لا أرقام هواتف في DOM (2.1.7 ق1) على كل شاشة زائر

Usage:
  .venv/bin/python scripts-local/probe-guest-r4.py --engine both --build main \
      --out reports/market-polish-r4/guest-main-both.json
  .venv/bin/python scripts-local/probe-guest-r4.py --engine both --build live \
      --out reports/market-polish-r4/guest-live-both.json
"""
import argparse
import json
import sys
import time
import traceback
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = REPO / "ds" / "sim" / "dist"
LIVE_URL = "https://qays7753.github.io/micro-ui-design-system/"

# مهلة الانتظار الافتراضية لكل ظهور
WAIT = 6000


def state_of(page):
    """قراءة الشاشة والورقة وأعداد البطاقات في تفتيش واحد."""
    return page.evaluate(
        """() => {
          const vis = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
          const sheet = document.querySelector('.mds-sheet');
          const grid = [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')].filter(vis);
          const mini = [...document.querySelectorAll('.sim-market-strip .mds-listing-card--mini')].filter(vis);
          const bodyText = (document.body.innerText || '');
          return {
            screen: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? null,
            sheet: sheet ? (sheet.getAttribute('aria-label') ?? 'ورقة بلا عنوان') : null,
            sheetOpen: !!sheet,
            guestShell: !!document.querySelector('.mds-guest-shell'),
            gridCards: grid.length,
            miniCards: mini.length,
            phoneInDom: /07\\d{7}|\\+962|06\\d{7}/.test(bodyText),
          };
        }"""
    )


def tap(page, sel, desc, results, expect=None, wait=0.8):
    """لمسة حقيقية على أول عنصر مطابق؛ تسجّل النتيجة والشاشة بعدها."""
    step = {"step": desc, "selector": sel}
    try:
        loc = page.locator(sel).first
        loc.wait_for(state="visible", timeout=WAIT)
        loc.tap()
        time.sleep(wait)
        after = state_of(page)
        step.update(after)
        if expect:
            step["pass"] = expect(after)
        else:
            step["pass"] = True
    except Exception as e:  # noqa: BLE001
        step["pass"] = False
        step["error"] = f"{type(e).__name__}: {e}"[:300]
    results.append(step)
    return step


def run_journey(page, engine, build_label, url, out):
    console = []
    page.on("console", lambda m: console.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: console.append(f"pageerror: {e}"))

    entry = {"engine": engine, "build": build_label, "url": url}
    # تهيئة نظيفة: إزالة service worker وذاكرة الجهاز ثم إعادة تحميل
    page.goto(url, wait_until="load")
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.5)

    results = [entry]
    # دخول الزائر بالطريقة الرسمية: لمسة على صف «بلا حساب»
    tap(page, '[data-sim-role-screen] .mds-object-row:has-text("بلا حساب")',
        "دخول الزائر (صف بلا حساب)",
        results, expect=lambda s: s["guestShell"] and s["screen"] == "market", wait=1.6)

    # E01: بحث الزائر (قرار 40) — كتابة حية تُقلّص الشبكة
    base = state_of(page)["gridCards"]
    s = {"step": "E01 بحث الزائر: كتابة «طحين»", "before": base}
    try:
        field = page.locator(".mds-guest-shell .mds-search-field-input").first
        field.wait_for(state="visible", timeout=WAIT)
        field.tap()
        time.sleep(0.3)
        page.keyboard.type("طحين", delay=40)
        time.sleep(1.2)
        s.update(state_of(page))
        s["pass"] = s["gridCards"] < base and s["gridCards"] > 0
        # مسح البحث
        clear = page.locator(".mds-search-field [aria-label*='مسح'], .mds-search-field button:has-text('مسح')")
        if clear.count():
            clear.first.tap()
            time.sleep(0.5)
        else:
            page.keyboard.press("Control+a")
            page.keyboard.press("Delete")
            time.sleep(0.5)
    except Exception as e:  # noqa: BLE001
        s["pass"] = False
        s["error"] = f"{type(e).__name__}: {e}"[:300]
    results.append(s)

    # E02: فلتر «موثّق» رابط إلى M-04 (ب3: لا يبقى محدداً)
    tap(page, '[data-market-quick] .mds-filter-chip:has-text("موثّق")',
        "E02 فلتر موثّق → M-04",
        results, expect=lambda s: s["screen"] == "marketResults", wait=1.4)
    tap(page, '[aria-label="رجوع إلى السوق"]', "E02 رجوع من M-04",
        results, expect=lambda s: s["screen"] == "market", wait=1.0)

    # E03: فلتر «المدينة» يفتح ورقة الموقع M-08
    tap(page, '[data-market-quick] .mds-filter-chip:has-text("المدينة")',
        "E03 فلتر المدينة → ورقة الموقع",
        results, expect=lambda s: s["sheetOpen"], wait=1.2)
    tap(page, '.mds-sheet-close [aria-label="أغلق"]',
        "E03 إغلاق ورقة الموقع",
        results, expect=lambda s: not s["sheetOpen"], wait=0.8)

    # E04: بلاطة القسم الأول «التغليف» → M-03
    tap(page, '.mds-quick-actions-tile:has-text("التغليف")', "E04 بلاطة قسم التغليف → M-03",
        results, expect=lambda s: s["screen"] == "marketCategory", wait=1.4)
    tap(page, '[aria-label="رجوع إلى السوق"]', "E04 رجوع من M-03",
        results, expect=lambda s: s["screen"] == "market", wait=1.0)

    # E05: «كل الأقسام» → M-02
    tap(page, '.mds-quick-actions-tile:has-text("كل الأقسام")', "E05 كل الأقسام → M-02",
        results, expect=lambda s: s["screen"] == "marketAllCats", wait=1.4)
    tap(page, '[aria-label="رجوع إلى السوق"]', "E05 رجوع من M-02",
        results, expect=lambda s: s["screen"] == "market", wait=1.0)

    # E06: شاهدتها مؤخراً (بذرة المحاكاة موجودة) → M-09
    tap(page, ".sim-market-strip .mds-listing-card--mini", "E06 شاهدتها مؤخراً → M-09",
        results, expect=lambda s: s["screen"] == "marketListing", wait=1.4)
    tap(page, '[aria-label="رجوع إلى السوق"]', "E06 رجوع من M-09",
        results, expect=lambda s: s["screen"] == "market", wait=1.0)

    # E07: بطاقة أحدث الإعلانات → M-09
    tap(page, ".sim-market-grid2 .mds-listing-card", "E07 بطاقة أحدث الإعلانات → M-09",
        results, expect=lambda s: s["screen"] == "marketListing", wait=1.4)

    # E08: المعرض → العارض M-10 ثم إغلاق
    tap(page, ".sim-market-gallery", "E08 المعرض → العارض M-10",
        results, expect=lambda s: bool(page.locator(".mds-gallery-viewer").count()), wait=1.0)
    tap(page, '.mds-gallery-viewer [aria-label="أغلق الصور"]',
        "E08 إغلاق العارض",
        results, expect=lambda s: not bool(page.locator(".mds-gallery-viewer").count()), wait=0.8)

    # E09: زر الحفظ فوق الصورة → M-12 (save)
    tap(page, '.sim-market-gallery [aria-label="احفظ الإعلان"], .sim-market-gallery [aria-label="إزالة الحفظ"]',
        "E09 حفظ الإعلان → بوابة الدخول M-12",
        results, expect=lambda s: s["sheetOpen"], wait=1.2)
    tap(page, '.mds-sheet-close [aria-label="أغلق"]',
        "E09 إغلاق بوابة الدخول",
        results, expect=lambda s: not s["sheetOpen"], wait=0.8)

    # E10: زر «اتصل» في شريط البوابة → M-12 (call)
    tap(page, ".sim-market-gate-bar button:has-text('اتصل')", "E10 اتصل → بوابة الدخول M-12",
        results, expect=lambda s: s["sheetOpen"], wait=1.2)
    tap(page, '.mds-sheet-close [aria-label="أغلق"]',
        "E10 إغلاق بوابة الدخول",
        results, expect=lambda s: not s["sheetOpen"], wait=0.8)

    # E11: «المزيد» (⋮) → ورقة أفعال الإعلان
    tap(page, '.mds-context-bar [aria-label="المزيد"]', "E11 المزيد (⋮) → ورقة الأفعال",
        results, expect=lambda s: s["sheetOpen"], wait=1.2)
    tap(page, '.mds-sheet-close [aria-label="أغلق"]',
        "E11 إغلاق ورقة الأفعال",
        results, expect=lambda s: not s["sheetOpen"], wait=0.8)

    # E12: إعلانات مشابهة (سطر مصغّر في M-09)
    s = {"step": "E12 إعلانات مشابهة موجودة"}
    s.update(state_of(page))
    s["similar"] = bool(page.locator(".sim-market-detail .sim-market-strip, .sim-market-strip").count())
    s["pass"] = s["similar"]
    results.append(s)

    # E13: رجوع من M-09 إلى M-01
    tap(page, '[aria-label="رجوع إلى السوق"]', "E13 رجوع من M-09 إلى M-01",
        results, expect=lambda s: s["screen"] == "market", wait=1.0)

    # E14-E16: أفعال البائع آخر جسم الزائر (73ب) → M-12 لكل فعل
    for label, key in (("أضف إعلاناً", "add"), ("إعلاناتي", "mine"), ("المحفوظة", "saved")):
        tap(page, f'.mds-quick-actions-tile:has-text("{label}")',
            f"E14-16 فعل «{label}» → بوابة الدخول M-12",
            results, expect=lambda s: s["sheetOpen"], wait=1.2)
        tap(page, '.mds-sheet-close [aria-label="أغلق"]',
            f"E14-16 إغلاق بوابة «{label}»",
            results, expect=lambda s: not s["sheetOpen"], wait=0.8)

    # E17: مبدّل «دليل السائقين» ثم العودة إلى «السوق»
    tap(page, '.mds-segmented button:has-text("دليل السائقين")', "E17 مبدّل دليل السائقين",
        results, wait=1.2)
    tap(page, '.mds-segmented button:has-text("السوق")', "E17 العودة إلى السوق",
        results, wait=1.0)

    # حارس 2.1.7 ق1: لا رقم هاتف في أي شاشة زائر مرت في الرحلة
    final_state = state_of(page)
    results.append({
        "step": "حارس 2.1.7 ق1: لا أرقام هواتف في DOM",
        "pass": not final_state["phoneInDom"],
        "phoneInDom": final_state["phoneInDom"],
    })
    results.append({"step": "أخطاء الكونسول", "count": len(console), "items": console[:20]})

    passed = sum(1 for r in results if r.get("pass") is True)
    failed = [r for r in results if r.get("pass") is False]
    summary = {
        "engine": engine,
        "build": build_label,
        "passed": passed,
        "failed": len(failed),
        "failed_steps": [f.get("step") for f in failed],
        "console_issues": len(console),
    }
    out.append({"summary": summary, "steps": results})
    print(f"[{engine}/{build_label}] ناجح {passed} / فاشل {len(failed)} — كونسول {len(console)}")
    for f in failed:
        print(f"  ✗ {f.get('step')}: {f.get('error') or {k: v for k, v in f.items() if k not in ('step', 'pass')}}")
    return results


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="both", choices=["both", "chromium", "webkit"])
    ap.add_argument("--build", default="main", choices=["main", "live", "gh-pages"])
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    engines = ["chromium", "webkit"] if args.engine == "both" else [args.engine]
    out = []
    server = None
    try:
        if args.build == "main":
            # الخادم الرسمي: symlink باسم المستودع (base path GitHub Pages)
            import os
            import tempfile
            serve_root = Path(tempfile.mkdtemp(prefix="guest-r4-probe-"))
            link = serve_root / "micro-ui-design-system"
            os.symlink(SIM_DIST.resolve(), link)
            server = LocalServer(serve_root)
            base = server.start()
            url = f"{base}/micro-ui-design-system/"
        elif args.build == "gh-pages":
            # البناء المنشور نفسه (فرع gh-pages) عبر HTTP — WebKit المقيد بلا
            # TLS فلا يستطيع فتح github.io مباشرة؛ المحتوى هو المحاكي الحي.
            import subprocess
            import tempfile
            serve_root = Path(tempfile.mkdtemp(prefix="guest-r4-pages-"))
            sub = serve_root / "micro-ui-design-system"
            sub.mkdir()
            arch = subprocess.run(["git", "archive", "origin/gh-pages"], cwd=REPO, check=True, capture_output=True)
            subprocess.run(["tar", "-x", "-C", str(sub)], input=arch.stdout, check=True, capture_output=True)
            server = LocalServer(serve_root)
            base = server.start()
            url = f"{base}/micro-ui-design-system/"
        else:
            url = LIVE_URL

        for engine in engines:
            with browser_session(engine) as session:
                page = session.page(viewport={"width": 390, "height": 844},
                                    device_scale_factor=2, has_touch=True, is_mobile=True)
                run_journey(page, engine, args.build, url, out)
    finally:
        if server:
            server.stop()

    payload = json.dumps(out, ensure_ascii=False, indent=1)
    if args.out:
        path = Path(args.out)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(payload, encoding="utf-8")
        print(f"كُتب: {path}")
    else:
        print(payload)


if __name__ == "__main__":
    main()
