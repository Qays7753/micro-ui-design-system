#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار البند 152 — عقود شبكة الصناديق على Tile بالمحركين.

(أ) المختبر (previews/ds-lab/standalone.html عبر file://):
    - الزوايا الأربع خارجية 28 (tone) والبقية 8 — قياس computed للحافة
      المنطقية لكل بلطة في موضعها؛
    - بلطة الفعل «تحويل» بلا خانة قيمة أصلاً (لا «—»)؛
    - ضوء «وصل هنا» (ح26): اللمس يشعل data-ds-landed ثم ينطفئ؛
    - استعلام الحاوية rem حي: عمودان عند خط الجذر 16px وتكديد واحد عند
      32px (حقن خط الجذر — نفس ما يفعله التطبيق بخطوطه الحقيقية).

(ب) المحاكاة (FinanceScreen — شبكة الصناديق الحقيقية بسطر Money):
    مصفوفة 320/360 × 100/115/130/200 محركين — عدد أعمدة الشبكة وقياس
    الفيض بالحالتين: بحقن قالب 1fr القديم (إعادة إنتاج الفيض الموثق
    65px عند 200%) ثم بالقالب الحي (minmax(0,1fr) + استعلام الحاوية)
    حيث صفر تمرير أفقي وصفر خروج قيمة عن بلاطتها.

الناتج: reports/review-phone/probe-152-tile.json + الحكم مطبوعاً.
"""
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

_spec = importlib.util.spec_from_file_location("dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(dsc)
_sweep = importlib.util.spec_from_file_location("sw", REPO / "scripts-local" / "review-phone-sweep.py")
sw = importlib.util.module_from_spec(_sweep); _sweep.loader.exec_module(sw)

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-152-tile.json"

LAB_RADII_JS = r"""
() => {
  const sec = document.querySelector('#tiles-boxes-152');
  const grid = sec.querySelector('.mds-tile-grid');
  const tiles = [...grid.querySelectorAll('.mds-tile')];
  const cs = (el) => getComputedStyle(el);
  const r = (el, k) => parseFloat(cs(el)[k]) || 0;
  const lefts = new Set(tiles.map((t) => Math.round(t.getBoundingClientRect().left)));
  return {
    tiles: tiles.map((t) => ({
      label: (t.querySelector('.mds-tile-header-label')?.textContent || '').trim(),
      startStart: r(t, 'borderStartStartRadius'),
      startEnd: r(t, 'borderStartEndRadius'),
      endStart: r(t, 'borderEndStartRadius'),
      endEnd: r(t, 'borderEndEndRadius'),
      hasValueSlot: !!t.querySelector('.mds-tile-value'),
      text: (t.textContent || '').trim().slice(0, 30),
    })),
    distinctLefts100: lefts.size,
    gridColumn100: cs(tiles[0]).gridColumn,
    gridW: grid.getBoundingClientRect().width,
  };
}
"""

LAB_STACK_JS = r"""
() => {
  const grid = document.querySelector('#tiles-boxes-152 .mds-tile-grid');
  const tiles = [...grid.querySelectorAll('.mds-tile')];
  const lefts = new Set(tiles.map((t) => Math.round(t.getBoundingClientRect().left)));
  const gw = grid.getBoundingClientRect().width;
  const tw = tiles[0].getBoundingClientRect().width;
  return { distinctLefts: lefts.size,
           spansFull: Math.abs(tw - gw) <= 1,
           rootFont: getComputedStyle(document.documentElement).fontSize };
}
"""

SIM_GRID_JS = r"""
() => {
  const doc = document.documentElement;
  const grid = document.querySelector('#finance-funds .mds-tile-grid');
  if (!grid) return null;
  const tiles = [...grid.querySelectorAll('.mds-tile')];
  const lefts = new Set(tiles.map((t) => Math.round(t.getBoundingClientRect().left)));
  const out = { rootFont: getComputedStyle(doc).fontSize,
                vw: doc.clientWidth, hscrollDoc: doc.scrollWidth - doc.clientWidth,
                gridOver: grid.scrollWidth - grid.clientWidth,
                gridW: Math.round(grid.getBoundingClientRect().width * 10) / 10,
                distinctLefts: lefts.size,
                valueBreaks: 0, tiles: [] };
  let worst = 0;
  for (const t of tiles) {
    const v = t.querySelector('.mds-tile-value');
    const tr = t.getBoundingClientRect();
    if (v) {
      const vr = v.getBoundingClientRect();
      const esc = Math.max(0, vr.right - tr.right, tr.left - vr.left);
      worst = Math.max(worst, esc);
      if (esc > 0.5) out.valueBreaks += 1;
      out.tiles.push({ label: (t.querySelector('.mds-tile-header-label')?.textContent || '').trim().slice(0, 16),
                       tileW: Math.round(tr.width * 10) / 10,
                       valueW: Math.round(vr.width * 10) / 10 });
    } else {
      out.tiles.push({ label: (t.querySelector('.mds-tile-header-label')?.textContent || '').trim().slice(0, 16),
                       tileW: Math.round(tr.width * 10) / 10, valueW: null });
    }
  }
  out.valueEscape = Math.round(worst * 10) / 10;
  return out;
}
"""

OLD_TEMPLATE_JS = """() => {
  const g = document.querySelector('#finance-funds .mds-tile-grid');
  if (!g) return null;
  // إعادة إنتاج الحالة القديمة كاملة: مسارات 1fr العارية (حدّها auto)
  // وأسقاط امتداد البلاطات (استعلام الحاوية) — كما كان قبل الإصلاح
  g.style.gridTemplateColumns = 'repeat(2, 1fr)';
  g.querySelectorAll('.mds-tile').forEach((t) => { t.style.gridColumn = 'auto'; });
  return true;
}"""

RESTORE_JS = """() => {
  const g = document.querySelector('#finance-funds .mds-tile-grid');
  if (!g) return null;
  g.style.gridTemplateColumns = '';
  g.querySelectorAll('.mds-tile').forEach((t) => { t.style.gridColumn = ''; });
  return true;
}"""


def lab_measure(engine):
    rows = {"engine": engine}
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3,
                            has_touch=True, is_mobile=True)
        # الفهرس بالمعامل الرسمي (?view=catalog — كما تفتحه أداة 13)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector("#tiles-boxes-152 .mds-tile-grid", timeout=30000)
        page.wait_for_timeout(400)
        rows["grid"] = page.evaluate(LAB_RADII_JS)
        # live container query: inject the root font the app itself would set at 200%
        page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(300)
        rows["stack200"] = page.evaluate(LAB_STACK_JS)
        page.add_style_tag(content="html{font-size:16px}")
        page.wait_for_timeout(300)
        # the landing light (ح26): press the demo tile — the attribute arms then clears
        demo = page.locator("#tiles-boxes-152 .mds-tile-grid").nth(1).locator(".mds-tile").first
        demo.click()
        page.wait_for_timeout(120)
        rows["landedArmed"] = page.evaluate(
            "() => document.querySelectorAll('#tiles-boxes-152 [data-ds-landed]').length")
        page.wait_for_timeout(1500)
        rows["landedCleared"] = page.evaluate(
            "() => document.querySelectorAll('#tiles-boxes-152 [data-ds-landed]').length")
        page.close()
    return rows


def sim_measure(engine):
    rows = []
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to((REPO / "ds" / "sim" / "dist").resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        with browser_session(engine) as session:
            for w in (320, 360):
                for font in (100, 115, 130, 200):
                    page = session.page(viewport={"width": w, "height": 780}, device_scale_factor=3,
                                        has_touch=True, is_mobile=True)
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    sw.enter_role_font(page, "owner", font)
                    ok = False
                    try:
                        ok = dsc._goto_screen(page, "owner", "finance")
                    except Exception:
                        ok = False
                    if not ok:
                        page.evaluate("() => window.scrollBy(0, 240)")
                        page.wait_for_timeout(300)
                        try:
                            ok = dsc._goto_screen(page, "owner", "finance")
                        except Exception:
                            ok = False
                    row = {"engine": engine, "viewport": w, "font": font, "reached": bool(ok)}
                    if ok:
                        page.wait_for_timeout(500)
                        m = page.evaluate(SIM_GRID_JS)
                        row.update(m or {})
                        # إعادة إنتاج فيض القالب القديم عند 200% فقط (الفيض الموثق 65px)
                        if font == 200:
                            page.evaluate(OLD_TEMPLATE_JS)
                            page.wait_for_timeout(250)
                            row["oldTemplateOver"] = (page.evaluate(SIM_GRID_JS) or {}).get("gridOver")
                            row["oldTemplateHscroll"] = (page.evaluate(SIM_GRID_JS) or {}).get("hscrollDoc")
                            page.evaluate(RESTORE_JS)
                            page.wait_for_timeout(250)
                    rows.append(row)
                    print(f"  {engine} v{w} f{font}: reached={ok} "
                          + (f"lefts={row.get('distinctLefts')} gridOver={row.get('gridOver')} "
                             f"hscroll={row.get('hscrollDoc')} valueEscape={row.get('valueEscape')}"
                             + (f" | قالب 1fr القديم: gridOver={row.get('oldTemplateOver')}"
                                if 'oldTemplateOver' in row else "")
                             if ok else ""), flush=True)
                    page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    return rows


def judge(lab_rows, sim_rows):
    bad = []
    # (أ) المختبر — الزوايا والفعل والضوء والتكديد
    for lr in lab_rows:
        e = lr["engine"]
        tiles = lr["grid"]["tiles"]
        expect = [("درج الكاش", "startStart"), ("الحساب البنكي", "startEnd"),
                  ("المحفظة", "endStart"), ("تحويل", "endEnd")]
        for (label, corner), t in zip(expect, tiles):
            if t["label"] != label:
                bad.append(f"{e}/lab-label:{t['label']}≠{label}")
            if abs(t[corner] - 28) > 0.5:
                bad.append(f"{e}/lab-{label}-{corner}={t[corner]}")
            for k in ("startStart", "startEnd", "endStart", "endEnd"):
                if k != corner and abs(t[k] - 8) > 0.5:
                    bad.append(f"{e}/lab-{label}-{k}={t[k]} (يجب 8)")
        act = tiles[3]
        if act["hasValueSlot"]:
            bad.append(f"{e}/lab-action-has-value-slot")
        if "—" in act["text"]:
            bad.append(f"{e}/lab-action-dash")
        if lr["grid"]["distinctLefts100"] != 2:
            bad.append(f"{e}/lab-lefts100={lr['grid']['distinctLefts100']} (المتوقع عمودان)")
        if '1 / -1' in (lr["grid"]["gridColumn100"] or ''):
            # عند 100% لا تكديد — العمودان قائمان والبلطة لا تمتد
            bad.append(f"{e}/lab-gridColumn100={lr['grid']['gridColumn100']} (يجب auto عند 100%)")
        if lr["stack200"]["distinctLefts"] != 1 or not lr["stack200"]["spansFull"]:
            bad.append(f"{e}/lab-stack200={lr['stack200']} (المتوقع تكديد واحد بعرض كامل)")
        if lr["landedArmed"] != 1:
            bad.append(f"{e}/lab-landed-armed={lr['landedArmed']}")
        if lr["landedCleared"] != 0:
            bad.append(f"{e}/lab-landed-cleared={lr['landedCleared']}")
    # (ب) المحاكاة — العمودان حتى 130% (حد القياس 13rem: content_rem=15.65
    # عند 320×115 أضيق حالة يرسو فيها العمودان) وتكديد واحد من 200%،
    # وصفر فيض في الحالتين والقيمة داخل بلاطتها، وإعادة إنتاج فيض
    # القالب القديم (1fr) عند 200% حية
    for r in sim_rows:
        tag = f"{r['engine']}@{r['viewport']}f{r['font']}"
        if not r["reached"]:
            bad.append(f"{tag}/not-reached")
            continue
        content_rem = (r["vw"] - 32) / float(r["rootFont"].replace("px", ""))
        expect_lefts = 1 if content_rem <= 13 else 2
        if r.get("distinctLefts") != expect_lefts:
            bad.append(f"{tag}/lefts={r.get('distinctLefts')} (المتوقع {expect_lefts} عند {content_rem:.2f}rem)")
        if (r.get("gridOver") or 0) > 0.5:
            bad.append(f"{tag}/gridOver={r['gridOver']}")
        if (r.get("hscrollDoc") or 0) > 1:
            bad.append(f"{tag}/hscroll={r['hscrollDoc']}")
        if (r.get("valueBreaks") or 0) > 0:
            bad.append(f"{tag}/valueBreaks={r['valueBreaks']} escape={r.get('valueEscape')}")
        if r.get("oldTemplateOver") is not None and (r["oldTemplateOver"] or 0) <= 0.5:
            bad.append(f"{tag}/old-template-over={r['oldTemplateOver']} (إعادة الإنتاج لم تظهر)")
    return bad


def main():
    lab_rows = [lab_measure(engine) for engine in ("chromium", "webkit")]
    sim_rows = []
    for engine in ("chromium", "webkit"):
        sim_rows += sim_measure(engine)
    bad = judge(lab_rows, sim_rows)
    out = {"lab": lab_rows, "sim": sim_rows, "bad": bad,
           "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    raise SystemExit(main())
