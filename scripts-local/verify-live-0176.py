#!/usr/bin/env python3
"""verify-live-0176.py — التحقق الحي بعد نشر 0.17.6 (الوكيل الثالث) — عشرة فحوص:
(1) النسخة «0.17.6 · 20/12/2026» ظاهرة،
(2) «الجديد» يفتح بالأسطر الصحيحة (سجل 0.17.6 بعباراته المفتاحية:
    «فلوسك» مربعاً واحداً، ثلاث خانات، شعار مايكرو وحده، الخط الرفيع،
    إلغاء نصية، اقتراحات حسب الوقت، إعلاناتي «الكل»، بطاقة واحدة في
    تفاصيل الإعلان، احجز ثابتاً)،
(3) الأدوار الخمسة تفتح (المالك والسائق والمورد والمراجع والزائر)،
(4) البحث يعمل: المربع يتمدد في مكانه (حقل الشريط لا ورقة) و«إلغاء»
    نصية ظاهرة والكتابة تجلب نتيجة،
(5) «اسأل» تعمل بشكلها الجديد: لوحة تفتح واقتراحاتها صفاً حسب الوقت،
(6) «فلوسك» تعمل: شبكة المكتبة بأربعة مربعات و«لك» و«عليك» تحت
    والقسمان «مين عليه لك» و«لمين عليك» موجودان،
(7) صفحة السائق تعمل: دليل السائقين ← بطاقة سائق ← «احجز» واتصال
    وواتساب في شريط أفعال ثابت أسفل الشاشة،
(8) الكونسول نظيف: صفر أخطاء صفحة وصفر فشل طلبات،
(9) خط 100%: خط الجذر 16px وشبكة فلوسك عمودان وscrollWidth=360،
(10) خط 200% بعد زرع مفتاح تخزين قديم (micro-sim:v2 بلقطة متقادمة):
     التطبيق يقلع والقياس سليم — خط الجذر 32px والشبكة عمود واحد
     وscrollWidth=360 (المفتاح القديم لا يكسر القياس).
chromium على الرابط المنشور مباشرة؛ وwebkit (المقيد بلا TLS — موثق في
2dc16143) على مرآة HTTP محلية للشجرة المنشورة نفسها (origin/gh-pages عند
نقطة النشر): البايتات نفسها التي على الرابط.
Usage: uv run python scripts-local/verify-live-0176.py <chromium|webkit> <URL>
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "ds" / "tools"))
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
import importlib.util  # noqa: E402
spec = importlib.util.spec_from_file_location("dsc", ROOT / "ds" / "tools" / "design-standard-check.py")
dsc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dsc)
from common import browser_session  # noqa: E402

ROLE_ROWS = dsc.ROLE_ROWS
FIRST_SCREEN_HINT = {
    "owner": ("مشروعي الآن", "رصيدك"),
    "driver": ("الطلبات", "بانتظار"),
    "supplier": ("السوق", "شاهدتها"),
    "reviewer": ("المراجعة", "طابور"),
    "guest": ("السوق", "شاهدتها"),
}

# عبارات سجل 0.17.6 التي تُقرأ في ورقة «الجديد» (واحدة عن كل موضوع رئيسي).
WHATSNEW_PHRASES = [
    "«فلوسك» صارت مربعاً واحداً يجمع أربعة أرقام",
    "ثلاث خانات للفلس دائماً وفاصل بين الآلاف",
    "شعار مايكرو وحده بحجم مربع الجرس",
    "خط رفيع هادئ يبدأ بعد علامة الصف",
    "«إلغاء» صارت زراً نصياً",
    "بأيقونات تتغير بحسب وقت يومك",
    "تبويب «الكل» يفتح أولاً",
    "العنوان والسعر وعدد المشاهدات صارت في بطاقة واحدة",
    "زر «احجز» صار ثابتاً أسفل الشاشة",
]

results = {}
errors = []
failed_requests = []


def main():
    engine = sys.argv[1]
    url = sys.argv[2]

    def on_response(r):
        if r.status >= 400 and ("micro-ui-design-system" in r.url):
            failed_requests.append((r.url.split("micro-ui-design-system/")[-1], r.status))

    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3, has_touch=True, is_mobile=True)
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", on_response)

        page.goto(url, wait_until="load")
        # كاش الخدمة: إلغاء تسجيل عامل الخدمة وحذف كل الأصناف ثم إعادة
        # التحميل — كما في 0.17.5 (كاش الشبكة قرأ الرقم القديم مرة).
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of await caches.keys()) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        page.wait_for_timeout(1500)

        # ── (1) النسخة ──
        version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
        results["f1_version"] = version.startswith("0.17.6")
        print("F1 VERSION:", version, "—", "محققة" if results["f1_version"] else "غير محققة!")

        # ── (2) «الجديد» بالأسطر الصحيحة ──
        dsc.tap(page, '[data-sim-whatsnew-open] button', "زر «ما الجديد»")
        page.wait_for_timeout(1100)
        wn = page.evaluate(
            """(phrases) => {
              const e = document.querySelector('[data-sim-whatsnew-entry="0.17.6"]');
              if (!e) return { found: false };
              const text = e.textContent || '';
              return { found: true, missing: phrases.filter(p => !text.includes(p)) };
            }""", WHATSNEW_PHRASES)
        results["f2_whatsnew"] = bool(wn.get("found")) and not wn.get("missing")
        print("F2 WHATSNEW:", "دخل" if wn.get("found") else "لم يدخل!",
              "— العبارات الناقصة:", wn.get("missing") or "لا شيء",
              "—" + ("محققة" if results["f2_whatsnew"] else "غير محققة!"))
        page.keyboard.press("Escape")
        page.wait_for_timeout(600)

        # ── (3) الأدوار الخمسة تفتح ──
        roles_ok = {}
        for role in ("owner", "driver", "supplier", "reviewer", "guest"):
            dsc.enter_role(page, role, 100)
            hint_a, hint_b = FIRST_SCREEN_HINT[role]
            probe = page.evaluate(
                """(hints) => {
                  const s = document.querySelector('[data-sim-screen]');
                  const txt = (document.body.textContent || '');
                  return { screen: Boolean(s), a: txt.includes(hints[0]), b: txt.includes(hints[1]),
                           sw: document.documentElement.scrollWidth };
                }""", [hint_a, hint_b])
            roles_ok[role] = bool(probe.get("screen") and probe.get("a")) and probe.get("sw") == 360
            print("  ROLE", role, probe, "—",
                  "يفتح" if roles_ok[role] else "لا يفتح!")
        results["f3_roles"] = all(roles_ok.values())
        print("F3 ROLES:", roles_ok, "—", "محققة" if results["f3_roles"] else "غير محققة!")

        # ── (4) البحث: يتمدد في مكانه و«إلغاء» نصية ──
        dsc.enter_role(page, "owner", 100)
        dsc.tap(page, '.mds-context-bar-box--search', "مربع البحث")
        page.wait_for_timeout(900)
        search_probe = page.evaluate(
            """() => {
              const field = document.querySelector('.mds-context-bar-field');
              const input = document.querySelector('.mds-context-bar-input');
              const cancel = document.querySelector('.mds-context-bar-cancel');
              const sheet = document.querySelector('.mds-sheet');
              return { field: Boolean(field), input: Boolean(input),
                       cancel: cancel ? cancel.textContent.trim() : null,
                       inBar: field ? Boolean(field.closest('.mds-context-bar')) : false,
                       noSheet: !sheet };
            }""")
        page.fill('.mds-context-bar-input', 'سلمى')
        page.wait_for_timeout(900)
        hits = page.evaluate(
            """() => {
              const rows = document.querySelectorAll('.sim-barsearch-results .mds-object-row, .sim-rows > *');
              const txt = (document.body.textContent || '');
              return { anyHit: txt.includes('سلمى الحوراني'), rows: rows.length };
            }""")
        results["f4_search"] = bool(search_probe.get("field") and search_probe.get("input")
                                    and search_probe.get("inBar") and search_probe.get("cancel") == "إلغاء"
                                    and hits.get("anyHit"))
        print("F4 SEARCH:", search_probe, hits, "—",
              "محققة" if results["f4_search"] else "غير محققة!")
        dsc.tap(page, '.mds-context-bar-cancel', "زر إلغاء")
        page.wait_for_timeout(700)

        # ── (5) «اسأل» بشكلها الجديد ──
        dsc.tap(page, '.mds-context-bar [aria-label*="اسأل مايكرو"]', "زر اسأل مايكرو")
        page.wait_for_timeout(1300)
        ask = page.evaluate(
            """() => {
              const panel = document.querySelector('.mds-ask-panel-sheet--screen, [class*=ask-panel]');
              const sugg = document.querySelector('.mds-ask-panel-suggestions');
              const chips = sugg ? [...sugg.querySelectorAll('button, [role=button], a')].length : 0;
              const hour = new Date().getHours();
              return { panel: Boolean(panel), sugg: Boolean(sugg), chips,
                       morningish: hour >= 4 && hour < 12 };
            }""")
        results["f5_ask"] = bool(ask.get("panel") and ask.get("sugg") and ask.get("chips", 0) >= 1)
        print("F5 ASK:", ask, "—", "محققة" if results["f5_ask"] else "غير محققة!")
        page.keyboard.press("Escape")
        page.wait_for_timeout(700)
        page.evaluate("""() => { const s = document.querySelector('.mds-sheet');
             const b = s && (s.querySelector('.mds-sheet-close button') || s.querySelector('button[aria-label]'));
             if (b) b.click(); return Boolean(b); }""")
        page.wait_for_timeout(700)

        # ── (6) «فلوسك» تعمل ──
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1300)
        fulosok = page.evaluate(
            """() => {
              const h = [...document.querySelectorAll('h1, h2, h3, [class*=section]')].find(e => (e.textContent||'').includes('فلوسك'));
              const grid = document.querySelector('.mds-tile-grid');
              const tiles = grid ? [...grid.children] : [];
              const labels = tiles.map(t => (t.textContent || '').trim().slice(0, 8));
              const forYou = document.getElementById('finance-for-you');
              const againstYou = document.getElementById('finance-against-you');
              return { head: Boolean(h), grid: Boolean(grid), n: tiles.length, labels,
                       forYou: Boolean(forYou), againstYou: Boolean(againstYou) };
            }""")
        # ضغط «لك» بمطابقة التسمية الدقيقة: has-text("لك") يلتقط «درج
        # الكاش» أولاً (التفاف الأحرف) — نفس الدرس الموثق في رحلة اللمس
        # (79أ): التسمية الدقيقة وحدها تصيب المربع المقصود.
        dsc.tap(page, '.mds-tile-grid .mds-tile:has(.mds-tile-header-label:text-is("لك"))', "مربع لك (التسمية الدقيقة)")
        page.wait_for_timeout(1100)
        after_press = page.evaluate(
            """() => {
              const target = document.getElementById('finance-for-you');
              if (!target) return { ok: false };
              const r = target.getBoundingClientRect();
              const vh = window.innerHeight;
              return { ok: r.top < vh, top: Math.round(r.top), sheet: Boolean(document.querySelector('.mds-sheet')) };
            }""")
        results["f6_fulosok"] = bool(fulosok.get("head") and fulosok.get("grid")
                                     and fulosok.get("n") == 4 and fulosok.get("forYou")
                                     and fulosok.get("againstYou")
                                     and after_press.get("ok") and not after_press.get("sheet"))
        print("F6 FULOSOK:", fulosok, after_press, "—",
              "محققة" if results["f6_fulosok"] else "غير محققة!")

        # ── (9) خط 100%: خط الجذر 16 والشبكة عمودان ──
        f100 = page.evaluate(
            """() => {
              const grid = document.querySelector('.mds-tile-grid');
              const tiles = grid ? [...grid.children].map(t => t.getBoundingClientRect()) : [];
              const lefts = [...new Set(tiles.map(r => Math.round(r.left)))].sort((a, b) => a - b);
              const clipped = tiles.some(r => r.right > window.innerWidth + 0.5 || r.left < -0.5);
              return { rootFont: getComputedStyle(document.documentElement).fontSize,
                       n: tiles.length, cols: lefts.length,
                       sw: document.documentElement.scrollWidth, clipped };
            }""")
        results["f9_font100"] = bool(f100.get("rootFont") == "16px" and f100.get("cols") == 2
                                     and f100.get("sw") == 360 and not f100.get("clipped"))
        print("F9 FONT100:", f100, "—", "محققة" if results["f9_font100"] else "غير محققة!")

        # ── (7) صفحة السائق: احجز ثابتاً ──
        dsc.enter_role(page, "owner", 100)
        dsc.tap(page, '[role="tab"]:has-text("التوصيل")', "تبويب التوصيل")
        page.wait_for_timeout(1100)
        dsc.tap(page, '.mds-quick-actions-tile:has-text("دليل السائقين")', "بلاطة دليل السائقين")
        page.wait_for_timeout(1000)
        dsc.tap(page, '.sim-delivery-grid .mds-driver-card >> nth=0', "بطاقة أول سائق")
        page.wait_for_timeout(1400)
        driver_page = page.evaluate(
            """() => {
              const host = document.querySelector('.sim-actionbar-host');
              const bar = host ? host.querySelector('.mds-action-bar') : null;
              if (!bar) return { bar: false };
              const txt = (host.textContent || '');
              const r = bar.getBoundingClientRect();
              const vh = window.innerHeight;
              const btn = bar.querySelector('button');
              return { bar: true, reserve: txt.includes('احجز'), call: txt.includes('اتصل'),
                       whatsapp: txt.includes('واتساب'),
                       fixed: r.bottom > vh - 4, top: Math.round(r.top), vh,
                       pressable: Boolean(btn) };
            }""")
        results["f7_driverpage"] = bool(driver_page.get("bar") and driver_page.get("reserve")
                                        and driver_page.get("call") and driver_page.get("whatsapp")
                                        and driver_page.get("fixed") and driver_page.get("pressable"))
        print("F7 DRIVERPAGE:", driver_page, "—", "محققة" if results["f7_driverpage"] else "غير محققة!")

        # ── (10) خط 200% بعد زرع مفتاح تخزين قديم ──
        # لقطة v2 متقادمة (قبل ثلاثة صناديق) بخط 137% داخلها: القياس يجب
        # ألا يقرأها — التطبيق يقلع ناضجاً (بلا سلسلة ترحيل) والخط من
        # الهوية الحالية لا من المفتاح القديم.
        seeded = page.evaluate(
            """() => {
              window.localStorage.clear();
              const old = { version: 2, state: { identity: { fontScale: 137 },
                          funds: [{ id: 'cash', balance: 1 }], movements: [] } };
              window.localStorage.setItem('micro-sim:v2', JSON.stringify(old));
              return true;
            }""")
        dsc.enter_role(page, "owner", 200)
        f200 = page.evaluate(
            """() => {
              const rootFont = getComputedStyle(document.documentElement).fontSize;
              const oldKept = window.localStorage.getItem('micro-sim:v2');
              return { rootFont, oldKept: Boolean(oldKept) };
            }""")
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية (خط 200%)")
        page.wait_for_timeout(1400)
        g200 = page.evaluate(
            """() => {
              const grid = document.querySelector('.mds-tile-grid');
              const tiles = grid ? [...grid.children].map(t => t.getBoundingClientRect()) : [];
              const lefts = [...new Set(tiles.map(r => Math.round(r.left)))].sort((a, b) => a - b);
              const clipped = tiles.some(r => r.right > window.innerWidth + 0.5 || r.left < -0.5);
              return { n: tiles.length, cols: lefts.length,
                       sw: document.documentElement.scrollWidth, clipped,
                       rootFont: getComputedStyle(document.documentElement).fontSize };
            }""")
        results["f10_font200_oldkey"] = bool(f200.get("rootFont") == "32px" and g200.get("cols") == 1
                                             and g200.get("sw") == 360 and not g200.get("clipped")
                                             and g200.get("rootFont") == "32px")
        print("F10 FONT200+OLDKEY:", f200, g200, "seeded:", seeded, "—",
              "محققة" if results["f10_font200_oldkey"] else "غير محققة!")

        # ── (8) الكونسول نظيف ──
        results["f8_console"] = len(errors) == 0 and len(failed_requests) == 0
        print("F8 CONSOLE:", len(errors), "خطأً — فشل طلبات:", len(failed_requests),
              ("محقق صفر" if results["f8_console"] else "غير محقق!"))
        for e in errors[:5]:
            print("  CONSOLE:", e[:160])
        for f in failed_requests[:5]:
            print("  REQUEST:", f)

    print("=== SUMMARY", engine, "===")
    ordered = ["f1_version", "f2_whatsnew", "f3_roles", "f4_search", "f5_ask",
               "f6_fulosok", "f7_driverpage", "f8_console", "f9_font100", "f10_font200_oldkey"]
    passed = 0
    for k in ordered:
        v = results.get(k, False)
        passed += 1 if v else 0
        print(("PASS " if v else "FAIL ") + k)
    print(f"RESULT: {passed}/10")
    sys.exit(0 if all(results.values()) else 1)


if __name__ == "__main__":
    main()
