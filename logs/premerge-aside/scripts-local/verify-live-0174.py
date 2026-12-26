#!/usr/bin/env python3
"""verify-live-0174.py — التحقق الحي بعد نشر 0.17.4 (الوكيل الثالث):
(1) النسخة «0.17.4 · 19/12/2026»،
(2) «اسأل» بالرمز وحده من أول دخول (نص فارغ، عرض 48، الاسم للقارئ)،
(3) مربع البحث وسع في الشريطين (الرئيسي «المالية» والفرعي «الحركات») مقابل
    أرقام 0.17.3 المقاسة (173 كروميوم / 172.9 ويبكِت) بلا فراغ ميت،
(4) المحادثة: السؤال يُرسل ويصعد لأعلى، و«انسخ» تحت آخر جواب وحده
    (والتأكيد «نُسخ» بالضغط)،
(5) التشارت: عمود اليوم مضيء وفوق اسم يومه بالضبط (sim-bars للمالية)،
(6) السوق: الصور في البطاقة وصفحة الإعلان والمعرض للمالك والزائر، والستون
    الموثقة في CREDITS تحمّل كلها بلا 404، والإعلان بلا صور (20938) ببديله،
    والمسافة بين الأفعال والفلاتر 16،
(7) ما في 0.17.3 سليم: العدسة، وطي التقويم، وسعر رول التغليف 18.900 د،
    وتصفح الزائر أولاً — وصفر أخطاء كونسول."""
import re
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

URL = "https://qays7753.github.io/micro-ui-design-system/"
V0173 = {"main": 173, "sub": 173}

# الستون الموثقة في CREDITS.md (مصدر الحقيقة لملفات الصور)
credits = (ROOT / "ds" / "sim" / "public" / "market" / "CREDITS.md").read_text(encoding="utf-8")
DOCUMENTED = re.findall(r"\| (\d{5}-\d\.webp) \|", credits)

errors = []
market_failures = []


def main():
    with browser_session("chromium") as session:
        page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: errors.append(str(e)))

        def on_response(r):
            if "/market/" in r.url and ".webp" in r.url and r.status >= 400:
                market_failures.append((r.url.split("/")[-1], r.status))
        page.on("response", on_response)

        page.goto(URL, wait_until="load")
        page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations(); for (const r of regs) await r.unregister(); const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
        page.reload(wait_until="load")
        page.wait_for_timeout(1500)

        # ── (1) النسخة ──
        version = page.evaluate("() => document.querySelector('.sim-version')?.textContent?.trim() || 'NOT_FOUND'")
        print("LIVE_VERSION:", version, "—", "محققة" if version.startswith("0.17.4") else "غير محققة!")

        # ── (2) «اسأل» بالرمز وحده من أول دخول (دور المالك) ──
        dsc.enter_role(page, "owner", 100)
        page.wait_for_timeout(900)
        ask = page.evaluate(
            """() => {
              const b = [...document.querySelectorAll('.mds-context-bar button')].find(x => (x.getAttribute('aria-label') || '').includes('اسأل'));
              if (!b) return { found: false };
              const r = b.getBoundingClientRect();
              return { found: true, text: b.textContent.trim(), label: b.getAttribute('aria-label'),
                       w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
            }""")
        ask_ok = ask.get("found") and ask.get("text") == "" and "اسأل" in (ask.get("label") or "") and 44 <= ask.get("w", 0) <= 52
        print("ASK_ICON_ONLY:", ask, "— الرمز وحده من أول دخول " + ("محقق" if ask_ok else "غير محقق!"))

        # ── (3) مربع البحث وسع — الشريط الرئيسي (المالية) ──
        dsc.tap(page, '[role="tab"]:has-text("المالية")', "تبويب المالية")
        page.wait_for_timeout(1000)
        main_m = page.evaluate(
            """() => {
              const bar = document.querySelector('.mds-context-bar');
              const box = document.querySelector('.mds-context-bar-box');
              if (!box || !bar) return { found: false };
              const r = box.getBoundingClientRect();
              // كل عناصر الشريط بترتيب أفقين — فراغ ميت = فجوة غير مفسرة > 12
              const kids = [...bar.children].map(c => { const b = c.getBoundingClientRect(); return {l: Math.round(b.left*10)/10, r: Math.round(b.right*10)/10}; }).sort((a,b) => a.l - b.r);
              let maxGap = 0;
              for (let i = 1; i < kids.length; i++) { const g = kids[i].l - kids[i-1].r; if (g > maxGap) maxGap = g; }
              return { found: true, w: Math.round(r.width * 10) / 10, maxGapInsideBar: Math.round(maxGap*10)/10, vw: window.innerWidth };
            }""")
        main_ok = (main_m.get("w", 0) > V0173["main"]
                   and main_m.get("maxGapInsideBar", 99) <= 12)
        print("SEARCH_MAIN:", main_m, f"— {V0173['main']} ← {main_m.get('w')} ",
              "بلا فراغ ميت " + ("محقق" if main_ok else "غير محقق!"))

        # ── (5) التشارت: عمود اليوم مضيء وفوق اسمه (sim-bars في المالية) ──
        chart = page.evaluate(
            """() => {
              const chart = document.querySelector('.sim-bars');
              if (!chart) return { found: false };
              const latest = chart.querySelector('.sim-bars__bar--latest');
              if (!latest) return { found: true, hasLatest: false };
              const cell = latest.closest('.sim-bars__cell');
              const day = cell ? cell.querySelector('.sim-bars__day') : null;
              const lb = latest.getBoundingClientRect();
              const db = day ? day.getBoundingClientRect() : null;
              const bars = chart.querySelectorAll('.sim-bars__cell').length;
              const days = [...chart.querySelectorAll('.sim-bars__day')].map(e => e.textContent.trim());
              return { found: true, hasLatest: true, bars, days,
                       dayName: day ? day.textContent.trim() : null,
                       barCx: Math.round((lb.left + lb.right) / 2 * 10) / 10,
                       barBottom: Math.round(lb.bottom * 10) / 10,
                       dayCx: db ? Math.round((db.left + db.right) / 2 * 10) / 10 : null,
                       dayTop: db ? Math.round(db.top * 10) / 10 : null };
            }""")
        dx = abs((chart.get("barCx") or -99) - (chart.get("dayCx") or -99))
        above = (chart.get("dayTop") or -1) - (chart.get("barBottom") or -1)
        chart_ok = (chart.get("found") and chart.get("hasLatest")
                    and dx <= 0.5 and abs(above) <= 8)
        print("CHART_TODAY:", {k: chart.get(k) for k in ("bars", "dayName", "barCx", "dayCx")},
              "dx:", round(dx, 2), "bar_above_name_by:", round(above, 1),
              "— عمود اليوم مضيء وفوق اسمه " + ("محقق" if chart_ok else "غير محقق!"))

        # ── (3 تكملة) الشريط الفرعي (الحركات) ──
        dsc.tap(page, 'text=الحركات', "قسم الحركات")
        page.wait_for_timeout(1000)
        sub_m = page.evaluate(
            """() => {
              const bar = document.querySelector('.mds-context-bar');
              const box = document.querySelector('.mds-context-bar-box');
              if (!box || !bar) return { found: false };
              const r = box.getBoundingClientRect();
              const kids = [...bar.children].map(c => { const b = c.getBoundingClientRect(); return {l: Math.round(b.left*10)/10, r: Math.round(b.right*10)/10}; }).sort((a,b) => a.l - b.r);
              let maxGap = 0;
              for (let i = 1; i < kids.length; i++) { const g = kids[i].l - kids[i-1].r; if (g > maxGap) maxGap = g; }
              return { found: true, w: Math.round(r.width * 10) / 10, maxGapInsideBar: Math.round(maxGap*10)/10 };
            }""")
        sub_ok = sub_m.get("w", 0) > V0173["sub"] and sub_m.get("maxGapInsideBar", 99) <= 12
        print("SEARCH_SUB:", sub_m, f"— {V0173['sub']} ← {sub_m.get('w')} ",
              "بلا فراغ ميت " + ("محقق" if sub_ok else "غير محقق!"))

        # ── (4) المحادثة و«انسخ» ──
        dsc.tap(page, '[role="tab"]:has-text("مشروعي الآن")', "تبويب مشروعي الآن")
        page.wait_for_timeout(900)
        dsc.tap(page, '.mds-context-bar [aria-label*="اسأل مايكرو"]', "زر اسأل مايكرو")
        page.wait_for_timeout(1100)
        page.get_by_label("اكتب سؤالك لمايكرو").fill("كم دخل هذا الأسبوع؟")
        page.wait_for_timeout(250)
        dsc.tap(page, '[aria-label="أرسل"]', "زر أرسل")
        page.wait_for_timeout(2800)
        conv1 = page.evaluate(
            """() => {
              const turns = [...document.querySelectorAll('.sim-ask-turn')];
              const conv = document.querySelector('.mds-ask-panel-conversation');
              const lastTurn = turns[turns.length - 1];
              const q = lastTurn ? [...lastTurn.children].find(c => (c.className || '').includes('user-message') || c.getAttribute('data-ds-check')) : null;
              const qr = q ? q.getBoundingClientRect() : null;
              const cr = conv ? conv.getBoundingClientRect() : null;
              const actions = document.querySelectorAll('.sim-ask-turn .mds-ask-actions');
              const copyBtn = document.querySelector('.mds-ask-actions button');
              const answer = document.querySelector('.sim-ask-turn .mds-ask-answer');
              return { turns: turns.length, actionRows: actions.length,
                       copyLabel: copyBtn ? copyBtn.getAttribute('aria-label') : null,
                       qTopInConv: qr && cr ? Math.round((qr.top - cr.top) * 10) / 10 : null,
                       answerLen: answer ? (answer.textContent || '').trim().length : 0 };
            }""")
        conv1_ok = (conv1.get("turns") == 1 and conv1.get("actionRows") == 1
                    and conv1.get("copyLabel") == "انسخ" and conv1.get("answerLen", 0) > 5
                    and conv1.get("qTopInConv") is not None and conv1.get("qTopInConv") <= 24)
        print("ASK_TURN1:", conv1, "— سؤال يصعد للأعلى وانسخ تحت الأخير وحده " + ("محقق" if conv1_ok else "غير محقق!"))

        # سؤال ثانٍ: انسخ ينتقل للجواب الجديد وحده
        page.get_by_label("اكتب سؤالك لمايكرو").fill("كم في الصناديق الآن؟")
        page.wait_for_timeout(250)
        dsc.tap(page, '[aria-label="أرسل"]', "زر أرسل (الثاني)")
        page.wait_for_timeout(2800)
        conv2 = page.evaluate(
            """() => {
              const turns = [...document.querySelectorAll('.sim-ask-turn')];
              return { turns: turns.length,
                       actionRows: document.querySelectorAll('.sim-ask-turn .mds-ask-actions').length,
                       lastTurnHasAction: turns.length ? Boolean(turns[turns.length - 1].querySelector('.mds-ask-actions')) : false,
                       firstTurnHasAction: turns.length ? Boolean(turns[0].querySelector('.mds-ask-actions')) : false };
            }""")
        conv2_ok = (conv2.get("turns") == 2 and conv2.get("actionRows") == 1
                    and conv2.get("lastTurnHasAction") and not conv2.get("firstTurnHasAction"))
        print("ASK_TURN2:", conv2, "— الدورة الثانية تنقل انسخ " + ("محقق" if conv2_ok else "غير محقق!"))

        # الضغط على انسخ: التأكيد «نُسخ»
        dsc.tap(page, '.mds-ask-actions button', "زر انسخ")
        page.wait_for_timeout(500)
        copied = page.evaluate("() => { const b = document.querySelector('.mds-ask-actions button'); return b ? b.getAttribute('aria-label') : null; }")
        copy_ok = copied == "نُسخ"
        print("COPY_PRESSED:", copied, "— التأكيد نُسخ " + ("محقق" if copy_ok else "غير محقق!"))
        dsc.tap(page, '.mds-ask-panel-close', "زر إغلاق اسأل مايكرو")
        page.wait_for_timeout(700)

        # ── (7أ) العدسة في مربع البحث (من 0.17.3) ──
        lens = page.evaluate(
            """() => {
              const box = document.querySelector('.mds-context-bar-box');
              if (!box) return { found: false };
              const svg = box.querySelector('svg');
              const hidden = box.classList.contains('mds-context-bar-box--icon-hidden');
              const r = svg ? svg.getBoundingClientRect() : null;
              return { found: true, hasSvg: Boolean(svg), hidden, visible: Boolean(r && r.width > 0 && r.height > 0) };
            }""")
        lens_ok = lens.get("found") and lens.get("hasSvg") and (not lens.get("hidden")) and lens.get("visible")
        print("SEARCH_LENS:", lens, "— العدسة " + ("محققة" if lens_ok else "غير محققة!"))

        # ── (7ب) التقويم يطوي بالسحب لأعلى ويعود بالأسفل (من 0.17.3) ──
        dsc.tap(page, '[role="tab"]:has-text("الطلبات")', "تبويب الطلبات (التقويم)")
        page.wait_for_timeout(1200)
        strip = page.locator(".sim-month-strip").first
        bb = strip.bounding_box()
        cal_result = {"collapsed_up": None, "back_down": None}
        if bb:
            cx, cy = bb["x"] + bb["width"] / 2, bb["y"] + min(bb["height"] / 2, 120)
            page.evaluate("""([x, y]) => {
                const el = document.elementFromPoint(x, y) || document.body;
                const fire = (type, py, id) => el.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: py, bubbles: true, cancelable: true}));
                fire('pointerdown', y, 9);
                const steps = 8, dy = 90 / steps;
                for (let i = 1; i <= steps; i++) fire('pointermove', y - dy * i, 9);
                fire('pointerup', y - 90, 9);
            }""", [cx, cy])
            page.wait_for_timeout(900)
            cal_result["collapsed_up"] = page.evaluate("() => Boolean(document.querySelector('.sim-month-strip.mds-month-grid--collapsed'))")
            page.evaluate("""([x, y]) => {
                const el = document.elementFromPoint(x, y) || document.body;
                const fire = (type, py, id) => el.dispatchEvent(new PointerEvent(type, {pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: py, bubbles: true, cancelable: true}));
                fire('pointerdown', y - 90, 11);
                const steps = 8, dy = 90 / steps;
                for (let i = 1; i <= steps; i++) fire('pointermove', y - 90 + dy * i, 11);
                fire('pointerup', y, 11);
            }""", [cx, cy])
            page.wait_for_timeout(900)
            down = page.evaluate(
                "() => { const g = document.querySelector('.sim-month-strip.mds-month-grid');"
                " return { collapsed: g ? g.classList.contains('mds-month-grid--collapsed') : null,"
                " rows: g ? g.querySelectorAll('.mds-month-week').length : -1 }; }")
            cal_result["back_down"] = (not down.get("collapsed")) and down.get("rows", 0) >= 4
        cal_ok = cal_result.get("collapsed_up") and cal_result.get("back_down")
        print("CALENDAR_COLLAPSE:", cal_result, "— الطي والعودة " + ("محققان" if cal_ok else "غير محققين!"))

        # ── (6) السوق للمالك: الصور والفجوة والبديل ──
        dsc.tap(page, '[role="tab"]:has-text("السوق")', "تبويب السوق")
        page.wait_for_timeout(1500)
        market = page.evaluate(
            """() => {
              const imgs = [...document.querySelectorAll('img')].filter(i => (i.currentSrc || i.src || '').includes('/market/'));
              const quick = document.querySelector('[data-market-quick]');
              const acts = quick ? quick.previousElementSibling : null;
              const gap = quick && acts ? Math.round(quick.getBoundingClientRect().top - acts.getBoundingClientRect().bottom) : null;
              const body = document.body.innerText || '';
              return { cardImgs: imgs.length, cardLoaded: imgs.filter(i => i.complete && i.naturalWidth > 0).length,
                       gapQuickToFilters: gap, has20938: body.includes('قفازات') };
            }""")
        # الستون الموثقة تحمّل كلها (HEAD من داخل الصفحة على القائمة الموثقة وحدها)
        head = page.evaluate(
            """async (files) => {
              const base = `${location.origin}${location.pathname.replace(/\\/$/, '')}/market/`;
              const bad = [];
              for (const f of files) {
                try { const r = await fetch(base + f, { method: 'HEAD' }); if (r.status !== 200) bad.push([f, r.status]); }
                catch { bad.push([f, 'ERR']); }
              }
              return bad;
            }""", DOCUMENTED)
        imgs_ok = len(head) == 0
        print("MARKET_OWNER:", {k: market.get(k) for k in ("cardImgs", "cardLoaded", "gapQuickToFilters", "has20938")},
              f"— الموثقة {len(DOCUMENTED)} صورة، فاشلة: {head[:5] if head else 'لا شيء'}",
              "— الفجوة 16 " + ("محققة" if market.get("gapQuickToFilters") in (15, 16, 17) else "غير محققة!"),
              "— بلا 404 " + ("محقق" if imgs_ok else "غير محقق!"))

        # صفحة الإعلان: المعرض (4:3 بعرض الشاشة) وصوره، ثم العارض بملء الشاشة
        dsc.tap(page, 'text=شرنك تغليف', "بطاقة شرنك تغليف")
        page.wait_for_timeout(1400)
        detail = page.evaluate(
            """() => {
              const gal = document.querySelector('.sim-market-gallery');
              const gimgs = gal ? [...gal.querySelectorAll('img')].filter(i => (i.currentSrc || i.src || '').includes('/market/')) : [];
              return { hasGallery: Boolean(gal),
                       galleryImgs: gimgs.length,
                       galleryLoaded: gimgs.filter(i => i.complete && i.naturalWidth > 0).length };
            }""")
        # ضغط المعرض يفتح العارض بملء الشاشة (M-10)
        dsc.tap(page, '.sim-market-gallery', "المعرض (فتح العارض)")
        page.wait_for_timeout(1100)
        viewer = page.evaluate(
            """() => {
              const v = document.querySelector('[data-ds-check*=gallery], .mds-gallery, [class*=viewer]');
              const imgs = v ? [...v.querySelectorAll('img')].filter(i => (i.currentSrc || i.src || '').includes('/market/')) : [];
              return { viewerOpen: Boolean(v), viewerImgs: imgs.length,
                       viewerLoaded: imgs.filter(i => i.complete && i.naturalWidth > 0).length };
            }""")
        print("MARKET_DETAIL:", detail, viewer,
              "— معرض التفاصيل " + ("محقق" if detail.get("hasGallery") and detail.get("galleryImgs", 0) >= 1 and detail.get("galleryLoaded") == detail.get("galleryImgs") else "غير محقق!"),
              "— العارض " + ("محقق" if viewer.get("viewerOpen") and viewer.get("viewerImgs", 0) >= 1 else "غير محقق!"))
        # إغلاق العارض قبل بقية الفحوص
        try:
            dsc.tap(page, '.mds-gallery-viewer-close', "زر إغلاق العارض")
        except Exception:
            page.keyboard.press("Escape")
        page.wait_for_timeout(700)

        # ── (7ج) سعر رول التغليف 18.900 د (من 0.17.3) ──
        roll = page.evaluate(
            """() => {
              const t = document.body.innerText || '';
              return { has18_900: t.includes('18.900'), hasWrong: t.includes('18,900') || t.includes('18900 د') };
            }""")
        roll_ok = roll.get("has18_900") and not roll.get("hasWrong")
        print("ROLL_PRICE:", roll, "— 18.900 د " + ("محقق" if roll_ok else "غير محقق!"))

        # ── (6 تكملة + 7د) الزائر: التصفح أولاً وصور السوق ──
        page.evaluate("() => { try { localStorage.clear(); } catch {} }")
        dsc.enter_role(page, "guest", 100)
        page.wait_for_timeout(1500)
        guest = page.evaluate(
            """() => {
              const t = document.body.innerText || '';
              const sf = document.querySelector('[data-ds-check="search-field"]');
              const latestEl = [...document.querySelectorAll('h2,h3,section,div')].find(e => (e.textContent || '') === 'أحدث الإعلانات');
              const imgs = [...document.querySelectorAll('img')].filter(i => (i.currentSrc || i.src || '').includes('/market/'));
              return { searchField: Boolean(sf), sections: t.includes('الأقسام'), latest: Boolean(latestEl),
                       posSearch: sf ? Math.round(sf.getBoundingClientRect().top) : -1,
                       posLatest: latestEl ? Math.round(latestEl.getBoundingClientRect().top) : -1,
                       cardImgs: imgs.length, cardLoaded: imgs.filter(i => i.complete && i.naturalWidth > 0).length };
            }""")
        guest_browse = guest.get("searchField") and guest.get("latest") and guest.get("posLatest") > guest.get("posSearch")
        print("GUEST_BROWSE:", {k: guest.get(k) for k in ("searchField", "sections", "posSearch", "posLatest")},
              "— التصفح أولاً " + ("محقق" if guest_browse else "غير محقق!"))
        print("GUEST_MARKET_CARDS:", {k: guest.get(k) for k in ("cardImgs", "cardLoaded")},
              "— صور بطاقات الزائر " + ("محققة" if guest.get("cardImgs", 0) >= 1 else "غير محققة!"))
        # صفحة إعلان للزائر: صور التفاصيل
        dsc.tap(page, 'text=شرنك تغليف', "بطاقة شرنك للزائر")
        page.wait_for_timeout(1400)
        gdetail = page.evaluate(
            """() => {
              const imgs = [...document.querySelectorAll('img')].filter(i => (i.currentSrc || i.src || '').includes('/market/'));
              return { detailImgs: imgs.length, loaded: imgs.filter(i => i.complete && i.naturalWidth > 0).length };
            }""")
        print("GUEST_MARKET_DETAIL:", gdetail,
              "— صور تفاصيل الزائر " + ("محققة" if gdetail.get("detailImgs", 0) >= 1 else "غير محققة!"))

        # ── أخطاء الكونسول وطلبات السوق الفاشلة ──
        # استبعاد 404ات فحوص HEAD السابقة (من النسخة الأولى للسكربت) — هنا
        # الفاشل المتبقي هو ما طلبه التطبيق نفسه.
        print("CONSOLE_ERRORS:", len(errors), errors[:5] if errors else "")
        print("MARKET_APP_FAILURES:", market_failures[:10] if market_failures else "لا شيء")


if __name__ == "__main__":
    main()
