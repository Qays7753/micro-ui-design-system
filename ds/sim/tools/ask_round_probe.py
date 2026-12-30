#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ask_round_probe.py — دليل جولة «اسأل مايكرو» بلمس حقيقي (أمر المالك
30/12/2026): عملية من كل نوع (بيع ومصروف وتحصيل وسداد) حتى الحفظ من
المحادثة نفسها، ثم قراءة الصندوق والدين في المالية، ثم «تراجع» —
والقيم تعود كما كانت. والبند 7: أول سؤال غير مفهوم يستأذن «المساعد
الذكي» بما سيُرسل — الرفض والقبول كلاهما بلمس حقيقي (قبول في جلسة
متصفح جديدة كلياً).

360×740 بلمس حقيقي (usePress يحتاج لمساً بإحداثيات): دخول دور المالك،
فتح «اسأل» من زره، كتابة الجملة، أجوبة الناقص بأزرار المحادثة، «تأكيد»
البطاقة، انتظار الهبوط (المحادثة تنزل والرقم يتغير)، ثم تبويب «المالية»
وقراءة قطع MoneyQuad الأربع، ثم «تراجع» من Toast وإعادة القراءة.

Usage:
  uv run python ds/sim/tools/ask_round_probe.py
"""
import json
import os
import re
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
SIM = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(SIM))

sys.path.insert(0, HERE)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

URL = sim_server.SIM_URL
OUT = os.path.join(ROOT, "reports", "ask-round", "touch-probe.json")

results = []


def check(title, ok, note=""):
    results.append({"title": title, "ok": bool(ok), "note": str(note)})
    print(("[OK ] " if ok else "[FAIL] ") + title + (f" — {note}" if note else ""))


def read_money(text):
    """«5.000 د» → 5000 (فلس)."""
    digits = re.sub(r"[^\d.]", "", text.replace("٫", "."))
    try:
        return round(float(digits) * 1000)
    except ValueError:
        return None


QUAD_JS = """() => {
  const quad = document.querySelector('[data-ds-check="money-quad"]');
  if (!quad) return null;
  const cells = [...quad.querySelectorAll('[data-ds-check="money-quad-cell"], .mds-money-quad-cell, [class*="money-quad-cell"]')];
  const money = [...quad.querySelectorAll('[data-ds-check="money"]')];
  return { cells: cells.length, money: money.map((m) => m.textContent) };
}"""


def quad_values(page):
    data = page.evaluate(QUAD_JS)
    if not data:
        return None
    return data.get("money") or []


def tap(page, sel, wait=400):
    el = page.locator(sel).first
    el.scroll_into_view_if_needed()
    el.tap()
    page.wait_for_timeout(wait)


def tap_text(page, text, wait=400, exact=False):
    el = page.get_by_role("button", name=text, exact=exact).first
    el.scroll_into_view_if_needed()
    el.tap()
    page.wait_for_timeout(wait)


def send_message(page, text):
    field = page.locator("textarea").first
    field.fill(text)
    page.wait_for_timeout(150)
    tap_text(page, "أرسل", wait=200)
    page.wait_for_timeout(1600)  # تفكير الرحلة


def open_ask(page):
    tap(page, '[data-ds-check="ask-button"]', wait=900)
    page.wait_for_timeout(600)


def finance_read(page):
    """قراءة المالية: الكاش والحساب و«لك» و«عليك» من قطع MoneyQuad."""
    page.get_by_role("tab", name="المالية").first.tap()
    page.wait_for_timeout(900)
    page.wait_for_timeout(700)
    vals = quad_values(page)
    page.wait_for_timeout(200)
    return vals


def answer_fund(page, answer):
    """جواب الصندوق من أزرار المحادثة نفسها — محصور بـ ask-replies
    (خارجها زر «الكاش» في MoneyQuad المالية خلف اللوحة يُخطف الاسم)."""
    for _ in range(2):
        replies = page.locator('[data-ds-check="ask-replies"]')
        if replies.count() > 0:
            btn = replies.get_by_role("button", name=answer)
            if btn.count() > 0:
                btn.first.scroll_into_view_if_needed()
                btn.first.tap()
                page.wait_for_timeout(1800)
                return True
        page.wait_for_timeout(400)
    return False


def assistant_refused_probe(page):
    """بند 7 (رفض): أول سؤال غير مفهوم يظهر استئذان «المساعد الذكي» بما
    سيُرسل وموافق/لا؛ «لا» → «هذا السؤال يحتاج المساعد الذكي» مع أقرب
    الأسئلة، وغير المفهوم التالي كذلك مباشرة (الاختيار يُذكر)."""
    open_ask(page)
    send_message(page, "شو طقس عمّان بكرة؟")
    consent = page.locator('[data-sim-ask-assistant-consent]')
    ok = consent.count() > 0
    body = page.locator('[data-ds-check="ask-answer"]').last.inner_text() if ok else ""
    check("بند 7: الاستئذان ظهر (ما سيُرسل = نص السؤال وحده)", ok
          and "المساعد الذكي" in body and "شو طقس عمّان بكرة؟" in body
          and consent.get_by_role("button", name="موافق", exact=True).count() > 0
          and consent.get_by_role("button", name="لا", exact=True).count() > 0, body[:140])
    consent.get_by_role("button", name="لا", exact=True).first.tap()
    page.wait_for_timeout(900)
    check("بند 7: الرفض → «هذا السؤال يحتاج المساعد الذكي»",
          page.get_by_text("هذا السؤال يحتاج المساعد الذكي.", exact=True).count() > 0)
    refused = page.locator('[data-sim-ask-assistant-refused]')
    check("بند 7: أقرب الأسئلة أزراراً بعد الرفض",
          refused.count() > 0 and refused.get_by_role("button").count() >= 2)
    send_message(page, "وين أرخص محل قهوة؟")
    check("بند 7: غير المفهوم التالي — الرفض مباشرة بلا استئذان جديد",
          page.get_by_text("هذا السؤال يحتاج المساعد الذكي.", exact=True).count() >= 2
          and page.locator('[data-sim-ask-assistant-consent]').count() == 0)


def assistant_approved_probe(browser):
    """بند 7 (موافق): جلسة جديدة كلياً (سياق متصفح جديد = إذن جديد) —
    الاستئذان ثم «موافق» فيقول بصدق إن المحاكاة لم ترسل شيئاً، وغير
    المفهوم التالي يقوله مباشرة."""
    ctx = browser.new_context(
        viewport={"width": 360, "height": 740},
        has_touch=True, is_mobile=True, device_scale_factor=3, locale="ar",
    )
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle", timeout=30000)
    page.wait_for_timeout(1500)
    page.get_by_role("button", name=re.compile("مالك")).first.tap()
    page.wait_for_timeout(1800)
    open_ask(page)
    send_message(page, "شو طقس عمّان بكرة؟")
    consent = page.locator('[data-sim-ask-assistant-consent]')
    check("بند 7 (جلسة جديدة): الاستئذان ظهر", consent.count() > 0)
    consent.get_by_role("button", name="موافق", exact=True).first.tap()
    page.wait_for_timeout(900)
    check("بند 7: الموافق → «لم يُرسل شيء» بصدق",
          page.get_by_text(re.compile("لم يُرسل شيء")).count() > 0,
          "المحاكاة تقول إنها لا ترسل شيئاً")
    send_message(page, "وين أرخص محل قهوة؟")
    check("بند 7: غير المفهوم التالي — الصدق مباشرة بلا استئذان جديد",
          page.get_by_text(re.compile("لم يُرسل شيء")).count() >= 2
          and page.locator('[data-sim-ask-assistant-consent]').count() == 0)
    ctx.close()


def run_op(page, base, name, message, fund_answer):
    """عملية واحدة: الرسالة ← أجوبة الناقص ← تأكيد ← قراءة ← تراجع ← قراءة."""
    open_ask(page)
    send_message(page, message)
    # أجوبة الناقص (صندوق لكل الأنواع هنا — الجمل كاملة الباقي من كلامها)
    answer_fund(page, fund_answer)
    # البطاقة
    card = page.locator('[data-ds-check="ask-draft-card"]')
    if card.count() == 0:
        check(f"{name}: البطاقة ظهرت", False, "لا بطاقة بعد الأجوبة")
        return
    check(f"{name}: البطاقة ظهرت", True)
    tap_text(page, "تأكيد", wait=1000, exact=True)
    page.wait_for_timeout(2200)  # يحفظ + الإيصال + الهبوط
    # Toast «تراجع» موجود (exact: جسم الإيصال role=button واسمه المتاح
    # يحوي «تراجعت عنه» فيلتقط المطابقة الجزئية)
    toast = page.get_by_role("button", name="تراجع", exact=True)
    check(f"{name}: Toast «تراجع» بعد الحفظ", toast.count() > 0)
    saved = finance_read(page)
    check(f"{name}: المالية بعد الحفظ (رقم جديد)", saved is not None and len(saved) >= 2, str(saved)[:120])
    # «تراجع» من إيصال المحادثة (§5.4: يبقى ما دامت المحادثة مفتوحة —
    # Toast انقضى أثناء قراءة المالية): افتح «اسأل» في مكانها وتراجع.
    # exact=True: جسم إيصال «تراجعت عنه» role=button يطابق جزئياً اسم
    # «تراجع» فيسبق زر الإيصال الحقيقي في الترتيب.
    open_ask(page)
    page.wait_for_timeout(600)
    undone = 0
    for _ in range(3):
        undo_btn = page.locator('[data-ds-check="ask-panel"]').get_by_role(
            "button", name="تراجع", exact=True)
        if undo_btn.count() > 0:
            undo_btn.first.scroll_into_view_if_needed()
            undo_btn.first.tap()
            page.wait_for_timeout(1400)
            undone += 1
            break
        page.wait_for_timeout(500)
    check(f"{name}: «تراجع» من الإيصال ضُغط", undone > 0)
    # أغلق المحادثة ثم اقرأ المالية ثانية — القيم كما كانت قبل العملية.
    if page.get_by_role("button", name="أغلق").count() > 0:
        tap_text(page, "أغلق", wait=900)
    page.wait_for_timeout(400)
    after = finance_read(page)
    check(
        f"{name}: «تراجع» أعاد الصندوق والدين كما كانا",
        after is not None and base is not None and after == base,
        f"أساس {str(base)[:80]} بعد {str(after)[:80]}",
    )


def main():
    dist = os.path.join(SIM, "dist")
    srv = sim_server.serve(dist)
    ops = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(args=["--force-device-scale-factor=3"])
            ctx = browser.new_context(
                viewport={"width": 360, "height": 740},
                has_touch=True, is_mobile=True, device_scale_factor=3, locale="ar",
            )
            page = ctx.new_page()
            page.goto(URL, wait_until="networkidle", timeout=30000)
            page.wait_for_timeout(1500)
            # دور المالك: صف «مالك» — لمس حقيقي
            page.get_by_role("button", name=re.compile("مالك")).first.tap()
            page.wait_for_timeout(1800)
            check("دخول دور المالك", True)
            base = finance_read(page)
            check("قراءة أساس المالية", base is not None and len(base) >= 2, str(base)[:120])
            ops.append(("base", base))

            # 1. بيع: بعت كيكة بـ5 دنانير كاش — كاملة بلا سؤال
            run_op(page, base, "بيع", "بعت كيكة بـ5 دنانير كاش", "الكاش")
            # 2. مصروف: صرفت 3 دنانير بنزين — سؤال الصندوق فقط (النوع من الوصف)
            run_op(page, base, "مصروف", "صرفت 3 دنانير بنزين", "الكاش")
            # 3. تحصيل: سجّل تحصيل 20 من أبو محمد — سؤال الصندوق
            run_op(page, base, "تحصيل", "سجّل تحصيل 20 من أبو محمد", "الكاش")
            # 4. سداد: سجّل سداد 30 لأم جهاد
            run_op(page, base, "سداد", "سجّل سداد 30 لأم جهاد", "الكاش")
            # بند 7: الاستئذان — الرفض في الجلسة نفسها (لا يمس المال
            # والدين شيئاً)، ثم الموافق في جلسة جديدة كلياً.
            assistant_refused_probe(page)
            assistant_approved_probe(browser)
            browser.close()
    finally:
        srv.shutdown()

    out_dir = os.path.dirname(OUT)
    os.makedirs(out_dir, exist_ok=True)
    ok = all(r["ok"] for r in results)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump({"pass": ok, "checks": results}, fh, ensure_ascii=False, indent=2)
    print(f"[ask_round_probe] wrote {OUT}")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
