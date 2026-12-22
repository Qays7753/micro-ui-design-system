"""قياس «التوصيل» عند المالك (حجوزاتي) — قبل/بعد القرار 78.
لكل محرك × خط (100/200%) على 390×844:
- سطر الملخص (L6): font-size وline-height ودرجة خطهما المحسوبة،
  الارتفاع الكلي للسطر (Surface+ObjectRow)، والرمز الذي يملك القيمة.
- المسافات العمودية بين العناصر المتتالية (اسم المالك للقيمة):
  الشريط←بنر الإيقاف←سطر الملخص←QuickActions←رأس القسم←السطح←البطاقات...
- كل بطاقة NeedsRow: ارتفاعها والفجوات داخلها وبين أزرارها (الإجراءات).
- ارتفاع أول شاشة = مجموع أعلى العناصر حتى نهاية البطاقة الثانية،
  وعدد البطاقات المرئية كاملة داخل 844 دون تمرير (rect.bottom <= 844).
كل قيمة مع موصّل CSS الفعلي (مثال var(--mds-space-16)) أو الرمز المسمى.
"""
import json
import os
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:5077/micro-ui-design-system/"

def apply_webkit_env():
    installs = sorted(__import__('glob').glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if os.path.isdir(egl_vendor) and os.path.isdir(dri):
        for k, v in {
            "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
            "EGL_PLATFORM": "surfaceless",
            "LIBGL_ALWAYS_SOFTWARE": "1",
            "LIBGL_ALWAYS_INDIRECT": "0",
            "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
            "LIBGL_DRIVERS_PATH": dri,
        }.items():
            os.environ.setdefault(k, v)

MEASURE = r"""() => {
  const round = (v) => Math.round(v * 10) / 10;
  const cssVarOf = (el, prop) => {
    // القيمة الخام مع محاولة فك الرمز: أعيد سلسلة var() كما هي
    const cs = getComputedStyle(el);
    return { raw: cs[prop], fs: cs.fontSize, lh: cs.lineHeight };
  };
  const out = { gaps: [], cards: [] };
  const bar = document.querySelector('.mds-context-bar');
  out.barBottom = bar ? round(bar.getBoundingClientRect().bottom) : null;

  const strip = document.querySelector('[data-section-kind="now"]');
  if (strip) {
    const r = strip.getBoundingClientRect();
    const orow = strip.querySelector('.mds-object-row');
    const or = orow ? orow.getBoundingClientRect() : null;
    const t = orow ? cssVarOf(orow.querySelector('.mds-object-row__label') || orow, 'fontSize') : null;
    out.summary = {
      top: round(r.top), height: round(r.height),
      rowH: or ? round(or.height) : null,
      label: t ? { fs: t.fs, lh: t.lh } : null,
      labelVar: orow ? getComputedStyle(orow.querySelector('.mds-object-row__label') || orow).fontSize : null,
      labelResolved: orow ? getComputedStyle(orow).fontSize : null,
    };
  }

  // كل عناصر جسم الشاشة بالترتيب مع ارتفاعاتها وفجواتها
  const body = document.querySelector('.sim-screen__body');
  const kids = body ? [...body.children] : [];
  let prevBottom = out.barBottom;
  kids.forEach((el, i) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const gapBefore = round(r.top - prevBottom);
    out.gaps.push({
      idx: i, cls: String(el.className).split(' ').slice(0, 2).join('.').slice(0, 45),
      top: round(r.top), h: round(r.height), gapBefore,
      mtVar: cs.marginTop, mbVar: cs.marginBottom, padTop: cs.paddingTop, padBottom: cs.paddingBottom,
    });
    prevBottom = round(r.bottom);
  });

  // البطاقات: صفوف القرار (NeedsRow داخل .sim-rows)
  const rows = [...document.querySelectorAll('[data-section-kind="needs-you"] .sim-rows > *')];
  let cardsIn844 = 0;
  rows.forEach((row, i) => {
    const r = row.getBoundingClientRect();
    const btns = [...row.querySelectorAll('button')].map((b) => {
      const br = b.getBoundingClientRect();
      return { h: round(br.height), mt: getComputedStyle(b).marginTop, mb: getComputedStyle(b).marginBottom };
    });
    // فجوة بين الأزرار إن وجدت
    let btnGap = null;
    if (btns.length >= 2) {
      const bs = [...row.querySelectorAll('button')].map((b) => b.getBoundingClientRect());
      btnGap = round(bs[1].top - bs[0].bottom);
    }
    const visible = r.bottom <= 844;
    if (visible) cardsIn844 += 1;
    out.cards.push({ idx: i, top: round(r.top), h: round(r.height), visible, btnGap, btnHeights: btns.map((b) => b.h) });
  });
  out.cardsIn844 = cardsIn844;

  // الفجوة بين البطاقات المتجاورة (من computed style)
  if (rows.length >= 2) {
    const r0 = rows[0].getBoundingClientRect(), r1 = rows[1].getBoundingClientRect();
    out.cardGap = round(r1.top - r0.bottom);
    const cs = getComputedStyle(rows[0]);
    out.cardGapVars = { mb: cs.marginBottom, mt: getComputedStyle(rows[1]).marginTop };
  }
  const de = document.documentElement;
  out.hOverflow = de.scrollWidth - de.clientWidth;
  return out;
}"""

def run(engine):
    if engine == "webkit":
        apply_webkit_env()
    results = {}
    with sync_playwright() as pw:
        bt = pw.chromium if engine == "chromium" else pw.webkit
        browser = bt.launch()
        for scale in (1, 2):
            ctx = browser.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="ar")
            page = ctx.new_page()
            page.goto(BASE, wait_until="networkidle")
            page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); const k = await caches.keys(); for (const c of k) await caches.delete(c); } catch {} }")
            page.reload(wait_until="networkidle")
            page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{scale * 100}%'; }}")
            page.wait_for_timeout(250)
            page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين")').first.tap()
            page.wait_for_timeout(1100)
            page.locator('.mds-tab-bar button:has-text("التوصيل")').first.tap()
            page.wait_for_timeout(900)
            results[f"f{scale * 100}"] = page.evaluate(MEASURE)
            ctx.close()
        browser.close()
    return results

def main():
    out = {}
    for engine in (sys.argv[1:] or ["chromium", "webkit"]):
        out[engine] = run(engine)
    phase = sys.argv[2] if len(sys.argv) > 2 else "before"
    path = f"reports/review-phone/conf78-delivery-{phase}.json"
    # الوسيط الثاني قد يكون اسم محرك؛ phase يُستخلص من اسم السكربت
    if "after" in os.path.basename(__file__):
        path = path.replace("before", "after")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    for engine, data in out.items():
        for key, m in data.items():
            s = m.get('summary') or {}
            print(f"{engine} {key}: barBottom={m.get('barBottom')} summaryH={s.get('height')} rowH={s.get('rowH')} labelFS={s.get('label') and s['label']['fs']} labelLH={s.get('label') and s['label']['lh']} cardsIn844={m.get('cardsIn844')} cardGap={m.get('cardGap')} btnGap={(m.get('cards') or [{}])[0].get('btnGap')}")
            for g in (m.get('gaps') or [])[:9]:
                print(f"   gap {g['idx']} {g['cls']}: gapBefore={g['gapBefore']} (mt={g['mtVar']}) h={g['h']}")

if __name__ == "__main__":
    main()
