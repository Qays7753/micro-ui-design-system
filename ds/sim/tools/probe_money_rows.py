#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe_money_rows — قياس الأسماء الطويلة في شاشات المال (البندان 215
و216 — أمر المالك 27/12 الجزء 2): اسم المنتج سطران قبل القص، والكمية
«× N» والمبلغ كاملان دائماً — رقم مقصوص رقم خاطئ.

الشاشات الخمس: «الحركات»، تفاصيل الحركة، «لك وعليك» (مين عليه لك /
لمين عليك)، «الصناديق»، «هذا الأسبوع» — ومعها مسار «راجع فلوسك» من
الصناديق (بطاقات الطلبات فيها الاسم والكمية «× 600» والمبلغ معاً).

يبني بـVITE_MONEY_NEXT=1 (نمط القياس الموثق في featureFlags.ts — على
main المفتاح false) ثم يقيس على كروميوم بعرضين 320 و360:

  - كل عنصر نص فيه رقم: لا يُقص أفقياً أبداً (لا ellipsis ولا قص
    حاوية) ولا يخرج من الشاشة — المبالغ والكميات والتواريخ.
  - عنوان الصف الطويل (اسم المنتج/الملاحظة): الكلامب سطران ثم «…»
    لا سطر واحد — ويُبلَّغ عن كل عنوان مقصوص بسطر واحد مع نصه.
  - سطر «ملاحظة» في تفاصيل الحركة (V01 ‏.ln): نص طويل بلا قص رقم.

Usage: uv run python probe_money_rows.py [--keep-build]
Writes reports/money-rows/measure.json
"""
import glob
import re
import json
import os
import subprocess
import sys
import time

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(TOOLS)), 'tools', 'ds-gates'))
import sim_server  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.abspath(os.path.join(TOOLS, "..", "..", ".."))
DIST = os.path.join(os.path.dirname(TOOLS), "dist")
OUT = os.path.join(ROOT, "reports", "money-rows")
PORT = 5112
URL = f"http://127.0.0.1:{PORT}/micro-ui-design-system/"
WIDTHS = (320, 360)

# ── فحص الشاشة: كل نص فيه رقم غير مقصوص + العناوين الطويلة ──
AUDIT = r"""(() => {
  const vw = window.innerWidth;
  const out = { clippedNumbers: [], oneLineTitles: [], overflows: [], titles: [] };
  const hasDigit = (t) => /[0-9٠-٩]/.test(t);
  const walk = (el) => {
    for (const node of el.querySelectorAll('*')) {
      if (node.closest('[aria-hidden="true"]')) continue;
      // mds-visually-hidden / sr-only: نص القارئ وحده (1px بقص متعمد) — ليس نصاً مرئياً
      if (/visually-hidden|sr-only/.test((node.className || '').toString())) continue;
      const cs = getComputedStyle(node);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const text = (node.childNodes.length && [...node.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) ? node.textContent : '').trim();
      if (!text) continue;
      const r = node.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const where = node.tagName.toLowerCase() + '.' + ((node.className || '').toString().split(' ').filter(Boolean).slice(0, 2).join('.'));
      // (1) رقم مقصوص: النص فيه رقم والعنصر نفسه يقصه (ellipsis أو hidden)
      if (hasDigit(text) && node.scrollWidth > node.clientWidth + 1 && cs.overflowX !== 'visible' && node.clientWidth > 4) {
        out.clippedNumbers.push({ text: text.slice(0, 60), sw: node.scrollWidth, cw: node.clientWidth, where });
      }
      // (2) رقم خارج الشاشة أفقياً
      if (hasDigit(text) && (r.left < -1 || r.right > vw + 1)) {
        out.overflows.push({ text: text.slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), where });
      }
      // (3) العناوين (صفوف وبطاقات): سطر واحد ب«…» مع نص طويل
      const isTitle = /title|label|-name|__text|route/.test((node.className || '').toString());
      if (isTitle && text.length > 22) {
        const lh = parseFloat(cs.lineHeight) || 20;
        const lines = Math.round(r.height / lh);
        const clamp = cs.webkitLineClamp;
        out.titles.push({ text: text.slice(0, 50), lines, clamp: clamp && clamp !== 'none' ? clamp : null, h: Math.round(r.height), where });
        if (lines === 1 && node.scrollWidth > node.clientWidth + 1) {
          out.oneLineTitles.push({ text: text.slice(0, 60), sw: node.scrollWidth, cw: node.clientWidth, where });
        }
      }
    }
    return out;
  };
  walk(document.querySelector('[data-sim-screen-body]') || document.body);
  return out;
})()"""


def tap(page, selector=None, role=None, name=None, index=0, timeout=9000):
    loc = page.get_by_role(role, name=name) if role else page.locator(selector)
    loc.nth(index).wait_for(state="visible", timeout=timeout)
    loc.nth(index).scroll_into_view_if_needed()
    time.sleep(0.15)
    box = loc.nth(index).bounding_box()
    page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

def enter_owner_finance(page, fresh=True):
    page.goto(URL, wait_until="networkidle")
    if fresh:
        page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
    tap(page, role="button", name="Zman Greens")
    time.sleep(1.0)
    tap(page, role="tab", name="المالية")
    time.sleep(0.9)


def build_money_next():
    """بناء القياس بالمفتاح مفتوحاً (VITE_MONEY_NEXT=1 — نمط featureFlags)."""
    env = dict(os.environ, VITE_MONEY_NEXT="1")
    r = subprocess.run(
        ["npx", "vite", "build"], cwd=os.path.dirname(TOOLS), env=env,
        capture_output=True, text=True, timeout=600,
    )
    if r.returncode != 0:
        print(r.stdout[-1500:])
        print(r.stderr[-800:])
        sys.exit("فشل بناء القياس")


def rebuild_closed():
    env = {k: v for k, v in os.environ.items() if k != "VITE_MONEY_NEXT"}
    subprocess.run(
        ["npx", "vite", "build"], cwd=os.path.dirname(TOOLS), env=env,
        capture_output=True, text=True, timeout=600, check=False,
    )


def main():
    os.makedirs(OUT, exist_ok=True)
    build_money_next()
    sim_server.serve(DIST, PORT)
    report = {"widths": WIDTHS, "cases": []}
    defects = []

    def check(case, w, audit):
        entry = {"case": f"{case}@{w}", "audit": audit}
        report["cases"].append(entry)
        for n in audit.get("clippedNumbers", []):
            defects.append(f"{case}@{w}: رقم مقصوص «{n['text']}» {n['sw']}>{n['cw']} في {n['where']}")
        for n in audit.get("overflows", []):
            defects.append(f"{case}@{w}: رقم خارج الشاشة «{n['text']}» left={n['left']} right={n['right']} في {n['where']}")
        for n in audit.get("oneLineTitles", []):
            defects.append(f"{case}@{w}: عنوان طويل مقصوص بسطر واحد «{n['text']}» {n['sw']}>{n['cw']} في {n['where']}")

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for w in WIDTHS:
            ctx = browser.new_context(viewport={"width": w, "height": 720}, has_touch=True, is_mobile=True)
            page = ctx.new_page()

            # ── (أ) المالية: هذا الأسبوع + لك وعليك + آخر الحركات ──
            enter_owner_finance(page)
            check("المالية-هذا-الأسبوع", w, page.evaluate(AUDIT))
            # «مين عليه لك» / «لمين عليك»
            for sec in ("finance-for-you", "finance-against-you"):
                el = page.locator(f"#{sec}")
                if el.count():
                    el.scroll_into_view_if_needed()
                    time.sleep(0.3)
                    check(f"لك-وعليك-{sec}", w, page.evaluate(AUDIT))
            # قسم الحركات (آخر 5) ثم شاشة «الحركات» كاملة
            page.get_by_text("الحركات", exact=True).first.scroll_into_view_if_needed()
            time.sleep(0.3)
            check("المالية-قسم-الحركات", w, page.evaluate(AUDIT))
            tap(page, role="button", name="الكل")
            page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=9000)
            time.sleep(0.8)
            check("شاشة-الحركات", w, page.evaluate(AUDIT))

            # ── (ب) تفاصيل الحركة: الصف ذو أطول عنوان (أطول ملاحظة/اسم) ──
            page.goto(URL, wait_until="networkidle")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
            tap(page, role="button", name="Zman Greens")
            time.sleep(1.0)
            tap(page, role="tab", name="المالية")
            time.sleep(0.9)
            # شاشة الحركات كاملة ثم الصف الأطول عنواناً
            page.get_by_text("الحركات", exact=True).first.scroll_into_view_if_needed()
            time.sleep(0.3)
            tap(page, role="button", name="الكل")
            page.wait_for_selector('[data-sim-screen-body="movements"]', timeout=9000)
            time.sleep(0.8)
            longest = page.evaluate("""() => {
              let bestIdx = -1, bestLen = -1;
              document.querySelectorAll('.mds-movement-row').forEach((row, i) => {
                const t = row.querySelector('.mds-object-row-title');
                if (!t) return;
                if (t.textContent.length > bestLen) { bestLen = t.textContent.length; bestIdx = i; }
              });
              return bestIdx;
            }""")
            if longest >= 0:
                lrow = page.locator(".mds-movement-row").nth(longest)
                lrow.scroll_into_view_if_needed()
                time.sleep(0.3)
                box = lrow.bounding_box()
                page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
                page.wait_for_selector(".mds-sheet-panel, [data-sim-sheet]", timeout=9000)
                time.sleep(0.8)
                check("تفاصيل-الحركة-أطول-ملاحظة", w, page.evaluate(AUDIT))
                page.keyboard.press("Escape")
                page.wait_for_selector(".mds-sheet-panel, [data-sim-sheet]", state="detached", timeout=9000)
                time.sleep(0.5)

            # ── (ب٢) ورقة دين من «مين عليه لك» (لك وعليك) ──
            enter_owner_finance(page)
            drow = page.locator("#finance-for-you .mds-balance-row").first
            drow.wait_for(state="visible", timeout=9000)
            drow.scroll_into_view_if_needed()
            time.sleep(0.3)
            b4 = drow.bounding_box()
            if b4:
                page.touchscreen.tap(b4["x"] + b4["width"] / 2, b4["y"] + b4["height"] / 2)
                page.wait_for_selector(".mds-sheet-panel, [data-sim-sheet]", timeout=9000)
                time.sleep(0.8)
                check("ورقة-دين-لك-وعليك", w, page.evaluate(AUDIT))
                page.keyboard.press("Escape")
                page.wait_for_selector(".mds-sheet-panel, [data-sim-sheet]", state="detached", timeout=9000)
                time.sleep(0.5)

            # ── (ج) الصناديق (شاشة funds خلف المفتاح: زر «في صندوقين» في البطاقة) ──
            tap(page, role="button", name="في صندوقين", timeout=12000)
            page.wait_for_selector('[data-sim-screen-body="funds"], .sim-funds', timeout=9000)
            time.sleep(0.8)
            check("شاشة-الصناديق", w, page.evaluate(AUDIT))
            # ورقة صندوق: حركاته
            fr = page.locator(".mds-object-row, [data-ds-check='object-row']")
            if fr.count():
                fr.first.scroll_into_view_if_needed()
                time.sleep(0.3)
                b2 = fr.first.bounding_box()
                page.touchscreen.tap(b2["x"] + b2["width"] / 2, b2["y"] + b2["height"] / 2)
                time.sleep(0.8)
                check("ورقة-صندوق", w, page.evaluate(AUDIT))
                page.keyboard.press("Escape")
                time.sleep(0.5)

            # ── (د) راجع فلوسك: بطاقات الطلبات (الاسم + الكمية + المبلغ) ──
            # البندانان 215/216: حقن أجوبة مراجعة للطلبات الثلاثة الأسوأ في
            # البيانات (الأطول اسماً 1232 وأكبر كمية 1221 و1236 بـ×600) لتظهر
            # بطاقاتها في المراجعة (المُجاب يبقى في الخطوة) — قياس أسوأ حالة.
            page.goto(URL, wait_until="networkidle")
            page.evaluate("() => window.localStorage.clear()")
            page.reload(wait_until="networkidle")
            page.wait_for_selector("[data-sim-role-screen]", timeout=12000)
            tap(page, role="button", name="Zman Greens")
            time.sleep(1.2)
            injected = page.evaluate("""() => {
              const key = Object.keys(window.localStorage).find((k) => k.startsWith('micro-sim:v'));
              if (!key) return false;
              const snap = JSON.parse(window.localStorage.getItem(key));
              snap.state.reviews.orders = Object.assign({}, snap.state.reviews.orders,
                { 1221: 'stillOpen', 1236: 'stillOpen', 1232: 'stillOpen' });
              window.localStorage.setItem(key, JSON.stringify(snap));
              return true;
            }""")
            page.reload(wait_until="networkidle")
            time.sleep(1.0)
            # التطبيق يستأنف من شاشة الأدوار — ادخل بلا مسح (الحفظ محقون)
            enter_owner_finance(page, fresh=False)
            btn = page.get_by_role("button", name="راجع فلوسك")
            if btn.count():
                btn.first.scroll_into_view_if_needed()
                time.sleep(0.3)
                b3 = btn.first.bounding_box()
                page.touchscreen.tap(b3["x"] + b3["width"] / 2, b3["y"] + b3["height"] / 2)
                time.sleep(1.0)
                check("راجع-فلوسك-بأسوأ-البيانات", w, page.evaluate(AUDIT))
                # الكمية ×600 ظاهرة كاملة نصاً في الشاشة
                has600 = page.get_by_text("× 600").count()
                if not has600:
                    defects.append(f"راجع-فلوسك@{w}: «× 600» غير ظاهرة رغم حقن الطلبين")
                if not injected:
                    defects.append(f"راجع-فلوسك@{w}: فشل حقن حالة المراجعة")
            else:
                defects.append(f"راجع-فلوسك@{w}: لم يُجد زر الدخول")
            ctx.close()
        browser.close()

    report["defects"] = defects
    with open(os.path.join(OUT, "measure.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print(f"العيوب ({len(defects)}):")
    for d in defects:
        print("  -", d)
    print("PASS" if not defects else "DEFECTS FOUND")
    if "--keep-build" not in sys.argv:
        rebuild_closed()
    sys.exit(0 if not defects else 1)


if __name__ == "__main__":
    main()
