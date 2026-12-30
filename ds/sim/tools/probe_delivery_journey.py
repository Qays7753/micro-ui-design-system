#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_delivery_journey — جولة بلمس حقيقي على 360×740 (جولة المكوّنات، البند 5):
حجز من المالك → قبول السائق → التسليم → استلام الفلوس.

كل خطوة لمسة بإحداثيات (hasTouch/isMobile) على بناء ds/sim/dist الحقيقي، وكل
توقع مسجّل بدليل نصي من الشاشة. لا يخفي عطلاً: الخطوة الفاشلة تُسجّل
«معطوباً» ويُطبع سياقها (الشاشة والأوراق).

الاستعمال (من جذر المستودع، بعد بناء المحاكي):
  uv run python ds/sim/tools/probe_delivery_journey.py --out reports/delivery-journey/journey.json
"""
import argparse
import importlib.util
import json
import os
import shutil
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))
spec = importlib.util.spec_from_file_location("touch_audit", HERE / "touch_audit.py")
ta = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ta)

VIEW = {"width": 360, "height": 740}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--engine", default="chromium", choices=["chromium", "webkit"])
    ap.add_argument("--out", default=str(ROOT / "reports" / "delivery-journey" / "journey.json"))
    ap.add_argument("--shots", default=os.path.join(tempfile.gettempdir(), "ds-journey-shots"))
    args = ap.parse_args()
    Path(args.shots).mkdir(parents=True, exist_ok=True)

    from common import LocalServer, browser_session
    dist = ROOT / "ds" / "sim" / "dist"
    serve_root = Path(tempfile.mkdtemp(prefix="journey-"))
    os.symlink(dist.resolve(), serve_root / "micro-ui-design-system")
    server = LocalServer(serve_root)
    base = server.start()
    url = base + "/micro-ui-design-system/"
    results = []
    try:
        with browser_session(args.engine) as session:
            page = session.page(viewport=VIEW, has_touch=True, is_mobile=True, device_scale_factor=2)
            page.goto(url, wait_until="load")
            page.evaluate("async () => { try { const regs = await navigator.serviceWorker.getRegistrations();"
                          " for (const r of regs) await r.unregister();"
                          " const keys = await caches.keys(); for (const k of keys) await caches.delete(k); } catch {} }")
            a = ta.Audit(page, args.engine)

            def step(section, name, ok, detail):
                a.record(section, name, detail, ok)
                results.append({"section": section, "step": name, "ok": bool(ok), "detail": detail,
                                "body": a.body(), "screen": page.evaluate("() => document.querySelector('[data-sim-screen]')?.getAttribute('data-sim-screen') ?? null")})

            def shot(name):
                page.screenshot(path=str(Path(args.shots) / f"{name}.png"))

            # ── A. المالك يحجز ─────────────────────────────────────────────
            ta.enter_role(page, "Zman Greens")
            page.wait_for_timeout(4000)
            try:
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate("() => { const b = document.querySelector('.mds-sheet .mds-sheet-close button'); if (b) b.click(); }")
                    page.wait_for_timeout(500)
            except Exception:
                pass
            a.tap('.mds-tab-bar button:has-text("الطلبات")', "تبويب الطلبات")
            page.wait_for_timeout(700)
            if page.evaluate("() => Boolean(document.querySelector('.mds-month-grid'))"):
                a.tap('button[aria-label="اعرض كقائمة"]', "اعرض كقائمة")
                page.wait_for_timeout(500)
            a.tap('.mds-agenda-list .mds-object-row:has-text("طلب 1192")', "طلب رنا 1192")
            page.wait_for_timeout(700)
            s = a.wait_sheet()
            step("A الحجز", "ورقة الطلب 1192 بفعل «احجز توصيلاً»", bool(s) and a.has("احجز توصيلاً"), f"ورقة «{s['label'] if s else '—'}»")
            a.tap('.mds-sheet button:has-text("احجز توصيلاً")', "احجز توصيلاً")
            page.wait_for_timeout(700)
            s = a.wait_sheet()
            step("A الحجز", "O-14 «من يوصّل الطلب؟»", bool(s) and s.get("label") == "من يوصّل الطلب؟", f"ورقة «{s['label'] if s else '—'}»")
            # السائق المفضل عمر الزعبي هو دور السائق في المحاكي — نختاره ليصل الحجز إليه.
            has_omar = page.evaluate("() => [...document.querySelectorAll('.mds-sheet .mds-object-row')].some((r) => (r.textContent || '').includes('عمر الزعبي'))")
            pick = 'عمر الزعبي' if has_omar else 'سائد الحوراني'
            a.tap(f'.mds-object-row:has-text("{pick}")', f"اختيار {pick}")
            page.wait_for_timeout(900)
            step("A الحجز", "O-05 معبأة من الطلب", a.body() == "bookingForm" and a.has("الخطوة 1 من 3"), f"الشاشة {a.body()} · الخطوة 1 ({a.has('الخطوة 1 من 3')})")
            a.fill('input[aria-label="هاتف المستلم"]', "0795550011")
            a.tap('.mds-action-bar button:has-text("التالي")', "التالي → المواعيد")
            page.wait_for_timeout(600)
            step("A الحجز", "الخطوة 2 المواعيد", a.has("الخطوة 2 من 3"), f"الخطوة 2 ({a.has('الخطوة 2 من 3')})")
            a.tap('.mds-filter-chips button:has-text("أي وقت في اليوم")', "فترة أي وقت")
            page.wait_for_timeout(400)
            a.tap('.mds-action-bar button:has-text("التالي")', "التالي → الحمولة والمبلغ")
            page.wait_for_timeout(600)
            step("A الحجز", "الخطوة 3 الحمولة والمبلغ", a.has("الخطوة 3 من 3"), f"الخطوة 3 ({a.has('الخطوة 3 من 3')})")
            # المبلغ عند التسليم: نفعّله ليكون للسائق مبلغ يستلمه (مرحلة الفلوس).
            cod = page.locator('.mds-checkbox:has-text("يستلم السائق مبلغ")')
            if cod.count() >= 1:
                if not page.evaluate("() => { const c = [...document.querySelectorAll('.mds-checkbox')].find((x) => x.textContent.includes('يستلم السائق مبلغ')); return c ? c.className.includes('mds-checkbox--selected') : true; }"):
                    a.tap('.mds-checkbox:has-text("يستلم السائق مبلغ")', "مربع المبلغ عند التسليم")
                    page.wait_for_timeout(500)
                    amt = page.locator('.mds-amount-field input, input[inputmode="decimal"]').first
                    if amt.count() >= 1:
                        a.fill('.mds-amount-field input, input[inputmode="decimal"]', "25")
                        page.wait_for_timeout(300)
            shot("A3-amount")
            # إغلاق لوحة المفاتيح أولاً (الحقل كان مركّزاً بعد كتابة المبلغ).
            page.evaluate("() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }")
            page.wait_for_timeout(400)
            a.tap('.mds-action-bar button:has-text("أرسل الطلب")', "أرسل الطلب → O-07")
            # O-07 «راجع الطلب» ورقة كاملة/شاشة مراجعة: ننتظر عنوانها لا صنفها.
            t0 = time.time()
            review = False
            while time.time() - t0 < 8:
                if a.has("راجع الطلب") and a.has("إلى"):
                    review = True
                    break
                page.wait_for_timeout(200)
            step("A الحجز", "O-07 راجع الطلب", review, f"عنوان «راجع الطلب» ظاهر ({review}) · الشاشة {a.body()} · ورقة: {a.sheet().get('label')}")
            shot("A-o07")
            if review and a.has("أوافق وأتابع"):
                a.tap('button:has-text("أوافق وأتابع")', "أوافق وأتابع (G-02)")
                page.wait_for_timeout(600)
                step("A الحجز", "الموافقة على نص المسؤولية تخفيه", not a.has("أوافق وأتابع"), f"النص اختفى ({not a.has('أوافق وأتابع')})")
            page.locator('button:has-text("أرسل الطلب")').last.tap()
            page.wait_for_timeout(1300)
            page.wait_for_timeout(1300)
            created = a.body() == "bookingDetail" and a.has(f"طلبك لدى {pick}")
            step("A الحجز", "الحجز أُنشئ وفتح تفاصيله (O-10)", created, f"الشاشة {a.body()} · «طلبك لدى {pick}» ({a.has(f'طلبك لدى {pick}')})")
            shot("A-created")
            # رقم الحجز الجديد من عنوان الشاشة («الحجز 209XX») لتعقّبه عند السائق.
            booking_text = page.evaluate("() => document.querySelector('[data-sim-screen]')?.textContent?.slice(0, 1500) ?? ''")
            import re as _re
            mnum = _re.search(r'(\d{5})', booking_text or '')
            new_no = mnum.group(1) if mnum else None
            step("A الحجز", "رقم الحجز الجديد مقروء من O-10", new_no is not None, f"رقم الحجز {new_no}")

            # ── تبديل الدور بلا مسح البيانات: «سجّل الخروج» يرسل role/exit ──
            def sign_out(label):
                # من شاشة فرعية: رجوع إلى تبويب أولاً (الشاشة الفرعية بلا مربع حساب).
                for _ in range(3):
                    if page.evaluate("() => document.querySelectorAll('.mds-tab-bar button').length") >= 3:
                        break
                    back = page.locator('[aria-label*="رجوع"]')
                    if back.count() == 0:
                        break
                    back.first.tap(); page.wait_for_timeout(700)
                a.tap('button[aria-label="القائمة"]', f"زر القائمة ({label})")
                page.wait_for_timeout(800)
                a.tap('.mds-side-panel .mds-object-row:has-text("سجّل الخروج"), .mds-sheet .mds-object-row:has-text("سجّل الخروج")', "سجّل الخروج")
                page.wait_for_timeout(900)
                return page.evaluate("() => Boolean(document.querySelector('[data-sim-role-screen]'))")

            role_screen = sign_out("بعد الحجز")
            step("تبديل الدور", "العودة إلى شاشة الأدوار بلا مسح البيانات", role_screen, f"شاشة الأدوار ({role_screen})")
            if not role_screen:
                page.evaluate("() => window.dispatchEvent(new Event('blur'))")
            a.tap('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")', "دور السائق عمر الزعبي")
            page.wait_for_timeout(4000)
            try:
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate("() => { const b = document.querySelector('.mds-sheet .mds-sheet-close button'); if (b) b.click(); }")
                    page.wait_for_timeout(500)
            except Exception:
                pass

            # ── B. السائق يقبل ─────────────────────────────────────────────
            step("B القبول", "دخل السائق إلى «الطلبات»", a.body() == "driverOrders", f"الشاشة {a.body()}")
            # الحجز الجديد من Zman Greens/رنا: صف يحمل اسم المستلم أو المشروع في قسم الطلبات الجديدة.
            # صف الحجز في قائمة السائق ObjectRow داخل مجموعة المشروع (AgendaList) برقم الحجز.
            row_sel = f'[data-sim-screen] .mds-object-row:has-text("{new_no}")' if new_no else '[data-sim-screen] .mds-object-row:has-text("Zman")'
            page.wait_for_timeout(600)
            rows = page.locator(row_sel)
            step("B القبول", "حجز المالك الجديد ظاهر للسائق في «الطلبات»", rows.count() >= 1, f"{rows.count()} صف يحمل رقم الحجز {new_no}")
            shot("B-driver-orders")
            if rows.count() >= 1:
                rows.first.tap()
                page.wait_for_timeout(900)
                step("B القبول", "فتح الحجز من الصف", a.body() == "driverBooking", f"الشاشة {a.body()} · بطاقة الإجراء ({a.count('.mds-next-action-card')})")
                shot("B-driver-booking")
                agree = page.locator('.mds-next-action-card button:has-text("وافق")')
                card_buttons = page.evaluate("() => [...document.querySelectorAll('.mds-next-action-card button')].map((b) => b.textContent.trim())")
                step("B القبول", "بطاقة الإجراء فيها «وافق»", agree.count() >= 1, f"أزرار البطاقة: {card_buttons}")
                if agree.count() >= 1:
                    agree.first.tap()
                    page.wait_for_timeout(700)
                    s = a.wait_sheet()
                    step("B القبول", "«وافق» يفتح ورقة D-06 «وافق على الطلب»", bool(s) and s.get("label") == "وافق على الطلب", f"ورقة «{s['label'] if s else '—'}»")
                    shot("B-agree-sheet")
                    # ورقة D-06: السائق يحدد سعره (لا سعر متوقع من المالك) ثم «وافق بـ X د».
                    price_in = page.locator('.mds-sheet input[inputmode="decimal"], .mds-amount-field input').first
                    step("B القبول", "ورقة القبول فيها حقل السعر", price_in.count() >= 1, f"حقل السعر ({price_in.count()}) · السعر المبدئي «{price_in.input_value() if price_in.count() else '—'}»")
                    before = page.locator('.mds-sheet button:has-text("وافق بـ")').first
                    disabled_before = before.evaluate("el => el.disabled") if before.count() else None
                    step("B القبول", "«وافق بـ — د» معطّل بلا سعر", disabled_before is True, f"disabled قبل السعر = {disabled_before}")
                    price_in.fill("3.5")
                    page.wait_for_timeout(400)
                    btn = page.locator('.mds-sheet button:has-text("وافق بـ")').first
                    step("B القبول", "كتابة السعر تُفعّل «وافق بـ 3.500 د»", (not btn.evaluate("el => el.disabled")) and "3.500" in (btn.text_content() or ""), f"الزر «{btn.text_content().strip() if btn.count() else '—'}»")
                    shot("B-accept-filled")
                    btn.tap()
                    page.wait_for_timeout(1200)
                    accepted = page.evaluate("() => /بانتظار موافقة|وافقت بـ/.test(document.querySelector('[data-sim-screen]')?.textContent || '')")
                    step("B القبول", "قبول السائق يفتح انتظار موافقة المشروع على السعر (س2)", accepted, f"الشاشة {a.body()} · «وافقت بـ» ({a.has('وافقت بـ')}) · «بانتظار موافقة» ({a.has('بانتظار موافقة')})")
                    shot("B-accepted")

            # ── B2. المالك يوافق على السعر (ص3) ─────────────────────────────
            sign_out("بعد قبول السائق")
            a.tap('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")', "دور المالك Zman Greens")
            page.wait_for_timeout(4000)
            try:
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate("() => { const b = document.querySelector('.mds-sheet .mds-sheet-close button'); if (b) b.click(); }")
                    page.wait_for_timeout(500)
            except Exception:
                pass
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب التوصيل")
            page.wait_for_timeout(900)
            rows_txt = page.evaluate("() => [...document.querySelectorAll('[data-sim-screen] .mds-object-row, [data-sim-screen] .mds-order-row')].map((r) => (r.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 90))")
            print("DBG owner delivery rows:", json.dumps(rows_txt, ensure_ascii=False))
            # صف قرار الحجز الجديد: «يطلب عمر الزعبي 3.500 د» بلا «بدل» (صف 20925 يحمل «بدل 3.000 د»).
            row = page.locator('[data-sim-screen] .mds-object-row:has-text("يطلب عمر الزعبي"):not(:has-text("بدل"))').first
            step("B2 موافقة المالك", "حجز 20932 في «التوصيل» عند المالك", row.count() >= 1, f"الشاشة {a.body()} · {row.count()} صف")
            shot("B2-owner-delivery")
            if row.count() >= 1:
                row.tap(); page.wait_for_timeout(1000)
                approve = page.locator('button:has-text("وافق بـ")').first
                step("B2 موافقة المالك", "بطاقة القرار «وافق بـ 3.500 د» (ص3)", approve.count() >= 1, f"الشاشة {a.body()} · الزر «{approve.text_content().strip() if approve.count() else '—'}»")
                shot("B2-owner-approve")
                if approve.count() >= 1:
                    approve.tap(); page.wait_for_timeout(800)
                    s = a.wait_sheet(5000)
                    step("B2 موافقة المالك", "ورقة تأكيد تسمي المبلغ (قرار 34)", bool(s) and "3.500" in (s.get("label") or ""), f"ورقة «{s['label'] if s else '—'}»")
                    yes = page.locator('.mds-sheet button:has-text("وافق بـ")')
                    if yes.count() >= 1:
                        yes.first.tap(); page.wait_for_timeout(1100)
                        confirmed = a.has("مؤكد") or page.evaluate("() => /مؤكد|مؤكدة/.test(document.querySelector('[data-sim-screen]')?.textContent || '')")
                        step("B2 موافقة المالك", f"الحجز {new_no} صار مؤكداً (ص4)", confirmed and page.evaluate("(no) => (document.querySelector('[data-sim-screen]')?.textContent || '').includes(no)", new_no), f"«مؤكد» ({a.has('مؤكد')}) · الشاشة {a.body()} · رقم الحجز في الشاشة ({page.evaluate('(no) => (document.querySelector(\'[data-sim-screen]\')?.textContent || \'\').includes(no)', new_no)})")
                        sent = page.evaluate("() => [...document.querySelectorAll('.mds-next-action-sentence bdi, .mds-next-action-explanation bdi')].map((b) => b.textContent)")
                        print("DBG confirmed card bdi runs:", json.dumps(sent, ensure_ascii=False))
                        shot("B2-confirmed")
                    else:
                        step("B2 موافقة المالك", "زر التأكيد في الورقة", False, "لا زر «وافق بـ» داخل الورقة")

            # ── تبديل إلى السائق للتنفيذ ───────────────────────────────────
            sign_out("بعد موافقة المالك")
            a.tap('[data-sim-role-screen] .mds-object-row:has-text("عمر الزعبي")', "دور السائق عمر الزعبي")
            page.wait_for_timeout(4000)
            try:
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate("() => { const b = document.querySelector('.mds-sheet .mds-sheet-close button'); if (b) b.click(); }")
                    page.wait_for_timeout(500)
            except Exception:
                pass

            # ── C. التسليم (السائق: استلمت الغرض → وصّلت) ───────────────────
            a.tap('.mds-tab-bar button:has-text("عملي")', "تبويب عملي")
            page.wait_for_timeout(900)
            step("C التسليم", "تبويب «عملي» بصفوف عمل", a.body() == "myJobs", f"الشاشة {a.body()} · {a.count('.mds-order-row')} صف عمل")
            shot("C-myjobs")
            job = page.locator(f'[data-sim-screen] .mds-order-row:has-text("{new_no}")')
            step("C التسليم", f"الحجز {new_no} في «عملي» بعد التأكيد", job.count() >= 1, f"{job.count()} صف")
            def job_button(label):
                return page.locator(f'[data-sim-screen] .mds-order-row:has-text("{new_no}") button:has-text("{label}")')
            picked = False
            for label in ("استلمت الغرض", "استلمت", "بدأت اليوم", "بدأت"):
                b1 = job_button(label)
                if b1.count() >= 1:
                    b1.first.tap(); page.wait_for_timeout(1000); picked = True
                    step("C التسليم", f"إجراء الصف «{label}»", True, f"لمس «{label}» في صف العمل {new_no}")
                    break
            if picked:
                # ورقة التأكيد «هل استلمت الغرض؟» → «نعم، استلمت»
                s = a.wait_sheet(4000)
                if s:
                    step("C التسليم", "ورقة «هل استلمت الغرض؟»", "استلمت الغرض" in (s.get("label") or ""), f"ورقة «{s['label']}»")
                    yes = page.locator('.mds-sheet button:has-text("نعم، استلمت"), .mds-sheet button:has-text("نعم")')
                    if yes.count() >= 1:
                        yes.first.tap(); page.wait_for_timeout(1100)
                        shot("C-picked-confirmed")
            if not picked:
                # من تفاصيل الحجز: بطاقة الإجراء «استلمت الغرض» (س3)
                if job.count() >= 1:
                    job.first.tap(); page.wait_for_timeout(1000)
                for label in ("استلمت الغرض", "استلمت", "بدأت اليوم", "بدأت"):
                    b2 = page.locator(f'.mds-next-action-card button:has-text("{label}")')
                    if b2.count() >= 1:
                        b2.first.tap(); page.wait_for_timeout(1000); picked = True
                        step("C التسليم", f"إجراء البطاقة «{label}»", True, f"لمس «{label}» في بطاقة الإجراء")
                        break
                s = a.wait_sheet(4000)
                if s:
                    yes = page.locator('.mds-sheet button:has-text("استلمت")')
                    if yes.count() >= 1:
                        yes.first.tap(); page.wait_for_timeout(1000)
            if not picked:
                step("C التسليم", "تسجيل استلام الغرض", False, f"لا زر استلام · الشاشة {a.body()}")
            page.wait_for_timeout(600)
            with_driver = page.evaluate("(no) => /الغرض معك|معك|استلمت الغرض/.test([...document.querySelectorAll('[data-sim-screen] .mds-order-row')].find((r) => (r.textContent || '').includes(no))?.textContent || '')", new_no)
            step("C التسليم", "الحجز صار «مع السائق»", with_driver, f"صف العمل يذكر الغرض معك ({with_driver})")
            shot("C-picked")
            # «وصّلت» → ورقة التسليم (صورة إثبات + المبلغ المستلم)
            delivered_btn = None
            for label in ("وصّلت", "وصّلت الغرض"):
                b3 = job_button(label)
                if b3.count() >= 1:
                    delivered_btn = b3.first; break
            if delivered_btn is None:
                if job.count() >= 1:
                    job.first.tap(); page.wait_for_timeout(1000)
                b4 = page.locator('.mds-next-action-card button:has-text("وصّلت")')
                if b4.count() >= 1:
                    delivered_btn = b4.first
            step("C التسليم", "زر «وصّلت» متاح", delivered_btn is not None, f"الشاشة {a.body()}")
            if delivered_btn is not None:
                delivered_btn.tap(); page.wait_for_timeout(1000)
                s = a.wait_sheet(5000)
                step("C التسليم", "ورقة التسليم", bool(s), f"ورقة «{s['label'] if s else '—'}»")
                shot("C-deliver-sheet")
                # ورقة «هل سلّمت الغرض؟»: هل استلمت المبلغ؟ (مبلغ عند التسليم 25 د) ثم «سجّل التسليم».
                finish = page.locator('.mds-sheet button:has-text("سجّل التسليم")').first
                got = page.locator('.mds-sheet label:has-text("استلمت المبلغ"), .mds-sheet [role=radio]:has-text("استلمت المبلغ"), .mds-sheet label.mds-radio-row:has-text("استلمت المبلغ")').first
                step("C التسليم", "ورقة التسليم تسأل عن المبلغ (مبلغ عند التسليم موجود)", got.count() >= 1 and finish.count() >= 1, f"خيار «استلمت المبلغ» ({got.count()}) · زر «سجّل التسليم» ({finish.count()})")
                if finish.count() >= 1:
                    step("C التسليم", "«سجّل التسليم» معطّل قبل اختيار المبلغ", finish.evaluate("el => el.disabled") is True, f"disabled={finish.evaluate('el => el.disabled')}")
                if got.count() >= 1:
                    got.tap(); page.wait_for_timeout(500)
                    shot("C-deliver-filled")
                if finish.count() >= 1:
                    step("C التسليم", "اختيار المبلغ يُفعّل «سجّل التسليم»", finish.evaluate("el => el.disabled") is False, f"disabled={finish.evaluate('el => el.disabled')}")
                    finish.tap(); page.wait_for_timeout(1300)
                    delivered = page.evaluate("(no) => /وصّلت|بانتظار تأكيد|تمّ التسليم/.test([...document.querySelectorAll('[data-sim-screen] .mds-order-row')].find((r) => (r.textContent || '').includes(no))?.textContent || document.querySelector('[data-sim-screen]')?.textContent || '')", new_no)
                    step("C التسليم", "الحجز سُلّم (س7)", delivered, f"النص يذكر التسليم ({delivered}) · الشاشة {a.body()}")
                    shot("C-delivered")
                    page.wait_for_timeout(500)
                    # س7: المبلغ الذي بحوزة السائق في «سجلّي» ← «مبالغ لديك» ← صف الحجز ← بطاقة «سلّمت المبلغ».
                    page.locator('.mds-tab-bar button:has-text("سجلّي")').first.tap(); page.wait_for_timeout(900)
                    page.locator('[data-sim-screen] button:has-text("مبالغ لديك"), [data-sim-screen] [role=tab]:has-text("مبالغ لديك")').first.tap(); page.wait_for_timeout(900)
                    hold_row = page.locator(f'[data-sim-screen] button:has-text("الحجز {new_no}")')
                    hold_txt = hold_row.first.text_content() if hold_row.count() else ''
                    step("C التسليم", f"«مبالغ لديك» يعرض الحجز {new_no} بمبلغ 25.000 د", hold_row.count() >= 1 and "25.000" in (hold_txt or ""), f"الصف «{(hold_txt or '').strip()}»")
                    shot("C-holdings")
                    handed = page.locator('button:has-text("سلّمت المبلغ")')
                    if hold_row.count() >= 1:
                        hold_row.first.tap(); page.wait_for_timeout(1000)
                        step("C التسليم", "صف المبلغ يفتح حجز التسليم", a.body() == "driverBooking", f"الشاشة {a.body()}")
                        handed = page.locator('button:has-text("سلّمت المبلغ")')
                    step("C التسليم", "بطاقة «سلّمت المبلغ» (س7)", handed.count() >= 1, f"{handed.count()} زر · الشاشة {a.body()}")
                    shot("C-handed-card")
                    if handed.count() >= 1:
                        handed.first.tap(); page.wait_for_timeout(900)
                        s3 = a.wait_sheet(5000)
                        step("C التسليم", "ورقة «سلّمت المبلغ»", bool(s3), f"ورقة «{s3['label'] if s3 else '—'}»")
                        shot("C-handed-sheet")
                        yes3 = page.locator('.mds-sheet button:has-text("سلّمت")')
                        if yes3.count() >= 1:
                            yes3.first.tap(); page.wait_for_timeout(1100)
                            left = page.evaluate("(no) => ![...document.querySelectorAll('[data-sim-screen] button')].some((b) => (b.textContent || '').includes('الحجز ' + no))", new_no)
                            step("C التسليم", "تأكيد تسليم المبلغ يُخرج الحجز من «مبالغ لديك»", left, f"الصف خرج ({left}) · الورقة مغلقة ({not (a.sheet() or {}).get('open')})")
                            shot("C-handed")

            # ── D. استلام الفلوس (المالك يستلم من السائق بعد «سلّمت المبلغ»: صف «استلمت … د من عمر الزعبي؟») ──
            sign_out("بعد تسليم المبلغ")
            a.tap('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")', "دور المالك Zman Greens")
            page.wait_for_timeout(4000)
            try:
                if page.evaluate("() => Boolean(document.querySelector('.mds-sheet'))"):
                    page.evaluate("() => { const b = document.querySelector('.mds-sheet .mds-sheet-close button'); if (b) b.click(); }")
                    page.wait_for_timeout(500)
            except Exception:
                pass
            a.tap('.mds-tab-bar button:has-text("التوصيل")', "تبويب التوصيل")
            page.wait_for_timeout(900)
            step("D الفلوس", "تبويب التوصيل للمالك", a.body() == "delivery", f"الشاشة {a.body()}")
            # أولاً «كل شيء سليم» (ص11): صف «سلّم عمر الزعبي الغرض إلى رنا» ← «تمام»، بعده يظهر صف الاستلام.
            allfine = page.locator('[data-sim-screen] .mds-object-row:has-text("سلّم عمر الزعبي الغرض إلى رنا")')
            step("D الفلوس", "صف «سلّم عمر الزعبي الغرض إلى رنا» (ص11) في بانتظار قرارك", allfine.count() >= 1, f"{allfine.count()} صف")
            if allfine.count() >= 1:
                ok_btn = allfine.first.locator('button:has-text("تمام")')
                if ok_btn.count() >= 1:
                    ok_btn.first.tap(); page.wait_for_timeout(1000)
                    s0 = a.wait_sheet(3000)
                    if s0:
                        y0 = page.locator('.mds-sheet button:has-text("نعم"), .mds-sheet button:has-text("تمام"), .mds-sheet button:has-text("سليم")')
                        if y0.count() >= 1:
                            y0.first.tap(); page.wait_for_timeout(1000)
                    step("D الفلوس", "«تمام» تؤكد وصول الغرض", allfine.count() == 0 or page.locator('[data-sim-screen] .mds-object-row:has-text("سلّم عمر الزعبي الغرض إلى رنا")').count() == 0, f"الصف خرج ({page.locator('[data-sim-screen] .mds-object-row:has-text(\"سلّم عمر الزعبي الغرض إلى رنا\")').count() == 0})")
                    shot("D-allfine")
                else:
                    allfine.first.tap(); page.wait_for_timeout(900)
                    shot("D-allfine-detail")
            recv = page.locator('[data-sim-screen] .mds-object-row:has-text("25 د من عمر الزعبي"), [data-sim-screen] .mds-object-row:has-text("25.000 د من عمر الزعبي")')
            recv_txt = page.evaluate("() => [...document.querySelectorAll('[data-sim-screen] .mds-object-row')].map((r) => (r.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 80)).filter((t) => t.includes('استلمت')).slice(0, 6)")
            step("D الفلوس", "صف «استلمت 25 د من عمر الزعبي؟» في بانتظار قرارك", recv.count() >= 1, f"{recv.count()} صف · الصفوف: {json.dumps(recv_txt, ensure_ascii=False)}")
            shot("D-delivery")
            if recv.count() >= 1:
                recv_btn = recv.first.locator('button.mds-button:has-text("استلمت")')
                btn_info = page.evaluate("() => { const rows = [...document.querySelectorAll('[data-sim-screen] .mds-object-row')].filter((r) => /25\sد من عمر الزعبي/.test((r.textContent || '').replace(/\u00a0/g, ' '))); const r = rows[0]; if (!r) return null; return { buttons: [...r.querySelectorAll('button')].map((b) => [b.textContent.trim(), b.className.slice(0, 40), b.getAttribute('aria-label')]), html: r.outerHTML.slice(0, 600) }; }")
                shot("D-received-row")
                # لمسة بإحداثيات مركز زر «استلمت» في الصف (الإصبع الحقيقي).
                bb = recv_btn.first.bounding_box()
                # لمسة بإحداثيات مركز الزر (الإصبع الحقيقي) — القرار فوري مع Toast «سُجّل استلام المبلغ.» وتراجع (قرار 34).
                bb = recv_btn.first.bounding_box()
                page.touchscreen.tap(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2)
                toast = []
                t0 = time.time()
                while time.time() - t0 < 4:
                    toast = page.evaluate("() => [...document.querySelectorAll('.mds-toast')].map((t) => (t.textContent || '').trim().slice(0, 60))")
                    if toast:
                        break
                    page.wait_for_timeout(150)
                step("D الفلوس", "«استلمت» قرار فوري بToast «سُجّل استلام المبلغ.»", any("سُجّل استلام المبلغ" in t for t in toast), f"toasts: {json.dumps(toast, ensure_ascii=False)} · الشاشة {a.body()}")
                shot("D-received-toast")
                still = page.locator('[data-sim-screen] .mds-object-row:has-text("25 د من عمر الزعبي"), [data-sim-screen] .mds-object-row:has-text("25.000 د من عمر الزعبي")').count()
                step("D الفلوس", "الصف خرج من «بانتظار قرارك»", still == 0 and a.body() == "delivery", f"بقي {still} صف · الشاشة {a.body()}")
                undo = page.locator('.mds-toast button:has-text("تراجع")')
                step("D الفلوس", "Toast الاستلام فيه «تراجع»", undo.count() >= 1, f"{undo.count()} زر تراجع")
                shot("D-received")
    finally:
        server.stop()
        shutil.rmtree(serve_root, ignore_errors=True)
    ok = sum(1 for r in results if r["ok"])
    summary = {"viewport": VIEW, "engine": args.engine, "date": time.strftime("%Y-%m-%d %H:%M"),
               "ok": ok, "total": len(results), "results": results}
    out = Path(args.out); out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(summary, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\njourney: {ok}/{len(results)} steps ok → {out}")
    return 0 if ok == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
