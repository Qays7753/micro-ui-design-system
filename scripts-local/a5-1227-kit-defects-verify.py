#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""a5-1227-kit-defects-verify.py — قياس إصلاح العيوب الخمسة البصرية لشاشة
تفاصيل الإعلان (رصد المنسق على 320 و390، الجزء 1 عيب 1/2/3/5/6) على
المحركين، من بناء القياس (المفتاح مقلوب محلياً — لا يُرفع):

  ع1  الحفظ فوق الصورة: دائرة بيضاء 40×40 عند 12/12 من المعرض وأيقونة
      bookmark-simple ‏20 بلون brand-text داخلها (كانت دائرة سوداء بلا
      أيقونة — حلقة المعرض المعتمة ::before).
  ع2  الشريحة المختارة: خانة الدينار (.mds-money-integer) بيضاء على
      البترول فيقرأ «8.500» كاملاً (كانت داكنة فيظهر «.500» وحدها).
  ع3  زرا «اتصل» و«واتساب» (شريط الحالة الأولى safetySeen=false) بأيقونتيهما:
      الهاتف 20 وواتساب 22.
  ع5  علامة «موثّق»: seal-check ‏16 بلون brand-text بجوار الكلمة في صف
      المورّد.
  ع6  كسر السعر الرئيسي بحجم الدينار نفسه (24px — النموذج ‎.nm .f لون
      وحده) و«د» وحده 0.6em.

يدخل بمس حقيقي: دور المالك ← السوق ← التغليف ← بطاقة ظاهرة كاملة.
"""
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())


def rgb(color: str) -> str:
    """'rgb(11, 106, 117)' → '0B6A75' التقريب لأقرب قناة."""
    import re
    m = re.findall(r"[\d.]+", color or "")
    if len(m) < 3:
        return color
    return "".join(f"{round(float(x)):02X}" for x in m[:3])


def drive_to_detail(pg, base, width):
    pg.set_viewport_size({"width": width, "height": 780})
    pg.goto(base + "/?detail=20944", wait_until="load")
    pg.wait_for_timeout(900)
    role = pg.query_selector("text=Zman Greens")
    if role is not None:
        role.tap(timeout=6000)
        pg.wait_for_timeout(1200)
    tab = pg.query_selector("[role=tab] >> text=السوق")
    if tab is not None:
        tab.tap(timeout=6000)
        pg.wait_for_timeout(1000)
    tile = pg.query_selector("text=التغليف")
    if tile is not None:
        tile.tap(timeout=6000)
        pg.wait_for_timeout(900)
    pg.wait_for_selector(".mds-listing-card", timeout=8000)
    box = pg.evaluate("""() => {
      const bar = 96;
      for (const el of document.querySelectorAll('.mds-listing-card')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight - bar)
          return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
      }
      return null;
    }""")
    pg.touchscreen.tap(box["x"], box["y"])
    pg.wait_for_selector('[data-sim-screen-body="marketListing-kit"]', timeout=8000)
    pg.wait_for_timeout(900)


MEASURE = r"""
() => {
  const r = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return { t: Math.round(b.top), l: Math.round(b.left), w: Math.round(b.width), h: Math.round(b.height),
             bg: st.backgroundColor, color: st.color, fs: Math.round(parseFloat(st.fontSize) * 10) / 10 };
  };
  const save = document.querySelector('.kit-save');
  const saveIcon = save ? save.querySelector('svg') : null;
  const saveIconPath = saveIcon ? (saveIcon.querySelector('path') || {}) : {};
  const chip = document.querySelector('.mds-price-tier-card--yours .mds-price-tier-card-price');
  const integerEl = chip ? chip.querySelector('.mds-money-integer') : null;
  const fracEl = chip ? chip.querySelector('.mds-money-fraction') : null;
  const unitEl = chip ? chip.querySelector('.mds-money-unit') : null;
  const chipTxt = chip ? chip.textContent : '';
  const callBtn = document.querySelector('.kit-act .kit-bt--primary');
  const waBtn = document.querySelector('.kit-act .kit-bt--whatsapp');
  const verified = document.querySelector('.kit-verified svg');
  const priceInt = document.querySelector('.kit-price .mds-money-integer');
  const priceFrac = document.querySelector('.kit-price .mds-money-fraction');
  const priceUnit = document.querySelector('.kit-price .mds-money-unit');
  const fs = (el) => el ? Math.round(parseFloat(getComputedStyle(el).fontSize) * 10) / 10 : null;
  const cs = (el) => el ? getComputedStyle(el).color : null;
  return {
    save: save ? r('.kit-save') : null,
    saveIconSize: saveIcon ? Math.round(saveIcon.getBoundingClientRect().width) : null,
    saveIconColor: saveIcon ? cs(saveIcon) : null,
    saveIconDrawn: saveIconPath ? !!(saveIconPath instanceof SVGElement || saveIconPath.baseVal !== undefined) : false,
    chipBg: chip ? getComputedStyle(chip.closest('.mds-price-tier-card--yours')).backgroundColor : null,
    integerColor: integerEl ? cs(integerEl) : null,
    fracColor: fracEl ? cs(fracEl) : null,
    unitColor: unitEl ? cs(unitEl) : null,
    chipText: chipTxt,
    callIcon: callBtn ? (callBtn.querySelector('.kit-bt-icon svg') ? Math.round(callBtn.querySelector('.kit-bt-icon svg').getBoundingClientRect().width) : null) : null,
    waIcon: waBtn ? (waBtn.querySelector('.kit-bt-icon svg') ? Math.round(waBtn.querySelector('.kit-bt-icon svg').getBoundingClientRect().width) : null) : null,
    verifiedIcon: verified ? { w: Math.round(verified.getBoundingClientRect().width), color: cs(verified) } : null,
    priceIntFs: fs(priceInt), priceFracFs: fs(priceFrac), priceUnitFs: fs(priceUnit),
    priceFracColor: priceFrac ? cs(priceFrac) : null,
  };
}
"""

EXPECT = {
    "save": {"w": 40, "h": 40, "bg": "FFFFFF"},
    "saveIconSize": 20,
    "saveIconColor": "0B6A75",
    "integerColor": "FFFFFF",
    "fracColor": "FFFFFF",
    "unitColor": "FFFFFF",
    "callIcon": 20,
    "waIcon": 22,
    "verifiedIcon": {"w": 16, "color": "0B6A75"},
}


def main():
    server = sim_server.serve(DIST, 5088)
    base = "http://127.0.0.1:5088/micro-ui-design-system"
    fails = []
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 390, "height": 780}, has_touch=True)
                for width in (320, 390):
                    drive_to_detail(pg, base, width)
                    m = pg.evaluate(MEASURE)
                    tag = f"[{engine}/{width}]"
                    if m["save"] is None:
                        fails.append(f"{tag} زر الحفظ غائب")
                        continue
                    def chk(name, got, want):
                        ok = got == want or (isinstance(got, dict) and got.get("w") == want[0] and rgb(got.get("color", "")) == want[1] if isinstance(want, tuple) else got == want)
                        if name == "save":
                            ok = got["w"] == want["w"] and got["h"] == want["h"] and rgb(got["bg"]) == want["bg"]
                        print(f"  {tag} {name}: {got!r} (want {want!r}) {'OK' if ok else 'FAIL'}")
                        if not ok:
                            fails.append(f"{tag} {name}: {got!r} ≠ {want!r}")
                    chk("save", m["save"], EXPECT["save"])
                    chk("saveIconSize", m["saveIconSize"], EXPECT["saveIconSize"])
                    chk("saveIconColor", rgb(m["saveIconColor"] or ""), EXPECT["saveIconColor"])
                    chk("integerColor", rgb(m["integerColor"] or ""), EXPECT["integerColor"])
                    chk("fracColor", rgb(m["fracColor"] or ""), EXPECT["fracColor"])
                    chk("unitColor", rgb(m["unitColor"] or ""), EXPECT["unitColor"])
                    # نص الشريحة يشمل نص قارئ الشاشة (‏«8 دينار و500 فلس») —
                    # المرئي فيه «8.500» و«د» كاملين
                    chip_ok = bool(m["chipText"]) and "8.500" in m["chipText"]
                    print(f"  {tag} chipText: {m['chipText']!r} (want contains '8.500') {'OK' if chip_ok else 'FAIL'}")
                    if not chip_ok:
                        fails.append(f"{tag} chipText بلا 8.500 كاملة")
                    chk("callIcon", m["callIcon"], EXPECT["callIcon"])
                    chk("waIcon", m["waIcon"], EXPECT["waIcon"])
                    chk("verifiedIcon", m["verifiedIcon"], (EXPECT["verifiedIcon"]["w"], EXPECT["verifiedIcon"]["color"]))
                    # ع6: الكسر بحجم الدينار (24) والوحدة 0.6em
                    frac_ok = m["priceFracFs"] == m["priceIntFs"] and m["priceIntFs"] is not None
                    unit_ok = m["priceUnitFs"] is not None and abs(m["priceUnitFs"] - m["priceIntFs"] * 0.6) < 1.5
                    print(f"  {tag} price sizes: int={m['priceIntFs']} frac={m['priceFracFs']} unit={m['priceUnitFs']} "
                          f"{'OK' if frac_ok and unit_ok else 'FAIL'}")
                    if not frac_ok:
                        fails.append(f"{tag} كسر السعر {m['priceFracFs']} ≠ الدينار {m['priceIntFs']}")
                    if not unit_ok:
                        fails.append(f"{tag} وحدة السعر {m['priceUnitFs']} ليست 0.6em من {m['priceIntFs']}")
    finally:
        server.shutdown()
    print("PASS" if not fails else f"FAIL ({len(fails)}): " + "; ".join(fails[:6]))
    sys.exit(0 if not fails else 1)


if __name__ == "__main__":
    main()
