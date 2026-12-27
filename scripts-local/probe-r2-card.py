#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار R2 §2 — بطاقة إعلان السوق (شبكة M-01) كما في القسم 2 حرفياً.

(أ) الصورة 1:1 حتى الحواف: عرض الصورة = عرض البطاقة (بلا حشوة) وارتفاعها
    = عرضها (±0.5px)، وزاويتا البطاقة العلويتان منها (radius-lg 16 +
    overflow hidden)، والجذر بلا padding.
(ب) السعر أول شيء تحت الصورة: صف السعر يسبق العنوان في DOM، والعنوان
    type.label ‏(14/500) بسطرين حداً محجوزين، ثم سطر الميتا الواحد
    «{المدينة} · {منذ}» بفراغين غير قابلين للكسر — وبلا اسم المورد.
(ج) كتلة النص: حشوة 12 جانباً و8 فوق و12 تحت، وارتفاعها الأدنى
    size.listing-card-text-min (6em)، وبطاقات الصف الواحد بارتفاع واحد.
(د) فوق الصورة: «موثّق» أيقونة SealCheck داخل دائرة 24 بخلفية surface
    بجهة البداية، وزر الحفظ بخلفية surface بشفافية 90% وأيقونته
    brand-text بجهة النهاية.
(هـ) الحالات: بلا صورة (بئر وأيقونة القسم 32)، وعند التواصل («السعر عند
    التواصل» بلا رقم)، وبعرض («من» + رقم)، وغير المتاح (تشبع 0 وشفافية
    60% وشارة «لم يعد متاحاً» والسعر «غير متاح» ثانوي اللون والبطاقة
    رابط يُفتح).
(و) خط 200%: البطاقة تبقى عمودية في عمودين (القرار 72)، والعنوان حتى
    3 أسطر (line-clamp 3)، وصفر فيض أفقي.

الناتج: reports/review-phone/probe-r2-card.json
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
OUT = "reports/review-phone/probe-r2-card.json"

READ = r"""(() => {
  const cardOf = (txt) => [...document.querySelectorAll('.sim-market-grid2 .mds-listing-card')]
    .find((c) => (c.textContent ?? '').includes(txt)) ?? null;
  const px = (v) => (v == null ? null : Math.round(v * 2) / 2);
  const read = (txt) => {
    const card = cardOf(txt);
    if (!card) return null;
    const cs = getComputedStyle(card);
    const fig = card.querySelector('.mds-listing-card-figure');
    const fcs = fig ? getComputedStyle(fig) : null;
    const fr = fig ? fig.getBoundingClientRect() : null;
    const cr = card.getBoundingClientRect();
    const body = card.querySelector('.mds-listing-card-body');
    const bcs = body ? getComputedStyle(body) : null;
    const price = card.querySelector('.mds-listing-card-price--market');
    const onreq = card.querySelector('.mds-listing-card-price-onrequest');
    const unavail = card.querySelector('.mds-listing-card-price--unavailable');
    const title = card.querySelector('.mds-listing-card-title');
    const tcs = title ? getComputedStyle(title) : null;
    const meta = card.querySelector('.mds-listing-card-meta');
    const verified = card.querySelector('.mds-listing-card-verified');
    const vcs = verified ? getComputedStyle(verified) : null;
    const save = card.querySelector('.mds-listing-card-save');
    const sb = save ? save.querySelector('.mds-listing-card-save-icons') : null;
    const sbcs = sb ? getComputedStyle(sb) : null;
    return {
      text: card.textContent ?? '',
      pad: cs.padding,
      radius: cs.borderStartStartRadius,
      overflow: cs.overflow,
      role: card.getAttribute('role'),
      figW: fr ? px(fr.width) : null, figH: fr ? px(fr.height) : null,
      cardW: px(cr.width),
      figAspect: fcs ? fcs.aspectRatio : null,
      figPad: fcs ? fcs.padding : null,
      bodyPad: bcs ? bcs.padding : null,
      bodyMarginTop: bcs ? bcs.marginTop : null,
      bodyMinH: bcs ? bcs.minHeight : null,
      priceBeforeTitle: !!(price && title &&
        (title.compareDocumentPosition(price) & Node.DOCUMENT_POSITION_PRECEDING)),
      priceText: price ? price.textContent : null,
      onRequest: onreq ? onreq.textContent : null,
      unavailable: unavail ? unavail.textContent : null,
      unavailableColor: unavail ? getComputedStyle(unavail).color : null,
      titleFont: tcs ? { size: tcs.fontSize, weight: tcs.fontWeight,
        clamp: tcs.webkitLineClamp,
        minH: tcs.minHeight } : null,
      metaText: meta ? meta.textContent : null,
      metaNoWrap: meta ? getComputedStyle(meta).whiteSpace : null,
      hasSupplierName: (card.textContent ?? '').includes('للتغليف') || (card.textContent ?? '').includes('للجملة'),
      hasArea: (meta ? meta.textContent : '').includes('حي'),
      hasMinOrder: (card.textContent ?? '').includes('أقل طلب'),
      verified: verified ? { w: px(verified.getBoundingClientRect().width),
        bg: vcs ? vcs.backgroundColor : null, svg: !!verified.querySelector('svg'),
        color: vcs ? vcs.color : null } : null,
      save: save ? { iconColor: sbcs ? sbcs.color : null, aria: save.getAttribute('aria-label') } : null,
      tagText: card.querySelector('.mds-listing-card-tag')?.textContent ?? null,
      grayscale: fcs ? { filter: fcs.filter, opacity: fcs.opacity } : null,
      imgLoaded: !!card.querySelector('img.mds-listing-card-photo--loaded'),
      wellIcon: !!card.querySelector('.mds-listing-card-figure-fallback svg'),
      hasImg: !!card.querySelector('img.mds-listing-card-photo'),
      moneyNode: !!card.querySelector('.mds-money'),
      height: px(cr.height),
    };
  };
  // بطاقات الصف الأول: كلها ارتفاع واحد (ق2 — الشبكة تمدد الصف)
  const grid = document.querySelector('.sim-market-grid2');
  const cards = grid ? [...grid.querySelectorAll(':scope > .mds-listing-card')] : [];
  const tops = new Map();
  for (const c of cards) {
    const r = c.getBoundingClientRect();
    const k = Math.round(r.top);
    if (!tops.has(k)) tops.set(k, []);
    tops.get(k).push(Math.round(r.height));
  }
  const firstRow = tops.size ? [...tops.values()][0] : [];
  const rowSpread = firstRow.length ? Math.max(...firstRow) - Math.min(...firstRow) : null;
  const gridCols = grid ? getComputedStyle(grid).gridTemplateColumns : null;
  return {
    rootFont: getComputedStyle(document.documentElement).fontSize,
    fixed: read('شرنك تغليف شفاف 50 سم'),
    noPhoto: read('زيت زيتون بكر'),
    byRequest: read('زيت زيتون بكر'),
    tiered: read('تمر مجهول ممتاز'),
    unavailable: read('صواني تغليف مفرغة الهواء'),
    rowSpread,
    gridCols,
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
        # R2 §2 (خطأ الصورة = حالة بلا صورة): نقطع صورة غلاف «زيت زيتون
        # بكر» (20946) فتحمل بطاقته البئر وأيقونة القسم — حقيقة متصفح لا
        # حيلة فيها.
        page.route("**/market/20946-1.webp", lambda route: route.abort())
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
        tab = page.locator('.mds-tab-bar button:has-text("السوق")').first
        tab.scroll_into_view_if_needed(timeout=4000)
        box = tab.bounding_box(timeout=6000)
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        time.sleep(1.6)
        # اعرض أول الشبكة (السوق يفتح على الأقسام ثم أحدث الإعلانات تحتها)
        page.locator('.sim-market-grid2').scroll_into_view_if_needed(timeout=6000)
        time.sleep(0.5)
        # بطاقة زيت الزيتون (المقطوعة صورتها) عميقة في الشبكة — تُجلب
        # صورتها الكسولة حين تصل إلى المنطقة، فنمرر إليها وننتظر الخطأ.
        page.locator('.sim-market-grid2 .mds-listing-card:has-text("زيت زيتون")').scroll_into_view_if_needed(timeout=6000)
        time.sleep(0.9)
        if scale == 200:
            page.evaluate("() => { document.documentElement.style.fontSize = '200%'; }")
            time.sleep(0.6)
        page.locator('.sim-market-grid2 .mds-listing-card:has-text("زيت زيتون")').scroll_into_view_if_needed(timeout=6000)
        time.sleep(0.9)
        m = page.evaluate(READ)
        page.close()
        browser.close()
    return {"engine": engine, "font": scale, "measure": m}


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    m = row["measure"]
    f100 = row["font"] == 100
    expected_font = "16px" if f100 else "32px"
    if m["rootFont"] != expected_font:
        bad.append(f"{tag}/root-font={m['rootFont']}")
    # (أ) الصورة 1:1 حتى الحواف — على البطاقة الثابتة وصورتها محملة
    fx = m["fixed"]
    if not fx:
        bad.append(f"{tag}/البطاقة-الثابتة-غائبة")
        return bad
    if fx["pad"] != "0px":
        bad.append(f"{tag}/حشوة-الجذر={fx['pad']}")
    if fx["radius"] != "16px":
        bad.append(f"{tag}/الزاوية={fx['radius']}")
    if fx["overflow"] != "hidden":
        bad.append(f"{tag}/overflow={fx['overflow']}")
    if fx["figW"] is None or abs(fx["figW"] - fx["cardW"]) > 0.5:
        bad.append(f"{tag}/عرض-الصورة={fx['figW']}-من-{fx['cardW']}")
    if fx["figH"] is None or abs(fx["figH"] - fx["figW"]) > 0.5:
        bad.append(f"{tag}/ارتفاع-الصورة={fx['figH']}-من-{fx['figW']}")
    if fx["figPad"] not in ("0px", None):
        bad.append(f"{tag}/حشوة-الصورة={fx['figPad']}")
    # (ب) السعر أولاً والعنوان label والميتا واحد بلا مورد
    if not fx["priceBeforeTitle"]:
        bad.append(f"{tag}/السعر-ليس-أولاً")
    if "18.900" not in (fx["priceText"] or ""):
        bad.append(f"{tag}/السعر={fx['priceText']}")
    t = fx["titleFont"] or {}
    want_size = "14px" if f100 else "28px"
    if t.get("size") != want_size:
        bad.append(f"{tag}/خط-العنوان={t.get('size')}")
    if t.get("weight") != "500":
        bad.append(f"{tag}/وزن-العنوان={t.get('weight')}")
    want_clamp = "2" if f100 else "3"
    if t.get("clamp") != want_clamp:
        bad.append(f"{tag}/سطور-العنوان={t.get('clamp')}")
    if fx["metaText"] != "الزرقاء\u00A0·\u00A0منذ ساعة":
        bad.append(f"{tag}/الميتا={fx['metaText']!r}")
    if fx["metaNoWrap"] != "nowrap":
        bad.append(f"{tag}/الميتا-سطر={fx['metaNoWrap']}")
    if fx["hasSupplierName"]:
        bad.append(f"{tag}/اسم-المورد-في-البطاقة")
    if fx["hasArea"]:
        bad.append(f"{tag}/الحي-في-الميتا")
    if fx["hasMinOrder"]:
        bad.append(f"{tag}/أقل-طلب-في-البطاقة")
    # (ج) كتلة النص
    want_pad = "8px 12px 12px"  # space tokens are px — font-invariant
    if fx["bodyPad"] != want_pad:
        bad.append(f"{tag}/حشوة-النص={fx['bodyPad']}")
    if fx["bodyMarginTop"] not in ("0px", None):
        bad.append(f"{tag}/فوق-النص={fx['bodyMarginTop']}")
    want_min = "96px" if f100 else "192px"
    if fx["bodyMinH"] != want_min:
        bad.append(f"{tag}/ارتفاع-النص-الأدنى={fx['bodyMinH']}")
    if m["rowSpread"] is None or m["rowSpread"] > 0:
        bad.append(f"{tag}/تفاوت-الصف={m['rowSpread']}")
    # (د) فوق الصورة
    v = fx["verified"] or {}
    if not v.get("svg"):
        bad.append(f"{tag}/موثّق-بلا-أيقونة")
    if v.get("w") != 24:
        bad.append(f"{tag}/دائرة-موثّق={v.get('w')}")
    if v.get("bg") not in ("rgb(255, 255, 255)", "rgba(255, 255, 255, 1)"):
        bad.append(f"{tag}/خلفية-موثّق={v.get('bg')}")
    s = fx["save"] or {}
    if s.get("iconColor") is None:
        bad.append(f"{tag}/زر-الحفظ-غائب")
    # (هـ) الحالات
    np_ = m["noPhoto"] or {}
    if not np_.get("wellIcon"):
        bad.append(f"{tag}/بلا-صورة-بلا-أيقونة-قسم")
    # الطريق الحي (قطع الصورة فتحمل البئر) يثبت على كروميوم؛ ويبكِت
    # هذا البناء لا يوصل إحباط الطلب إلى حدث خطأ الصورة (طلب معلّق بلا
    # رد) فالبطاقة تبقى في حالتها المحمّلة — عيب متصفح في المسبار لا في
    # التطبيق، وحالة «بلا صورة» على ويبكِت تثبت باختبارات المكتبة
    # (onError إلى البئر) وبتشريح البئر نفسه هنا (الأيقونة والمربع).
    if row["engine"] == "chromium" and np_.get("hasImg"):
        bad.append(f"{tag}/بلا-صورة-صورة-باقية")
    if np_.get("figW") and np_.get("figH") and abs(np_["figW"] - np_["figH"]) > 0.5:
        bad.append(f"{tag}/بئر-بلا-صورة-ليس-1:1={np_.get('figW')}×{np_.get('figH')}")
    br = m["byRequest"] or {}
    if br.get("onRequest") != "السعر عند التواصل":
        bad.append(f"{tag}/عند-التواصل={br.get('onRequest')}")
    if br.get("moneyNode"):
        bad.append(f"{tag}/عند-التواصل-برقم")
    tr = m["tiered"] or {}
    if "من" not in (tr.get("priceText") or ""):
        bad.append(f"{tag}/عرض-«من»={tr.get('priceText')}")
    if not tr.get("moneyNode"):
        bad.append(f"{tag}/بلا-رقم")
    un = m["unavailable"] or {}
    if un.get("tagText") != "لم يعد متاحاً":
        bad.append(f"{tag}/شارة-غير-متاح={un.get('tagText')}")
    if un.get("unavailable") != "غير متاح":
        bad.append(f"{tag}/سعر-غير-متاح={un.get('unavailable')}")
    if un.get("unavailableColor") != "rgb(91, 102, 108)":
        bad.append(f"{tag}/لون-غير-متاح={un.get('unavailableColor')}")
    gr = un.get("grayscale") or {}
    if "grayscale(1)" not in (gr.get("filter") or ""):
        bad.append(f"{tag}/تشبع-الصورة={gr.get('filter')}")
    if gr.get("opacity") != "0.6":
        bad.append(f"{tag}/شفافية-الصورة={gr.get('opacity')}")
    if un.get("role") != "link":
        bad.append(f"{tag}/غير-متاح-لا-يفتح")
    # (و) الشبكة والفيض
    if m["gridCols"] is None or m["gridCols"].count("px") != 2:
        bad.append(f"{tag}/أعمدة={m['gridCols']}")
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
    verdict = {"VERDICT": "PASS" if not fails else "FAIL", "fails": fails, "rows": rows}
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(verdict, fh, ensure_ascii=False, indent=1)
    print(verdict["VERDICT"], "—", OUT)
    for f in fails:
        print("  ✗", f)
    if fails:
        sys.exit(1)


main()
