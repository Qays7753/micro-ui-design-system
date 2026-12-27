"""a5-1227-buyer-journey.py — جولة أخيرة على السوق (أمر 27/12 الجزء 3):
رحلة المشتري كاملة على 360 وعلى المحركين: الرئيسية، ثم القسم، ثم
فلتر، ثم إعلان، ثم حفظ، ثم المحفوظات، ثم رجوع الهاتف إلى البداية —
مرة مالكاً (Zman Greens) ومرة زائراً (بلا حساب). كل خطوة تتحقق من
الشاشة الفعلية (سمات data-sim-screen-body) وتسجل عيوبها. (البند 228
المسجل للأول: دخول الزائر من شاشة الأدوار يفتح قسماً بنقرة شبح —
هنا يُتخطى بزر الرجوع الحقيقي لتكملة الرحلة، ويُسجل انكشافه.)
بناء الفحص وحده بمفتاح VITE_MARKET_NEXT=1.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
sys.path.insert(0, str(REPO / "ds" / "sim" / "tools"))
from common import browser_session  # noqa: E402
import sim_server  # noqa: E402

DIST = str((REPO / "ds" / "sim" / "dist").resolve())

STATE = """() => {
  const el = document.querySelector('.sim-screen [data-sim-screen-body], [data-sim-screen-body]');
  const topbar = document.querySelector('.sim-next-topbar__title');
  const sheet = document.querySelector('.mds-sheet, [data-ds-check="sheet"]');
  const menu = document.querySelector('[role="listbox"], .mds-filter-chips-menu');
  return {
    body: el ? el.getAttribute('data-sim-screen-body') : null,
    topbar: topbar ? topbar.textContent : null,
    sheetOpen: !!sheet,
    menuOpen: !!menu,
    cards: document.querySelectorAll('.mds-listing-card').length,
    resultLine: (document.querySelector('.sim-result-line__count') || {}).textContent || null,
  };
}"""


def tap(pg, sel, timeout=5000):
    el = pg.query_selector(sel)
    if el is None:
        return False
    try:
        el.tap(timeout=timeout)
        return True
    except Exception:
        return False


def wait(pg, ms):
    pg.wait_for_timeout(ms)


def journey(pg, role_row, is_guest):
    log = []

    def step(name, ok, detail=None):
        log.append({"step": name, "ok": bool(ok), "detail": detail})

    # دخول الدور
    el = pg.query_selector(f"text={role_row}")
    r = el.bounding_box()
    pg.touchscreen.tap(int(r['x'] + r['width'] / 2), int(r['y'] + r['height'] / 2))
    wait(pg, 2000)
    s = pg.evaluate(STATE)
    ghost = None
    if not is_guest:
        tap(pg, "[role=tab] >> text=السوق")
        wait(pg, 1400)
        s = pg.evaluate(STATE)
    if s['body'] != 'marketNext-home':
        # البند 228 (للأول): نقرة الشبح تفتح قسماً — سجل ثم أرجع بالزر الحقيقي
        ghost = s
        tap(pg, ".sim-next-topbar__back")
        wait(pg, 1000)
        s = pg.evaluate(STATE)
    home_bodies = ('marketNext-home', 'market')
    step("الرئيسية", s['body'] in home_bodies and s['cards'] > 0,
         {"body": s['body'], "cards": s['cards'], "ghost228": ghost})

    # القسم
    tap(pg, "text=التغليف")
    wait(pg, 1100)
    s = pg.evaluate(STATE)
    step("القسم", s['body'] == 'marketNext-section' and s['cards'] > 0,
         {"body": s['body'], "topbar": s['topbar'], "cards": s['cards']})

    # الفلتر — خلية «المدينة» فقائمتها (الخيار الأول)
    city = tap(pg, "text=المدينة")
    wait(pg, 700)
    s = pg.evaluate(STATE)
    menu_open = s['menuOpen']
    chosen = False
    if menu_open:
        opt = pg.query_selector("[role='option'], [role='listbox'] [role='menuitem'], .mds-filter-chips-menu [role='button']")
        if opt is None:
            opt = pg.query_selector(".mds-filter-chips-menu button, [role='listbox'] button")
        if opt is not None:
            opt.tap(timeout=4000)
            wait(pg, 900)
            chosen = True
    s = pg.evaluate(STATE)
    step("الفلتر", city and menu_open and chosen,
         {"cell": city, "menu": menu_open, "chosen": chosen,
          "resultLine": (s.get('resultLine') or '')[:60], "cards": s['cards']})

    # الإعلان — بطاقة ظاهرة داخل الشاشة
    box = pg.evaluate("""() => {
      const bar = 120;
      for (const el of document.querySelectorAll('.mds-listing-card')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight - bar)
          return { x: Math.round(r.left + r.width/2), y: Math.round(r.top + r.height/2) };
      }
      const el = document.querySelector('.mds-listing-card');
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.left + r.width/2), y: Math.max(30, Math.round(r.top + 30)) };
    }""")
    pg.touchscreen.tap(box['x'], box['y'])
    wait(pg, 1300)
    s = pg.evaluate(STATE)
    detail_ok = s['body'] in ('marketListing-kit', 'marketListing')
    step("الإعلان", detail_ok, {"body": s['body'], "title": s['topbar']})

    # الحفظ — الزائر: ورقة الدخول (M-12)؛ المالك: الحفظ فعلاً
    saved_aria = None
    if is_guest:
        tapped = tap(pg, ".kit-save")
        wait(pg, 900)
        s = pg.evaluate(STATE)
        login_seen = s['sheetOpen'] and pg.evaluate(
            "() => !!Array.from(document.querySelectorAll('.mds-sheet, [data-ds-check=\"sheet\"] *')).find(e => /تسجيل الدخول|ادخل|دخول/.test(e.textContent || ''))")
        step("الحفظ (زائر→الدخول)", tapped and bool(login_seen), {"sheet": s['sheetOpen'], "login": login_seen})
        tap(pg, "[aria-label='أغلق']")
        wait(pg, 600)
    else:
        before = pg.evaluate("() => { const b = document.querySelector('.kit-save'); return b ? b.getAttribute('aria-label') : null; }")
        sb = pg.evaluate("""() => { const b = document.querySelector('.kit-save'); if (!b) return null; const r = b.getBoundingClientRect(); return { cx: r.x + r.width/2, cy: r.y + r.height/2 }; }""")
        if sb:
            pg.touchscreen.tap(int(sb['cx']), int(sb['cy']))
            wait(pg, 700)
        after = pg.evaluate("() => { const b = document.querySelector('.kit-save'); return b ? b.getAttribute('aria-label') : null; }")
        step("الحفظ", sb is not None and before is not None and after != before, {"before": before, "after": after})

    # المحفوظات — رجوع إلى الرئيسية ثم زر «المحفوظة»
    if s.get('body') in ('marketListing-kit', 'marketListing'):
        tap(pg, ".kit-b, [aria-label='رجوع']")
        wait(pg, 900)
        # الزائر: زر «المحفوظة» على الرئيسية وحدها — رجعة ثانية من القسم
        if is_guest:
            tap(pg, ".sim-next-topbar__back")
            wait(pg, 800)
    if is_guest:
        # الزائر: زر المحفوظة يقوده إلى ورقة الدخول
        tap(pg, "[aria-label='المحفوظة']")
        wait(pg, 900)
        s = pg.evaluate(STATE)
        login_seen = s['sheetOpen'] and pg.evaluate(
            "() => !!Array.from(document.querySelectorAll('.mds-sheet, [data-ds-check=\"sheet\"] *')).find(e => /تسجيل الدخول|ادخل|دخول/.test(e.textContent || ''))")
        step("المحفوظات (زائر→الدخول)", bool(login_seen), {"sheet": s['sheetOpen']})
        tap(pg, "[aria-label='أغلق']")
        wait(pg, 500)
    else:
        tap(pg, ".sim-next-topbar__back")
        wait(pg, 700)
        tap(pg, "[aria-label='المحفوظة']")
        wait(pg, 1100)
        s = pg.evaluate(STATE)
        on_saved = s['body'] == 'savedListings'
        has_saved_card = on_saved and pg.evaluate(
            "() => { const cards = document.querySelectorAll('.mds-listing-card'); return cards.length; }")
        step("المحفوظات", on_saved and has_saved_card >= 1, {"body": s['body'], "cards": has_saved_card})

    # رجوع الهاتف إلى البداية — popstate حقيقي متكرر
    presses = 0
    home_bodies = ('marketNext-home', 'market')
    at_start = False
    exited = False
    for _ in range(8):
        cur = pg.evaluate(STATE)
        if cur['body'] in home_bodies and not cur['sheetOpen']:
            at_start = True
            break
        if cur['body'] is None:
            exited = True
            break
        if cur['sheetOpen']:
            tap(pg, "[aria-label='أغلق']")
            wait(pg, 500)
            continue
        try:
            pg.go_back()
        except Exception:
            break
        presses += 1
        wait(pg, 800)
    s = pg.evaluate(STATE)
    if not at_start:
        at_start = s['body'] in home_bodies and not s['sheetOpen']
    step("رجوع الهاتف إلى البداية", at_start, {"presses": presses, "exitedApp": exited, "final": {"body": s['body'], "topbar": s['topbar']}})
    return log


def main():
    server = sim_server.serve(DIST, 5101)
    base = "http://127.0.0.1:5101/micro-ui-design-system"
    out = {}
    try:
        for engine in ("chromium", "webkit"):
            for who, row in (("owner", "Zman Greens"), ("guest", "بلا حساب")):
                with browser_session(engine) as session:
                    pg = session.page(viewport={"width": 360, "height": 740}, has_touch=True)
                    pg.set_viewport_size({"width": 360, "height": 740})
                    pg.goto(base + "/", wait_until="load")
                    wait(pg, 1300)
                    out[f"{engine}-{who}"] = journey(pg, row, who == "guest")
    finally:
        server.shutdown()
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
