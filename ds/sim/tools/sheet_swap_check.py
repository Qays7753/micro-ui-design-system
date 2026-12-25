#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""sheet_swap_check.py — فحص متصفح دائم (ق82) للبند 213:
تجمد تبديل ورقة بورقة. بعد إصلاح Sheet (resetClosedState) يجب
أن يظل كل مسار تبديل يعمل: X، والسحب، والضغط خارج الورقة،
والورقة السابقة تعمل باللمس وما كُتب فيها باقٍ.

المسارات (كلها في صاحب الحساب «ورشة الياسمين»):
  1. «إضافة منتج» ثم «تعديل البند» في SaleOrderForm (بيع)
  2. «المحافظة»: نموذج الحجز وورقة المراجعة (BookingFormScreen)
  3. «دفعت» في مواعيد الدفع: نموذج المصروف فوق التفاصيل
     (بذرة المحاكاة لا توصل إلى lapsed — فائت واحد لكل جدول)
  4. «عدّل الموعد» في مواعيد الدفع (ورقة فوق ورقة التفاصيل)
  5. الأرشفة في ProductsScreen (ورقة التأكيد فوق المحرر)

ملاحظة الأداة: كل التفاعلات لمس حقيقي بإحداثيات (touchscreen.tap)
لأن usePress في المكتبة يستمع لأحداث المؤشر لا لclick JS.

Usage: uv run python sheet_swap_check.py chromium|webkit
"""
import sys

sys.path.insert(0, ".")
import sim_server  # noqa: E402

from playwright.sync_api import sync_playwright  # noqa: E402

RESULTS = []
BASE = "http://127.0.0.1:{}/micro-ui-design-system/"


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"  [{'سليم' if ok else 'معطوب'}] {name}{' — ' + detail if detail else ''}")
    return ok


def enter_owner(p, tab=None):
    """دخول المحاكاة كصاحب الحساب، ثم تبويب إن طُلب."""
    p.goto(BASE)
    p.wait_for_timeout(2600)
    p.evaluate(
        "(l) => {[...document.querySelectorAll('button')].filter((x) => (x.textContent||'').includes(l)).find((x)=>x.getBoundingClientRect().width>0)?.click()}",
        "ورشة الياسمين",
    )
    p.wait_for_timeout(2400)
    if tab:
        p.evaluate(
            "() => [...document.querySelectorAll('.mds-tab')].find((x) => (x.textContent||'').includes('"
            + tab + "'))?.click()"
        )
        p.wait_for_timeout(2000)


def sheet_label(p):
    return p.evaluate(
        "() => document.querySelector('.mds-sheet-panel .mds-sheet-title, "
        ".mds-sheet-panel h2')?.textContent?.trim() || null"
    )


def tap_rect(p, r):
    """لمس حقيقي على مركز مستطيل (usePress يسمع المؤشرات)."""
    p.touchscreen.tap(r["left"] + r["w"] / 2, r["top"] + r["h"] / 2)


def find_el(p, text, scope="", exact=False, nth=0):
    """اعثر على عنصر بنصه ومرّره للعرض — أعِد مستطيله."""
    pre = (scope + " ") if scope else ""
    sel = pre + ".mds-object-row, " + pre + "button, " + pre + '[role="button"]'
    return p.evaluate(
        """([sel2, label, idx, exact2]) => {
          const rows = [...document.querySelectorAll(sel2)]
            .filter((x) => {
              const n = x.getAttribute('aria-label') || x.textContent || '';
              return exact2 ? n.trim() === label : n.includes(label);
            })
            .filter((x) => x.getBoundingClientRect().width > 0);
          const el = rows[idx];
          if (!el) return null;
          el.scrollIntoView({block: 'center'});
          const b = el.getBoundingClientRect();
          return {top: b.top, left: b.left, w: b.width, h: b.height};
        }""",
        [sel, text, nth, exact],
    )


def tap_el(p, text, scope="", exact=False, nth=0):
    """اعثر ثم انتظر إطار التمرير ثم المس المركز — عائد bool."""
    find_el(p, text, scope, exact, nth)
    p.wait_for_timeout(500)
    r = find_el(p, text, scope, exact, nth)
    if not r or not (0 < r["top"] < 760):
        return False
    tap_rect(p, r)
    return True


def tap_x(p):
    """X زر الإغلاق — لمس حقيقي (لا click JS)."""
    r = p.evaluate(
        "() => { const x2 = document.querySelector('.mds-sheet-close');"
        " if (!x2) return null; const b = x2.getBoundingClientRect();"
        " return {top: b.top, left: b.left, w: b.width, h: b.height}; }"
    )
    if not r or not r["w"]:
        return False
    tap_rect(p, r)
    return True


def drag_close(p):
    """سحب المقبض إلى الأسفل حتى الإغلاق (لمس)."""
    r = p.evaluate(
        "() => { const z = document.querySelector('.mds-sheet-handle, .mds-sheet-grab');"
        " if (!z) return null; const b = z.getBoundingClientRect();"
        " return {top: b.top, left: b.left, w: b.width, h: b.height}; }"
    )
    if not r:
        return False
    x = r["left"] + r["w"] / 2
    y0 = r["top"] + 6
    p.evaluate(
        f"""() => {{
          const zone = document.querySelector('.mds-sheet-handle, .mds-sheet-grab');
          const fire = (t, py) => zone.dispatchEvent(new PointerEvent(t, {{
            pointerId: 5, clientX: {x}, clientY: py, bubbles: true,
            isPrimary: true, pointerType: 'touch',
          }}));
          fire('pointerdown', {y0});
          fire('pointermove', {y0 + 70});
          fire('pointermove', 900);
          fire('pointerup', 900);
        }}"""
    )
    p.wait_for_timeout(600)
    return True


def scrim_tap(p):
    """ضغطة على السكرّيم خارج اللوحة (زوج أحداث المؤشر)."""
    return p.evaluate(
        """() => {
          const scrim = document.querySelector('.mds-sheet-scrim');
          if (!scrim) return false;
          const r = scrim.getBoundingClientRect();
          const y = Math.max(8, document.querySelector('.mds-sheet-panel')
            .getBoundingClientRect().top - 20);
          scrim.dispatchEvent(new PointerEvent('pointerdown', {pointerId: 7, clientX: r.width / 2, clientY: y, bubbles: true, isPrimary: true, pointerType: 'touch'}));
          scrim.dispatchEvent(new PointerEvent('pointerup', {pointerId: 7, clientX: r.width / 2, clientY: y, bubbles: true, isPrimary: true, pointerType: 'touch'}));
          return true;
        }"""
    )


def frozen(p):
    """هل توجد ورقة عالقة على إغلاق؟"""
    return p.evaluate(
        "() => { const x2 = document.querySelector('.mds-sheet-panel');"
        " if (!x2) return false;"
        " return (x2.style.transform || '').includes('100%')"
        " || !!document.querySelector('.mds-sheet--closing'); }"
    )


def type_into(p, label, text):
    """اكتب في أول حقل نصي مرئي داخل الورقة."""
    return p.evaluate(
        """([label, val]) => {
          const fields = [...document.querySelectorAll(
            '.mds-sheet-panel input, .mds-sheet-panel textarea'
          )].filter((x) => x.getBoundingClientRect().width > 0);
          let el = fields.find((x) =>
            (x.closest('label, div, [class*="field"]')?.textContent || '')
              .includes(label));
          if (!el) el = fields.find((x) => (x.placeholder || '').includes(label));
          if (!el) el = fields[0];
          if (!el) return false;
          const proto = el.tagName === 'TEXTAREA'
            ? window.HTMLTextAreaElement.prototype
            : window.HTMLInputElement.prototype;
          const set = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
          set?.call(el, val);
          el.dispatchEvent(new Event('input', {bubbles: true}));
          return true;
        }""",
        [label, text],
    )


def input_value(p, label):
    return p.evaluate(
        """(label) => {
          const fields = [...document.querySelectorAll(
            '.mds-sheet-panel input, .mds-sheet-panel textarea'
          )].filter((x) => x.getBoundingClientRect().width > 0);
          let el = fields.find((x) =>
            (x.closest('label, div, [class*="field"]')?.textContent || '')
              .includes(label));
          if (!el) el = fields.find((x) => (x.placeholder || '').includes(label));
          if (!el) el = fields[0];
          return el ? el.value : null;
        }""",
        label,
    )


# ── 1: SaleOrderForm — إضافة منتج ← تعديل البند ───────────────────
def path_sale_order(p, w):
    tag = f"{w}: بيع/تعديل البند"
    enter_owner(p)
    ok = tap_el(p, "بيع")
    p.wait_for_timeout(1500)
    if not check(f"{tag}: ورقة البيع فتحت", ok and sheet_label(p) is not None):
        return
    ok = tap_el(p, "إضافة منتج", scope=".mds-sheet-panel")
    p.wait_for_timeout(1100)
    check(f"{tag}: ورقة الاختيار فتحت", ok and sheet_label(p) is not None)
    typed = "حلاوة"
    type_into(p, "البحث", typed)
    val = input_value(p, "البحث")
    check(f"{tag}: كُتب في ورقة الاختيار", val == typed, f"val={val!r}")
    ok = tap_el(p, "قميص رسمي", scope=".mds-sheet-panel")
    p.wait_for_timeout(1000)
    lbl = sheet_label(p)
    check(f"{tag}: التبديل إلى «{lbl}»", lbl == "تعديل البند", f"label={lbl!r}")
    if lbl != "تعديل البند":
        return
    tap_x(p)
    p.wait_for_timeout(1000)
    back = sheet_label(p)
    check(f"{tag}: X أعاد «{back}»", back is not None and "بيع" in (back or ""),
          f"back={back!r}")
    tap_el(p, "إضافة منتج", scope=".mds-sheet-panel")
    p.wait_for_timeout(1000)
    tap_el(p, "قميص رسمي", scope=".mds-sheet-panel")
    p.wait_for_timeout(1000)
    if sheet_label(p) == "تعديل البند":
        drag_close(p)
        p.wait_for_timeout(1000)
        back2 = sheet_label(p)
        check(f"{tag}: السحب أعاد «{back2}»", back2 is not None and "بيع" in (back2 or ""),
              f"back={back2!r}")
    else:
        check(f"{tag}: إعادة التبديل قبل السحب", False)
    tap_el(p, "إضافة منتج", scope=".mds-sheet-panel")
    p.wait_for_timeout(1000)
    tap_el(p, "قميص رسمي", scope=".mds-sheet-panel")
    p.wait_for_timeout(1000)
    if sheet_label(p) == "تعديل البند":
        scrim_tap(p)
        p.wait_for_timeout(1000)
        back3 = sheet_label(p)
        check(f"{tag}: الخارج أعاد «{back3}»", back3 is not None and "بيع" in (back3 or ""),
              f"back={back3!r}")
    else:
        check(f"{tag}: إعادة التبديل قبل الخارج", False)


# ── 2: BookingFormScreen — نموذج الحجز وورقة المراجعة ─────────────
def path_governorate(p, w):
    tag = f"{w}: الحجز/المراجعة"
    enter_owner(p)
    ok = tap_el(p, "فستان خطوبة", nth=1)
    p.wait_for_timeout(1600)
    check(f"{tag}: ورقة الطلب فتحت", ok)
    ok2 = tap_el(p, "احجز توصيلاً", scope=".mds-sheet-panel")
    p.wait_for_timeout(1600)
    lbl = sheet_label(p)
    check(f"{tag}: ورقة «{lbl}» فتحت", ok2 and lbl is not None and "يوصل" in (lbl or ""),
          f"label={lbl!r}")
    if not (lbl and "يوصل" in lbl):
        return
    ok3 = tap_el(p, "عمر الزعبي", scope=".mds-sheet-panel")
    p.wait_for_timeout(2000)
    t = p.evaluate("() => document.body.innerText.slice(0, 80)")
    form_open = "الخطوة" in t and "احجز" in t
    check(f"{tag}: نموذج الحجز فتح", ok3 and form_open, f"text={t[:40]!r}")
    if not form_open:
        return
    for lbl2 in ("التالي", "التالي"):
        tap_el(p, lbl2)
        p.wait_for_timeout(1100)
    ok4 = tap_el(p, "راجع")
    p.wait_for_timeout(1600)
    rev = sheet_label(p)
    check(f"{tag}: ورقة المراجعة «{rev}»", ok4 and rev is not None and "راجع" in (rev or ""),
          f"label={rev!r}")
    if not (rev and "راجع" in rev):
        return
    tap_x(p)
    p.wait_for_timeout(1000)
    t2 = p.evaluate("() => document.body.innerText.slice(0, 80)")
    check(f"{tag}: X أعاد النموذج حيًا", "الخطوة" in t2 or "احجز" in t2)
    tap_el(p, "راجع")
    p.wait_for_timeout(1500)
    if sheet_label(p) and "راجع" in (sheet_label(p) or ""):
        drag_close(p)
        p.wait_for_timeout(1000)
        t3 = p.evaluate("() => document.body.innerText.slice(0, 80)")
        check(f"{tag}: السحب أعاد النموذج حيًا", "الخطوة" in t3 or "احجز" in t3)
    tap_el(p, "راجع")
    p.wait_for_timeout(1500)
    if sheet_label(p) and "راجع" in (sheet_label(p) or ""):
        scrim_tap(p)
        p.wait_for_timeout(1000)
        t4 = p.evaluate("() => document.body.innerText.slice(0, 80)")
        check(f"{tag}: الخارج أعاد النموذج حيًا", "الخطوة" in t4 or "احجز" in t4)


# ── 3: مواعيد الدفع — «دفعت» (نموذج المصروف فوق التفاصيل) ─────────
def path_choose_paid(p, w):
    tag = f"{w}: مواعيد الدفع/دفعت"
    enter_owner(p, tab="المالية")
    tap_el(p, "مواعيد الدفع")
    p.wait_for_timeout(2400)
    ok = tap_el(p, "كهرباء وماء", nth=0)
    p.wait_for_timeout(1700)
    lbl = sheet_label(p)
    check(f"{tag}: ورقة التفاصيل «{lbl}»", ok and lbl is not None, f"label={lbl!r}")
    if not lbl:
        return
    ok2 = tap_el(p, "دفعت", scope=".mds-sheet-panel", exact=True)
    p.wait_for_timeout(1600)
    lbl2 = sheet_label(p)
    check(f"{tag}: التبديل إلى «{lbl2}»", lbl2 is not None and "مصروف" in (lbl2 or ""),
          f"label={lbl2!r}")
    if not (lbl2 and "مصروف" in lbl2):
        return
    tap_x(p)
    p.wait_for_timeout(1000)
    check(f"{tag}: X أغلق بلا تجمد", not frozen(p))
    tap_el(p, "كهرباء وماء", nth=0)
    p.wait_for_timeout(1700)
    tap_el(p, "دفعت", scope=".mds-sheet-panel", exact=True)
    p.wait_for_timeout(1600)
    if sheet_label(p) and "مصروف" in (sheet_label(p) or ""):
        drag_close(p)
        p.wait_for_timeout(1000)
        check(f"{tag}: السحب أغلق بلا تجمد", not frozen(p))
    else:
        check(f"{tag}: إعادة التبديل قبل السحب", False)


# ── 4: مواعيد الدفع — «عدّل الموعد» (ورقة فوق التفاصيل) ───────────
def path_edit_schedule(p, w):
    tag = f"{w}: عدّل الموعد"
    enter_owner(p, tab="المالية")
    tap_el(p, "مواعيد الدفع")
    p.wait_for_timeout(2400)
    ok = tap_el(p, "إيجار المحل", nth=0)
    p.wait_for_timeout(1700)
    lbl = sheet_label(p)
    check(f"{tag}: ورقة التفاصيل «{lbl}»", ok and lbl is not None, f"label={lbl!r}")
    if not lbl:
        return
    ok2 = tap_el(p, "عدّل", scope=".mds-sheet-panel")
    p.wait_for_timeout(1500)
    lbl2 = sheet_label(p)
    check(f"{tag}: التبديل إلى «{lbl2}»", lbl2 is not None and "الموعد" in (lbl2 or ""),
          f"label={lbl2!r}")
    if not (lbl2 and "الموعد" in lbl2):
        return
    typed = "سداد الإيجار"
    type_into(p, "الاسم", typed)
    val = input_value(p, "الاسم")
    check(f"{tag}: كتب في الاسم", val == typed, f"val={val!r}")
    tap_x(p)
    p.wait_for_timeout(1000)
    back = sheet_label(p)
    check(f"{tag}: X أعاد «{back}»", back is not None and back == lbl,
          f"back={back!r}")
    tap_el(p, "عدّل", scope=".mds-sheet-panel")
    p.wait_for_timeout(1500)
    if sheet_label(p) and "الموعد" in (sheet_label(p) or ""):
        drag_close(p)
        p.wait_for_timeout(1000)
        back2 = sheet_label(p)
        check(f"{tag}: السحب أعاد «{back2}»", back2 is not None and back2 == lbl)
    else:
        check(f"{tag}: إعادة التبديل قبل السحب", False)
    tap_el(p, "عدّل", scope=".mds-sheet-panel")
    p.wait_for_timeout(1500)
    if sheet_label(p) and "الموعد" in (sheet_label(p) or ""):
        scrim_tap(p)
        p.wait_for_timeout(1000)
        back3 = sheet_label(p)
        check(f"{tag}: الخارج أعاد «{back3}»", back3 is not None and back3 == lbl)
    else:
        check(f"{tag}: إعادة التبديل قبل الخارج", False)


# ── 5: ProductsScreen — الأرشفة (تأكيد فوق المحرر) ────────────────
def path_archive(p, w):
    tag = f"{w}: الأرشفة"
    enter_owner(p, tab="الطلبات")
    tap_el(p, "المنتجات")
    p.wait_for_timeout(2200)
    ok = tap_el(p, "قميص رسمي", nth=0)
    p.wait_for_timeout(1700)
    lbl = sheet_label(p)
    if not check(f"{tag}: محرر المنتج فتح «{lbl}»", lbl is not None and "منتج" in (lbl or ""),
                 f"via={ok}"):
        return
    arch = tap_el(p, "أرشفة", scope=".mds-sheet-panel", exact=True)
    p.wait_for_timeout(1400)
    lbl2 = sheet_label(p)
    check(f"{tag}: ورقة التأكيد «{lbl2}»", lbl2 is not None and "أرشفة" in (lbl2 or ""),
          f"via={arch}")
    if not (lbl2 and "أرشفة" in lbl2):
        return

    def alive_after(close_fn, name):
        close_fn()
        p.wait_for_timeout(1100)
        check(f"{tag}: {name} أغلق بلا تجمد والشاشة تستجيب", not frozen(p))

    alive_after(lambda: tap_el(p, "رجوع", scope=".mds-sheet-panel", exact=True), "«رجوع»")
    tap_el(p, "قميص رسمي", nth=0)
    p.wait_for_timeout(1700)
    tap_el(p, "أرشفة", scope=".mds-sheet-panel", exact=True)
    p.wait_for_timeout(1400)
    alive_after(lambda: drag_close(p), "السحب")
    tap_el(p, "قميص رسمي", nth=0)
    p.wait_for_timeout(1700)
    tap_el(p, "أرشفة", scope=".mds-sheet-panel", exact=True)
    p.wait_for_timeout(1400)
    alive_after(lambda: scrim_tap(p), "الخارج")
    tap_el(p, "قميص رسمي", nth=0)
    p.wait_for_timeout(1700)
    lbl3 = sheet_label(p)
    name_val = input_value(p, "الاسم") if lbl3 else None
    check(f"{tag}: إعادة فتح المحرر والاسم قائم «{name_val}»",
          lbl3 is not None and name_val is not None and "قميص" in name_val,
          f"val={name_val!r}")


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 else "chromium"
    import os
    dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
    global BASE
    BASE = sim_server.SIM_URL
    server = sim_server.serve(dist)
    sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools")))
    from browser_support import chromium_launch_options  # noqa: E402
    opts = chromium_launch_options()

    if engine == "webkit":
        import importlib.util
        spec = importlib.util.spec_from_file_location(
            "gates_common",
            os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "tools", "ds-gates", "gates_common.py")),
        )
        gates_common = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(gates_common)
        if gates_common.apply_webkit_env():
            install = gates_common.webkit_install_dir()
            sysdir = os.path.join(install, "minibrowser-wpe", "sys")
            os.environ["__EGL_VENDOR_LIBRARY_DIRS"] = os.path.join(sysdir, "egl_vendor")
            os.environ["LIBGL_DRIVERS_PATH"] = os.path.join(sysdir, "lib", "drivers")
            os.environ["PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS"] = "1"
            os.environ["EGL_PLATFORM"] = "surfaceless"
            os.environ["LIBGL_ALWAYS_SOFTWARE"] = "1"

    with sync_playwright() as pw:
        if engine == "webkit":
            b = pw.webkit.launch()
        else:
            b = pw.chromium.launch(**opts)
        for path_fn in (path_sale_order, path_governorate, path_choose_paid,
                        path_edit_schedule, path_archive):
            p = b.new_page(viewport={"width": 360, "height": 780},
                           is_mobile=True, has_touch=True)
            try:
                path_fn(p, 360)
            except Exception as e:  # noqa: BLE001
                check(f"360: {path_fn.__name__} بلا انفجار", False, str(e)[:80])
            p.close()
        b.close()
    server.shutdown()
    failed = [r for r in RESULTS if not r[1]]
    print(f"\nالخلاصة: {len(RESULTS) - len(failed)} سليم، {len(failed)} معطوب")
    if failed:
        for n, _, d in failed:
            print(f"  معطوب: {n} {d}")
    sys.exit(1 if failed else 0)


main()
