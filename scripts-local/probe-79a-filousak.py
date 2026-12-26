#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 79(أ) — «فلوسك» كما في القسم 1 حرفياً، بالمحركين على 360.

(أ) العنوان وزره: h2 «فلوسك» وزر «حوّل» نصي بأيقونة داخل سطر العنوان
    نفسه (نهاية السطر)، وضغطه يفتح ورقة الحركة.
(ب) الشبكة 2×2: درج الكاش والحساب فوق و«لك» و«عليك» تحت، corner="auto"
    وheight="content" على الأربعة، والزوايا المحسوبة: كل بلاطة زاويتها
    الخارجية 28 والباقي 8.
(ج) ف8: بلا أرضية 152 — min-height المحسوبة 0 وارتفاع البلاطة دون 152،
    ومربعا الصف الواحد بارتفاع واحد (stretch).
(د) المبالغ (79ز): لك 82.500 و«عند 3 عملاء»، وعليك 1,472.000 و«عند 4
    موردين»، والخانات العشرية بلون text-secondary، وبلا أحمر (لا قيمة
    بلون المشكلة في الشبكة).
(هـ) المحفظة: صف واحد تحت الشبكة بأيقونة، ورصيدها −3.000 بإشارة U+2212
    وباللون نفسه (لا أحمر).
(و) ف13: «مين عليه لك» و«لمين عليك» موجودان وقسم «لك وعليك» محذوف.
(ز) خط 200%: عمود واحد — الأول زاويتاه العلويتان 28 والأخير السفليتان
    وما بينهما 8، وصفر فيض أفقي في الخطين.

الناتج: reports/review-phone/probe-79a-filousak.json
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if os.path.isdir(egl_vendor) and os.path.isdir(dri):
        for k, v in {
            "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
            "LIBGL_DRIVERS_PATH": dri,
        }.items():
            os.environ.setdefault(k, v)

URL = "http://127.0.0.1:5077/micro-ui-design-system/"
OUT = "reports/review-phone/probe-79a-filousak.json"

READ = r"""(() => {
  const h1 = document.querySelector('h1');
  const rootFont = getComputedStyle(document.documentElement).fontSize;
  const section = document.getElementById('finance-funds');
  const header = section ? section.querySelector('.mds-section-header') : null;
  const h2 = header ? header.querySelector('.mds-section-title') : null;
  const convert = header ? header.querySelector('.mds-section-see-all') : null;
  const grid = section ? section.querySelector('.mds-tile-grid') : null;
  const tiles = grid ? [...grid.querySelectorAll(':scope > .mds-tile')] : [];
  const tile = (el) => {
    const cs = getComputedStyle(el);
    return {
      label: el.querySelector('.mds-tile-header-label')?.textContent ?? null,
      corner: el.getAttribute('data-ds-corner'),
      contentClass: el.classList.contains('mds-tile--height-content'),
      minHeight: cs.minHeight,
      height: Math.round(el.getBoundingClientRect().height),
      width: Math.round(el.getBoundingClientRect().width),
      radii: {
        ss: cs.borderStartStartRadius, se: cs.borderStartEndRadius,
        es: cs.borderEndStartRadius, ee: cs.borderEndEndRadius,
      },
      text: el.textContent ?? '',
      fractionColor: (() => {
        const f = el.querySelector('.mds-money-fraction');
        return f ? getComputedStyle(f).color : null;
      })(),
      problem: el.querySelectorAll('.mds-tile-value--problem, [class*="--problem"]').length,
      iconSvg: !!el.querySelector('.mds-tile-header-icon svg'),
    };
  };
  const walletRow = document.querySelector('.sim-funds-wallet .mds-object-row');
  const wallet = walletRow ? {
    text: walletRow.textContent ?? '',
    icon: !!walletRow.querySelector('.mds-object-row-icon svg'),
    moneyColor: (() => {
      const m = walletRow.querySelector('.mds-money');
      return m ? getComputedStyle(m).color : null;
    })(),
  } : null;
  const h2s = [...document.querySelectorAll('#finance-funds ~ *, [data-sim-screen-body="finance"], .sim-screen')].length;
  const headings = [...document.querySelectorAll('[data-sim-screen-body="finance"] h2, [data-sim-screen-body] h2')]
    .map((x) => x.textContent).filter(Boolean);
  return {
    rootFont, h1: !!h1 && h1.offsetHeight > 0,
    title: h2 ? h2.textContent : null,
    convert: convert ? {
      label: convert.textContent,
      inHeader: !!(header && header.contains(convert)),
      icon: !!convert.querySelector('svg'),
    } : null,
    gridClass: grid ? grid.className : null,
    gridColumns: grid ? getComputedStyle(grid).gridTemplateColumns : null,
    tiles: tiles.map(tile),
    wallet,
    headings,
    p3cells: document.querySelectorAll('[data-sim-screen-body="finance"] .sim-p3-cells').length,
    overflowX: document.scrollingElement ? document.scrollingElement.scrollWidth : null,
    innerWidth: window.innerWidth,
  };
})()"""


def run(engine, scale):
    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(
            viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True, locale="ar"
        )
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate(
            "async () => { try { const r = await navigator.serviceWorker.getRegistrations();"
            " for (const x of r) await x.unregister(); } catch {} }"
        )
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
        time.sleep(0.9)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=8000)
        time.sleep(1.1)
        tab = page.locator('.mds-tab-bar button:has-text("المالية")').first
        tab.scroll_into_view_if_needed(timeout=4000)
        box = tab.bounding_box(timeout=6000)
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        time.sleep(1.4)
        if scale == 200:
            page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
            time.sleep(0.5)
        m = page.evaluate(READ)
        # حوّل يفتح ورقة الحركة (في خط 100 فقط — في 200 نكتفي بالوجود)
        convert_pressed = None
        if scale == 100:
            btn = page.locator('.mds-section-see-all:has-text("حوّل")').first
            btn.scroll_into_view_if_needed(timeout=4000)
            btn.tap()
            time.sleep(1.0)
            sheet = page.query_selector('.mds-sheet')
            convert_pressed = bool(sheet)
            if sheet:
                close = page.query_selector('.mds-sheet-close button')
                if close:
                    close.tap()
                    time.sleep(0.6)
        page.close()
        browser.close()
    return {"engine": engine, "font": scale, "measure": m, "convertOpensSheet": convert_pressed}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    m = row["measure"]
    expected_font = "16px" if row["font"] == 100 else "32px"
    if m["rootFont"] != expected_font:
        bad.append(f"{tag}/root-font={m['rootFont']}")
    if not m["h1"]:
        bad.append(f"{tag}/h1-غائب")
    if m["title"] != "فلوسك":
        bad.append(f"{tag}/العنوان={m['title']}")
    if not m["convert"] or m["convert"]["label"] != "حوّل" or not m["convert"]["inHeader"] or not m["convert"]["icon"]:
        bad.append(f"{tag}/زر-حوّل={m['convert']}")
    if row["font"] == 100 and row["convertOpensSheet"] is not True:
        bad.append(f"{tag}/حوّل-لا-يفتح-الورقة")
    tiles = m["tiles"]
    if len(tiles) != 4:
        bad.append(f"{tag}/عدد-البلطات={len(tiles)}")
        return bad
    labels = [t["label"] for t in tiles]
    if labels != ["درج الكاش", "الحساب", "لك", "عليك"]:
        bad.append(f"{tag}/الترتيب={labels}")
    for t in tiles:
        if t["corner"] != "auto" or not t["contentClass"]:
            bad.append(f"{tag}/{t['label']}: corner={t['corner']} content={t['contentClass']}")
        if t["minHeight"] != "0px":
            bad.append(f"{tag}/{t['label']}: min-height={t['minHeight']} (ف8)")
        if t["problem"] > 0:
            bad.append(f"{tag}/{t['label']}: لون-مشكلة-في-الشبكة")
        if not t["iconSvg"]:
            bad.append(f"{tag}/{t['label']}: بلا-أيقونة")
    if row["font"] == 100:
        # الزوايا الأربع الخارجية بالترتيب 28 والبقية 8 (RTL: start=يمين)
        want = [
            {"ss": "28px", "se": "8px", "es": "8px", "ee": "8px"},
            {"ss": "8px", "se": "28px", "es": "8px", "ee": "8px"},
            {"ss": "8px", "se": "8px", "es": "28px", "ee": "8px"},
            {"ss": "8px", "se": "8px", "es": "8px", "ee": "28px"},
        ]
        for t, w in zip(tiles, want):
            if t["radii"] != w:
                bad.append(f"{tag}/{t['label']}: الزوايا={t['radii']} (المتوقع {w})")
        # ف8: دون 152 وبارتفاع واحد للصف (بلطتا الصف الأول متساويتان)
        if tiles[0]["height"] >= 152 or tiles[1]["height"] >= 152:
            bad.append(f"{tag}/ف8: الارتفاع={tiles[0]['height']}/{tiles[1]['height']} ≥ 152")
        if tiles[0]["height"] != tiles[1]["height"]:
            bad.append(f"{tag}/الصف-الأول-بارتفاعين: {tiles[0]['height']} مقابل {tiles[1]['height']}")
        # عمودان
        if m["gridColumns"] and len(m["gridColumns"].split(" ")) != 2:
            bad.append(f"{tag}/أعمدة={m['gridColumns']}")
    else:
        # عمود واحد: الأول زاويتاه العلويتان، الأخير السفليتان، الوسط 8
        if tiles[0]["width"] < 300:
            bad.append(f"{tag}/ليس-عموداً-واحداً (عرض={tiles[0]['width']})")
        if not (tiles[0]["radii"]["ss"] == "28px" and tiles[0]["radii"]["se"] == "28px"):
            bad.append(f"{tag}/الأول-بلا-زاويتين-علويتين: {tiles[0]['radii']}")
        for t in tiles[1:3]:
            if set(t["radii"].values()) != {"8px"}:
                bad.append(f"{tag}/{t['label']}-الوسط-ليس-8: {t['radii']}")
        if not (tiles[3]["radii"]["es"] == "28px" and tiles[3]["radii"]["ee"] == "28px"):
            bad.append(f"{tag}/الأخير-بلا-زاويتين-سفليتين: {tiles[3]['radii']}")
    # المبالغ
    if "82.500" not in tiles[2]["text"] or "عند 3 عملاء" not in tiles[2]["text"]:
        bad.append(f"{tag}/لك={tiles[2]['text'][:40]}")
    if "1,472.000" not in tiles[3]["text"] or "عند 4 موردين" not in tiles[3]["text"]:
        bad.append(f"{tag}/عليك={tiles[3]['text'][:44]}")
    # الخانات العشرية بلون text-secondary (نقارنها بلون تسمية البلاطة الثانوية)
    frac = tiles[0]["fractionColor"]
    if not frac or frac == "rgba(0, 0, 0, 0)":
        bad.append(f"{tag}/الكسر-بلا-لون={frac}")
    else:
        # لون الكسر يجب أن يخالف لون الرقم الأساسي (text-secondary أفتح)
        if frac == "rgb(21, 27, 33)" or frac == "rgb(0, 0, 0)":
            bad.append(f"{tag}/الكسر-بلون-الرقم-الأساسي={frac}")
    # المحفظة
    w = m["wallet"]
    if not w or "المحفظة" not in w["text"] or "\u22123.000" not in w["text"] or not w["icon"]:
        bad.append(f"{tag}/المحفظة={w}")
    elif w["moneyColor"] and "rgb(190, 63, 38)" in w["moneyColor"]:
        bad.append(f"{tag}/المحفظة-حمراء={w['moneyColor']}")
    # ف13
    if "مين عليه لك" not in m["headings"] or "لمين عليك" not in m["headings"]:
        bad.append(f"{tag}/عناوين-القائمتين={m['headings']}")
    if "لك وعليك" in m["headings"]:
        bad.append(f"{tag}/قسم-«لك-وعليك»-ما-زال")
    if m["p3cells"] != 0:
        bad.append(f"{tag}/خلايا-P3={m['p3cells']}")
    if m["overflowX"] and m["overflowX"] > 360:
        bad.append(f"{tag}/فيض-أفقي={m['overflowX']}")
    return bad


def main():
    rows = []
    for engine in ("chromium", "webkit"):
        if engine == "webkit":
            apply_webkit_env()
        for scale in (100, 200):
            rows.append(run(engine, scale))
    fails = []
    for row in rows:
        fails += judge(row)
    verdict = {"VERDICT": "PASS" if not fails else "FAIL", "fails": fails,
               "rows": [{k: r[k] for k in ("engine", "font")} | {"measure": r["measure"], "convertOpensSheet": r["convertOpensSheet"]} for r in rows]}
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(verdict, fh, ensure_ascii=False, indent=1)
    print(verdict["VERDICT"], "—", OUT)
    for f in fails:
        print("  ✗", f)
    if fails:
        sys.exit(1)


main()
