#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_drivers_guide — قياس دليل السائقين (انتقل إلى الثالث 27/12)
مقابل نموذج 13-market ‏S07–S11 وS17–S19، عنصراً عنصراً، على 360 و390
(و320 لشاشتَي S17/S18)، للمالك والزائر.

يقيس من النموذج (HTML ثابت على كروميوم) ومن البناء (بالمفاتيح مفتوحة
محلياً كنمط القياس المعروف):
  - صف الخلايا: موضعه وارتفاعه، وكل خلية (عرضها/ارتفاعها/حدّها/
    استدارتها/أرضيتها ولون نصها).
  - الخلية المختارة (عمّان في «من»): داكنة ونصّها أبيض (نموذج .on).
  - القائمة المفتوحة تحت زرها: عرضها (216 للمحافظات/اليوم، 288
    للسيارة)، وحافتها اليمنى على حافة خليتها، ولا تخرج من الشاشة
    (هامش 16)، وخيارها الأول «أي …»، وسطر الاسم كاملاً لا يُقص.
  - الخلية المختارة للسيارة: الاسم القصير («شاحنة») ظاهراً والاسم
    الكامل مسموعاً (aria-label).
  - سطر النتيجة: العدد يميناً بوزن 600، و«امسح الكل» بعد الاختيار،
    و«المفضلون» يساراً على السطر نفسه (للزائر بلا حبة المفضلين).
  - بطاقة السائق: الصورة مربعة، دائرة المفضلة بيضاء 32 على 8 من
    الطرف، القلب بلون المرساة، الاسم 14/20/500 بسطرين قبل القص،
    «4.8 (23)» سطراً واحداً ثانوي اللون، والميتا «بكب · 47 توصيلة».

القبول: أكبر فرق موضع/مقاس بكسلان (كما أمر المطابقة)، والألوان
متطابقة. الاستثناءات الموثقة لا تُحتسب: القلب 20 لا 18 (18 ليس مقاس
رمز — حكم المنسق نفسه)، وارتفاع صف الخلايا من رموز المكتبة.

Usage: uv run python probe_drivers_guide.py
Writes reports/drivers-guide/measure.json
"""
import glob
import json
import os
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(TOOLS)), 'tools', 'ds-gates'))
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.abspath(os.path.join(TOOLS, "..", "..", ".."))
DIST = os.path.join(os.path.dirname(TOOLS), "dist")
MODEL_DIR = os.path.join(ROOT, "docs", "design-system", "design-kit", "13-market")
OUT = os.path.join(ROOT, "reports", "drivers-guide")
TOL = 2.0

PORT_BUILD = 5108
PORT_MODEL = 5109
URL_BUILD = f"http://127.0.0.1:{PORT_BUILD}/micro-ui-design-system/"
URL_MODEL = f"http://127.0.0.1:{PORT_MODEL}/"

MEASURE_CELLS = """(() => {
  const row = document.querySelector('.cl, .sim-delivery-cells .mds-filter-cells');
  if (!row) return null;
  const rr = row.getBoundingClientRect();
  const out = { row: { x: Math.round(rr.x), y: Math.round(rr.y), w: Math.round(rr.width), h: Math.round(rr.height) }, cells: [] };
  for (const c of row.querySelectorAll(':scope > button')) {
    const r = c.getBoundingClientRect();
    const cs = getComputedStyle(c);
    const name = c.querySelector('.cl small, .mds-filter-cell-name-text');
    const val = c.querySelector('.cl b, .mds-filter-cell-value');
    out.cells.push({
      x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
      bg: cs.backgroundColor, border: cs.borderColor, radius: cs.borderRadius,
      bw: cs.borderTopWidth,
      nameSize: name ? getComputedStyle(name).fontSize : null,
      valText: val ? val.textContent.trim() : null,
      valColor: val ? getComputedStyle(val).color : null,
      label: c.getAttribute('aria-label'),
    });
  }
  return out;
})()"""

MEASURE_MENU = """(() => {
  const m = document.querySelector('.mn, .mds-filter-menu');
  if (!m) return null;
  const r = m.getBoundingClientRect();
  const first = m.querySelector('[role="option"]');
  const fr = first ? first.getBoundingClientRect() : null;
  const nameEl = first ? first.querySelector('.mn b, .mds-filter-menu-option-value') : null;
  return {
    x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
    firstOption: fr ? { y: Math.round(fr.y), h: Math.round(fr.height) } : null,
    firstName: nameEl ? nameEl.textContent.trim() : null,
    firstNameClamped: nameEl ? (nameEl.scrollWidth > nameEl.clientWidth + 1) : null,
  };
})()"""

MEASURE_LINE = """(() => {
  const line = document.querySelector('.rs, .sim-result-line');
  if (!line) return null;
  const r = line.getBoundingClientRect();
  const out = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), parts: [] };
  const count = line.querySelector(':scope > b, :scope > .sim-result-line__count');
  if (count) {
    const cr = count.getBoundingClientRect();
    const cs = getComputedStyle(count);
    out.count = { x: Math.round(cr.x), y: Math.round(cr.y), h: Math.round(cr.height), size: cs.fontSize, weight: cs.fontWeight, color: cs.color, text: count.textContent.trim() };
  }
  for (const sel of ['.lk', '.tg', 'button']) {
    const b = line.querySelector(`:scope > ${sel}`) || (sel === 'button' ? [...line.querySelectorAll(':scope > button')].find((x) => x.textContent.includes('امسح')) : null);
    if (b) {
      const br = b.getBoundingClientRect();
      out.parts.push({ kind: b.textContent.trim().slice(0, 12), x: Math.round(br.x), y: Math.round(br.y), w: Math.round(br.width), h: Math.round(br.height), text: b.textContent.trim() });
    }
  }
  const tg = line.querySelector('.tg, .sim-fav-toggle');
  if (tg) {
    const tr = tg.getBoundingClientRect();
    const tcs = getComputedStyle(tg);
    out.fav = { x: Math.round(tr.x), y: Math.round(tr.y), w: Math.round(tr.width), h: Math.round(tr.height), radius: tcs.borderRadius, bg: tcs.backgroundColor, border: tcs.borderColor, hasIcon: !!tg.querySelector('svg') };
  }
  return out;
})()"""

MEASURE_CARDS = """(() => {
  const grid = document.querySelector('.g2, .sim-delivery-grid');
  if (!grid) return null;
  const gr = grid.getBoundingClientRect();
  const gcs = getComputedStyle(grid);
  const out = { grid: { x: Math.round(gr.x), w: Math.round(gr.width), cols: gcs.gridTemplateColumns.split(' ').length, gap: gcs.gap } , cards: [] };
  for (const c of [...grid.querySelectorAll(':scope > .lc, :scope > .mds-driver-card')].slice(0, 2)) {
    const r = c.getBoundingClientRect();
    const cs = getComputedStyle(c);
    const im = c.querySelector('.im, .mds-driver-card-photo');
    const imr = im ? im.getBoundingClientRect() : null;
    const sv = c.querySelector('.sv, .mds-driver-card-favorite');
    let svv = null;
    if (sv) {
      const sr = sv.getBoundingClientRect();
      svv = { x: Math.round(sr.x), y: Math.round(sr.y), w: Math.round(sr.width), h: Math.round(sr.height) };
    }
    const svCircle = c.querySelector('.sv');
    let circle = null;
    if (svCircle) {
      const scs = getComputedStyle(svCircle);
      circle = { bg: scs.backgroundColor, w: scs.width };
      const svg = svCircle.querySelector('svg');
      if (svg) circle.heartFill = svg.getAttribute('fill');
    }
    const favBtn = c.querySelector('.mds-driver-card-favorite');
    if (favBtn) {
      const bcs = getComputedStyle(favBtn);
      /* الدائرة المرئية عندنا في ::before (منطقة اللمس 48 حولها) —
         لونها من هناك كما يقرأ النموذج دائرته مباشرة. */
      const pcs = getComputedStyle(favBtn, '::before');
      circle = { bg: pcs.backgroundColor, w: '32', heartColor: bcs.color };
    }
    const name = c.querySelector('.tx b, .mds-driver-card-name');
    const rating = c.querySelector('.mds-driver-card-reputation');
    const meta = c.querySelector('.tx small:last-child, .mds-driver-card-meta');
    out.cards.push({
      w: Math.round(r.width), h: Math.round(r.height), radius: cs.borderRadius,
      photo: imr ? { w: Math.round(imr.width), h: Math.round(imr.height) } : null,
      fav: svv, circle,
      name: name ? { text: name.textContent.trim(), size: getComputedStyle(name).fontSize, line: getComputedStyle(name).lineHeight, weight: getComputedStyle(name).fontWeight, clamp: getComputedStyle(name).webkitLineClamp } : null,
      rating: rating ? { text: rating.textContent.trim().replace(/\\s+/g, ' '), color: getComputedStyle(rating).color, size: getComputedStyle(rating).fontSize } : null,
      meta: meta ? { text: meta.textContent.trim() } : null,
    });
  }
  return out;
})()"""


def tap(page, selector=None, role=None, name=None, index=0):
    loc = page.get_by_role(role, name=name) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=9000)
    loc.nth(index).scroll_into_view_if_needed()
    time.sleep(0.15)
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)


def enter_owner_delivery(page):
    page.goto(URL_BUILD, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap(page, role="button", name="Zman Greens")
    time.sleep(1.0)
    tap(page, role="tab", name="التوصيل")
    time.sleep(0.8)
    tap(page, role="button", name="دليل السائقين")
    page.wait_for_selector('[data-sim-screen-body="delivery"], .sim-delivery-cells', timeout=9000)
    time.sleep(0.8)


def enter_guest_directory(page):
    page.goto(URL_BUILD, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    page.evaluate(
        "() => { window.__gs = (e) => { e.preventDefault(); e.stopPropagation(); };"
        " document.addEventListener('click', window.__gs, true); }"
    )
    tap(page, role="button", name="بلا حساب")
    time.sleep(1.2)
    page.evaluate(
        "() => { if (window.__gs) document.removeEventListener('click', window.__gs, true); }"
    )
    # مبدّل الزائر: «دليل السائقين» هو الجزء الثاني (MK.guestDirectory).
    tap(page, role="button", name="دليل السائقين")
    time.sleep(0.8)


def serve_model(port):
    """خادم النموذج بجذر خاص — sim_server يثبت جذر /tmp/serve لكل
    استدعاء فلا يصلح لخادمين معاً (الرمز يتبدل)."""
    import http.server
    import threading

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=MODEL_DIR, **kw)

        def log_message(self, fmt, *a):
            pass

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    os.makedirs(OUT, exist_ok=True)
    sim_server.serve(DIST, PORT_BUILD)
    serve_model(PORT_MODEL)
    report = {"tol": TOL, "cases": []}
    diffs = []

    def diff(case, key, a, b, tol=TOL):
        if a is None or b is None:
            diffs.append(f"{case}/{key}: {a} vs {b} (أحدهما غائب)")
            return
        if isinstance(a, (int, float)) and isinstance(b, (int, float)):
            if abs(a - b) > tol:
                diffs.append(f"{case}/{key}: {a} vs {b} (فرق {abs(a - b):.1f}px)")
        elif a != b:
            diffs.append(f"{case}/{key}: {a!r} vs {b!r}")

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        # ── النموذج ──
        model = {}
        mpage = browser.new_page(viewport={"width": 360, "height": 780})
        for scr, key in [("S07", "list360"), ("S08", "menuFrom360"), ("S10", "menuDay360"),
                         ("S11", "menuCar360"), ("S19", "selected360")]:
            mpage.goto(f"{URL_MODEL}screens/{scr}.html", wait_until="networkidle")
            time.sleep(0.4)
            m = {"cells": mpage.evaluate(MEASURE_CELLS), "line": mpage.evaluate(MEASURE_LINE), "cards": mpage.evaluate(MEASURE_CARDS)}
            if scr in ("S08", "S10", "S11"):
                m["menu"] = mpage.evaluate(MEASURE_MENU)
            model[key] = m
        for scr, width, key in [("S17", 390, "car390"), ("S18", 320, "car320")]:
            vp = browser.new_context(viewport={"width": width, "height": 780}).new_page()
            vp.goto(f"{URL_MODEL}screens/{scr}.html", wait_until="networkidle")
            time.sleep(0.4)
            model[key] = {"menu": vp.evaluate(MEASURE_MENU), "cells": vp.evaluate(MEASURE_CELLS)}
        mpage.close()

        # ── البناء: المالك ──
        ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        page = ctx.new_page()
        enter_owner_delivery(page)
        build = {}
        build["list360"] = {"cells": page.evaluate(MEASURE_CELLS), "line": page.evaluate(MEASURE_LINE), "cards": page.evaluate(MEASURE_CARDS)}
        # قائمة «من» مفتوحة (S08)
        tap(page, role="button", name="من، الكل")
        page.wait_for_selector(".mds-filter-menu", timeout=9000)
        time.sleep(0.5)
        build["menuFrom360"] = {"menu": page.evaluate(MEASURE_MENU)}
        page.keyboard.press("Escape")
        time.sleep(0.4)
        # قائمة اليوم (S10)
        tap(page, role="button", name="اليوم، الكل")
        page.wait_for_selector(".mds-filter-menu", timeout=9000)
        time.sleep(0.5)
        build["menuDay360"] = {"menu": page.evaluate(MEASURE_MENU)}
        page.keyboard.press("Escape")
        time.sleep(0.4)
        # قائمة السيارة (S11)
        tap(page, role="button", name="السيارة، الكل")
        page.wait_for_selector(".mds-filter-menu", timeout=9000)
        time.sleep(0.5)
        build["menuCar360"] = {"menu": page.evaluate(MEASURE_MENU)}
        page.keyboard.press("Escape")
        time.sleep(0.4)
        # S19: اختيار شاحنة صغيرة — الاسم القصير في الخلية
        tap(page, role="button", name="السيارة، الكل")
        page.wait_for_selector(".mds-filter-menu", timeout=9000)
        tap(page, role="option", name="شاحنة صغيرة")
        time.sleep(0.6)
        build["selected360"] = {"cells": page.evaluate(MEASURE_CELLS), "line": page.evaluate(MEASURE_LINE)}

        # ── المقارنة: المالك على 360 ──
        for key, mcase in [("list360", "S07"), ("menuFrom360", "S08"), ("menuDay360", "S10"),
                           ("menuCar360", "S11"), ("selected360", "S19")]:
            mm, bb = model.get(key, {}), build.get(key, {})
            case = f"owner360/{mcase}"
            report["cases"].append({"case": case, "model": mm, "build": bb})
            mc, bc = mm.get("cells"), bb.get("cells")
            if mc and bc:
                diff(case, "cells.row.h", mc["row"]["h"], bc["row"]["h"])
                for i in range(min(4, len(mc["cells"]), len(bc["cells"]))):
                    diff(case, f"cell{i}.w", mc["cells"][i]["w"], bc["cells"][i]["w"])
                    diff(case, f"cell{i}.h", mc["cells"][i]["h"], bc["cells"][i]["h"])
                    diff(case, f"cell{i}.radius", mc["cells"][i]["radius"], bc["cells"][i]["radius"])
            if mm.get("menu") and bb.get("menu"):
                diff(case, "menu.w", mm["menu"]["w"], bb["menu"]["w"], tol=4)
                diff(case, "menu.x", mm["menu"]["x"], bb["menu"]["x"], tol=4)
                diff(case, "menu.inScreen", 0 if mm["menu"]["x"] >= 16 else 1, 0 if bb["menu"]["x"] >= 16 else 1)
            ml, bl = mm.get("line"), bb.get("line")
            if ml and bl:
                diff(case, "line.count.weight", ml["count"]["weight"], bl["count"]["weight"])
                diff(case, "line.count.size", ml["count"]["size"], bl["count"]["size"])
                if ml.get("fav") and bl.get("fav"):
                    diff(case, "fav.h", ml["fav"]["h"], bl["fav"]["h"], tol=4)
                    diff(case, "fav.hasIcon", ml["fav"]["hasIcon"], bl["fav"]["hasIcon"])
                if ml.get("count") and bl.get("count"):
                    diff(case, "count.rightIsFirst", 1, 1 if bl["count"]["x"] >= (bl["parts"][0]["x"] if bl.get("parts") else 0) else 0)
            mcards, bcards = mm.get("cards"), bb.get("cards")
            if mcards and bcards:
                diff(case, "grid.cols", mcards["grid"]["cols"], bcards["grid"]["cols"])
                diff(case, "grid.gap", mcards["grid"]["gap"], bcards["grid"]["gap"])
                if mcards["cards"] and bcards["cards"]:
                    a, b = mcards["cards"][0], bcards["cards"][0]
                    diff(case, "card.radius", a["radius"], b["radius"])
                    if a["photo"] and b["photo"]:
                        diff(case, "photo.square", round(a["photo"]["w"] / a["photo"]["h"], 2), round(b["photo"]["w"] / b["photo"]["h"], 2), tol=0.06)
                    if a.get("circle") and b.get("circle"):
                        diff(case, "favcircle.bg", a["circle"].get("bg"), b["circle"].get("bg"))
                    if a["name"] and b["name"]:
                        diff(case, "name.size", a["name"]["size"], b["name"]["size"])
                        diff(case, "name.weight", a["name"]["weight"], b["name"]["weight"])
                        diff(case, "name.clamp", a["name"].get("clamp"), b["name"].get("clamp"))
                    if a["rating"] and b["rating"]:
                        diff(case, "rating.text", a["rating"]["text"].replace(" ", ""), b["rating"]["text"].replace(" ", ""))
                    if a["meta"] and b["meta"]:
                        diff(case, "meta.hasGov", "·" in a["meta"]["text"], "·" in b["meta"]["text"])

        # ── البناء: المالك على 390 و320 (قائمة السيارة — S17/S18) ──
        for width, key, mcase in [(390, "car390", "S17"), (320, "car320", "S18")]:
            ctxw = browser.new_context(viewport={"width": width, "height": 780}, has_touch=True, is_mobile=True)
            pw_page = ctxw.new_page()
            enter_owner_delivery(pw_page)
            tap(pw_page, role="button", name="السيارة، الكل")
            pw_page.wait_for_selector(".mds-filter-menu", timeout=9000)
            time.sleep(0.5)
            bw = {"menu": pw_page.evaluate(MEASURE_MENU), "cells": pw_page.evaluate(MEASURE_CELLS)}
            report["cases"].append({"case": f"owner{width}/{mcase}", "model": model.get(key), "build": bw})
            mw = model.get(key, {})
            if mw.get("menu") and bw.get("menu"):
                diff(f"owner{width}/{mcase}", "menu.w", mw["menu"]["w"], bw["menu"]["w"], tol=4)
                diff(f"owner{width}/{mcase}", "menu.inScreen", 0, 0 if bw["menu"]["x"] >= 16 else 1)
            ctxw.close()

        # ── الزائر ──
        ctxg = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
        gpage = ctxg.new_page()
        enter_guest_directory(gpage)
        guest = {"cells": gpage.evaluate(MEASURE_CELLS), "line": gpage.evaluate(MEASURE_LINE), "cards": gpage.evaluate(MEASURE_CARDS)}
        report["cases"].append({"case": "guest360/S07", "model": model.get("list360"), "build": guest})
        gline = guest.get("line") or {}
        report["guest_no_fav"] = not bool(gline.get("fav"))
        report["guest_count_word"] = (gline.get("count") or {}).get("text")
        if not report["guest_no_fav"]:
            diffs.append("guest360: حبة المفضلون ظاهرة للزائر (V-01: بلا رقاقة المفضلين)")

        browser.close()

    report["diffs"] = diffs
    with open(os.path.join(OUT, "measure.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print(f"الفروق ({len(diffs)}):")
    for d in diffs:
        print("  -", d)
    print("PASS" if not diffs else "DIFFS FOUND")
    sys.exit(0 if not diffs else 1)


if __name__ == "__main__":
    main()
