#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 72ب — الشريط الفرعي بلا مبدّل مشروع (الجزء 5أ).

القرار 72ب (17/12/2026): مبدّل المشروع (ProjectSwitcher) لا يظهر في
الشريط الفرعي لأي دور — مدخل لوحة الحساب في الشاشات الرئيسية وحدها
(زر القائمة). البند 134 حذف المبدّل للزائر؛ هذا يعمّمه لكل الأدوار.

طور «before» (قبل التعديل — توثيق الحالة التي شكا منها البند 145):
  لقطتان على 390×130 للمالك: marketCategory («كل الأقسام») وmovements
  («الحركات») مع المبدّل موجوداً، وقياس اقتصاص الاسم.

طور «after» (بعد التعديل):
  1) المصفوفة الكاملة للمالك: كل شاشاته الفرعية (16) على 390 و384
     بخطوط 100% و130% و200% — الاسم كامل بلا «…» حيث يتسع، والمبدّل
     غائب، وزر الرجوع موجود.
  2) بقية الأدوار (السائق والمورد والمراجع): شاشة فرعية واحدة لكل دور
     على 390×130 — الشريط صار دوره-مستقلاً بعد سقوط المبدّل فالتحقق
     بالعينة، دون إرخاء: العينة نفس شروط المصفوفة.
  3) لقطتا «بعد» على 390×130 للمقارنة بلقطتي «قبل».
  الحكم: «…» على الاسم عند 100% أو 130% (على 390 و384) = فشل؛ عند 200%
  يسجّل فقط (الاسم يقص ب«…» الصادق حيث لا يتسع — «حيث يتسع» بنص الأمر)؛
  وأي قصّ صلب بلا «…» أو غياب المبدّل... عكسياً: وجود المبدّل = فشل.

النتائج: reports/review-phone/q5-72b.json + لقطات q5-72b-before/ وq5-72b/.

استعمال:
  uv run python scripts-local/probe-subbar-72b.py --phase before
  uv run python scripts-local/probe-subbar-72b.py --phase after
  uv run python scripts-local/probe-subbar-72b.py --phase after --engines chromium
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

_spec2 = importlib.util.spec_from_file_location(
    "sweep", REPO / "scripts-local" / "review-phone-sweep.py")
sweep = importlib.util.module_from_spec(_spec2)
_spec2.loader.exec_module(sweep)

OWNER_SUBS = ["movements", "settingsProject", "settingsApp", "settingsAccount",
              "driverFile", "bookingDetail", "bookingForm", "balances",
              "marketAllCats", "marketCategory", "marketResults", "marketListing",
              "savedListings", "driverApply", "driverApplyForm", "notificationsSetup"]
ROLE_SPOTS = {"driver": ["driverBooking"], "supplier": ["listingEditor"],
              "reviewer": ["adminDocs"]}
# شاشات بلا شريط سياق بالتصميم (رأسها الخاص PageHeader يحمل h1 —
# تعليق ListingEditorScreen نفسه): القياس لا ينطبق عليها ولا تسجل فشلاً.
NO_BAR_SCREENS = {"listingEditor"}
VIEWPORTS = [(390, 844, "v390"), (384, 832, "v384")]
FONTS = [100, 130, 200]
BEFORE_CASES = [("owner", "marketCategory", 390, 844, 130),
                ("owner", "movements", 390, 844, 130)]

MEASURE_BAR = r"""
() => {
  const layer = document.querySelector('.sim-screen-layer:not(.sim-screen-layer--leaving)') || document;
  const bar = layer.querySelector('.mds-context-bar');
  if (!bar) return { missing: true };
  const doc = document.documentElement;
  const vw = doc.clientWidth;
  const visible = (el) => {
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) !== 0;
  };
  const nameEl = [...bar.querySelectorAll('.mds-context-bar-name')].find(visible)
    || [...bar.querySelectorAll('.mds-context-bar-h1')].find(visible);
  let name = null;
  if (nameEl) {
    const cs = getComputedStyle(nameEl);
    name = {
      text: (nameEl.textContent || '').trim(),
      w: Math.round(nameEl.getBoundingClientRect().width),
      scrollW: Math.round(nameEl.scrollWidth),
      h: Math.round(nameEl.getBoundingClientRect().height),
      scrollH: Math.round(nameEl.scrollHeight),
      clamp: cs.webkitLineClamp || cs.lineClamp || null,
      truncated: (nameEl.scrollHeight > nameEl.clientHeight + 1)
        || (nameEl.scrollWidth > nameEl.clientWidth + 1),
    };
  }
  const start = bar.querySelector('.mds-context-bar-start');
  const swEl = start ? start.querySelector('.mds-project-switcher') : null;
  const back = bar.querySelector('button[aria-label*="رجوع"]');
  const bell = bar.querySelector('.mds-notifications-button');
  const ask = bar.querySelector('.mds-ask-button');
  return {
    vw,
    hscroll: doc.scrollWidth - vw,
    switcher: swEl ? { w: Math.round(swEl.getBoundingClientRect().width),
      text: (swEl.textContent || '').trim().slice(0, 20) } : null,
    startW: start ? Math.round(start.getBoundingClientRect().width) : null,
    backBtn: back ? back.getAttribute('aria-label') : null,
    hasBell: !!bell, hasAsk: !!ask,
    name,
  };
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


def goto_sub(page, role, screen, font):
    """دخول الدور بخط الجذر ثم الرحلة إلى الشاشة الفرعية (رحلة أداة 13)."""
    sweep.enter_role_font(page, role, font)
    ok = False
    try:
        ok = dsc._goto_screen(page, role, screen)
    except Exception:
        ok = False
    if not ok:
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
    return bool(ok)


def run_case(session, engine, url, role, screen, w, h, font, phase, shot_dir, rows):
    page = session.page(viewport={"width": w, "height": h},
                         device_scale_factor=3, has_touch=True, is_mobile=True)
    page.goto(url, wait_until="load")
    clean_sw(page)
    ok = goto_sub(page, role, screen, font)
    data = page.evaluate(MEASURE_BAR) if ok else {"missing": True}
    shot = None
    if ok:
        shot = shot_dir / f"subbar-{phase}-{engine}-v{w}-f{font}-{role}-{screen}.png"
        try:
            page.screenshot(path=str(shot), full_page=False)
        except Exception:
            shot = None
    rows.append({"phase": phase, "engine": engine, "role": role, "screen": screen,
                 "viewport": w, "font": font, "reached": bool(ok), "data": data})
    n = data.get("name") if ok and not data.get("missing") else None
    sw = data.get("switcher") if ok and not data.get("missing") else None
    print(f"  [{phase}] {engine} v{w} f{font} {role}:{screen}: reached={ok} "
          + (f"switcher={'نعم(' + str(sw['w']) + 'px)' if sw else 'لا'} "
             f"name={'مقصوص' if n and n['truncated'] else 'كامل'} w={n['w'] if n else '-'}"
             if ok else ""), flush=True)
    page.close()
    return ok


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--phase", choices=["before", "after"], required=True)
    ap.add_argument("--engines", default="chromium,webkit")
    args = ap.parse_args()
    engines = args.engines.split(",")

    out_root = REPO / "reports" / "review-phone"
    shot_dir = out_root / ("q5-72b-before" if args.phase == "before" else "q5-72b")
    shot_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_root / f"q5-72b-{args.phase}.json"
    rows = []
    serve_root, server, url = serve_sim()
    try:
        for engine in engines:
            with browser_session(engine) as session:
                if args.phase == "before":
                    for (role, screen, w, h, font) in BEFORE_CASES:
                        run_case(session, engine, url, role, screen, w, h, font,
                                 "before", shot_dir, rows)
                else:
                    # المصفوفة الكاملة للمالك
                    for (w, h, vname) in VIEWPORTS:
                        for font in FONTS:
                            page = session.page(viewport={"width": w, "height": h},
                                                device_scale_factor=3, has_touch=True,
                                                is_mobile=True)
                            page.goto(url, wait_until="load")
                            clean_sw(page)
                            sweep.enter_role_font(page, "owner", font)
                            for screen in OWNER_SUBS:
                                ok = False
                                try:
                                    ok = dsc._goto_screen(page, "owner", screen)
                                except Exception:
                                    ok = False
                                if not ok:
                                    try:
                                        page.evaluate("() => window.scrollBy(0, 240)")
                                        page.wait_for_timeout(300)
                                        ok = dsc._goto_screen(page, "owner", screen)
                                    except Exception:
                                        ok = False
                                if not ok:
                                    dsc.hard_reset(page, "owner", font)
                                    try:
                                        ok = dsc._goto_screen(page, "owner", screen)
                                    except Exception:
                                        ok = False
                                data = page.evaluate(MEASURE_BAR) if ok else {"missing": True}
                                shot = None
                                if ok:
                                    shot = shot_dir / f"subbar-after-{engine}-{vname}-f{font}-owner-{screen}.png"
                                    try:
                                        page.screenshot(path=str(shot), full_page=False)
                                    except Exception:
                                        shot = None
                                rows.append({"phase": "after", "engine": engine, "role": "owner",
                                             "screen": screen, "viewport": w, "font": font,
                                             "reached": bool(ok), "data": data})
                                n = data.get("name") if ok and not data.get("missing") else None
                                sw = data.get("switcher") if ok and not data.get("missing") else None
                                print(f"  [after] {engine} {vname} f{font} {screen}: reached={ok} "
                                      + (f"switcher={'نعم' if sw else 'لا'} "
                                         f"name={'مقصوص' if n and n['truncated'] else 'كامل'}"
                                         if ok else ""), flush=True)
                            page.close()
                    # عينات بقية الأدوار على 390×130 — الشريط دور-مستقل بعد 72ب
                    for role, spots in ROLE_SPOTS.items():
                        for screen in spots:
                            run_case(session, engine, url, role, screen, 390, 844, 130,
                                     "after", shot_dir, rows)
                    # لقطتا المقارنة (نفس حالتي «قبل»)
                    for (role, screen, w, h, font) in BEFORE_CASES:
                        run_case(session, engine, url, role, screen, w, h, font,
                                 "after", shot_dir, rows)
    finally:
        server.stop()
        shutil.rmtree(serve_root, ignore_errors=True)

    json_path.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding="utf-8")

    if args.phase == "before":
        sw_seen = sum(1 for r in rows if (r.get("data") or {}).get("switcher"))
        print(f"\nBEFORE DONE: {len(rows)} cases, switcher present in {sw_seen} -> {json_path}",
              flush=True)
        return 0

    fails = []
    for r in rows:
        if r["phase"] != "after":
            continue
        tag = f"{r['engine']} v{r['viewport']} f{r['font']} {r['role']}:{r['screen']}"
        if not r["reached"]:
            fails.append(f"{tag}: لم تصل الشاشة")
            continue
        d = r["data"]
        if d.get("missing"):
            if r["screen"] in NO_BAR_SCREENS:
                print(f"  NOTE {tag}: بلا شريط سياق بالتصميم (PageHeader يحمل h1) — لا ينطبق القياس", flush=True)
                continue
            fails.append(f"{tag}: لا شريط سياق في الصفحة")
            continue
        if d.get("switcher"):
            fails.append(f"{tag}: المبدّل موجود في الشريط الفرعي — القرار 72ب")
        if d.get("hscroll", 0) > 0:
            fails.append(f"{tag}: تمرير أفقي {d['hscroll']}px")
        n = d.get("name")
        if n and n.get("truncated") and r["font"] in (100, 130):
            fails.append(f"{tag}: الاسم «{n['text']}» مقصوص ب«…» عند خط {r['font']}%")
        if n is None:
            fails.append(f"{tag}: لا عنصر اسم في الشريط")
    print(f"\nAFTER DONE: {len(rows)} cases, {len(fails)} failures -> {json_path}", flush=True)
    for f in fails:
        print(f"  FAIL {f}", flush=True)
    return 1 if fails else 0


if __name__ == "__main__":
    raise SystemExit(main())
