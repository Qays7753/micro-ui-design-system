#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ask_worst_probe.py — أسوأ البيانات في «اسأل» (أمر المالك 27/12 الجزء 1):

أربعة ظروف قاسية على البناء الحي (360 و320):
1. سؤال من خمسة أسطر: المربع يكبر مع النص حتى أربعة أسطر (134)
   ثم يتمرر داخله، والزر يبقى أسفل — لا سطر مقطوع.
2. مبلغ من سبع خانات (لوحة الأرقام): لا رقم مقصوص في الوضع ولا في
   بطاقته (Money يهبط درجة وحده فوق سبع خانات — §8).
3. أطول اسم في رقاقة «اسأل» (سطر الزبون): القيمة تنكسر ولا تُقص
   (§5.1) — لا ellipsis ولا قص.
4. محادثة من 30 رسالة (15 دوراً): آخر رسالة ظاهرة فوق صندوق الكتابة
   في وضع الراحة، وسهم «إلى آخر المحادثة» يظهر عند التمرير ويعيد.

Usage:
  uv run python tools/run_gate.py ask_worst_probe [chromium|webkit] [360|320]
"""
import glob
import json
import os
import sys
import time

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
VIEWPORTS = {"360": (360, 740), "320": (320, 640)}
URL = "http://127.0.0.1:5077/micro-ui-design-system/"

FIVE_LINES = "سؤال من خمسة أسطر يختبر نمو المربع مع النص حتى حده الأقصى ثم التمرير الداخلي والزر يبقى أسفل كما في نموذج الرحلة تماماً بلا سطر مقطوع ولا حرف مفقود في أي وضع من أوضاع الكتابة على الهاتفين معاً"
LONGEST_NAME = "رنا العبادي الشهيرة بأجمل تصاميم الفساتين السهرية في الورشة الكبيرة على الشارع الأول"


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


def main():
    engine = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] in ("chromium", "webkit") else "chromium"
    vp_key = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] in VIEWPORTS else "360"
    view = VIEWPORTS[vp_key]
    if engine == "webkit":
        apply_webkit_env()
    sys.path.insert(0, HERE)
    import sim_server
    sim_server.serve(os.path.join(HERE, "..", "dist"), 5077)

    fails = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()
        ctx = browser.new_context(viewport={"width": view[0], "height": view[1]}, has_touch=True, is_mobile=True, locale="ar")
        page = ctx.new_page()
        page.goto(URL, wait_until="networkidle")
        page.evaluate("async () => { try { const r = await navigator.serviceWorker.getRegistrations(); for (const x of r) await x.unregister(); } catch {} }")
        page.reload(wait_until="networkidle")
        page.wait_for_selector("[data-sim-role-screen]", timeout=20000)
        time.sleep(0.9)
        page.locator('[data-sim-role-screen] .mds-object-row:has-text("Zman Greens")').first.tap()
        page.wait_for_selector(".mds-context-bar", timeout=9000)
        time.sleep(1.2)

        def tap(sel, timeout=9000):
            box = page.locator(sel).first.bounding_box(timeout=timeout)
            page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)

        tap("[data-sim-ask-target]")
        page.wait_for_selector(".mds-ask-panel", timeout=9000)
        time.sleep(1.4)

        # ── 1) سؤال من خمسة أسطر: النمو حتى 4 أسطر ثم التمرير ──────
        page.locator(".mds-ask-panel-field").first.fill(FIVE_LINES)
        time.sleep(0.4)
        growth = page.evaluate("""() => {
          const box = document.querySelector('.mds-ask-panel-box');
          const field = document.querySelector('.mds-ask-panel-field');
          const send = document.querySelector('.mds-ask-panel-actions .mds-icon-button');
          const rb = box.getBoundingClientRect();
          const rf = field.getBoundingClientRect();
          const rs = send.getBoundingClientRect();
          return JSON.stringify({
            boxH: Math.round(rb.height), fieldH: Math.round(rf.height),
            fieldScrolls: field.scrollHeight > field.clientHeight,
            sendAtBottom: rs.bottom >= rb.bottom - 6,
          });
        }""")
        g = json.loads(growth)
        # §3.1: النمو سطراً سطراً حتى 4 أسطر (مربع 134 وحقل 126) ثم
        # تمرير داخلي — والزر يبقى عند قاع المربع (بفجوته المحورية
        # 4 من حافته لا يطير أعلى النمو).
        print(f"النمو: مربع {g['boxH']}، حقل {g['fieldH']}، تمرير داخلي {g['fieldScrolls']}، الزر عند القاع {g['sendAtBottom']}")
        if g["boxH"] != 134 or g["fieldH"] != 126:
            fails.append(f"النمو: مربع {g['boxH']} لا 134، أو الحقل {g['fieldH']} لا 126")
        if not g["fieldScrolls"]:
            fails.append("لا تمريراً داخلياً فوق أربعة أسطر")
        if not g["sendAtBottom"]:
            fails.append("زر الإرسال هجر قاع المربع أثناء النمو")

        # مسح الحقل لما بعده
        page.locator(".mds-ask-panel-field").first.fill("")
        time.sleep(0.3)

        # ── 2) مبلغ من سبع خانات عبر لوحة الأرقام ──────────────────
        page.locator(".mds-ask-panel-field").first.fill("سجّل مصروف")
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-answer:has-text('كم دفعت؟')", timeout=12000)
        page.wait_for_selector(".mds-ask-panel-keypad", timeout=6000)
        for digit in "1234567":
            tap(f".mds-ask-panel-keypad button:has-text('{digit}')", timeout=4000)
            page.wait_for_timeout(60)
        big = page.evaluate("""() => {
          const input = document.querySelector('.mds-ask-panel-amount-input');
          const row = document.querySelector('.mds-ask-panel-amount');
          return JSON.stringify({
            value: input.value,
            fits: input.getBoundingClientRect().width <= row.getBoundingClientRect().width,
            fs: getComputedStyle(input).fontSize,
          });
        }""")
        bg = json.loads(big)
        print(f"السبع خانات في الوضع: «{bg['value']}» fs {bg['fs']} داخل الصف {bg['fits']}")
        if "1,234,567.000" not in bg["value"].replace(" ", ""):
            fails.append(f"المبلغ السبعي لم يعرض كاملاً: «{bg['value']}»")
        if not bg["fits"]:
            fails.append("حقل المبلغ السبعي يفيض عن صفه")
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-replies", timeout=12000)
        tap(".mds-ask-reply")
        page.wait_for_selector(".mds-ask-draft-card--pending", timeout=12000)
        time.sleep(0.6)
        card_big = page.evaluate("""() => {
          const card = document.querySelector('.mds-ask-draft-card--pending');
          const money = card.querySelector('.mds-money');
          const rm = money.getBoundingClientRect();
          const rc = card.getBoundingClientRect();
          const value = card.querySelector('.mds-ask-draft-value');
          const rv = value.getBoundingClientRect();
          return JSON.stringify({
            text: money.textContent.slice(0, 30),
            moneyW: Math.round(rm.width), moneyRight: Math.round(rm.right),
            cardRight: Math.round(rc.right), cardLeft: Math.round(rc.left),
            moneyLeft: Math.round(rm.left), valueRight: Math.round(rv.right),
          });
        }""")
        cb = json.loads(card_big)
        inside = cb["moneyLeft"] >= cb["cardLeft"] - 1 and cb["moneyRight"] <= cb["cardRight"] + 1
        print(f"السبع خانات في البطاقة: «{cb['text']}» داخل الحواف {inside}")
        if not inside:
            fails.append(f"مبلغ البطاقة السبعي يفيض: {cb}")

        # إلغاء البطاقة لمواصلة الاختبار
        tap(".mds-ask-draft-card button:has-text('إلغاء')")
        time.sleep(0.6)

        # ── 3) أطول اسم: سطر الزبون ينكسر ولا يُقص ─────────────────
        page.locator(".mds-ask-panel-field").first.fill("سجّل بيع 25 دينار")
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-answer:has-text('ممن؟')", timeout=12000)
        # جواب بالكتابة لا بالأزرار: أطول اسم يعبر الرحلة نفسها
        page.locator(".mds-ask-panel-field").first.fill(LONGEST_NAME)
        tap(".mds-ask-panel-send")
        page.wait_for_selector(".mds-ask-answer:has-text('أين أضعها؟')", timeout=12000)
        time.sleep(0.4)
        tap(".mds-ask-reply")
        page.wait_for_selector(".mds-ask-draft-card--pending", timeout=12000)
        time.sleep(0.6)
        long_row = page.evaluate("""() => {
          const card = document.querySelector('.mds-ask-draft-card--pending');
          const rows = [...card.querySelectorAll('.mds-ask-draft-row')];
          const row = rows.find((r) => r.textContent.includes('الزبون'));
          const value = row.querySelector('.mds-ask-draft-row-value');
          const cs = getComputedStyle(value);
          const rv = value.getBoundingClientRect();
          return JSON.stringify({
            h: Math.round(rv.height),
            clipped: value.scrollWidth > value.clientWidth + 1,
            ellipsis: cs.textOverflow === 'ellipsis' && cs.overflowX !== 'visible',
            wraps: rv.height > 30,
          });
        }""")
        lr = json.loads(long_row)
        print(f"أطول اسم: ارتفاع السطر {lr['h']}، التفاف {lr['wraps']}، قص {lr['clipped']}، ellipsis {lr['ellipsis']}")
        if lr["clipped"] or not lr["wraps"]:
            fails.append(f"سطر الزبون لا ينكسر أو يُقص: {lr}")

        # ── 4) محادثة من 30 رسالة (15 دوراً) — في المحادثة نفسها؛
        # السؤال الجديد يترك البطاقة المعلقة «تُركت» (§5.3) ويجيب المحرك
        # عن كل سؤال بدوره، فتتراكم ثلاثون رسالة.

        for _i in range(15):
            page.locator(".mds-ask-panel-field").first.fill("كم رصيدي الآن؟")
            page.wait_for_timeout(120)
            tap(".mds-ask-panel-send")
            # الجواب يصل بالمحرك بعد 1200ms — والانتظار لآخر دور قبل
            # إرسال التالي لا يفاوض الترتيب (وأول دور يظهر جوابه).
            page.wait_for_selector(".sim-ask-turn:last-child .mds-ask-computed", timeout=15000)
            page.wait_for_timeout(420)
        time.sleep(0.8)
        conv = page.evaluate("""() => {
          const conv = document.querySelector('.mds-ask-panel-conversation');
          const msgs = document.querySelectorAll('.mds-ask-user-message');
          const answers = document.querySelectorAll('.mds-ask-answer');
          const zone = document.querySelector('.mds-ask-panel-writing');
          const last = msgs[msgs.length - 1];
          const rz = zone.getBoundingClientRect();
          const rl = last.getBoundingClientRect();
          const atRest = conv.scrollHeight - conv.scrollTop - conv.clientHeight < 160;
          return JSON.stringify({
            turns: msgs.length, answers: answers.length,
            lastVisible: rl.bottom <= rz.top + 1,
            atRest,
            dist: Math.round(conv.scrollHeight - conv.scrollTop - conv.clientHeight),
          });
        }""")
        cv = json.loads(conv)
        print(f"محادثة {cv['turns']} سؤالاً و{cv['answers']} جواباً: آخرها ظاهر فوق المربع {cv['lastVisible']} (راحة {cv['atRest']})")
        if cv["turns"] < 15:
            fails.append(f"لم تُرسل الأدوار الخمسة عشر: {cv['turns']}")
        if not cv["lastVisible"]:
            fails.append("آخر رسالة ليست ظاهرة فوق صندوق الكتابة")
        # السهم يظهر عند التمرير ويعيد إلى آخر المحادثة
        page.evaluate("() => { const c = document.querySelector('.mds-ask-panel-conversation'); c.scrollTop = 0; c.dispatchEvent(new Event('scroll')); }")
        page.wait_for_selector(".mds-ask-panel-jump", timeout=6000)
        tap(".mds-ask-panel-jump")
        time.sleep(1.2)
        back = page.evaluate("""() => {
          const conv = document.querySelector('.mds-ask-panel-conversation');
          const zone = document.querySelector('.mds-ask-panel-writing');
          const msgs = document.querySelectorAll('.mds-ask-user-message');
          const rl = msgs[msgs.length - 1].getBoundingClientRect();
          return JSON.stringify({ dist: Math.round(conv.scrollHeight - conv.scrollTop - conv.clientHeight),
                                 lastVisible: rl.bottom <= zone.getBoundingClientRect().top + 1 });
        }""")
        bk = json.loads(back)
        print(f"سهم «إلى آخر المحادثة»: أعاد حتى {bk['dist']} من القاع، آخرها ظاهرة {bk['lastVisible']}")
        if not bk["lastVisible"]:
            fails.append("السهم لم يعد آخر رسالة فوق صندوق الكتابة")
        browser.close()

    print(f"== أسوأ البيانات · {engine} · {view[0]}×{view[1]} ==")
    if fails:
        for f in fails:
            print("✗", f)
        sys.exit(1)
    print("✓ الأسوأ الأربعة خضر: نمو المربع، السبع خانات، أطول اسم، 30 رسالة")


main()
