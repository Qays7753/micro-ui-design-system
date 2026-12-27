#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-74b-ask-send-pass.py — القرار 74(ب): تمريرة الإرسال الواحدة والبث المجمد.

الجزء الأول — عينة (ب) الحية في مختبر ds-lab (standalone.html، 360×780):
1. قبل الإرسال: المحادثة فيضاً (content أطول من المنطقة) وملتصقة بالأسفل.
2. لحظة الإرسال: السؤال الجديد يظهر فوراً ثم تمريرة واحدة تجلسه في أعلى
   منطقة المحادثة (أعلى مستطيل السؤال ≈ أعلى مستطيل الحاوية ±1.5px
   بعد استقرار التمريرة).
3. أثناء البث (كلمة كل 260ملي): scrollTop ثابت بين عينتين متباعدتين،
   وأعلى الجواب ثابت (قاع السؤال + 16) بينما يكبر للأسفل فقط.
4. بعد الاكتمال: ما زال scrollTop كما كان أثناء البث.
5. قابلية الوصول: تمرير يدوي إلى الصفر يُظهر أول سؤال (flex-end لا
   يعزل المحتوى القديم).

الجزء الثاني — المحاكي (dist، المالك، RTL): أرسل سؤالين متاليين؛ السؤال
الثاني يجلس بأعلى منطقة المحادثة في التركيب المسجوف الحقيقي.

على المحركين (chromium وwebkit).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, LocalServer  # noqa: E402

LAB_SEAT_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="ask-74-stream"]');
  const conv = stage.querySelector('.mds-ask-panel-conversation');
  const qs = [...conv.querySelectorAll('.mds-ask-user-message')];
  const q = qs[qs.length - 1];
  const first = qs[0];
  const answers = [...conv.querySelectorAll('.mds-ask-answer')];
  const a = answers[answers.length - 1];
  const r = (el) => el.getBoundingClientRect();
  return {
    scrollTop: Math.round(conv.scrollTop * 10) / 10,
    overflow: conv.scrollHeight - conv.clientHeight,
    convH: Math.round(conv.getBoundingClientRect().height * 10) / 10,
    qTop: Math.round((r(q).top - r(conv).top) * 10) / 10,
    firstTop: first ? Math.round((r(first).top - r(conv).top) * 10) / 10 : null,
    qCount: qs.length,
    aTop: a ? Math.round((r(a).top - r(conv).top) * 10) / 10 : null,
    aH: a ? Math.round(r(a).height * 10) / 10 : null,
  };
}
"""

SIM_SEAT_JS = """
() => {
  const conv = document.querySelector('.mds-ask-panel-conversation');
  const qs = [...conv.querySelectorAll('.mds-ask-user-message')];
  const q = qs[qs.length - 1];
  if (!q || !conv) return null;
  const r = (el) => el.getBoundingClientRect();
  return {
    qCount: qs.length,
    overflow: Math.round((conv.scrollHeight - conv.clientHeight) * 10) / 10,
    convH: Math.round(conv.getBoundingClientRect().height * 10) / 10,
    scrollTop: Math.round(conv.scrollTop * 10) / 10,
    qTop: Math.round((r(q).top - r(conv).top) * 10) / 10,
  };
}
"""


def run_lab(page, base):
    page.goto(base, wait_until="domcontentloaded", timeout=30000)
    page.wait_for_selector('[data-ds-check="ask-74-stream"] .mds-ask-panel-field', state="attached", timeout=15000)
    page.wait_for_timeout(400)
    before = page.evaluate(LAB_SEAT_JS)
    field = page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-field')
    field.fill("وكم صافي هذا الأسبوع كله؟")
    page.locator('[data-ds-check="ask-74-stream"] .mds-ask-panel-send').click()
    # the ONE pass: poll until the smooth seat settles (scrollTop stable),
    # cap ~2s. Then the question must sit at the conversation's TOP.
    seat_samples = []
    for _ in range(20):
        page.wait_for_timeout(100)
        seat_samples.append(page.evaluate(LAB_SEAT_JS))
        if len(seat_samples) >= 3 and all(
            s["scrollTop"] == seat_samples[-1]["scrollTop"] for s in seat_samples[-3:]
        ):
            break
    seated = seat_samples[-1]
    mid1 = page.evaluate(LAB_SEAT_JS)
    page.wait_for_timeout(2400)  # the stream keeps growing in the reserved place
    mid2 = page.evaluate(LAB_SEAT_JS)
    page.wait_for_timeout(5200)  # completion
    done = page.evaluate(LAB_SEAT_JS)
    # reachability: manual scroll to the very top shows the FIRST question
    page.evaluate(
        "() => { const c = document.querySelector('[data-ds-check=\"ask-74-stream\"] .mds-ask-panel-conversation');"
        " if (typeof c.scrollTo === 'function') c.scrollTo({ top: 0, behavior: 'auto' }); else c.scrollTop = 0; }"
    )
    page.wait_for_timeout(300)
    top = page.evaluate(LAB_SEAT_JS)
    g = lambda d, k, dflt: d.get(k) if d.get(k) is not None else dflt
    ok = (
        before.get("qCount") == 8
        and before.get("overflow", 0) > 0
        and abs(seated.get("qTop", 99)) <= 1.5
        and seated.get("qCount") == 9
        and mid1.get("scrollTop") == mid2.get("scrollTop")
        and seated.get("scrollTop") == mid1.get("scrollTop")
        and g(mid2, "aH", 0) > g(mid1, "aH", 0)  # it grew downward
        and abs(g(mid2, "aTop", 99) - g(mid1, "aTop", 0)) <= 1.5  # its top frozen
        and abs(g(mid2, "qTop", 99) - g(mid1, "qTop", 0)) <= 1.5  # the seat stays put too
        and done.get("scrollTop", 0) <= mid2.get("scrollTop", 0) + 0.6  # completion never scrolls FORWARD
        and -2 <= g(done, "aTop", 999) <= g(done, "convH", 0) + 2  # the completed answer stays in view
        and top.get("scrollTop") == 0
        and 0 <= g(top, "firstTop", -1) <= 30  # the OLDEST turn opens at the top — reachable
        and g(top, "qTop", 0) > g(top, "firstTop", 0)  # the newest waits below — the start side scrolls
    )
    return {
        "pass": ok,
        "before": before,
        "seated": seated,
        "mid1": mid1,
        "mid2": mid2,
        "done": done,
        "top": top,
    }


def run_sim(page, base):
    page.goto(base, wait_until="networkidle", timeout=30000)
    page.evaluate("() => window.localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.wait_for_selector("[data-sim-role-screen]", timeout=10000)
    page.locator('[data-sim-role-screen] .mds-object-row:has-text("ورشة الياسمين للخياطة")').first.tap()
    page.wait_for_selector(".sim-ask-anchor .mds-ask-button", state="attached", timeout=10000)
    page.locator(".sim-ask-anchor .mds-ask-button").first.tap()
    page.wait_for_selector(".mds-ask-panel-field", timeout=8000)
    page.wait_for_timeout(400)
    questions = [
        "كم الداخل هذا الأسبوع؟",
        "وكم الخارج هذا الأسبوع كذلك؟",
        "وما أعلى يوم مبيعًا فيه؟",
        "وكم صافي هذا الأسبوع كاملاً؟",
        "وكم صندوق النقد الآن تحديداً؟",
        "وما ديون السداد القادمة كلها؟",
    ]
    for q in questions:
        field = page.locator(".mds-ask-panel-field")
        field.fill(q)
        page.locator(".mds-ask-panel-send").first.tap()
        if q is not questions[-1]:
            page.wait_for_timeout(1900)  # the sim answers after 1200ms
    # THE SEAT MOMENT: measured DURING the last busy (thinking + the
    # reserved place) — the pass's own contract window.
    page.wait_for_timeout(700)
    during = page.evaluate(SIM_SEAT_JS)
    page.wait_for_timeout(1600)  # completion (the spacer leaves, K2.3 returns)
    final = page.evaluate(SIM_SEAT_JS)
    ok = (
        during is not None
        and during.get("qCount") == 6
        and during.get("overflow", 0) > 0
        and abs(during.get("qTop", 99)) <= 1.5
        and final is not None
        and final.get("qCount") == 6
        and final.get("qTop", -1) >= 0
        and final.get("qTop", 99) <= (final.get("convH") if final.get("convH") is not None else 0) + 2
    )
    return {"pass": ok, "during": during, "final": final}


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone + sim dist / القرار 74(ب)", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                lab = run_lab(page, base)
                print(f"--- {engine} lab ---")
                print(json.dumps(lab, ensure_ascii=False)[:600])
                page.close()
                report["engines"][engine] = {"lab": lab}
        # the sim leg: its own server (the /micro-ui-design-system/ prefix)
        import shutil
        import tempfile

        serve_root = Path(tempfile.mkdtemp(prefix="ds-sim-serve-"))
        shutil.copytree(REPO / "ds" / "sim" / "dist", serve_root / "micro-ui-design-system")
        sim_server = LocalServer(serve_root)
        sim_base = sim_server.start() + "/micro-ui-design-system/"
        try:
            for engine in ("chromium", "webkit"):
                with browser_session(engine) as s:
                    page = s.page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
                    sim = run_sim(page, sim_base)
                    print(f"--- {engine} sim ---")
                    print(json.dumps(sim, ensure_ascii=False)[:400])
                    page.close()
                    report["engines"][engine]["sim"] = sim
        finally:
            sim_server.stop()
        all_pass = all(
            v["lab"]["pass"] and v["sim"]["pass"] for v in report["engines"].values()
        )
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-74b-ask-send-pass.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
