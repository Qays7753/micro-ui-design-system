#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار إغلاق البنود 140-144 (مراجعة الهاتف الحقيقي) — قياس DOM بالمحركين
على بناء المحاكاة الحالي (main بعد جولات 72-75)، شروط البنود نفسها:

  140 PageHeader: marketCategory (owner+guest) وmarketResults (owner)
     على 320/360×100/200 — العنوان لا يقص وسط الكلمة (clipped=0)
     وخانة النهاية وأبناؤها داخل حافة المستند.
  141 رابط «غيّر الرقم»: settingsAccount (owner+driver+reviewer) —
     ارتفاع منطقة اللمس ≥ 48 (بلا 0.1).
  142 رأس Section: كل رؤوس الأقسام في الشاشات المزارة (market أولاً)
     على 320/360×100/200 — لا ابن خارج حافة المستند ولا تمرير أفقي
     («الكل» يلتف سطراً ثانياً عند العجز لا أن يهرب).
  143أ رأس مجموعات الحركات: .sim-mov-head في movements — التاريخ
     والمجموع داخل الحافة (المجموع كان يهرب 8px على 320×200).
  143ب PriceTierTable: جدول شرائح السعر في marketListing — عرضه داخل
     سطر المحتوى (كان يفيض 3px على ويبكِت و1px على كروميوم).
  144 ObjectRow/خانة النهاية: صفوف الحركات (تصرف mds-object-row-end)
     — القيمة «+145.750 د» كاملة داخل خانتها، والخانة داخل حافة
     المستند (كانت تهرب 3px بلا تمرير يسترجعها).

لكل حالة: قياسات + لقطة في reports/review-phone/ (بادئة close-140s-)،
ونتيجة JSON في reports/review-phone/probe-140s-close.json وحكم لكل بند.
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

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location(
    "sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep)
_sweep.loader.exec_module(sw)

# (دور، شاشات) — القياس على 320 و360 بخطي 100 و200 محركين
ROLE_SCREENS = [
    ("owner", ["marketCategory", "marketResults", "market",
               "movements", "marketListing", "settingsAccount"]),
    ("guest", ["marketCategory"]),
    ("driver", ["settingsAccount"]),
    ("reviewer", ["settingsAccount"]),
]
WIDTHS_FONTS = [(320, 100), (320, 200), (360, 100), (360, 200)]

EXTRA_JS = r"""
() => {
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const sx = window.scrollX || 0;
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || doc;
  const withinDoc = (el) => {
    const r = el.getBoundingClientRect();
    return { left: Math.round((r.left + sx) * 10) / 10,
             right: Math.round((r.right + sx) * 10) / 10,
             w: Math.round(r.width * 10) / 10,
             in: (r.left + sx) >= -0.5 && (r.right + sx) <= vw + 0.5 };
  };
  const out = { vw, pageHeader: null, settingsLink: null,
                sectionHeads: [], movHeads: [], priceTier: null, rowEnds: [] };

  // 140: PageHeader — العنوان وخانة النهاية
  const ph = layer.querySelector('.mds-page-header');
  if (ph) {
    const t = layer.querySelector('.mds-page-header-title');
    const e = layer.querySelector('.mds-page-header-end');
    out.pageHeader = {
      titleText: t ? (t.textContent || '').trim().slice(0, 24) : null,
      titleBox: t ? { w: Math.round(t.getBoundingClientRect().width * 10) / 10,
                     clientW: t.clientWidth, scrollW: t.scrollWidth,
                     clipped: t.scrollWidth - t.clientWidth } : null,
      titleIn: t ? withinDoc(t).in : null,
      endBox: e ? withinDoc(e) : null,
      endChildOut: e ? [...e.children].map((c) => withinDoc(c))
                       .filter((b) => !b.in).length : null,
    };
  }

  // 141: رابط «غيّر الرقم» — منطقة اللمس
  const link = layer.querySelector('.sim-settings-link');
  if (link) {
    const r = link.getBoundingClientRect();
    const cs = getComputedStyle(link);
    out.settingsLink = { w: Math.round(r.width * 10) / 10,
                         h: Math.round(r.height * 10) / 10,
                         minBlock: cs.minBlockSize, display: cs.display };
  }

  // 142: رؤوس الأقسام — كل ابن داخل الحافة ولا فيض أفقي
  for (const h of layer.querySelectorAll('.mds-section-header')) {
    const kids = [...h.children].map((c) => ({ cls: (typeof c.className === 'string' ? c.className : '').split(' ')[0],
                                               box: withinDoc(c) }));
    out.sectionHeads.push({
      title: (h.querySelector('.mds-section-title') ? h.querySelector('.mds-section-title').textContent : '').trim().slice(0, 18),
      box: withinDoc(h),
      overflowX: h.scrollWidth - h.clientWidth,
      h: Math.round(h.getBoundingClientRect().height * 10) / 10,
      kidsOut: kids.filter((k) => !k.box.in).length,
      seeAll: h.querySelector('.mds-section-see-all') ? withinDoc(h.querySelector('.mds-section-see-all')) : null,
    });
  }

  // 143أ: رؤوس مجموعات الحركات — التاريخ والمجموع داخل الحافة
  for (const m of layer.querySelectorAll('.sim-mov-head')) {
    const d = m.querySelector('.sim-mov-head__date');
    const s = m.querySelector('.sim-mov-head__sum');
    out.movHeads.push({
      box: withinDoc(m), overflowX: m.scrollWidth - m.clientWidth,
      dateIn: d ? withinDoc(d).in : null,
      sumIn: s ? withinDoc(s).in : null,
      sumBox: s ? withinDoc(s) : null,
    });
  }

  // 143ب: جدول شرائح السعر — عرضه داخل سطر المحتوى
  const pt = layer.querySelector('.mds-price-tier-table');
  if (pt) {
    const r = pt.getBoundingClientRect();
    const parent = pt.parentElement;
    const cs = getComputedStyle(parent);
    const pcw = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    out.priceTier = { w: Math.round(r.width * 10) / 10,
                      box: withinDoc(pt),
                      parentContentW: Math.round(pcw * 10) / 10,
                      fitsParent: r.width <= pcw + 0.5 };
  }

  // 144: خانات نهاية صفوف الحركات (mds-object-row-end)
  for (const slot of layer.querySelectorAll('.mds-object-row-end')) {
    const v = slot.querySelector('.mds-object-row-value');
    const vr = v ? v.getBoundingClientRect() : null;
    const sr = slot.getBoundingClientRect();
    out.rowEnds.push({
      slotW: Math.round(sr.width * 10) / 10,
      slotIn: withinDoc(slot).in,
      valueText: v ? (v.textContent || '').trim().slice(0, 14) : null,
      valueW: vr ? Math.round(vr.width * 10) / 10 : null,
      valueClipped: v ? (v.scrollWidth - v.clientWidth) : null,
      valueIn: vr ? ((vr.right + sx) <= vw + 0.5 && (vr.left + sx) >= -0.5) : null,
      slotScrollOver: slot.scrollWidth - slot.clientWidth,
    });
  }
  out.rowEnds = out.rowEnds.slice(0, 12);
  return out;
}
"""


def judge(rows):
    """حكم كل بند من الحالات المقيسة — يعيد قاموساً بأرقام الحكم."""
    v = {}

    def _ph_bad(r):
        ph = (r["extra"] or {}).get("pageHeader")
        if not ph:
            return True
        tb = ph.get("titleBox")
        if not tb or tb.get("clipped", 0) > 0 or not ph.get("titleIn", True):
            return True
        eb = ph.get("endBox")
        if eb is not None and not eb.get("in", True):
            return True
        if (ph.get("endChildOut") or 0) > 0:
            return True
        if (r["data"] or {}).get("hscrollDoc", 0) > 1:
            return True
        return False

    def _lk_bad(r):
        lk = (r["extra"] or {}).get("settingsLink")
        if not lk:
            return True
        return lk.get("h", 0) < 47.9

    def _pt_bad(r):
        pt = (r["extra"] or {}).get("priceTier")
        if not pt:
            return True
        if not (pt.get("box") or {}).get("in", True):
            return True
        return not pt.get("fitsParent", True)

    # 140: عنوان بلا قص وسط الكلمة وخانة نهاية داخل الحافة (marketCategory/Results)
    ph_rows = [r for r in rows if r["screen"] in ("marketCategory", "marketResults") and r["reached"]]
    v["140_cases"] = len(ph_rows)
    v["140_bad"] = [f'{r["engine"]}/{r["role"]}@{r["viewport"]}f{r["font"]}'
                    for r in ph_rows if _ph_bad(r)]
    # 141: رابط الإعدادات ≥ 48 ارتفاعاً
    lk_rows = [r for r in rows if r["screen"] == "settingsAccount" and r["reached"]]
    v["141_cases"] = len(lk_rows)
    v["141_bad"] = [f'{r["engine"]}/{r["role"]}@{r["viewport"]}f{r["font"]}'
                    for r in lk_rows if _lk_bad(r)]
    # 142: رؤوس الأقسام كلها داخل الحافة بلا تمرير
    sh_rows = [r for r in rows if r["reached"] and r["screen"] in
               ("market", "marketCategory", "marketResults", "marketListing", "movements", "settingsAccount")]
    bad142 = []
    for r in sh_rows:
        for h in ((r["extra"] or {}).get("sectionHeads") or []):
            if (not h["box"]["in"]) or h["kidsOut"] > 0 or (h["seeAll"] and not h["seeAll"]["in"]) \
               or h["overflowX"] > 1 or (r["data"] or {}).get("hscrollDoc", 0) > 1:
                bad142.append(f'{r["engine"]}@{r["viewport"]}f{r["font"]}/{r["screen"]}/{h["title"] or "قسم"}')
    v["142_bad"] = bad142
    v["142_heads"] = sum(len((r["extra"] or {}).get("sectionHeads") or []) for r in sh_rows)
    # 143أ: رؤوس مجموعات الحركات
    bad143a = []
    mv_rows = [r for r in rows if r["screen"] == "movements" and r["reached"]]
    for r in mv_rows:
        for m in ((r["extra"] or {}).get("movHeads") or []):
            if (not m["box"]["in"]) or not m["sumIn"] or not m["dateIn"] or m["overflowX"] > 1:
                bad143a.append(f'{r["engine"]}@{r["viewport"]}f{r["font"]}')
    v["143a_bad"] = bad143a
    v["143a_heads"] = sum(len((r["extra"] or {}).get("movHeads") or []) for r in mv_rows)
    # 143ب: جدول الشرائح
    pt_rows = [r for r in rows if r["screen"] == "marketListing" and r["reached"]]
    v["143b_bad"] = [f'{r["engine"]}@{r["viewport"]}f{r["font"]}'
                     for r in pt_rows if _pt_bad(r)]
    v["143b_cases"] = len(pt_rows)
    # 144: خانات النهاية في الحركات
    bad144 = []
    for r in mv_rows:
        for e in ((r["extra"] or {}).get("rowEnds") or []):
            if (not e["slotIn"]) or (not e["valueIn"]) or (e["valueClipped"] or 0) > 0 or e["slotScrollOver"] > 0:
                bad144.append(f'{r["engine"]}@{r["viewport"]}f{r["font"]}/{e["valueText"]}')
    v["144_bad"] = bad144
    v["144_ends"] = sum(len((r["extra"] or {}).get("rowEnds") or []) for r in mv_rows)
    return v


def main():
    out_dir = REPO / "reports" / "review-phone"
    rows = []
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                for (role, screens) in ROLE_SCREENS:
                    for (w, font) in WIDTHS_FONTS:
                        page = session.page(viewport={"width": w, "height": 780},
                                             device_scale_factor=3, has_touch=True, is_mobile=True)
                        page.goto(url, wait_until="load")
                        page.evaluate(
                            "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                            " for (const r of await regs) await r.unregister();"
                            " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                        sw.enter_role_font(page, role, font)
                        for screen in screens:
                            ok = False
                            try:
                                ok = dsc._goto_screen(page, role, screen)
                            except Exception:
                                ok = False
                            if not ok:
                                page.evaluate("() => window.scrollBy(0, 240)")
                                page.wait_for_timeout(300)
                                try:
                                    ok = dsc._goto_screen(page, role, screen)
                                except Exception:
                                    ok = False
                            data = page.evaluate(sw.MEASURE_JS) if ok else None
                            extra = page.evaluate(EXTRA_JS) if ok else None
                            shot = None
                            if ok and (w, font) in ((320, 200), (360, 200)) and engine == "chromium":
                                shot = out_dir / f"close-140s-{role}-{engine}-v{w}-f{font}-{screen}.png"
                                try:
                                    page.screenshot(path=str(shot))
                                except Exception:
                                    shot = None
                            rows.append({"role": role, "engine": engine, "viewport": w,
                                         "font": font, "screen": screen, "reached": bool(ok),
                                         "data": data, "extra": extra})
                            msg = f"  {engine} {role} v{w} f{font} {screen}: reached={ok}"
                            if ok:
                                msg += f" hscroll={data.get('hscrollDoc')}"
                                ph = (extra or {}).get("pageHeader")
                                if ph:
                                    msg += f" titleClip={ph['titleBox']['clipped'] if ph['titleBox'] else None}"
                            print(msg, flush=True)
                        page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    out = out_dir / "probe-140s-close.json"
    out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
    verdict = judge(rows)
    vp = out_dir / "probe-140s-close-verdict.json"
    vp.write_text(json.dumps(verdict, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", out)
    print("VERDICT:", json.dumps(verdict, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
