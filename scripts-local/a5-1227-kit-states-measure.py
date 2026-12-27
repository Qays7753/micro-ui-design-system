"""a5-1227-kit-states-measure.py — قياس أمر 27/12: (1) الشريط السفلي في
تفاصيل الإعلان بكل صوره (شريط إعلانك، وبوابة النصيحة، وزوج الاتصال
ContactBar) ثابت دائماً على 360×740 محركين، في مواضع التمرير الثلاثة،
وsafe-area تحت آخر سطر؛ (2) رسالة «غير متوفر مؤقتاً» (بطاقة كرسائل
المكتبة: الأيقونة بجانب النص وبعرض البطاقات وباستدارتها)؛ (3) إعلانك
بلا مورّد آخر داخله. بناء الفحص وحده بمفتاح VITE_MARKET_NEXT=1.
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

BAR_MEASURE = """() => {
  const bar = document.querySelector('.kit-act, .mds-contact-bar--sticky');
  if (!bar) return { missing: true };
  const cs = getComputedStyle(bar);
  const btns = Array.from(bar.querySelectorAll('a, button, .mds-button')).filter(b => {
    const r = b.getBoundingClientRect(); return r.width > 40 && r.height > 30;
  });
  const vh = innerHeight;
  const last = document.querySelector('.kit-cap.kit-disclaimer, .kit-desc');
  const lastR = last ? last.getBoundingClientRect() : null;
  return {
    cls: bar.className,
    position: cs.position,
    bottom: cs.bottom, padBottom: cs.paddingBottom,
    zIndex: cs.zIndex,
    bar: bar.getBoundingClientRect().toJSON(),
    btns: btns.map(b => { const r = b.getBoundingClientRect();
      return { y: Math.round(r.y), h: Math.round(r.height), inside: r.top >= 0 && r.bottom <= vh }; }),
    lastLine: lastR ? { bottom: Math.round(lastR.bottom) } : null,
    barTop: Math.round(bar.getBoundingClientRect().top),
    scrollY: Math.round(window.scrollY),
    docH: document.documentElement.scrollHeight,
  };
}"""

OWN_AD_MEASURE = """() => {
  const stats = document.querySelectorAll('.kit-stats .mds-metric-small, .kit-stats [class*=metric]');
  const names = Array.from(document.querySelectorAll('.kit-body b, .kit-body strong, .kit-rw-m b'))
    .map(e => e.textContent.trim()).filter(t => t && t.length > 2);
  const bar = document.querySelector('.kit-act');
  return {
    statsCount: stats.length,
    quickUpdate: !!Array.from(document.querySelectorAll('button')).find(b => /تحديث سريع/.test(b.textContent)),
    edit: !!Array.from(document.querySelectorAll('button')).find(b => /^عدّل$/.test(b.textContent.trim())),
    contactPair: !!document.querySelector('.mds-contact-bar'),
    saveOnGallery: !!document.querySelector('.kit-save'),
    names: names.slice(0, 8),
    barBtns: bar ? Array.from(bar.querySelectorAll('button')).map(b => b.textContent.trim()) : null,
  };
}"""

BANNER_MEASURE = """() => {
  const banner = document.querySelector('.mds-inline-banner');
  if (!banner) return { missing: true };
  const cs = getComputedStyle(banner);
  const r = banner.getBoundingClientRect();
  const icon = banner.querySelector('svg');
  const text = banner.querySelector('.mds-inline-banner-text');
  const iconR = icon ? icon.getBoundingClientRect() : null;
  const textR = text ? text.getBoundingClientRect() : null;
  // بطاقة مقارنة: أول سطح .kit-sf في الصفحة (بعد المعرض)
  const card = Array.from(document.querySelectorAll('.kit-sf')).find(c => c.getBoundingClientRect().height > 40);
  const cardR = card ? card.getBoundingClientRect() : null;
  return {
    width: Math.round(r.width),
    radius: cs.borderRadius,
    placement: cs.position,
    bg: cs.backgroundColor,
    icon: iconR ? { x: Math.round(iconR.x), y: Math.round(iconR.y), h: Math.round(iconR.height) } : null,
    text: textR ? { x: Math.round(textR.x), y: Math.round(textR.y), h: Math.round(textR.height) } : null,
    iconAboveText: iconR && textR ? iconR.bottom <= textR.top : null,
    iconBesideText: iconR && textR ? (iconR.top < textR.bottom - 2 && textR.top < iconR.bottom - 2) : null,
    card: cardR ? { x: Math.round(cardR.x), width: Math.round(cardR.width) } : null,
    bodyW: document.querySelector('.kit-body') ? Math.round(document.querySelector('.kit-body').getBoundingClientRect().width) : null,
  };
}"""


def tap(pg, sel, timeout=6000):
    el = pg.query_selector(sel)
    if el is None:
        return False
    el.tap(timeout=timeout)
    return True


def drive_home(pg, base):
    pg.goto(base + "/", wait_until="load")
    pg.wait_for_timeout(900)
    tap(pg, "text=Zman Greens")
    pg.wait_for_timeout(1200)
    tap(pg, "[role=tab] >> text=السوق")
    pg.wait_for_timeout(1100)


def scroll_to(pg, mode):
    pg.evaluate(
        """(m) => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo(0, m === 'mid' ? Math.round(h/2) : m === 'end' ? h : 0);
        }""", mode)
    pg.wait_for_timeout(300)


def main():
    server = sim_server.serve(DIST, 5093)
    base = "http://127.0.0.1:5093/micro-ui-design-system"
    out = {}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as session:
                pg = session.page(viewport={"width": 360, "height": 740}, has_touch=True)
                pg.set_viewport_size({"width": 360, "height": 740})
                # ── A: إعلانك أنت (المالك Zman Greens على إعلان aseel) ──
                drive_home(pg, base)
                tap(pg, "text=التغليف")
                pg.wait_for_timeout(900)
                tap(pg, "text=كراتين شحن مضلعة")
                pg.wait_for_timeout(1100)
                out[f"{engine}-ownAd"] = pg.evaluate(OWN_AD_MEASURE)
                for m in ("top", "mid", "end"):
                    scroll_to(pg, m)
                    out[f"{engine}-ownAd-bar-{m}"] = pg.evaluate(BAR_MEASURE)
                pg.go_back()
                pg.wait_for_timeout(800)
                # ── B: إعلان مورد آخر: البوابة ثم الزوج بعد النصيحة ──
                tap(pg, "text=ملصقات مطبوعة باركود")
                pg.wait_for_timeout(1100)
                for m in ("top", "mid", "end"):
                    scroll_to(pg, m)
                    out[f"{engine}-gate-bar-{m}"] = pg.evaluate(BAR_MEASURE)
                # اقبل نصيحة الأمان فتظهر ContactBar
                scroll_to(pg, "top")
                if tap(pg, "text=اتصل"):
                    pg.wait_for_timeout(800)
                    tap(pg, "text=فهمت، تابع")
                    pg.wait_for_timeout(800)
                    out[f"{engine}-afterSafety-sheetOpen"] = pg.evaluate(
                        "() => !!document.querySelector('[data-ds-sheet], .mds-sheet')")
                    for m in ("top", "mid", "end"):
                        scroll_to(pg, m)
                        out[f"{engine}-pair-bar-{m}"] = pg.evaluate(BAR_MEASURE)
                # ── C: غير متاح مؤقتاً (رسالة) ──
                drive_home(pg, base)
                tap(pg, "text=المطاعم")
                pg.wait_for_timeout(900)
                tap(pg, "text=فرن كهربائي مزدوج")
                pg.wait_for_timeout(1100)
                out[f"{engine}-banner"] = pg.evaluate(BANNER_MEASURE)
    finally:
        server.shutdown()
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
