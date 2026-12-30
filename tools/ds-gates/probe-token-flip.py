#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-token-flip — «تغيير من مكان واحد» (جولة المكوّنات، البند 1).

يبني المستخدم شجرةً قُلبت فيها رموز tokens.json محلياً (لون المرساة، ولون
الفعل، والبرتقالي، وخط الأساس، واستدارة البطاقات)، ثم يشغّل هذا المسبار
على بناء المحاكي (بمفاتيحه مفتوحة) والمختبر: يمشي كل شاشة وكل قسم، ويقرأ
لكل عنصر ظاهر قيمه المحسوبة، ويسجّل كل ما بقي على القيم القديمة — فما بقي
على القديم بعد القلب لا يأتي من الرمز (قيمة خام أو رسم/شعار).

الاستعمال (من جذر المستودع، بعد البناء بالقيم المقلوبة):
  uv run python tools/ds-gates/probe-token-flip.py --mode sim --engine chromium \
      --old '#0E3E46,#0A2F35,#0B6A75,#D97757' --radius 16px,20px,24px,28px \
      --font 'IBM Plex Sans Arabic' --size 16px --out reports/flip-sim.json
  uv run python tools/ds-gates/probe-token-flip.py --mode lab ...

لا يعدّل المسبار شيئاً: قراءة من بناء قائم، وتقرير إلى مسار --out.
"""
import argparse
import importlib.util
import json
import os
import re
import shutil
import sys
import tempfile
from pathlib import Path

GATES_DIR = Path(__file__).resolve().parent
ROOT = GATES_DIR.parent.parent
sys.path.insert(0, str(GATES_DIR))


def _load_dsc():
    spec = importlib.util.spec_from_file_location(
        "design_standard_check", ROOT / "ds" / "tools" / "design-standard-check.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


SCAN_JS = r"""
(args) => {
  const scope = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving) main, [data-sim-screen]')
               || document.body;
  const tripRe = args.triplets.length
    ? new RegExp('rgba?\\(\\s*(?:' + args.triplets.map((t) => t.replace(/,/g, '\\s*,\\s*')).join('|') + ')\\s*,', 'i')
    : null;
  const radii = new Set(args.radii);
  const props = ['color', 'background-color', 'border-top-color', 'border-right-color',
                 'border-bottom-color', 'border-left-color', 'outline-color', 'caret-color',
                 'fill', 'stroke', 'text-decoration-color'];
  const radiusProps = ['border-top-left-radius', 'border-top-right-radius',
                       'border-bottom-right-radius', 'border-bottom-left-radius'];
  const desc = (el) => {
    const cls = (typeof el.className === 'string' ? el.className : (el.className && el.className.baseVal) || '')
      .trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.');
    const id = el.id ? '#' + el.id : '';
    return el.tagName.toLowerCase() + id + (cls ? '.' + cls : '');
  };
  const textOf = (el) => (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24);
  const hits = [];
  const artFiles = new Set();
  for (const el of scope.querySelectorAll('*')) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width === 0 && r.height === 0 && cs.position !== 'fixed') continue;
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const parent = el.parentElement;
    const pcs = parent ? getComputedStyle(parent) : null;
    const found = [];
    if (tripRe) {
      for (const p of props) {
        const v = cs.getPropertyValue(p);
        if (v && tripRe.test(v) && (!pcs || pcs.getPropertyValue(p) !== v)) found.push(p + '=' + v);
      }
      const sh = cs.boxShadow;
      if (sh && tripRe.test(sh) && (!pcs || pcs.boxShadow !== sh)) found.push('box-shadow=' + sh.slice(0, 60));
    }
    for (const p of radiusProps) {
      const v = cs.getPropertyValue(p);
      if (radii.has(v) && (!pcs || pcs.getPropertyValue(p) !== v)) found.push(p + '=' + v);
    }
    if (args.font && cs.fontFamily.includes(args.font) && (!pcs || pcs.fontFamily !== cs.fontFamily))
      found.push('font-family=' + cs.fontFamily.slice(0, 50));
    if (args.size && cs.fontSize === args.size && (!pcs || pcs.fontSize !== cs.fontSize))
      found.push('font-size=' + cs.fontSize);
    // Inline SVG art and image sources are the exempt family (drawings/logo):
    // record them apart so the list is complete and they are not read as defects.
    const svg = el.closest('svg');
    const inArt = svg && (svg.closest('.mds-mark, .mds-empty-state-art, .mds-start-art, .mds-micro-logo, .mds-art, [class*="art"], [class*="logo"], [class*="symbol"]') || el.closest('svg [fill], svg [stroke]'));
    if (found.length) {
      const img = el.tagName === 'IMG' ? (el.getAttribute('src') || '').slice(0, 80) : '';
      const bgImg = cs.backgroundImage && /url\(/.test(cs.backgroundImage) ? cs.backgroundImage.slice(0, 80) : '';
      if (img || bgImg) {
        artFiles.add(img || bgImg);
        continue;
      }
      hits.push({
        el: desc(el), text: textOf(el), found,
        svg: svg ? desc(svg) : null,
        svgAttr: svg ? ((el.getAttribute('fill') || '') + '|' + (el.getAttribute('stroke') || '')) : null,
        inline: el.getAttribute('style') ? el.getAttribute('style').slice(0, 80) : null,
        screen: el.closest('[data-sim-screen]')?.getAttribute('data-sim-screen') || null,
        section: el.closest('section[id]')?.id || null,
      });
    }
  }
  return { hits, art: [...artFiles] };
}
"""


def scan_page(page, args):
    return page.evaluate(SCAN_JS, {
        "triplets": [h.lstrip("#")[0:2] + ", " + h.lstrip("#")[2:4] + ", " + h.lstrip("#")[4:6]
                     for h in args.old.split(",") if h.strip()],
        "radii": [r.strip() for r in args.radius.split(",") if r.strip()],
        "font": args.font, "size": args.size,
    })


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--mode", choices=["sim", "lab"], default="sim")
    ap.add_argument("--engine", default="chromium", choices=["chromium", "webkit"])
    ap.add_argument("--sim-dist", default=str(ROOT / "ds" / "sim" / "dist"))
    ap.add_argument("--lab", default=str(ROOT / "previews" / "ds-lab" / "standalone.html"))
    ap.add_argument("--roles", nargs="+", default=["owner", "driver", "supplier", "reviewer", "guest"])
    ap.add_argument("--old", default="#0E3E46,#0A2F35,#0B6A75,#D97757",
                    help="القيم القديمة المقلوبة (hex) — كل ما بقي عليها عيب")
    ap.add_argument("--radius", default="16px,20px,24px,28px")
    ap.add_argument("--font", default="IBM Plex Sans Arabic")
    ap.add_argument("--size", default="16px")
    ap.add_argument("--out", required=True)
    ap.add_argument("--start", action="store_true",
                    help="mode sim: امشِ شاشات رحلة الدخول بـ?start=<id> بدل الأدوار")
    ap.add_argument("--query", nargs="*", default=[],
                    help="mode sim: سلاسل استعلام إضافية تُفتح وتُمسح (panel=k01 dash=normal extra=help …)")
    args = ap.parse_args()

    from common import LocalServer, browser_session
    dsc = _load_dsc()
    report = {"mode": args.mode, "engine": args.engine, "old": args.old,
              "radius": args.radius, "font": args.font, "size": args.size, "screens": {}, "art": []}
    art = set()

    with browser_session(args.engine) as session:
        page = session.page(viewport={"width": 360, "height": 740}, has_touch=True,
                            is_mobile=True, device_scale_factor=2)
        if args.mode == "sim" and args.start:
            # شاشات رحلة الدخول (خلف START_FLOW_READY): ‎?start=<id> بلا مدخل مستخدم.
            ids = re.findall(r"^\s*'([A-Za-z]+)',\s*(?://.*)?$",
                             (ROOT / "ds/sim/src/screens/start/startTexts.ts").read_text(encoding="utf-8"),
                             re.M)
            ids = list(dict.fromkeys(ids))
            sim_dist = Path(args.sim_dist)
            serve_root = Path(tempfile.mkdtemp(prefix="flip-start-"))
            os.symlink(sim_dist.resolve(), serve_root / "micro-ui-design-system")
            server = LocalServer(serve_root)
            base = server.start()
            try:
                for sid in ids:
                    page.goto(base + f"/micro-ui-design-system/?start={sid}", wait_until="load")
                    page.wait_for_timeout(1800)
                    data = scan_page(page, args)
                    art.update(data["art"])
                    report["screens"][f"start/{sid}"] = {"reached": True, "hits": data["hits"]}
                    print(f"  [scan] start/{sid}: {len(data['hits'])} old-value hits", flush=True)
                for q in args.query:
                    page.goto(base + f"/micro-ui-design-system/?{q}", wait_until="load")
                    page.wait_for_timeout(1800)
                    data = scan_page(page, args)
                    art.update(data["art"])
                    report["screens"][f"query/{q}"] = {"reached": True, "hits": data["hits"]}
                    print(f"  [scan] query/{q}: {len(data['hits'])} old-value hits", flush=True)
            finally:
                server.stop()
                shutil.rmtree(serve_root, ignore_errors=True)
        elif args.mode == "sim":
            sim_dist = Path(args.sim_dist)
            serve_root = Path(tempfile.mkdtemp(prefix="flip-sim-"))
            os.symlink(sim_dist.resolve(), serve_root / "micro-ui-design-system")
            server = LocalServer(serve_root)
            base = server.start()
            url = base + "/micro-ui-design-system/"
            try:
                page.goto(url, wait_until="load")
                page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                              " for (const r of regs) await r.unregister();"
                              " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                for role in args.roles:
                    dsc.enter_role(page, role, 100)
                    dsc._normalize_market_entry(page, role)
                    screens = [s for s in dsc.SIM_SCREENS if dsc._role_has_screen(role, s)]
                    if dsc._market_next_build(page, role):
                        screens = [dsc.MARKET_NEXT_VIEW_MAP.get(s, s) for s in screens]
                        if "marketNext-section" in screens and "marketNext-filters" not in screens:
                            screens.append("marketNext-filters")
                    for screen in screens:
                        try:
                            ok = dsc._goto_screen(page, role, screen)
                        except Exception as exc:
                            ok = False
                            print(f"  [walk] {role}/{screen}: EXCEPTION {type(exc).__name__}", flush=True)
                        if not ok:
                            dsc.hard_reset(page, role, 100)
                            try:
                                ok = dsc._goto_screen(page, role, screen)
                            except Exception:
                                ok = False
                        key = f"{role}/{screen}"
                        if not ok:
                            report["screens"][key] = {"reached": False, "hits": []}
                            print(f"  [walk] {key}: NOT reached", flush=True)
                            continue
                        page.wait_for_timeout(500)
                        data = scan_page(page, args)
                        art.update(data["art"])
                        report["screens"][key] = {"reached": True, "hits": data["hits"]}
                        print(f"  [scan] {key}: {len(data['hits'])} old-value hits", flush=True)
            finally:
                server.stop()
                shutil.rmtree(serve_root, ignore_errors=True)
        else:
            lab = Path(args.lab)
            serve_root = Path(tempfile.mkdtemp(prefix="flip-lab-"))
            shutil.copy(lab, serve_root / "standalone.html")
            server = LocalServer(serve_root)
            base = server.start()
            try:
                for view in ("catalog", "compose"):
                    page.goto(base + f"/standalone.html?view={view}&tools=1", wait_until="load")
                    page.wait_for_selector("[data-ds-check]", timeout=15000)
                    page.wait_for_timeout(1200)
                    data = scan_page(page, args)
                    art.update(data["art"])
                    report["screens"][f"lab/{view}"] = {"reached": True, "hits": data["hits"]}
                    print(f"  [scan] lab/{view}: {len(data['hits'])} old-value hits", flush=True)
            finally:
                server.stop()
                shutil.rmtree(serve_root, ignore_errors=True)
    report["art"] = sorted(art)
    total = sum(len(s["hits"]) for s in report["screens"].values())
    report["total"] = total
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"total old-value hits: {total} → {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
