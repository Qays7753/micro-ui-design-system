#!/usr/bin/env python3
"""probe-a3-verify.py — مسبر التحقق المسبق لبنود العين الجديدة للوكيل الثالث:
قبل أي إصلاح، تحقق أن البند قائم على آخر main (الأمر: «قبل الإصلاح: تحقق أن
البند قائم على آخر main. وإلا فاكتب «لم يعد قائماً» بالدليل»).
يفحص على بناء dist الحالي (0.17.2 قيد التحضير):
  A1  رسم الأسبوع: هل العمود السابع بلا اسم يوم؟
  A4  التوصيل: هل «بانتظار قرارك N» مكرر في البطل ورأس القسم؟
  A6  دليل السائقين: قياس خلايا الفلاتر الأربع (أسطرها ومحاذاة ⌄).
  A8  رصيدك: هل تختلط «595.500» (نقطة) و«1,472» (فاصلة) في الشاشة؟
  A12 ورقة تفاصيل طلب مجدول: ما الزر الأساسي؟
  R4-14 بلاطات العمليات: أسطر تسميات البلاطات الأربع.
Usage: python3 scripts-local/probe-a3-verify.py [--engine chromium]
"""
import argparse
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ds-gates"))
from common import browser_session, LocalServer  # noqa: E402

SIM_DIST = Path(__file__).resolve().parent.parent / "ds" / "sim" / "dist"
OUT = Path(__file__).resolve().parent.parent / "logs" / "probe-a3-verify.log"


def log(line):
    print(line)
    with open(OUT, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def enter_role(page, url, role_text):
    page.goto(url, wait_until="load")
    page.evaluate("() => window.localStorage.clear()")
    page.goto(url, wait_until="load")
    page.wait_for_selector("[data-sim-role-screen]", timeout=8000)
    page.locator(f"[data-sim-role-screen] .mds-object-row", has_text=role_text).first.tap(timeout=8000)
    time.sleep(1.2)


def tap_tab(page, label):
    """التبويبات تستخدم usePress — tap حقيقي لا click()."""
    tab = page.locator('[role="tab"]', has_text=label).first
    tab.wait_for(state="visible", timeout=8000)
    tab.tap(timeout=8000)
    time.sleep(1.2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="chromium")
    args = ap.parse_args()
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text("", encoding="utf-8")

    import tempfile
    serve_root = Path(tempfile.mkdtemp(prefix="a3-verify-"))
    link = serve_root / "micro-ui-design-system"
    link.symlink_to(SIM_DIST.resolve())
    server = LocalServer(serve_root)
    url = f"{server.start()}/micro-ui-design-system/"
    try:
        with browser_session(args.engine) as session:
            page = session.page(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                                has_touch=True, is_mobile=True)
            # ── المالك: مشروعي الآن ──
            enter_role(page, url, "ورشة الياسمين")
            version = page.evaluate("() => document.querySelector('[data-sim-version]')?.getAttribute('data-sim-version') ?? null")
            log(f"== النسخة: {version}")

            # A8: رصيدك — كل النصوص المالية في الشاشة
            body = page.evaluate("() => document.body.innerText")
            amounts = re.findall(r"[+\-]?\d[\d,]*\.?\d*\s*د", body)
            commas = [a for a in amounts if "," in a]
            dots = [a for a in amounts if "." in a]
            log(f"== A8 مشروعي الآن: مبالغ النقطة {len(dots)} منها {dots[:6]}")
            log(f"== A8 مشروعي الآن: مبالغ الفاصلة {len(commas)} منها {commas[:6]}")
            log(f"== A8 الخلاصة: {'مختلطة في شاشة واحدة' if commas and dots else 'موحدة في هذه الشاشة'}")

            # R4-14: بلاطات العمليات — أسطر كل تسمية
            tiles = page.evaluate(
                """() => [...document.querySelectorAll('.mds-quick-actions-tile-label')]
                     .map(l => ({ t: l.textContent.trim(), h: Math.round(l.getBoundingClientRect().height),
                                  lines: Math.round(l.getBoundingClientRect().height / (parseFloat(getComputedStyle(l).lineHeight) || 18)) }))""")
            log(f"== R4-14 البلاطات: {tiles}")

            # A1: رسم الأسبوع في المالية — أسماء الأيام تحت الأعمدة
            tap_tab(page, "المالية")
            days = page.evaluate(
                """() => [...document.querySelectorAll('.sim-bars__day')].map(d => ({ t: d.textContent.trim(), w: Math.round(d.getBoundingClientRect().width) }))""")
            log(f"== A1 أعمدة الأسبوع ({len(days)}): {days}")
            log(f"== A1 الخلاصة: {'العمود الأخير بلا اسم' if len(days) == 7 and (not days[-1]['t'] or days[-1]['t'] in ('', '7')) else 'كل عمود باسمه أو أقل من 7'}")

            # المالية: مبالغ A8
            body = page.evaluate("() => document.body.innerText")
            amounts = re.findall(r"[+\-]?\d[\d,]*\.?\d*\s*د", body)
            commas = [a for a in amounts if "," in a]
            dots = [a for a in amounts if "." in a]
            log(f"== A8 المالية: نقطة {len(dots)} {dots[:6]} | فاصلة {len(commas)} {commas[:6]}")

            # ── التوصيل: A4 وA6 وR4-11 ──
            tap_tab(page, "التوصيل")
            body = page.evaluate("() => document.body.innerText")
            log(f"== A4 نص البطل: {'بانتظار قرارك' in body}")
            hero_val = page.evaluate(
                """() => { const h = document.querySelector('[data-section-kind=\"now\"]');
                     return h ? h.textContent.trim().slice(0, 80) : null; }""")
            sec_val = page.evaluate(
                """() => { const s = document.querySelector('[data-section-kind=\"needs-you\"] .mds-section__head, [data-section-kind=\"needs-you\"] h2, [data-section-kind=\"needs-you\"]');
                     return s ? s.textContent.trim().slice(0, 80) : null; }""")
            log(f"== A4 البطل: {hero_val!r} | رأس القسم: {sec_val!r}")

            # R4-11: صفوف التقييم — النجوم أم الدعوة؟
            stars = page.evaluate("() => document.querySelectorAll('.mds-rating, [class*=\"rating\"]').length")
            log(f"== R4-11 عناصر تقييم في التوصيل: {stars}")

            # A6: دليل السائقين — بلاطة داخل التوصيل لا تبويب
            tile = page.locator('.mds-quick-actions-tile-label', has_text="دليل السائقين").first
            tile.wait_for(state="visible", timeout=8000)
            tile.tap(timeout=8000)
            time.sleep(1.5)
            cells = page.evaluate(
                """() => [...document.querySelectorAll('.mds-filter-cell')].map(c => {
                     const n = c.querySelector('.mds-filter-cell-name');
                     const v = c.querySelector('.mds-filter-cell-value');
                     return { label: n?.textContent.trim(), value: v?.textContent.trim(),
                              h: Math.round(c.getBoundingClientRect().height),
                              vh: v ? Math.round(v.getBoundingClientRect().height) : 0 }; })""")
            log(f"== A6 خلايا الفلاتر: {cells}")

            # A11: بطاقة «قدّم كسائق»
            cta = page.evaluate("() => document.querySelector('.sim-delivery-cta')?.textContent ?? null")
            log(f"== A11 بطاقة قدّم كسائق في الدليل: {cta!r}")

            # ── A12: ورقة تفاصيل طلب مجدول ──
            tap_tab(page, "الطلبات")
            # افتح أول صف طلب مجدول (tap حقيقي)
            row = page.locator('.mds-object-row', has_text="مجدول").first
            opened = None
            try:
                row.wait_for(state="visible", timeout=5000)
                opened = (row.text_content() or "")[:60]
                row.tap(timeout=8000)
                time.sleep(1.0)
            except Exception as exc:
                log(f"== A12 لم أجد صف مجدول: {exc}")
            sheet = page.evaluate("() => document.querySelector('[data-sim-sheet], .mds-sheet-panel')?.textContent ?? null")
            log(f"== A12 فتحت صف: {opened!r}")
            log(f"== A12 نص الورقة (أول 300): {sheet[:300] if sheet else None!r}")
            log(f"== A12 الزر الأساسي «تم التسليم»: {('تم التسليم' in (sheet or ''))}")

        log("== PROBE DONE")
    finally:
        server.stop()


if __name__ == "__main__":
    main()
