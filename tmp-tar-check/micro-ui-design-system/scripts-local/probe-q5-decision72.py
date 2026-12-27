#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 72أ — اختبار ق5 بنص القرار + إثبات حارس 13.47 (الجزء 5أ).

القرار 72أ (17/12/2026): بطاقة الإعلان في شبكة السوق عند الخط الكبير
تبقى **عمودية بعرض المحتوى** ولا تصير أفقية — يحل محل «البطاقة الأفقية
عند الخط الكبير» في مواصفة السوق 2.1.1 للشبكة. القلب الأفقي صار نمط
القوائم خارج الشبكة وحدها (opt-in عبر flip†/mds-listing-card--flip).

يقيس المسبار على المحركين:

1) قياس ق5 (نقطة القرار): على 360×150% و320×125% — نقطتا المواصفة
   نفسهما — شاشات السوق الثلاث للمالك (market وmarketCategory
   وmarketResults):
   - الشبكة عمود واحد (لا تتسع لعمودين بعتبة 6em+24)؛
   - كل كومة بطاقة flex-direction عمود (column) — لا قلب أفقياً؛
   - صفر بطاقات تحمل صنف القلب داخل الشبكة؛
   - صفر تمرير أفقي (المستند والجسم)؛
   - صفر قصّ صلب داخل البطاقات («…» الصادق وسطرا العنوان مسموحان)؛
   - المبلغ كامل داخل عرض الشاشة (ق3) وبلا صنف قلب.

2) إثبات حارس 13.47 (القرار 72أ) على الشاشة الحية:
   - clean: بلا صنف القلب → gridColumns نظيف؛
   - bad: حقن mds-listing-card--flip في أول بطاقة داخل الشبكة →
     الفحص يرصد الانتهاك باسم القرار 72أ.
   كلا المحركين — الفحص يُشدَّد فقط (عدّ الأعمدة كما كان + الحارس).

النتائج: reports/review-phone/q5-72a.json + لقطات في
reports/review-phone/q5-72a/ + سجل الإثبات logs/q5-72a-prove.log.

استعمال:
  uv run python scripts-local/probe-q5-decision72.py
  uv run python scripts-local/probe-q5-decision72.py --engines chromium
"""
import argparse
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

# إعادة استخدام دخول الدور بخط الجذر من مسبار المسح الشامل (نفس الآلية).
_spec2 = importlib.util.spec_from_file_location(
    "sweep", REPO / "scripts-local" / "review-phone-sweep.py")
sweep = importlib.util.module_from_spec(_spec2)
_spec2.loader.exec_module(sweep)

# نقطة ق5 في المواصفة (كما حُدّثت بالقرار 72أ): 360×150% و320×125%.
VIEWPORTS = [(360, 780, "v360", 150), (320, 690, "v320", 125)]
SCREENS = ["market", "marketCategory", "marketResults"]
ROLE = "owner"

MEASURE_Q5 = r"""
() => {
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || doc;
  const out = { vw, hscrollDoc: doc.scrollWidth - vw,
    hscrollBody: document.body ? (document.body.scrollWidth - vw) : 0,
    cards: [], grids: [], hardClipped: [] };
  for (const grid of layer.querySelectorAll('.sim-market-grid2')) {
    const cards = [...grid.querySelectorAll(':scope > *')];
    const xs = [...new Set(cards.map((c) => Math.round(c.getBoundingClientRect().x)))].length;
    out.grids.push({ columns: xs, n: cards.length,
      flipped: cards.filter((c) => c.classList.contains('mds-listing-card--flip')).length });
    for (const c of cards) {
      if (!c.classList.contains('mds-listing-card')) continue;
      const stack = c.querySelector('.mds-listing-card-stack');
      const r = c.getBoundingClientRect();
      const money = c.querySelector('.mds-money');
      const mr = money ? money.getBoundingClientRect() : null;
      out.cards.push({
        flipClass: c.classList.contains('mds-listing-card--flip'),
        stackDir: stack ? getComputedStyle(stack).flexDirection : null,
        cardW: Math.round(r.width),
        moneyW: mr ? Math.round(mr.width) : null,
        moneyIn: mr ? (mr.left >= -0.5 && mr.right <= vw + 0.5) : null,
      });
      // القص الصلب داخل البطاقة: نص مباشر يفيض فوق قاطع بلا «…»
      // وبلا سطرَي عنوان (كلاهما قص صادق مسموح).
      for (const el of c.querySelectorAll('*')) {
        const directText = [...el.childNodes].some(
          (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
        if (!directText || el.clientWidth <= 2) continue;
        const cs = getComputedStyle(el);
        const hidden = /(auto|hidden|clip|scroll)/.test(cs.overflowX);
        if (!hidden) continue;
        const over = el.scrollWidth - el.clientWidth;
        if (over <= 1) continue;
        const clampd = (cs.lineClamp && cs.lineClamp !== 'none' && cs.lineClamp !== '0')
          || (cs.webkitLineClamp && cs.webkitLineClamp !== 'none' && cs.webkitLineClamp !== '0');
        if (cs.textOverflow === 'ellipsis' || clampd) continue;
        out.hardClipped.push({
          t: (el.textContent || '').trim().slice(0, 24),
          cls: (typeof el.className === 'string' ? el.className : '').split(' ').slice(0, 2).join('.'),
          over: Math.round(over) });
      }
    }
  }
  out.hardClipped = out.hardClipped.slice(0, 10);
  return out;
}
"""

INJECT_FLIP_JS = """
() => {
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || document;
  const card = layer.querySelector('.sim-market-grid2 > .mds-listing-card');
  if (!card) return false;
  card.classList.add('mds-listing-card--flip');
  return true;
}
"""

REMOVE_FLIP_JS = """
() => {
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || document;
  layer.querySelectorAll('.sim-market-grid2 > .mds-listing-card--flip')
    .forEach((c) => c.classList.remove('mds-listing-card--flip'));
  return true;
}
"""


def serve_sim():
    sim_dist = REPO / "ds" / "sim" / "dist"
    if not sim_dist.is_dir():
        raise SystemExit("NO SIM DIST — ابنِ المحاكاة أولاً")
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    server = LocalServer(serve_root)
    base = server.start()
    return serve_root, server, base + "/micro-ui-design-system/"


def clean_sw(page):
    page.evaluate(
        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
        " for (const r of regs) await r.unregister();"
        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")


def q5_leg(session, engine, url, out_dir, rows):
    """قياس ق5: الشاشات الثلاث × النقطتان — المحرك الواحد."""
    for (w, h, vname, font) in VIEWPORTS:
        page = session.page(viewport={"width": w, "height": h},
                             device_scale_factor=3, has_touch=True, is_mobile=True)
        page.goto(url, wait_until="load")
        clean_sw(page)
        sweep.enter_role_font(page, ROLE, font)
        for screen in SCREENS:
            ok = False
            try:
                ok = dsc._goto_screen(page, ROLE, screen)
            except Exception:
                ok = False
            if not ok:
                try:
                    page.evaluate("() => window.scrollBy(0, 240)")
                    page.wait_for_timeout(300)
                    ok = dsc._goto_screen(page, ROLE, screen)
                except Exception:
                    ok = False
            if not ok:
                dsc.hard_reset(page, ROLE, font)
                try:
                    ok = dsc._goto_screen(page, ROLE, screen)
                except Exception:
                    ok = False
            data = page.evaluate(MEASURE_Q5) if ok else None
            shot = None
            if ok:
                shot = out_dir / f"q5-{engine}-{vname}-f{font}-{screen}.png"
                try:
                    page.screenshot(path=str(shot), full_page=False)
                except Exception:
                    shot = None
            rows.append({"leg": "q5", "engine": engine, "viewport": vname,
                         "font": font, "screen": screen, "reached": bool(ok),
                         "data": data})
            if ok:
                grids = data["grids"]
                cards = data["cards"]
                cols = sorted({g["columns"] for g in grids}) or [None]
                dirs = sorted({c["stackDir"] for c in cards}) or [None]
                flipped = sum(g["flipped"] for g in grids)
                print(f"  [q5] {engine} {vname} f{font} {screen}: cols={cols} "
                      f"dirs={dirs} flipped={flipped} "
                      f"hscroll={data['hscrollDoc']}/{data['hscrollBody']} "
                      f"hardClipped={len(data['hardClipped'])}", flush=True)
        page.close()


def guard_leg(session, engine, url, rows):
    """إثبات حارس 13.47: clean يجتاز وbad (حقن الصنف) يُرصد — محرك واحد."""
    tokens = dsc.read_tokens(REPO) or dsc.read_tokens(dsc.ROOT)
    classes = dsc._component_classes()
    page = session.page(viewport={"width": 390, "height": 844},
                        device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(url, wait_until="load")
    clean_sw(page)
    sweep.enter_role_font(page, ROLE, 100)
    ok = dsc._goto_screen(page, ROLE, "market")
    if not ok:
        dsc.hard_reset(page, ROLE, 100)
        ok = dsc._goto_screen(page, ROLE, "market")
    if not ok:
        rows.append({"leg": "guard", "engine": engine, "error": "market unreachable"})
        page.close()
        return
    pargs = dsc.probe_args(tokens, classes, sim=True, guest=False, no_invite=False,
                           expected_tabs=dsc.ROLE_TABS.get(ROLE), sub_screen=False,
                           scope_selector=None)
    clean = page.evaluate(dsc.PROBE_JS, pargs)
    clean_findings = (clean or {}).get("gridColumns") or []
    clean_72 = [f for f in clean_findings if "72أ" in f]
    injected = page.evaluate(INJECT_FLIP_JS)
    bad = page.evaluate(dsc.PROBE_JS, pargs)
    bad_findings = (bad or {}).get("gridColumns") or []
    bad_72 = [f for f in bad_findings if "72أ" in f]
    page.evaluate(REMOVE_FLIP_JS)
    rows.append({"leg": "guard", "engine": engine, "injected": bool(injected),
                 "cleanGridColumns": clean_findings, "clean72": clean_72,
                 "badGridColumns": bad_findings, "bad72": bad_72})
    print(f"  [guard] {engine}: clean72={len(clean_72)} bad72={len(bad_72)} "
          f"badFinding={(bad_72[0][:80] + '…') if bad_72 else 'NONE'}", flush=True)
    page.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engines", default="chromium,webkit")
    args = ap.parse_args()
    engines = args.engines.split(",")

    out_root = REPO / "reports" / "review-phone"
    out_dir = out_root / "q5-72a"
    out_dir.mkdir(parents=True, exist_ok=True)
    rows = []
    serve_root, server, url = serve_sim()
    try:
        for engine in engines:
            with browser_session(engine) as session:
                q5_leg(session, engine, url, out_dir, rows)
                guard_leg(session, engine, url, rows)
    finally:
        server.stop()
        shutil.rmtree(serve_root, ignore_errors=True)

    out_json = out_root / "q5-72a.json"
    out_json.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")

    # الحكم: كل خلية قياس وصلت يجب أن تحقق القرار.
    fails = []
    q5_cells = [r for r in rows if r["leg"] == "q5"]
    for r in q5_cells:
        tag = f"{r['engine']} {r['viewport']} f{r['font']} {r['screen']}"
        if not r["reached"]:
            fails.append(f"{tag}: لم تصل الشاشة")
            continue
        d = r["data"]
        if not d["grids"]:
            fails.append(f"{tag}: لا شبكة بطاقات في الصفحة")
        for g in d["grids"]:
            if g["flipped"] > 0:
                fails.append(f"{tag}: {g['flipped']} بطاقة بصنف القلب داخل الشبكة")
            if g["columns"] != 1:
                fails.append(f"{tag}: الشبكة {g['columns']} أعمدة (المطلوب عمود واحد عند نقطة ق5)")
        for c in d["cards"]:
            if c["stackDir"] != "column":
                fails.append(f"{tag}: كومة البطاقة {c['stackDir']} — القرار 72أ: عمودية دائماً")
            if c["moneyIn"] is False:
                fails.append(f"{tag}: المبلغ يخرج عن عرض الشاشة (ق3)")
        if d["hscrollDoc"] > 0 or d["hscrollBody"] > 0:
            fails.append(f"{tag}: تمرير أفقي {d['hscrollDoc']}/{d['hscrollBody']}")
        if d["hardClipped"]:
            fails.append(f"{tag}: {len(d['hardClipped'])} قصّ صلب داخل البطاقات")
    guard_rows = [r for r in rows if r["leg"] == "guard"]
    for r in guard_rows:
        tag = f"guard {r['engine']}"
        if r.get("error"):
            fails.append(f"{tag}: {r['error']}")
            continue
        if not r["injected"]:
            fails.append(f"{tag}: لم يجد بطاقة لحقن الصنف (الشاهد السيئ مستحيل؟)")
        if r["clean72"]:
            fails.append(f"{tag}: clean رصد القرار 72أ بلا حقن (إيجابية كاذبة)")
        if not r["bad72"]:
            fails.append(f"{tag}: bad بحقن الصنف لم يرصده الفحص (الحارس لا يعمل)")

    print(f"\nQ5-72A SUMMARY: {len(q5_cells)} cells, {len(guard_rows)} guard legs, "
          f"{len(fails)} failures -> {out_json}", flush=True)
    for f in fails:
        print(f"  FAIL {f}", flush=True)
    return 1 if fails else 0


if __name__ == "__main__":
    raise SystemExit(main())
