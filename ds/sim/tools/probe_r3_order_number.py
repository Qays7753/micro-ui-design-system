#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_r3_order_number — أمر الجولة 3 البند 5: رقم الطلب.
- أول طلب في مشروع فارغ 1001 (أرضية 1000 في nextOrderId)، ويزيد واحداً،
  ولا يتكرر بعد الإلغاء (الطلب الملغى يبقى برقمه).
- لا شاشة تفترض أربع خانات: جرّب 10000 — ظاهر كاملاً في الصف والتفاصيل
  والبحث، بلا تغيير في شكلها.

يقيس بلمس حقيقية على chromium ‏360×780 (المفاتيح كما هي على main):
- المشهد 1: مشروع بلا طلبات (لقطة localStorage فارغة الطلبات) — «+» ثم
  نموذج «بيع أو طلب»: منتج من «إضافة منتج»، تاريخ «غداً»، «حفظ» —
  فيظهر «طلب 1001» في صف القائمة، وفتحه يظهر رقمه في تفاصيله، والبحث
  «1001» يجده.
- المشهد 2: طلب وحيد رقمه 10000 (لقطة مزروعة) — الصف يظهر «طلب 10000»
  كاملاً غير مقصوص (قطر السطر لا يفيض)، والتفاصيل تظهر رقمه، والبحث
  «10000» يجده.
Usage: uv run python ds/sim/tools/probe_r3_order_number.py
"""
import json
import os
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import sim_server  # noqa: E402

os.environ.setdefault("PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS", "1")
from playwright.sync_api import sync_playwright  # noqa: E402

DIST = os.path.join(os.path.dirname(TOOLS), "dist")
PORT = 5107
sim_server.serve(DIST, PORT)
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"

RESULTS = []
OK_ALL = True


def check(title, ok, note=""):
    global OK_ALL
    RESULTS.append({"الخطوة": title, "ماذا حدث": note, "النتيجة": bool(ok)})
    print(f"[{'OK ' if ok else 'FAIL'}] {title}" + (f" — {note}" if note else ""))
    if not ok:
        OK_ALL = False


def settle(page, ms=650):
    page.wait_for_timeout(ms)
    page.evaluate(
        "() => document.querySelectorAll('.sim-screen-layer')"
        ".forEach((l) => l.getAnimations({subtree:true}).forEach((a) => {"
        " try { if (a.effect && a.effect.getComputedTiming().iterations !== Infinity) a.finish(); }"
        " catch (e) {} }))"
    )


def tap(page, loc, settle_ms=700):
    loc.scroll_into_view_if_needed()
    settle(page, 150)
    box = loc.bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    settle(page, settle_ms)


def seed(page, state):
    page.evaluate(
        "(state) => window.localStorage.setItem('micro-sim:v5', JSON.stringify({ version: 5, state }))",
        state,
    )


def run_scene(pw, title, state, steps):
    print(f"\n=== {title} ===")
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={"width": 360, "height": 780}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto(URL, wait_until="networkidle")
    page.evaluate("() => window.localStorage.clear()")
    seed(page, state)
    page.reload(wait_until="networkidle")
    settle(page, 500)
    owner = page.locator(".mds-object-row", has_text="مالك").first
    owner.wait_for(state="visible", timeout=9000)
    tap(page, owner, 1000)
    tab = page.locator(".mds-tab", has_text="الطلبات").first
    tab.wait_for(state="visible", timeout=9000)
    tap(page, tab, 1000)
    steps(page)
    page.close()
    ctx.close()
    browser.close()


def verify_row_details_search(page, number):
    """الصف والتفاصيل والبحث: الرقم ظاهر كاملاً بلا تغيير في الشكل."""
    # الصف: «طلب N» في قائمة اليوم (أو غداً) — كامل غير مقصوص
    # أعمق عنصر يحمل النص نفسه (سطر الصف الذي فيه الرقم): لا قصّ فيه
    m = page.evaluate(
        """(n) => {
          // سطر الصف: جزء التسمية الذي يحمل «طلب N» مباشرة
          const el = [...document.querySelectorAll('.mds-order-row-caption-part, .mds-object-row-caption span, span')].find((e) => (e.textContent||'').includes(`طلب ${n}`));
          if (!el) return { found: false };
          const r = el.getBoundingClientRect();
          return { found: true, clipped: el.scrollWidth > el.clientWidth + 1, visible: r.width > 0 && r.right > 0 && r.left <= 360, w: Math.round(r.width) };
        }""",
        number,
    )
    ok_row = isinstance(m, dict) and m.get("found") and not m.get("clipped") and m.get("visible")
    check(f"الصف: «طلب {number}» ظاهر غير مقصوص", ok_row, str(m))
    # التفاصيل: فتح الصف يظهر الرقم
    tap(page, page.locator(f"text=طلب {number}").first, 900)
    detail = page.evaluate(
        """(n) => {
          const sheet = [...document.querySelectorAll('.mds-sheet')].at(-1);
          const page2 = document.querySelector('.sim-order-page, [data-sim-screen-body]');
          const hay = (sheet ?? page2 ?? document.body).innerText || '';
          return hay.includes(`طلب ${n}`);
        }""",
        number,
    )
    check(f"التفاصيل: رقم الطلب {number} ظاهر", detail is True)
    # إغلاق التفاصيل ثم البحث (مربع البحث في الشريط — K1.3: المفتاح
    # مطفأ فالبحث القائم في ContextBar، والنتائج تحت الشريط)
    close = page.locator('.mds-sheet button[aria-label="إغلاق"], .mds-sheet button[aria-label]').first
    if close.count():
        tap(page, close, 700)
    box = page.locator(".mds-context-bar-box--search").first
    if box.count():
        tap(page, box, 900)
        inp = page.locator('input[aria-label*="ابحث في"]')
        inp.fill(str(number))
        settle(page, 1000)
        found = page.evaluate(
            "(n) => (document.querySelector('.mds-context-bar-below')?.innerText ?? '').includes(`طلب ${n}`)",
            number,
        )
        check(f"البحث: «{number}» يجد الطلب", found is True)
        cancel = page.locator('button:has-text("إلغاء")').first
        if cancel.count():
            tap(page, cancel, 600)
    else:
        check(f"البحث: «{number}» يجد الطلب", False, "مربع البحث غير موجود")


def scene_empty_project(page):
    """أول طلب في مشروع فارغ = 1001 عبر النموذج الحقيقي."""
    # «+» يفتح نموذج «بيع أو طلب»
    tap(page, page.locator('button[aria-label*="أضف طلباً"]').first, 900)
    form_open = page.evaluate("() => Boolean(document.querySelector('[role=dialog][aria-label=\"بيع أو طلب\"]'))")
    check("«+» فتح نموذج «بيع أو طلب»", form_open is True)
    # إضافة منتج
    tap(page, page.locator('button:has-text("إضافة منتج")').first, 700)
    pick = page.locator('[role=dialog][aria-label="إضافة منتج"] input').first
    pick.fill("توزيعة عصارية")
    settle(page, 500)
    tap(page, page.locator('[role=dialog][aria-label="إضافة منتج"] button:has-text("توزيعة عصارية")').first, 700)
    # محرر البند «تعديل البند» يفتح — «حفظ» في حواره هو
    save_line = page.locator('[role=dialog][aria-label="تعديل البند"] button:has-text("حفظ")').first
    if save_line.count():
        tap(page, save_line, 700)
    # تاريخ «غداً» ثم «حفظ» في شريط الحفظ
    tap(page, page.locator('[role=dialog][aria-label="بيع أو طلب"] button:has-text("غداً")').first, 500)
    # شريط الحفظ: «حفظ» (الأخير — «حفظ فقط» يسبقه)
    tap(page, page.locator('[role=dialog][aria-label="بيع أو طلب"] button:has-text("حفظ")').last, 1200)
    # الطلب الجديد: 1001
    verify_row_details_search(page, "1001")


def scene_ten_thousand(page):
    """طلب وحيد رقمه 10000 — بلا افتراض أربع خانات."""
    verify_row_details_search(page, "10000")


def main():
    order_10000 = {
        "id": "10000",
        "project": "yasmine",
        "customer": "سلمى الحوراني",
        "content": "توزيعة مخصصة — أشكال تغليف",
        "price": None,
        "dueDate": "2026-11-27",
        "time": "16:00",
        "durationMinutes": None,
        "status": "scheduled",
        "lines": [{"product": "توزيعة مخصصة — أشكال تغليف", "qty": 1, "unit": "طلب", "price": None}],
    }
    with sync_playwright() as pw:
        run_scene(pw, "مشروع فارغ: أول طلب 1001", {"orders": []}, scene_empty_project)
        run_scene(pw, "رقم من خمس خانات: 10000", {"orders": [order_10000]}, scene_ten_thousand)
    out = os.path.normpath(os.path.join(os.path.dirname(TOOLS), "..", "..", "reports", "r7-round2", "r3-order-number.json"))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pass": OK_ALL, "checks": RESULTS}, f, ensure_ascii=False, indent=1)
    print(("PASS" if OK_ALL else "FAIL") + " — " + out)
    sys.exit(0 if OK_ALL else 1)


main()
