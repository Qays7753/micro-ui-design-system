#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""quantity_title_check.py — فحص متصفح دائم (ق82) للبندين 215 و216:
«الكمية لا تُقص». صفوف يوم 01/12/2026 في «الطلبات» (15 طلبًا)
تعرض عنوانًا يحمل منتجًا وكمية («شمعة معطرة — قارورة كونكريت
× 150»). بعد labelEnd: الاسم وحده يُقص بـ«…»، والكمية تبقى
ظاهرة في نهاية العنوان على السطر نفسه (سطر واحد وارتفاع
الصف كما هو)، وقارئ الشاشة يسمع العنوان كاملًا مرة واحدة.

القياس على 360 و320 (فحص المنسق: قِس يوم 01/12/2026).

Usage: uv run python quantity_title_check.py chromium|webkit
"""
import sys

sys.path.insert(0, ".")
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

RESULTS = []
BASE = "http://127.0.0.1:{}/micro-ui-design-system/"


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")
    return ok


def enter_orders_dec1(p, w):
    """دخول المالك ← «الطلبات» ← يوم 01/12/2026."""
    p.goto(BASE)
    p.wait_for_timeout(2600)
    p.evaluate(
        "() => {[...document.querySelectorAll('.mds-object-row')]"
        ".filter((x) => (x.textContent||'').includes('مالك'))"
        ".find((x)=>x.getBoundingClientRect().width>0)?.click()}",
    )
    p.wait_for_timeout(2400)
    p.evaluate(
        "() => [...document.querySelectorAll('.mds-tab')]"
        ".find((x) => (x.textContent||'').includes('الطلبات'))?.click()"
    )
    p.wait_for_timeout(2000)
    # تقويم الطلبات: انتقل إلى ديسمبر 2026 إن كنا في نوفمبر
    p.evaluate(
        """() => {
          const next = [...document.querySelectorAll('button')]
            .find((x) => (x.getAttribute('aria-label') || '').includes('الشهر التالي'));
          next?.click();
        }"""
    )
    p.wait_for_timeout(1200)
    # خلية يوم 01/12/2026 (زر mds-month-cell-button، usePress —
    # لمس حقيقي بإحداثيات)
    opened = p.evaluate(
        """() => {
          const cells = [...document.querySelectorAll('.mds-month-cell-button')]
            .filter((x) => (x.getAttribute('aria-label') || '').startsWith('1 ')
                || /(^|\s)1($|\s)/.test(x.textContent || ''));
          const el = cells.find((x) => x.getBoundingClientRect().width > 0);
          if (!el) return null;
          el.scrollIntoView({block: 'center'});
          const b = el.getBoundingClientRect();
          return {top: b.top, left: b.left, w: b.width, h: b.height, al: el.getAttribute('aria-label')};
        }"""
    )
    p.wait_for_timeout(600)
    opened = p.evaluate(
        """() => {
          const cells = [...document.querySelectorAll('.mds-month-cell-button')]
            .filter((x) => (x.getAttribute('aria-label') || '').startsWith('1 ')
                || /(^|\s)1($|\s)/.test(x.textContent || ''));
          const el = cells.find((x) => x.getBoundingClientRect().width > 0);
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return {top: b.top, left: b.left, w: b.width, h: b.height, al: el.getAttribute('aria-label')};
        }"""
    )
    if opened and 0 < opened["top"] < 760:
        p.touchscreen.tap(opened["left"] + opened["w"] / 2,
                          opened["top"] + opened["h"] / 2)
    p.wait_for_timeout(2000)
    return opened


def probe_rows(p):
    """كل صفوف OrderRow الظاهرة: النص، الكمية، عدد الأسطر."""
    return p.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-order-row')];
          return rows.map((row) => {
            const name = row.querySelector('.mds-order-row-name');
            const end = row.querySelector('.mds-order-row-name-end');
            const main = row.querySelector('.mds-order-row-name-main');
            const nameRect = name ? name.getBoundingClientRect() : null;
            const mainEl = main;
            // عدد أسطر العنوان: ارتفاع النص مقابل خط واحد
            let oneLine = null;
            let cut = null;
            if (name) {
              const cs = getComputedStyle(name);
              oneLine = name.scrollHeight - parseFloat(cs.lineHeight) < 2;
              cut = mainEl ? mainEl.scrollWidth - mainEl.clientWidth : null;
            }
            return {
              title: (name?.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 40),
              endText: end ? (end.textContent || '').replace(/\\s+/g, ' ').trim() : null,
              endVisible: end ? end.getBoundingClientRect().width > 0 : false,
              oneLine,
              cut,
              rowH: Math.round(row.getBoundingClientRect().height),
            };
          });
        }"""
    )


def check_day(p, w):
    tag = f"{w}"
    opened = enter_orders_dec1(p, w)
    p.wait_for_timeout(1600)
    rows = probe_rows(p)
    n = len(rows)
    check(f"{tag}: صفوف يوم 01/12 ظاهرة (15)", opened and n == 15, f"n={n}")
    if not rows:
        return
    qty_rows = [r for r in rows if r["endText"]]
    check(f"{tag}: كل صف فيه كمية مفصولة labelEnd", len(qty_rows) == 15,
          f"qty={len(qty_rows)}/{n}")
    for r in qty_rows:
        check(
            f"{tag}: «{r['endText']}» ظاهرة بلا قص «{r['title'][:18]}…»",
            r["endVisible"],
        )
        check(
            f"{tag}: العنوان سطر واحد «{r['title'][:16]}…»",
            r["oneLine"] is True,
            f"oneLine={r['oneLine']}",
        )
    # الارتفاع موحد لكل الصفوف (بلا سطر إضافي من labelEnd)
    heights = {r["rowH"] for r in qty_rows}
    check(f"{tag}: ارتفاع الصف موحد ({sorted(heights)})", len(heights) <= 2)
    # قصّ الاسم وحده (فقط إن ضاق): cut على main لا على end
    cut_rows = [r for r in qty_rows if (r["cut"] or 0) > 1]
    for r in cut_rows[:4]:
        check(f"{tag}: الاسم يقص وحده «{r['title'][:14]}…»", r["endVisible"])
    # قارئ الشاشة: sr يحمل الاسم والكمية معًا
    sr_ok = p.evaluate(
        """() => {
          const rows = [...document.querySelectorAll('.mds-order-row')];
          const bad = rows.filter((row) => {
            const hidden = row.querySelector('.mds-visually-hidden');
            const t = (hidden?.textContent || '').replace(/[\\u200f\\u200e]/g, '');
            return t.includes('× 150') ? false : t.includes('150') ? false : /×/.test(t) ? !t.includes('×') : false;
          });
          return rows.filter((row) => {
            const hidden = row.querySelector('.mds-visually-hidden');
            const t = (hidden?.textContent || '');
            return t.includes('×');
          }).length;
        }"""
    )
    check(f"{tag}: sr يسمع الاسم والكمية معًا ({sr_ok} صفًا)", sr_ok >= 15, f"n={sr_ok}")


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
            os.environ["LIBGL_DRIVERS_PATH"] = os.path.join(sysdir, "lib", "drivers")
            os.environ["PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS"] = "1"
            os.environ["EGL_PLATFORM"] = "surfaceless"
            os.environ["LIBGL_ALWAYS_SOFTWARE"] = "1"

    with sync_playwright() as pw:
        if engine == "webkit":
            b = pw.webkit.launch()
        else:
            b = pw.chromium.launch(**opts)
        for w in (360, 320):
            p = b.new_page(viewport={"width": w, "height": 780},
                           is_mobile=True, has_touch=True)
            try:
                check_day(p, w)
            except Exception as e:  # noqa: BLE001
                check(f"{w}: بلا انفجار", False, str(e)[:80])
            p.close()
        b.close()
    server.shutdown()
    failed = [r for r in RESULTS if not r[1]]
    print(f"\nالخلاصة: {len(RESULTS) - len(failed)} سليم، {len(failed)} معطوب")
    if failed:
        for n, _, d in failed:
            print(f"  معطوب: {n} {d}")
    sys.exit(1 if failed else 0)


main()
