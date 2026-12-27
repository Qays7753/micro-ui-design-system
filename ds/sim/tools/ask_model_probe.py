#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ask_model_probe.py — دليل مطابقة «اسأل» (الوكيل الخامس، أمر 27/12 الجزء 1):

يفتح النموذج docs/design-system/ask-chat/MICRO-ASK-journey.html وبناء
المحاكاة على العرض المعطى (360 و320) ويمشي رحلة واحدة نفسها في
كليهما (البداية ← سؤال بجوابه المحسوب ← رحلة الفعل: المبلغ ← الصندوق
← البطاقة ← التعديل ← الحفظ ← الإيصال والToast)، ويقيس كل عنصر ظاهر:
الموضع والعرض والارتفاع وحجم الخط ووزنه. أكبر فرق مسموح بكسلان.

النموذج يُساق عبر واجهته (P.send/P.put/P.gal + P.still(true) لتثبيت
الحركة)، والبناء باللمس الحقيقي (usePress يحتاج لمساً بإحداثيات).

Usage:
  uv run python tools/run_gate.py ask_model_probe [chromium|webkit] [360|320]
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
MODEL_PATH = os.path.join(REPO, "docs", "design-system", "ask-chat", "MICRO-ASK-journey.html")
VIEWPORTS = {"360": (360, 740), "320": (320, 640)}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"
TOL = 2


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser("~/.cache/ms-playwright/webkit-*")))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], "minibrowser-wpe", "sys")
    egl_vendor, dri = os.path.join(sysdir, "egl_vendor"), os.path.join(sysdir, "lib", "dri")
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        "PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS": "1",
        "EGL_PLATFORM": "surfaceless",
        "LIBGL_ALWAYS_SOFTWARE": "1",
        "LIBGL_ALWAYS_INDIRECT": "0",
        "__EGL_VENDOR_LIBRARY_DIRS": egl_vendor,
        "LIBGL_DRIVERS_PATH": dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


MEASURE = """([sel, originSel]) => {
  const origin = document.querySelector(originSel);
  if (!origin) return null;
  const o = origin.getBoundingClientRect();
  const el = document.querySelector(sel);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  return {
    x: +(r.x - o.x).toFixed(1), y: +(r.y - o.y).toFixed(1),
    w: +r.width.toFixed(1), h: +r.height.toFixed(1),
    fs: cs.fontSize, fw: cs.fontWeight, col: cs.color, bg: cs.backgroundColor,
    radius: cs.borderRadius, pb: cs.paddingBlock, brd: cs.borderTopWidth + ' ' + cs.borderTopColor,
  };
}"""

MODEL_ORIGIN = "#ph"
SIM_ORIGIN = ".mds-ask-panel"


# (الحالة، الدور، منتقي النموذج، منتقي البناء)
PAIRS = [
    # البداية
    ("landing", "welcome cluster", ".em", ".mds-ask-panel-welcome"),
    ("landing", "welcome symbol", ".em .sym", ".mds-ask-panel-welcome-mark"),
    ("landing", "welcome text", ".em h1", ".mds-ask-panel-welcome-text"),
    ("landing", "suggestions row", ".sg", ".mds-ask-panel-suggestions"),
    ("landing", "suggestion chip", ".sg button", ".mds-ask-suggestion"),
    ("landing", "composer box", ".bx", ".mds-ask-panel-box"),
    ("landing", "composer field", ".bx textarea", ".mds-ask-panel-field"),
    ("landing", "mic button", ".bx .gb", ".mds-ask-panel-actions button"),
    # رأس
    ("landing", "header row", ".hd", ".mds-ask-panel-header"),
    ("landing", "context chip line1", ".ctx b", ".mds-ask-context-chip-line"),
    ("landing", "context chip caption", ".ctx small", ".mds-ask-context-chip-caption"),
    ("landing", "history button", ".ib[aria-label='المحادثات السابقة']", ".mds-ask-panel-history"),
    ("landing", "close button", "#cls", ".mds-ask-panel-close"),
    ("landing", "welcome area", ".em", ".mds-ask-panel-conversation--empty"),
]


def wait_sel(page, sel, timeout=9000):
    page.wait_for_selector(sel, timeout=timeout, state="attached")
    time.sleep(0.25)


def measure(page, sel, origin):
    try:
        return page.evaluate(MEASURE, (sel, origin))
    except Exception:
        return None


def model_walk(page):
    """يمشي رحلة النموذج نفسها ويعيد مقاييس كل حالة مطلوبة."""
    page.evaluate("P.still(true)")
    time.sleep(0.4)
    out = {}
    for _state, _role, msel, _ssel in PAIRS:
        if _state == "landing":
            out.setdefault("landing", {})[_role] = measure(page, msel, MODEL_ORIGIN)

    # سؤال بجوابه المحسوب
    page.evaluate("P.send('كم دخل هذا الأسبوع؟')")
    wait_sel(page, ".res")
    out["q-answer"] = {
        "user message": measure(page, ".me", MODEL_ORIGIN),
        "user bubble": measure(page, ".me", MODEL_ORIGIN),
        "answer block": measure(page, ".an", MODEL_ORIGIN),
        "answer text": measure(page, ".an p", MODEL_ORIGIN),
        "computed result": measure(page, ".res", MODEL_ORIGIN),
        "computed number": measure(page, ".res b", MODEL_ORIGIN),
        "computed caption": measure(page, ".res span", MODEL_ORIGIN),
        "how link": measure(page, ".lnk", MODEL_ORIGIN),
        "copy button": measure(page, ".cp", MODEL_ORIGIN),
        "copy row": measure(page, ".cp", MODEL_ORIGIN),
    }
    # رحلة الفعل: المبلغ
    page.evaluate("P.send('سجّل مصروف طباعة ملصقات')")
    wait_sel(page, ".am")
    out["amount"] = {
        "amount row": measure(page, ".am", MODEL_ORIGIN),
        "amount input": measure(page, ".am input", MODEL_ORIGIN),
        "keyboard button": measure(page, ".bx .gb", MODEL_ORIGIN),
        "composer box": measure(page, ".bx", MODEL_ORIGIN),
        "question text": measure(page, ".an p", MODEL_ORIGIN),
    }
    # المبلغ بعد كتابته
    page.evaluate("() => { const i = document.querySelector('.am input'); i.value = '7.000'; i.dispatchEvent(new Event('input', {bubbles:true})); }")
    page.evaluate("() => document.querySelector('.bx .gb').click()")
    wait_sel(page, ".rp")
    out["fund"] = {
        "replies row": measure(page, ".rp", MODEL_ORIGIN),
        "reply button": measure(page, ".rp button", MODEL_ORIGIN),
    }
    # البطاقة
    page.evaluate("() => document.querySelector('.rp button').click()")
    wait_sel(page, ".cd")
    out["card-pending"] = {
        "card": measure(page, ".cd", MODEL_ORIGIN),
        "card header": measure(page, ".ch", MODEL_ORIGIN),
        "card badge": measure(page, ".bd", MODEL_ORIGIN),
        "card badge label": measure(page, ".bd", MODEL_ORIGIN),
        "card title": measure(page, ".ch > span", MODEL_ORIGIN),
        "card value": measure(page, ".kv", MODEL_ORIGIN),
        "card row": measure(page, ".rw", MODEL_ORIGIN),
        "primary button": measure(page, ".bs .b", MODEL_ORIGIN),
        "secondary buttons": measure(page, ".b2", MODEL_ORIGIN),
    }
    # التعديل
    page.evaluate("() => document.querySelector('[data-a=ed]').click()")
    wait_sel(page, ".fa")
    out["card-editing"] = {
        "amount editor": measure(page, ".fa", MODEL_ORIGIN),
        "done button": measure(page, "[data-a=dn]", MODEL_ORIGIN),
        "back button": measure(page, "[data-a=bk]", MODEL_ORIGIN),
    }
    page.evaluate("() => document.querySelector('[data-a=dn]').click()")
    wait_sel(page, "[data-a=ok]")
    # الحفظ
    page.evaluate("() => document.querySelector('[data-a=ok]').click()")
    wait_sel(page, ".rc")
    out["saved"] = {
        "receipt": measure(page, ".rc", MODEL_ORIGIN),
        "receipt mark": measure(page, ".rc .st", MODEL_ORIGIN),
        "undo button": measure(page, ".rc button", MODEL_ORIGIN),
    }
    return out


def sim_walk(page, engine):
    """يمشي الرحلة نفسها في بناء المحاكاة باللمس الحقيقي."""
    out = {}
    page.goto(URL, wait_until="networkidle")
    page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
    time.sleep(0.9)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
    page.wait_for_selector(".mds-context-bar", timeout=9000)
    time.sleep(1.2)

    def tap(sel):
        box = page.locator(sel).first.bounding_box(timeout=6000)
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

    def type_field(text):
        # نمط المستودع القائم (touch_audit نفسه): fill لا نقرَ ولا تركيز —
        # لا يتأثر بإزاحة التخطيط أثناء دخول الاقتراحات.
        page.locator(".mds-ask-panel-field").first.fill(text, timeout=8000)
        got = page.evaluate("() => document.querySelector('.mds-ask-panel-field').value")
        if got != text:
            raise RuntimeError(f"fill لم يثبت: «{got}»")

    tap("[data-sim-ask-target]")
    page.wait_for_selector(".mds-ask-panel", timeout=9000)
    time.sleep(1.4)
    for _state, _role, _msel, ssel in PAIRS:
        if _state == "landing":
            out.setdefault("landing", {})[_role] = measure(page, ssel, SIM_ORIGIN)

    # سؤال بجوابه المحسوب
    type_field("كم دخل هذا الأسبوع؟")
    tap(".mds-ask-panel-send")
    page.wait_for_selector(".mds-ask-computed", timeout=15000)
    time.sleep(0.6)
    out["q-answer"] = {
        "user message": measure(page, ".mds-ask-user-message-well", SIM_ORIGIN),
        "user bubble": measure(page, ".mds-ask-user-message-well", SIM_ORIGIN),
        "answer block": measure(page, ".mds-ask-answer", SIM_ORIGIN),
        "answer text": measure(page, ".mds-ask-answer-body p", SIM_ORIGIN),
        "computed result": measure(page, ".mds-ask-computed", SIM_ORIGIN),
        "computed number": measure(page, ".mds-ask-computed-value", SIM_ORIGIN),
        "computed caption": measure(page, ".mds-ask-computed-context", SIM_ORIGIN),
        "how link": measure(page, ".mds-ask-computed-link", SIM_ORIGIN),
        "copy button": measure(page, ".mds-ask-actions .mds-ask-action", SIM_ORIGIN),
        "copy row": measure(page, ".mds-ask-actions", SIM_ORIGIN),
    }
    # رحلة الفعل: المبلغ
    type_field("سجّل مصروف طباعة ملصقات")
    tap(".mds-ask-panel-send")
    # السؤال يصل بعد التفكير (النموذج: القول ثم مربع المبلغ) — الانتظار
    # للسؤال نفسه لا لوضع المبلغ الذي يسبقه في البناء.
    page.wait_for_selector(".mds-ask-answer:has-text('كم دفعت؟')", timeout=12000)
    page.wait_for_selector(".mds-ask-panel-amount-input", timeout=6000)
    time.sleep(0.6)
    out["amount"] = {
        "amount row": measure(page, ".mds-ask-panel-amount", SIM_ORIGIN),
        "amount input": measure(page, ".mds-ask-panel-amount-input", SIM_ORIGIN),
        "keyboard button": measure(page, ".mds-ask-panel-keyboard", SIM_ORIGIN),
        "composer box": measure(page, ".mds-ask-panel-box", SIM_ORIGIN),
        "question text": measure(page, ".sim-ask-turn:last-child .mds-ask-answer-body p", SIM_ORIGIN),
    }
    # لوحة الأرقام: 7 ثم إرسال (الإرسال يعمل بعد اكتمال تفكير السؤال)
    page.wait_for_selector(".mds-ask-panel-keypad", timeout=6000)
    tap(".mds-ask-panel-keypad button:has-text('7')")
    page.wait_for_selector(".mds-ask-panel-send", timeout=6000)
    time.sleep(0.3)
    tap(".mds-ask-panel-send")
    page.wait_for_selector(".mds-ask-replies", timeout=12000)
    time.sleep(0.5)
    out["fund"] = {
        "replies row": measure(page, ".mds-ask-replies", SIM_ORIGIN),
        "reply button": measure(page, ".mds-ask-reply", SIM_ORIGIN),
    }
    # البطاقة
    tap(".mds-ask-reply")
    page.wait_for_selector(".mds-ask-draft-card", timeout=12000)
    time.sleep(0.6)
    if os.environ.get("ASK_PROBE_DEBUG"):
        print("SIM DUMP:", page.evaluate("""() => {
          const c = document.querySelector('.mds-ask-draft-card');
          const h = document.querySelector('.mds-ask-draft-header');
          const p = document.querySelector('.mds-ask-panel');
          const cards = [...document.querySelectorAll('.mds-ask-draft-card')].map((x) => Math.round(x.getBoundingClientRect().x));
          return JSON.stringify({cardAbs: Math.round(c.getBoundingClientRect().x), headerAbs: Math.round(h.getBoundingClientRect().x), panelAbs: Math.round(p.getBoundingClientRect().x), allCardsX: cards});
        }"""))
    out["card-pending"] = {
        "card": measure(page, ".mds-ask-draft-card", SIM_ORIGIN),
        "card header": measure(page, ".mds-ask-draft-header", SIM_ORIGIN),
        "card badge": measure(page, ".mds-ask-draft-header .mds-status-badge", SIM_ORIGIN),
        "card badge label": measure(page, ".mds-ask-draft-header .mds-status-badge-label", SIM_ORIGIN),
        "card title": measure(page, ".mds-ask-draft-title", SIM_ORIGIN),
        "card value": measure(page, ".mds-ask-draft-value .mds-money, .mds-ask-draft-card .mds-money", SIM_ORIGIN),
        "card row": measure(page, ".mds-ask-draft-row", SIM_ORIGIN),
        "primary button": measure(page, ".mds-ask-draft-primary button", SIM_ORIGIN),
        "secondary buttons": measure(page, ".mds-ask-draft-secondaries", SIM_ORIGIN),
    }
    # التعديل
    page.wait_for_selector(".mds-ask-draft-card button:has-text('تعديل')", timeout=6000)
    tap(".mds-ask-draft-card button:has-text('تعديل')")
    page.wait_for_selector(".mds-amount-field, .mds-ask-draft-card input", timeout=9000)
    time.sleep(0.5)
    out["card-editing"] = {
        "amount editor": measure(page, ".mds-amount-field, .mds-ask-draft-card input", SIM_ORIGIN),
        "done button": measure(page, ".mds-ask-draft-card button:has-text('تم')", SIM_ORIGIN),
        "back button": measure(page, ".mds-ask-draft-card button:has-text('تراجع عن التعديل')", SIM_ORIGIN),
    }
    tap(".mds-ask-draft-card button:has-text('تم')")
    # ك8: نافذة الضغطتين 100ms على الزر الأول نفسه — «تم» ثم «تأكيد»
    # بفاصل واقعي (يد بشرية) وإلا ابتلع الفعل.
    time.sleep(0.4)
    page.wait_for_selector(".mds-ask-draft-card button:has-text('تأكيد')", timeout=9000)
    time.sleep(0.2)
    # الحفظ
    tap(".mds-ask-draft-card button:has-text('تأكيد')")
    page.wait_for_selector(".mds-ask-draft-card--receipt", timeout=12000)
    time.sleep(0.6)
    out["saved"] = {
        "receipt": measure(page, ".mds-ask-draft-card--receipt", SIM_ORIGIN),
        "receipt mark": measure(page, ".mds-ask-draft-mark", SIM_ORIGIN),
        "undo button": measure(page, ".mds-ask-draft-receipt-trailing, .mds-ask-draft-card--receipt button:has-text('تراجع')", SIM_ORIGIN),
    }
    return out


def diff(state, role, m, s):
    d = []
    for k in ("y", "x", "w", "h"):
        mv, sv = m.get(k), s.get(k)
        if mv is None or sv is None:
            continue
        if abs(mv - sv) > TOL:
            d.append(f"{k}: نموذج {mv} بناء {sv} (فرق {round(sv - mv, 1)})")
    for k in ("fs",):
        mv, sv = m.get(k), s.get(k)
        if mv and sv and mv != sv:
            d.append(f"{k}: نموذج {mv} بناء {sv}")
    return d


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] in ("chromium", "webkit") else "chromium"
    vp_key = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] in VIEWPORTS else "360"
    view = VIEWPORTS[vp_key]
    if engine == "webkit":
        apply_webkit_env()
    sys.path.insert(0, HERE)
    import sim_server
    sim_server.serve(os.path.join(HERE, "..", "dist"), 5077)

    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(viewport={"width": view[0], "height": view[1]}, has_touch=True, is_mobile=True, locale="ar")
        mpage = ctx.new_page()
        mpage.goto(f"file://{MODEL_PATH}")
        mpage.wait_for_selector("#ph", timeout=9000)
        # شريط العرض أعلى الهاتف يقصه: يُخفى فعرض النموذج = عرض النافذة
        # نفسها (البناء ملء الشاشة) — وإلا فكل قياس من القاع عليه إزاحة 44.
        mpage.evaluate("() => { document.getElementById('demo').style.display = 'none'; }")
        model = model_walk(mpage)
        spage = ctx.new_page()
        sim = sim_walk(spage, engine)
        browser.close()

    fails = []
    print(f"== دليل مطابقة «اسأل» · {engine} · {view[0]}×{view[1]} · حد {TOL}px ==")
    for state in model:
        for role in model[state]:
            m = model[state][role]
            s = sim.get(state, {}).get(role)
            if m is None and s is None:
                continue
            if m is None:
                print(f"[{state}] {role}: غائب في النموذج")
                continue
            if s is None:
                fails.append(f"[{state}] {role}: غائب في البناء")
                continue
            d = diff(state, role, m, s)
            if d:
                fails.append(f"[{state}] {role}: " + "؛ ".join(d))
                print(f"  ✗ [{state}] {role}: " + "؛ ".join(d))
            else:
                print(f"  ✓ [{state}] {role}")

    report = {
        "engine": engine, "viewport": view, "fails": fails,
        "model": model, "sim": sim,
    }
    out_path = os.path.join(HERE, "ask_model_probe_result.json")
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=1)
    print(f"السجل الكامل: {out_path}")
    if fails:
        print(f"✗ فروق فوق {TOL}px: {len(fails)}")
        sys.exit(1)
    print(f"✓ مطابقة كاملة فوق حد {TOL}px")


main()
