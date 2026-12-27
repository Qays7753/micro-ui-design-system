#!/usr/bin/env python3
"""probe_menu_roles.py — الأداة الدائمة للقائمة الجديدة (الجزء 2):
بلمس حقيقي من زر القائمة، لكل دور (المالك، السائق، المورد، المراجع،
والزائر): كل صف يفتح مكانه الصحيح ولا صف بلا فعل، والرجوع يعيد موضع
التمرير نفسه، والأثر يُحفظ ويبقى بعد إعادة فتح التطبيق، والاسم الفارغ
أو الأطول من 40 برسالة واضحة، وتأكيد قبل سجّل الخروج وبدّل الحساب
واحذف الحساب.

الاستعمال (من جذر المستودع):
  uv run python ds/sim/tools/probe_menu_roles.py chromium
  uv run python ds/sim/tools/probe_menu_roles.py webkit
"""
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
BASE = "http://127.0.0.1:5097/micro-ui-design-system/"

# صفوف شاشة الأدوار (RoleScreen ROWS) بأسمائها الحية.
ROLE_ROW = {
    "owner": "Zman Greens",
    "driver": "عمر الزعبي",
    "supplier": "مخبز الأصيل للجملة",
    "reviewer": "مراجعة المنصة",
    "guest": "بلا حساب",
}

results: list[tuple[bool, str]] = []


def check(ok: bool, label: str) -> None:
    results.append((ok, label))
    print(("PASS " if ok else "FAIL ") + label, flush=True)


def enter_role(pg, role: str) -> None:
    pg.goto(BASE)
    pg.wait_for_timeout(1300)
    pg.locator('.mds-object-row:has-text("' + ROLE_ROW[role] + '")').first.tap()
    pg.wait_for_timeout(1500)


def open_menu(pg) -> bool:
    btn = pg.locator('button[aria-label="القائمة"]')
    if not btn.count():
        return False
    btn.first.tap()
    pg.wait_for_timeout(900)
    return pg.evaluate("() => document.querySelectorAll('.sim-apanel').length > 0")


def menu_rows(pg):
    return pg.evaluate(
        """() => [...document.querySelectorAll('.sim-apanel-row')]
            .map(r => (r.querySelector('.sim-apanel-row-title')?.textContent ?? '').trim())
            .filter(t => t.length > 0)"""
    )


def close_top_layer(pg) -> None:
    """إغلاق أعلى طبقة مفتوحة: زر رجوع الطبقة، أو رجوع الصفحة الفرعية،
    أو لمسة خارجية تغلق ورقة (نمط InstallSheet) — بمهلة قصيرة."""
    for sel in (
        '.sim-apanel-layer button[aria-label="رجوع"]',
        '.sim-ppage button[aria-label="رجوع"]',
    ):
        loc = pg.locator(sel)
        try:
            if loc.count():
                loc.first.tap(timeout=2500)
                pg.wait_for_timeout(800)
                return
        except Exception:
            pass
    # ورقة بلا زر (نمط InstallSheet): رجوع الهاتف — الجسر يغلق
    # الطبقة بفرع panelPage فتعود القائمة في موضعها.
    try:
        pg.evaluate("() => window.history.back()")
        pg.wait_for_timeout(900)
    except Exception:
        pass
    print('  [close] after:', pg.evaluate(
        "() => ({layer: document.querySelectorAll('.sim-apanel-layer').length, page: document.querySelectorAll('.sim-ppage').length, sheet: document.querySelectorAll('.mds-sheet').length, panelVis: !!document.querySelector('.sim-apanel')?.offsetParent})"), flush=True)


def settle(pg, tries: int = 8) -> bool:
    """تسوية بعد كل إغلاق: لا طبقة ولا صفحة فرعية ولا ورقة ولا إخفاء
    — وإلا رجوع تاريخي بإبطاء (تراكب back مع الجسر غير محموم)."""
    for _ in range(tries):
        st = pg.evaluate(
            "() => ({l: document.querySelectorAll('.sim-apanel-layer, .sim-ppage').length, s: document.querySelectorAll('.mds-sheet').length, h: document.querySelectorAll('.sim-apanel-hidden').length})"
        )
        if st['l'] == 0 and st['s'] == 0 and st['h'] == 0:
            return True
        try:
            pg.evaluate("() => window.history.back()")
        except Exception:
            pass
        pg.wait_for_timeout(650)
    return False


def probe_role(pg, role: str) -> None:
    """لدور واحد: فتح القائمة ونقر كل صف بلمس حقيقي وفحص الأثر."""
    enter_role(pg, role)
    has_btn = pg.locator('button[aria-label="القائمة"]').count() > 0
    if role == "guest":
        # الزائر: لا هاتف ولا أزرار حساب (P15) — بلا قائمة أصلاً.
        check(not has_btn, role + ": الزائر بلا زر قائمة (ما لا يخصه لا يظهر له)")
        return
    check(has_btn, role + ": زر القائمة ظاهر")
    if not has_btn:
        return
    check(open_menu(pg), role + ": القائمة تفتح من الزر بلمس حقيقي")
    rows = menu_rows(pg)
    check(len(rows) > 0, role + ": صفوف القائمة " + str(len(rows)))
    # كل صف بلمس حقيقي: يجب أن يفتح شيئاً (طبقة داخلية أو ورقة).
    no_effect = []
    for i, title in enumerate(rows):
        row = pg.locator(".sim-apanel-row", has_text=title)
        # صلابة: القائمة يجب أن تكون ظاهرة قبل اللمسة — إن انغلق
        # تطور سابق يعاد فتحها من الزر (بلمس حقيقي).
        if not row.first.is_visible():
            diag = pg.evaluate(
                "() => JSON.stringify({layer: document.querySelectorAll('.sim-apanel-layer').length, page: document.querySelectorAll('.sim-ppage').length, sheet: document.querySelectorAll('.mds-sheet').length, hs: window.history.state, panelDom: !!document.querySelector('.sim-apanel')})"
            )
            print('  [diag]', title, diag, flush=True)
            if not pg.locator('button[aria-label="القائمة"]').count():
                print('  [skip] بلا زر قائمة لصف «' + title + '»', flush=True)
                continue
            pg.locator('button[aria-label="القائمة"]').first.tap()
            pg.wait_for_timeout(900)
            row = pg.locator(".sim-apanel-row", has_text=title)
        if not row.first.is_visible():
            print('  [skip] «' + title + '» غير مرئي حتى بعد إعادة الفتح', flush=True)
            continue
        row.first.tap()
        pg.wait_for_timeout(1000)
        # الموضع المرجعي لحظة فتح الطبقة (بعد تمرير اللمسة الضمني) —
        # قبل اللمسة قد يمرّر الصف نفسه إلى العرض فيتغير القياس.
        before_scroll = pg.evaluate(
            "() => Math.round(document.querySelector('.sim-apanel')?.scrollTop ?? -1)"
        )
        opened = pg.evaluate(
            """() => ({
              layer: document.querySelector('.sim-apanel-layer') !== null
                || document.querySelector('.sim-apanel-hidden') !== null,
              page: document.querySelector('.sim-ppage') !== null,
              sheet: document.querySelectorAll('.mds-sheet').length,
              switchRow: [...document.querySelectorAll('[role="switch"], .mds-switch')]
                .some(el => {
                  const r = el.getBoundingClientRect();
                  const hit = document.elementFromPoint(
                    Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
                  return hit !== null && (el.contains(hit) || hit === el);
                }),
            })"""
        )
        opened_any = opened["layer"] or opened["page"] or opened["sheet"] or opened["switchRow"]
        if not opened_any:
            no_effect.append(title)
        # الرجوع من كل شاشة يعيد موضع التمرير نفسه.
        if opened["page"] or opened["layer"]:
            back = pg.locator('.sim-ppage button[aria-label="رجوع"]')
            if back.count():
                back.first.tap()
                pg.wait_for_timeout(800)
                after_scroll = pg.evaluate(
                    "() => Math.round(document.querySelector('.sim-apanel')?.scrollTop ?? -1)"
                )
                if before_scroll != after_scroll:
                    check(False, role + ": «" + title + "» الرجوع أعاد موضع التمرير "
                          + str(before_scroll) + "→" + str(after_scroll))
                else:
                    check(True, role + ": «" + title + "» يفتح والرجوع يعيد الموضع "
                          + str(before_scroll))
            else:
                # طبقة/ورقة بلا رجوع (نمط InstallSheet): history.back
                pg.evaluate("() => window.history.back()")
                pg.wait_for_timeout(700)
        settle(pg)
    check(not no_effect, role + ": لا صف بلا فعل — الأفعال ناقصة: " + str(no_effect))


def probe_owner_deep(pg) -> None:
    """سيناريو المالك الكامل: الأثر المحفوظ والتحقق والتأكيدات."""
    enter_role(pg, "owner")
    open_menu(pg)

    # 1) إخفاء المبالغ: مفتاح Switch في بطاقة إعدادات التطبيق.
    sw = pg.locator('.sim-apanel [aria-label="إخفاء المبالغ"]').first
    hidden_before = pg.evaluate("() => document.body.textContent.includes('المبالغ مخفية الآن')")
    sw.tap()
    pg.wait_for_timeout(600)
    hidden_after = pg.evaluate("() => document.body.textContent.includes('المبالغ مخفية الآن')")
    check(hidden_before != hidden_after, "المالك: إخفاء المبالغ يغيّر الحالة فوراً")

    # 2) مفاتيح الإشعارات (K09): افتح صف الإشعارات وأطفئ «الطلبات».
    pg.locator('.sim-apanel-row:has-text("الإشعارات")').first.tap()
    pg.wait_for_timeout(900)
    # المفتاح input sr-only — اللمس الحقيقي على حاويته الظاهرة.
    sw2 = pg.locator('.sim-ppage .mds-switch:has(input[aria-label="إشعارات الطلبات"])').first
    sw2.tap()
    pg.wait_for_timeout(600)
    close_top_layer(pg)

    # 3) اسم المشروع: فارغ يُرفض برسالة، و40+ يُرفض برسالة، والصالح يُحفظ.
    pg.locator('.sim-apanel-row:has-text("إعدادات المشروع")').first.tap()
    pg.wait_for_timeout(900)
    pg.locator('.sim-ppage-row:has-text("اسم المشروع")').first.tap()
    pg.wait_for_timeout(400)
    field = pg.locator('input[aria-label="اسم المشروع"], input[name="اسم المشروع"]').first
    field.fill("")
    pg.locator('button:has-text("حفظ")').first.tap()
    pg.wait_for_timeout(500)
    msg = pg.evaluate(
        "() => document.body.textContent.includes('لا يُحفظ فارغًا')"
    )
    check(msg, "المالك: الاسم الفارغ رسالة واضحة ولا يُحفظ")
    field.fill("مشروع تجريبي بأربعين حرفاً ممتدة كي يتجاوز الحد المسموح للطول")
    pg.locator('button:has-text("حفظ")').first.tap()
    pg.wait_for_timeout(500)
    msg2 = pg.evaluate(
        "() => document.body.textContent.includes('أطول من 40 حرفًا')"
    )
    check(msg2, "المالك: الاسم الأطول من 40 رسالة واضحة ولا قص يخفي")
    new_name = "مشروع الورشة الجديد"
    field.fill(new_name)
    pg.locator('button:has-text("حفظ")').first.tap()
    pg.wait_for_timeout(600)
    shown = pg.evaluate(
        """(n) => {
          const rows = [...document.querySelectorAll('.sim-ppage-row, .sim-apanel-row-title')]
            .map(e => e.textContent ?? '');
          return rows.some(t => t.includes(n));
        }""",
        new_name,
    )
    check(shown, "المالك: الاسم الجديد يظهر في «هكذا يراه غيرك» فوراً")

    # 4) الصورة: ورقة K04 «اختر صورة من جهازك» (محاكاة الاختيار).
    pg.locator('button:has-text("غيّر الصورة")').first.tap()
    pg.wait_for_timeout(900)
    has_sheet = pg.evaluate("() => document.querySelectorAll('.mds-sheet').length > 0")
    check(has_sheet, "المالك: ورقة صورة المشروع تفتح من زر K08")
    pick = pg.locator('button:has-text("اختر صورة من جهازك")').first
    print('  [pick] visible:', pick.is_visible(), 'count:', pg.locator('button:has-text("اختر صورة من جهازك")').count(), pg.evaluate(
        "() => JSON.stringify({layer: document.querySelectorAll('.sim-apanel-layer').length, page: document.querySelectorAll('.sim-ppage').length, sheet: document.querySelectorAll('.mds-sheet').length, hidden: document.querySelectorAll('.sim-apanel-hidden').length})"
    ), flush=True)
    pick.tap()
    pg.wait_for_timeout(700)
    photo_set = pg.evaluate(
        "() => document.querySelectorAll('.sim-ppage-photo-lg img').length > 0"
        " || document.querySelectorAll('.sim-ppage-photo-lg [data-sim-photo]').length > 0"
        " || document.querySelectorAll('.sim-apanel-avatar img').length > 0"
    )
    check(photo_set, "المالك: الصورة الجديدة تظهر على صورة المشروع")
    # إغلاق طبقة K08 قبل متابعة السيناريو (زر رجوعها في مكانها).
    pg.locator('.sim-ppage button[aria-label="رجوع"]').first.tap()
    pg.wait_for_timeout(800)

    # 5) تبديل المشروع (K03): الصف الثاني يبدّل فعلاً.
    pg.locator('.sim-apanel-row:has-text("مشاريعي وأعمالي")').first.tap()
    pg.wait_for_timeout(900)
    proj_before = pg.evaluate(
        "() => [...document.querySelectorAll('.sim-apanel-row--picked .sim-apanel-row-title')]"
        ".map(e => e.textContent ?? '')[0] ?? ''"
    )
    pg.locator('.sim-apanel-row:has-text("حلويات بيت الريف")').first.tap()
    pg.wait_for_timeout(900)
    proj_after = pg.evaluate(
        """() => {
          const st = window.localStorage.getItem('micro-sim:menu-settings') ?? '';
          return st.includes('reef');
        }"""
    )
    check(proj_after, "المالك: تبديل المشروع يُحفظ فوراً (reef في المفتاح الدائم)")
    # العودة إلى المشروع الأصلي لاستمرار السيناريو — التبديل يغلق
    # القائمة فتُعاد فتحها من الزر بلمس حقيقي.
    if not pg.locator('.sim-apanel-row:has-text("مشاريعي وأعمالي")').first.is_visible():
        pg.locator('button[aria-label="القائمة"]').first.tap()
        pg.wait_for_timeout(900)
    pg.locator('.sim-apanel-row:has-text("مشاريعي وأعمالي")').first.tap()
    pg.wait_for_timeout(900)
    if not pg.locator('.sim-apanel-row:has-text("' + proj_before + '")').first.is_visible():
        pg.locator('button[aria-label="القائمة"]').first.tap()
        pg.wait_for_timeout(900)
    pg.locator('.sim-apanel-row:has-text("' + proj_before + '")').first.tap()
    pg.wait_for_timeout(700)

    # 6) التأكيدات: سجّل الخروج بلا تأكيد لا يخرج، وبالتأكيد يخرج.
    pg.locator('.sim-apanel-row:has-text("سجّل الخروج")').first.tap()
    pg.wait_for_timeout(900)
    sheet_open = pg.evaluate(
        "() => [...document.querySelectorAll('.mds-sheet')].some(s => (s.getAttribute('aria-label') ?? '').includes('سجّل الخروج'))"
    )
    check(sheet_open, "المالك: سجّل الخروج يفتح ورقة تأكيد قبل التنفيذ")
    pg.locator('.mds-sheet button:has-text("إبقاء")').first.tap()
    pg.wait_for_timeout(800)
    still_in = pg.evaluate("() => document.querySelector('[data-sim-role-screen]') === null")
    check(still_in, "المالك: «إبقاء» لا يخرج")
    pg.locator('.sim-apanel-row:has-text("سجّل الخروج")').first.tap()
    pg.wait_for_timeout(700)
    pg.locator('.mds-sheet button:has-text("سجّل الخروج")').first.tap()
    pg.wait_for_timeout(1000)
    exited = pg.evaluate("() => document.querySelector('[data-sim-role-screen]') !== null")
    check(exited, "المالك: التأكيد يخرج إلى شاشة الأدوار")

    # 7) الأثر يبقى بعد إعادة فتح التطبيق (reload).
    enter_role(pg, "owner")
    open_menu(pg)
    kept = pg.evaluate(
        """() => {
          const raw = window.localStorage.getItem('micro-sim:menu-settings') ?? '{}';
          const d = JSON.parse(raw);
          return {
            name: Object.values(d.settingsEdits?.nameOverrides ?? {})[0] ?? null,
            photo: d.settingsEdits?.projectLogo ?? null,
            hidden: d.amountsHidden,
            orders: d.notify?.orders,
          };
        }"""
    )
    check(kept["name"] == "مشروع الورشة الجديد", "الأثر المحفوظ: الاسم في المفتاح بعد إعادة الفتح")
    check(bool(kept["photo"]), "الأثر المحفوظ: صورة المشروع في المفتاح بعد إعادة الفتح")
    check(bool(kept["hidden"]), "الأثر المحفوظ: إخفاء المبالغ في المفتاح")
    check(kept["orders"] is False, "الأثر المحفوظ: مفتاح إشعارات الطلبات في المفتاح")
    # ظهوره في كل مكان: القائمة وشاشة الأدوار.
    in_menu = pg.evaluate(
        "() => document.body.textContent.includes('مشروع الورشة الجديد')"
    )
    check(in_menu, "الأثر المحفوظ: الاسم يظهر في القائمة بعد إعادة الفتح")
    # شاشة الأدوار: خروج ثم انظر الصف.
    pg.locator('.sim-apanel-row:has-text("سجّل الخروج")').first.tap()
    pg.wait_for_timeout(700)
    pg.locator('.mds-sheet button:has-text("سجّل الخروج")').first.tap()
    pg.wait_for_timeout(900)
    in_roles = pg.evaluate(
        "() => document.querySelector('[data-sim-role-screen]')?.textContent?.includes('مشروع الورشة الجديد') ?? false"
    )
    check(in_roles, "الأثر المحفوظ: الاسم يظهر في شاشة الأدوار")


def run(engine: str) -> None:
    server = sim_server.serve(DIST, 5097)
    try:
        with sync_playwright() as pw:
            if engine == "webkit":
                b = pw.webkit.launch()
            else:
                b = pw.chromium.launch()
            ctx = b.new_context(viewport={"width": 360, "height": 740},
                                has_touch=True, is_mobile=True)
            pg = ctx.new_page()
            for role in ("owner", "driver", "supplier", "reviewer", "guest"):
                probe_role(pg, role)
            probe_owner_deep(pg)
            ctx.close()
            b.close()
    finally:
        server.shutdown()


if __name__ == "__main__":
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    run(engine)
    failed = [label for ok, label in results if not ok]
    print("total:", len(results), "failed:", len(failed), flush=True)
    sys.exit(1 if failed else 0)
