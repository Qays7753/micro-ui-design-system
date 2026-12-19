#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار «مراجعة الهاتف الحقيقي» — المسح الشامل (الجزء 2).

يمر على كل دور وكل شاشة من شاشاته (خرائط أداة 13 نفسها)، بالعروض
الأربعة (390 iPhone 13 / 384 Galaxy S25 / 360 / 320) والخطوط الأربعة
(100/115/130/200 — تكبير خط الجذر لا zoom)، على المحركين.

لكل حالة يقيس:
  1. التمرير الأفقي (doc + body)؛
  2. النص المقصوص بلا «…» (وعنواناً منفصلاً: المقصوص بـ«…» المسموح)؛
  3. الأهداف المرئية دون 48 (لمس)؛
  4. العناصر الخارجة عن حدود المستند بلا سلف قاطع (بإحداثيات المستند
     الصحيحة لـRTL: docX = viewportX + scrollX والسالب في RTL)؛
  5. أعمدة الشبكات مقابل مواصفتها: شبكات QuickActions (rows=1: حتى 4
     والانهيار 2×2؛ rows=2: صفان × ceil(n/2) والانهيار عمودين) وشبكة
     بطاقات السوق sim-market-grid2 (عمودان، وعمود واحد حين البطاقة
     الأفقية)؛

ويأخذ لقطة لكل حالة في reports/review-phone/sweep/، ويحفظ للتحميل:
  - reports/review-phone/sweep-<دور>.json — المصفوفة كاملة (كل حالة)؛
  - reports/review-phone/flagged/ — لقطات الحالات المعلَّمة فقط؛
  - reports/review-phone/reference/ — 390×130 لكل شاشة + 390×100 لشاشات
    التبويبات (مجموعة النظر بالعين).

استعمال:
  uv run python scripts-local/review-phone-sweep.py --roles owner
  uv run python scripts-local/review-phone-sweep.py --roles owner --supplier-project-pass
"""
import argparse
import importlib.util
import json
import shutil
import sys
import tempfile
import time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import LocalServer, browser_session  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "dsc", REPO / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(dsc)

VIEWPORTS = [(390, 844, "v390"), (384, 832, "v384"), (360, 780, "v360"), (320, 690, "v320")]
FONTS = [100, 115, 130, 200]
REF_VIEWPORT = "v390"   # مجموعة النظر بالعين
REF_FONTS_ALL = (130,)  # كل شاشة
REF_FONTS_TABS = (100,)  # شاشات التبويبات وحدها

MEASURE_JS = r"""
() => {
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const sx = window.scrollX || 0;
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || doc;
  const els = [...layer.querySelectorAll('*')];
  const out = {
    vw, sx,
    hscrollDoc: doc.scrollWidth - vw,
    hscrollBody: document.body ? (document.body.scrollWidth - vw) : 0,
    sheetOpen: Boolean(document.querySelector('.mds-sheet')),
    clipped: [], ellipsized: [], smallTargets: [], offscreen: [], grids: [],
  };
  const clipRegex = /(auto|hidden|clip|scroll)/;
  const hasDirectText = (el) => {
    for (const n of el.childNodes) {
      if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) return true;
    }
    return false;
  };
  // 2) النص المقصوص (تجاوز عناصر قارئ الشاشة: صناديق ≤2px مخفية
  // بالتصميم — mds-visually-hidden وcontext-bar-hint ونحوها)
  for (const el of els) {
    if (!hasDirectText(el)) continue;
    if (el.clientWidth <= 2) continue;
    const cs = getComputedStyle(el);
    const hiddenX = /hidden|clip/.test(cs.overflowX);
    const clamped = cs.webkitLineClamp && cs.webkitLineClamp !== 'none' && cs.webkitLineClamp !== '0';
    if (!hiddenX && !clamped) continue;
    const over = el.scrollWidth - el.clientWidth;
    if (over > 1) {
      const row = { t: (el.textContent || '').trim().slice(0, 28),
        cls: (typeof el.className === 'string' ? el.className : '').split(' ').slice(0, 2).join('.'),
        over: Math.round(over) };
      if (cs.textOverflow === 'ellipsis' || (clamped && el.querySelector('span') === null && cs.display === '-webkit-box')) {
        out.ellipsized.push(row);
      } else {
        out.clipped.push(row);
      }
    }
  }
  // 3) الأهداف المرئية دون 48 — والمعفاة الموثقة (data-ds-exempt)
  // لا تُسجل (اتفاقية المستودع للانحرافات المقصودة).
  const interactive = 'button, a, [role="button"], [role="link"], [role="tab"], [role="switch"], [role="checkbox"], [role="menuitem"], input, select, textarea';
  for (const el of els) {
    if (!el.matches(interactive)) continue;
    if (el.closest('[data-ds-exempt]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' && !el.offsetParent) continue;
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    if (r.width < 48 || r.height < 48) {
      out.smallTargets.push({
        t: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 24),
        cls: (typeof el.className === 'string' ? el.className : '').split(' ').slice(0, 2).join('.'),
        w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 });
    }
  }
  // 4) العناصر الخارجة عن حدود المستند بلا سلف قاطع
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') continue;
    const dLeft = r.left + sx;
    const dRight = r.right + sx;
    if (dLeft >= -1 && dRight <= vw + 1) continue;
    let clipped = false;
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (clipRegex.test(acs.overflowX) || clipRegex.test(acs.overflowY)
          || /paint/.test(acs.contain) || /clip/.test(acs.contain)) { clipped = true; break; }
    }
    if (!clipped) {
      out.offscreen.push({
        t: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 20),
        cls: (typeof el.className === 'string' ? el.className : '').split(' ').slice(0, 2).join('.'),
        dLeft: Math.round(dLeft), dRight: Math.round(dRight), w: Math.round(r.width) });
    }
  }
  // 5) أعمدة الشبكات مقابل المواصفة
  for (const grid of layer.querySelectorAll('[data-ds-check="quick-actions"]')) {
    const track = grid.querySelector('.mds-quick-actions-grid-track');
    if (!track) continue;
    const tiles = [...grid.querySelectorAll('.mds-quick-actions-tile')];
    const xs = [...new Set(tiles.map((t) => Math.round(t.getBoundingClientRect().x)))].length;
    out.grids.push({ kind: grid.classList.contains('mds-quick-actions-grid--rows-2') ? 'qa-rows2' : 'qa-rows1',
      columns: xs, nTiles: tiles.length,
      template: track.style.gridTemplateColumns || null,
      expect: grid.classList.contains('mds-quick-actions-grid--rows-2')
        ? (tiles.length <= 2 ? 'same' : (xs === 4 || xs === 2) ? 'ok' : 'bad')
        : (tiles.length <= 2 ? 'same' : (xs === tiles.length || xs === 2) ? 'ok' : 'bad') });
  }
  for (const grid of layer.querySelectorAll('.sim-market-grid2')) {
    const cards = [...grid.querySelectorAll(':scope > *')];
    const xs = [...new Set(cards.map((c) => Math.round(c.getBoundingClientRect().x)))].length;
    out.grids.push({ kind: 'market-cards', columns: xs, nTiles: cards.length,
      expect: (xs === 1 || xs === 2) ? 'ok' : 'bad' });
  }
  out.clipped = out.clipped.slice(0, 8);
  out.ellipsized = out.ellipsized.slice(0, 8);
  out.smallTargets = out.smallTargets.slice(0, 10);
  out.offscreen = out.offscreen.slice(0, 10);
  // الهدف دون 48 في البعدين معاً هو المعلم الحقيقي (ما دون 48 في بعد
  // واحد له منطقة لمس 48 موثقة في المعيار 23.2 — كأزرار الشريط 40).
  out.tinyTargets = out.smallTargets.filter((t) => t.w < 48 && t.h < 48);
  return out;
}
"""


def enter_role_font(page, role, font):
    # إصلاح 19/12 (جولة إغلاق 140-144): القرار 75ج قفز إصدار بيانات
    # المحاكاة من 2 إلى 3 (صناديق المالية) فصار مفتاح 'micro-sim:v2'
    # الثابت هنا قبراً صامتاً: الكتابة تذهب إلى مفتاح لم يعد يقرؤه
    # التطبيق، فيبقى خط الجذر 100% في كل جلسة «بخط 200%» مزعومة
    # والمسبارات تقيس على الخط الصغير وهي تحسب أنها على الكبير. يُقرأ
    # الإصدار الآن من المصدر كما في أداة 13 (sim_data_version) فلا
    # تنكسر الكتابة عند قفزة إصدار قادمة.
    ver = dsc.sim_data_version()
    page.evaluate("() => window.localStorage.clear()")
    page.evaluate(
        """(args) => { const key = args.key;
             let env = { version: args.version, state: {} };
             try { env = JSON.parse(localStorage.getItem(key)) || env; } catch { }
             env.state = { ...env.state, identity: { ...(env.state?.identity ?? {}), fontScale: args.font } };
             localStorage.setItem(key, JSON.stringify(env)); }""",
        {"key": f"micro-sim:v{ver}", "version": ver, "font": font})
    page.reload(wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=15000)
    page.wait_for_timeout(600)
    dsc.tap(page, f'[data-sim-role-screen] .mds-object-row:has-text("{dsc.ROLE_ROWS[role]}")', role)
    page.wait_for_selector("[data-sim-screen]", timeout=10000)
    t0 = time.time()
    while time.time() - t0 < 12:
        if not page.evaluate("() => Boolean(document.querySelector('[data-sim-splash]'))"):
            break
        page.wait_for_timeout(200)
    page.wait_for_timeout(3500)
    if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
        page.evaluate(
            "() => { const s = document.querySelector('.mds-sheet');"
            " const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));"
            " if (b) b.click(); }")
        page.wait_for_timeout(700)


def sweep_role(role, engines, results_dir, flagged_dir, ref_dir, supplier_project_pass=False, viewports=None):
    """جولة دور واحد: المحركان × العروض الأربعة × الخطوط الأربعة × شاشاته."""
    sim_dist = REPO / "ds" / "sim" / "dist"
    if not sim_dist.is_dir():
        print("NO SIM DIST")
        return 2
    screens = [s for s in dsc.SIM_SCREENS if dsc._role_has_screen(role, s)]
    if role != "guest" and "ask" not in screens:
        screens.append("ask")
    # الجزء 5 (الجولة الأخيرة): حصر العروض عند الطلب (مثال: 390 و384 فقط).
    viewports = viewports or VIEWPORTS
    tabs = list(dsc.ROLE_TAB_SCREENS.get(role, {}).keys())
    rows = []
    serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(sim_dist.resolve())
    try:
        server = LocalServer(serve_root)
        base = server.start()
        url = base + "/micro-ui-design-system/"
        for engine in engines:
            with browser_session(engine) as session:
                for (w, h, vname) in viewports:
                    page = session.page(viewport={"width": w, "height": h},
                                        device_scale_factor=3, has_touch=True, is_mobile=True)
                    page.goto(url, wait_until="load")
                    page.evaluate(
                        "async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                        " for (const r of await regs) await r.unregister();"
                        " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
                    for font in FONTS:
                        enter_role_font(page, role, font)
                        for screen in screens:
                            ok = False
                            try:
                                ok = dsc._goto_screen(page, role, screen)
                            except Exception as exc:
                                print(f"  [walk] {screen}: EXCEPTION {type(exc).__name__}", flush=True)
                            if not ok:
                                # لمسة تحت الشريط السفلي الثابت (نمط 320@100
                                # driverBooking): ارفع المحتوى عن الشريط ثم أعد
                                # المحاولة قبل hard_reset — رحلة أقوى لا إرخاء.
                                try:
                                    page.evaluate("() => window.scrollBy(0, 240)")
                                    page.wait_for_timeout(300)
                                    ok = dsc._goto_screen(page, role, screen)
                                except Exception:
                                    ok = False
                            if not ok:
                                dsc.hard_reset(page, role, font)
                                try:
                                    ok = dsc._goto_screen(page, role, screen)
                                except Exception:
                                    ok = False
                            data = page.evaluate(MEASURE_JS) if ok else None
                            flagged = bool(data and (data["hscrollDoc"] > 0 or data["clipped"]
                                                     or data["offscreen"]
                                                     or data.get("tinyTargets")
                                                     or any(g.get("expect") == "bad" for g in data["grids"])))
                            shot_dir = results_dir / "sweep"
                            shot_dir.mkdir(parents=True, exist_ok=True)
                            shot = shot_dir / f"{role}-{engine}-{vname}-f{font}-{screen}.png"
                            try:
                                page.screenshot(path=str(shot), full_page=False)
                            except Exception:
                                shot = None
                            if flagged and shot:
                                flagged_dir.mkdir(parents=True, exist_ok=True)
                                shutil.copy(shot, flagged_dir / shot.name)
                            is_ref = (vname == REF_VIEWPORT and (
                                (font in REF_FONTS_ALL) or (font in REF_FONTS_TABS and screen in tabs)))
                            if is_ref and shot:
                                ref_dir.mkdir(parents=True, exist_ok=True)
                                shutil.copy(shot, ref_dir / shot.name)
                            rows.append({"role": role, "engine": engine, "viewport": vname,
                                         "font": font, "screen": screen, "reached": bool(ok),
                                         "flagged": flagged, "data": data})
                            print(f"  {engine} {vname} f{font} {screen}: reached={ok}"
                                  + (f" flagged={flagged}" if flagged else ""), flush=True)
                    page.close()
    finally:
        shutil.rmtree(serve_root, ignore_errors=True)
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--roles", required=True)
    ap.add_argument("--engines", default="chromium,webkit")
    ap.add_argument("--supplier-project-pass", action="store_true")
    ap.add_argument("--viewports", default=None, help="حصر العروض بأسمائها مفصولة بفواصل، مثال: v390,v384")
    args = ap.parse_args()

    out_root = REPO / "reports" / "review-phone"
    flagged_dir = out_root / "flagged"
    ref_dir = out_root / "reference"
    engines = args.engines.split(",")
    for role in args.roles.split(","):
        vps = args.viewports.split(",") if args.viewports else None
        chosen = [v for v in VIEWPORTS if not vps or v[2] in vps]
        rows = sweep_role(role, engines, out_root, flagged_dir, ref_dir,
                          viewports=chosen)
        out = out_root / f"sweep-{role}.json"
        out.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")
        n = len(rows)
        f = sum(1 for r in rows if r.get("flagged"))
        print(f"ROLE {role} DONE: {n} cases, {f} flagged -> {out}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
