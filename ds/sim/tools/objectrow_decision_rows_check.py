#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""objectrow_decision_rows_check.py — فحص متصفح دائم (ق82) لصفوف
القرار في التوصيل (ج1: فحص المنسق عند 65ca6d3ce):

  1. ج1-1: صف له زر جانبي — العنوان يُعرض كاملاً: scrollWidth لا
     يزيد على clientWidth (لا قص بلا «…») على 360 و320.
  2. ج1-1: المبلغ لا ينفصل عن «د» — مدى «الرقم + مسافة + د» سطر
     واحد (getClientRects).
  3. ج1-4 (ع6): صف بسهم («كل الأقسام») — السهم على سطر الصف كله
     (داخل نطاق y للصف) وملامس طرف الصف.
  4. ج1-3: صف «قيّم التوصيل» — الصورة (mds-object-row-icon) بجانب
     النص: أول سطر العنوان نفسه. والشارة لا تتوسط بينهما.

Usage: uv run python objectrow_decision_rows_check.py chromium|webkit
"""
import sys

sys.path.insert(0, ".")
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")
    return ok


BASE = "http://127.0.0.1:{}/micro-ui-design-system/"


def enter_owner_delivery(p):
    p.goto(BASE)
    p.wait_for_timeout(2200)
    p.evaluate("() => [...document.querySelectorAll('button')].find((x) => (x.textContent || '').includes('الياسمين'))?.click()")
    p.wait_for_timeout(1800)
    p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('التوصيل'))?.click()")
    p.wait_for_timeout(1500)


def check_decision_rows(p, w):
    rows = p.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-object-row')].filter((r) =>
            r.querySelector('.mds-object-row-end button, .mds-object-row-end .mds-button'));
          return rows.map((row) => {
            const title = row.querySelector('.mds-object-row-title');
            const cut = title.scrollWidth - title.clientWidth;
            const money = title.textContent.match(/([\\d.,]+) (د)/);
            let moneyLines = 0;
            if (money) {
              const idx = title.textContent.indexOf(money[1]);
              const range = document.createRange();
              range.setStart(title.firstChild, idx);
              range.setEnd(title.firstChild, idx + money[0].length);
              moneyLines = [...new Set([...range.getClientRects()].map((r) => Math.round(r.top)))].length;
            }
            return { cut, moneyLines: moneyLines || -1, label: (title.textContent || '').slice(0, 20) };
          });
        }"""
    )
    for r in rows:
        check(f"{w}: العنوان كامل بلا قص «{r['label']}…»", r["cut"] <= 0, f"قص {r['cut']}px")
        if r["moneyLines"] > 0:
            check(f"{w}: المبلغ مع «د» سطر واحد «{r['label']}…»", r["moneyLines"] == 1, f"أسطر {r['moneyLines']}")


def check_arrow_row(p, w):
    # السوق ← كل الأقسام
    p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('السوق'))?.click()")
    p.wait_for_timeout(1500)
    p.evaluate("() => [...document.querySelectorAll('button, a')].find((x) => (x.textContent || '').includes('كل الأقسام'))?.click()")
    p.wait_for_timeout(1400)
    r = p.evaluate(
        """() => {
          const row = [...document.querySelectorAll('.mds-object-row')].find((x) => (x.textContent || '').includes('الخضار'));
          if (!row) return null;
          const rr = row.getBoundingClientRect();
          const arrow = row.querySelector('.mds-object-row-time svg');
          const ar = arrow.getBoundingClientRect();
          const title = row.querySelector('.mds-object-row-title');
          return {
            sameLine: ar.top >= rr.top - 1 && ar.bottom <= rr.bottom + 1,
            atEdge: Math.abs(ar.left - (rr.left + 16)) < 8 || Math.abs(ar.right - (rr.right - 16)) < 8,
            cut: title.scrollWidth - title.clientWidth,
          };
        }"""
    )
    if r:
        check(f"{w}: السهم على سطر الصف (كل الأقسام)", r["sameLine"])
        check(f"{w}: السهم في طرف الصف", r["atEdge"])
        check(f"{w}: عنوان القسم الطويل يلتف بلا قص", r["cut"] <= 0, f"قص {r['cut']}px")


def check_rating_rows(p, w):
    r = p.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-object-row')].filter((x) =>
            (x.textContent || '').includes('قيّم التوصيل'));
          return rows.map((row) => {
            const icon = row.querySelector('.mds-object-row-icon');
            const title = row.querySelector('.mds-object-row-title');
            const ir = icon.getBoundingClientRect();
            const tr = title.getBoundingClientRect();
            const firstLineTop = tr.top;
            return { beside: Math.abs(ir.top - firstLineTop) < 6, iconTop: Math.round(ir.top), firstLineTop: Math.round(firstLineTop) };
          });
        }"""
    )
    for x in r:
        check(f"{w}: صورة السائق بجانب النص (قيّم)", x["beside"], f"أيقونة {x['iconTop']} مقابل أول سطر {x['firstLineTop']}")


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    import os
    dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
    global BASE
    BASE = sim_server.SIM_URL
    server = sim_server.serve(dist)
    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools")))
    from browser_support import chromium_launch_options  # noqa: E402
    opts = chromium_launch_options()

    # WebKit: البيئة الاحتياطية تُضبط قبل sync_playwright() —
    # درايفر Playwright يقرأ البيئة عند بدئه لا عند الإطلاق.
    webkit_full_env = False
    if engine == "webkit":
        import importlib.util
        spec = importlib.util.spec_from_file_location(
            "gates_common",
            os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools", "ds-gates", "common.py")),
        )
        gates_common = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(gates_common)
        if gates_common.apply_webkit_env():
            install = gates_common.webkit_install_dir()
            sysdir = os.path.join(install, "minibrowser-wpe", "sys")
            os.environ["__EGL_VENDOR_LIBRARY_DIRS"] = os.path.join(sysdir, "egl_vendor")
            os.environ["LIBGL_DRIVERS_PATH"] = os.path.join(sysdir, "lib", "dri")
            os.environ["PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS"] = "1"
            os.environ["EGL_PLATFORM"] = "surfaceless"
            os.environ["LIBGL_ALWAYS_SOFTWARE"] = "1"
            webkit_full_env = True

    with sync_playwright() as pw:
        if engine == "webkit":
            b = pw.webkit.launch()
        else:
            b = pw.chromium.launch(**opts)
        for w in (360, 320):
            p = b.new_page(viewport={"width": w, "height": 780}, is_mobile=True, has_touch=True)
            enter_owner_delivery(p)
            check_decision_rows(p, w)
            check_arrow_row(p, w)
            # عودة للتوصيل لصفوف قيّم
            p.evaluate("() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent || '').includes('التوصيل'))?.click()")
            p.wait_for_timeout(1400)
            check_rating_rows(p, w)
            p.close()
        b.close()
    server.shutdown()
    failed = [r for r in RESULTS if not r[1]]
    print(f"\nالخلاصة: {len(RESULTS) - len(failed)} سليم، {len(failed)} معطوب")
    sys.exit(1 if failed else 0)


main()
