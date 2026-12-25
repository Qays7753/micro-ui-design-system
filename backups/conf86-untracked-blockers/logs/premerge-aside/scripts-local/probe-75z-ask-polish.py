#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-75z-ask-polish.py — القرار 75 (ح + ز1–ز5): جولة اسأل الجمالية، محركين.

يقيس على عينة «القرار 75» في مختبر ds-lab (standalone.html)، بخط 100% و200%
على 360×780، وعلى عرض التابلت 744 لقياس قياس القراءة:
- ز1: التحية في وسط المحادثة الفارغة (مركز العنقود == مركز منطقة
  المحادثة ±0.5)، الرمز 48، النص بنمط title-section، والاقتراحات فوق
  مربع الكتابة داخل المنطقة العائمة (لا داخل المحادثة).
- ح/ز2: أرضية الشاشة color.surface (#FFFFFF) والسؤال على
  color.surface-well (#E8ECEF) بلا حد (border-width صفر).
- ز3: الرقاقة نص caption (13px) بلا خلفية ولا إطار حبة.
- ز4: قياس القراءة — الجواب والسؤال عند عرض 744 == 328 بالضبط (لا
  تمدد)، وعند 360 يعتمان عمودهما الطبيعي (≤328).
- ز5: المربع عائم — elevation.float على المربع، ومنطقة الكتابة مطلقة
  أسفل اللوحة، والمحادثة تمر تحته (قاع المحتوى يسبح تحت حافة المنطقة)،
  والتلاشي القصير 16px فوق حافة المنطقة، وآخر رسالة ترقد فوق المنطقة
  كاملة الظهور (قاعها == أعلى التلاشي ±0.5).
على المحركين (chromium وwebkit).
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session  # noqa: E402

MEASURE_JS = """
(sectionRoot, wide) => {
  const root = document.querySelector(sectionRoot);
  if (!root) return { error: 'no section' };
  const stages = [...root.querySelectorAll('.lab-sheet-stage')];
  if (stages.length < 2) return { error: 'stages < 2' };
  const emptyStage = stages[0], filledStage = stages[1];
  const out = {};
  const px = (v) => Math.round(v * 10) / 10;

  // ---------- الفارغة (ز1) ----------
  const emptyConv = emptyStage.querySelector('.mds-ask-panel-conversation');
  const welcome = emptyStage.querySelector('.mds-ask-panel-welcome');
  const writing = emptyStage.querySelector('.mds-ask-panel-writing');
  const box = emptyStage.querySelector('.mds-ask-panel-box');
  const chipsRow = emptyStage.querySelector('.mds-ask-panel-suggestions');
  const chipEls = emptyStage.querySelectorAll('.mds-ask-suggestion');
  if (welcome && emptyConv) {
    const wr = welcome.getBoundingClientRect();
    const cr = emptyConv.getBoundingClientRect();
    const ccs = getComputedStyle(emptyConv);
    // وسط «منطقة القراءة» (صندوق المحتوى): الحاوية ناقص حشوها السفلي
    // (منطقة الكتابة العائمة + شريط التلاشي) — التحية تتمركز هنا.
    const contentTop = cr.top + (parseFloat(ccs.paddingTop) || 0);
    const contentBottom = cr.bottom - (parseFloat(ccs.paddingBottom) || 0);
    out.empty = {
      welcomeCenterX: px((wr.left + wr.right) / 2), convCenterX: px((cr.left + cr.right) / 2),
      welcomeCenterY: px((wr.top + wr.bottom) / 2),
      readingCenterY: px((contentTop + contentBottom) / 2),
      topGap: px(wr.top - contentTop), bottomGap: px(contentBottom - wr.bottom),
      overflows: wr.height > (contentBottom - contentTop),
      markSize: welcome.querySelector('svg')?.getAttribute('width'),
      titleFont: getComputedStyle(welcome.querySelector('.mds-ask-panel-welcome-text')).fontSize,
      chipFont: emptyStage.querySelector('.mds-ask-context-chip') ? getComputedStyle(emptyStage.querySelector('.mds-ask-context-chip')).fontSize : null,
      noAnswerNode: !emptyStage.querySelector('.mds-ask-answer'),
    };
  }
  if (chipsRow && box) {
    const rr = chipsRow.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    out.chips = {
      count: chipEls.length,
      rowBottom: px(rr.bottom), boxTop: px(br.top),
      rowAboveBox: rr.bottom <= br.top + 0.5,
      insideWritingZone: !!chipsRow.closest('.mds-ask-panel-writing'),
      insideConversation: !!chipsRow.closest('.mds-ask-panel-conversation'),
    };
  }

  // ---------- الخلفيات (ح/ز2) والرقاقة (ز3) ----------
  const panel = emptyStage.querySelector('.mds-ask-panel');
  const sheetPanel = emptyStage.querySelector('.mds-sheet-panel');
  if (sheetPanel) {
    const cs = getComputedStyle(sheetPanel);
    out.screenFloor = cs.backgroundColor;
  }
  const chip = emptyStage.querySelector('.mds-ask-context-chip');
  if (chip) {
    const cs = getComputedStyle(chip);
    out.contextChip = {
      bg: cs.backgroundColor, radius: cs.borderRadius, padInline: cs.paddingInline,
      font: cs.fontSize, color: cs.color, borderW: cs.borderTopWidth,
    };
  }

  // ---------- المليئة: السؤال على البئر (ح) + العائم (ز5) + القياس (ز4) ----------
  const filledConv = filledStage.querySelector('.mds-ask-panel-conversation');
  const question = filledStage.querySelector('.mds-ask-user-message-well');
  const answer = filledStage.querySelector('.mds-ask-answer');
  const filledWriting = filledStage.querySelector('.mds-ask-panel-writing');
  const filledBox = filledStage.querySelector('.mds-ask-panel-box');
  const fade = filledStage.querySelector('.mds-ask-panel-fade');
  if (question) {
    const cs = getComputedStyle(question);
    out.questionWell = { bg: cs.backgroundColor, borderW: cs.borderTopWidth };
  }
  if (answer) {
    out.answerWidth = px(answer.getBoundingClientRect().width);
  }
  if (question) {
    out.questionWidth = px(question.closest('.mds-ask-user-message').getBoundingClientRect().width);
  }
  if (filledWriting && filledBox && filledConv) {
    const ws = filledWriting.getBoundingClientRect();
    const bs = filledBox.getBoundingClientRect();
    const cr = filledConv.getBoundingClientRect();
    out.float = {
      writingPosition: getComputedStyle(filledWriting).position,
      writingTop: px(ws.top), panelBottom: px(cr.bottom),
      boxShadow: getComputedStyle(filledBox).boxShadow,
      convPaddingBlockEnd: getComputedStyle(filledConv).paddingBottom,
      writingHeight: px(ws.height),
    };
    // آخر رسالة ترقد كاملة الظهور فوق التلاشي (قاعها == أعلى التلاشي)
    // أجلس التمرير على قاع الراحة (التمرير الوحيد المقصود هنا) ثم قِس
    filledConv.scrollTop = filledConv.scrollHeight;
    const msgs = [...filledConv.querySelectorAll('.mds-ask-answer, .mds-ask-user-message')];
    const last = msgs[msgs.length - 1];
    if (last) {
      const lr = last.getBoundingClientRect();
      out.resting = { lastBottom: px(lr.bottom), fadeTop: px(ws.top - 16) };
    }
    // التلاشي القصير: عنصره موجود بارتفاع 16 وحافة أسفله == أعلى المنطقة
    if (fade) {
      const fr = fade.getBoundingClientRect();
      out.fade = { height: px(fr.height), bottom: px(fr.bottom), writingTop: px(ws.top) };
    }
    // المحادثة تمر تحت المنطقة: قاع حاوية التمرير أعمق من حافة المنطقة
    out.passUnder = { convBottom: px(cr.bottom), writingTop: px(ws.top), passes: cr.bottom >= ws.top - 0.5 };
  }
  return out;
}
"""


def check(out, wide, scale=1):
    problems = []
    if out.get("error"):
        return [out["error"]]
    e = out.get("empty")
    if not e:
        problems.append("no welcome cluster")
    else:
        if abs(e["welcomeCenterX"] - e["convCenterX"]) > 0.5:
            problems.append(f"welcome not centered X: {e['welcomeCenterX']} vs {e['convCenterX']}")
        if e.get("overflows"):
            # العنقود أطول من منطقة القراءة: الهوامش التلقائية تنطبق
            # للصفر (سلوك R4-9 الموثق: «يبدأ من أعلى وتبقى متناولة»)
            # — التحية تلتصق بأعلى منطقة القراءة.
            if e.get("topGap", 99) > 0.5:
                problems.append(f"overflowing welcome not top-anchored: topGap {e.get('topGap')}")
        elif abs(e["welcomeCenterY"] - e["readingCenterY"]) > 0.5:
            problems.append(f"welcome not centered Y: {e['welcomeCenterY']} vs reading {e['readingCenterY']}")
        if e.get("markSize") != "48":
            problems.append(f"welcome mark {e.get('markSize')} != 48")
        if e.get("titleFont") != f"{22 * scale}px":
            problems.append(f"title-section font {e.get('titleFont')} != {22 * scale}px")
        if not e.get("noAnswerNode"):
            problems.append("empty conversation still renders an AskAnswer welcome")
    c = out.get("chips")
    if not c:
        problems.append("no suggestion chips")
    else:
        if c.get("count") != 4:
            problems.append(f"chips {c.get('count')} != 4")
        if not c.get("rowAboveBox"):
            problems.append(f"chips row not above the box: rowBottom {c.get('rowBottom')} vs boxTop {c.get('boxTop')}")
        if not c.get("insideWritingZone") or c.get("insideConversation"):
            problems.append("chips not in the floating writing zone")
    if out.get("screenFloor") not in ("rgb(255, 255, 255)", "#ffffff"):
        problems.append(f"screen floor {out.get('screenFloor')} != surface white")
    ch = out.get("contextChip")
    if not ch:
        problems.append("no context chip")
    else:
        if ch.get("bg") != "rgba(0, 0, 0, 0)":
            problems.append(f"chip bg {ch.get('bg')} (pill?)")
        if ch.get("font") != f"{13 * scale}px":
            problems.append(f"chip font {ch.get('font')} != caption {13 * scale}px")
    qw = out.get("questionWell")
    if not qw:
        problems.append("no question well")
    else:
        if qw.get("bg") not in ("rgb(232, 236, 239)", "#e8ecef"):
            problems.append(f"question well {qw.get('bg')} != surface-well #E8ECEF")
        if qw.get("borderW") == "1px":
            problems.append("question well still carries a border")
    f = out.get("float")
    if not f:
        problems.append("no writing zone")
    else:
        if f.get("writingPosition") != "absolute":
            problems.append(f"writing position {f.get('writingPosition')} != absolute")
        if "12px 32px" not in (f.get("boxShadow") or ""):
            problems.append(f"box shadow {f.get('boxShadow')} != elevation.float")
        ph = f.get("convPaddingBlockEnd")
        if not ph or not ph.endswith("px") or abs(float(ph.split("px")[0]) - (f.get("writingHeight", 0) + 16)) > 1.5:
            problems.append(f"conv padding-block-end {ph} != writing {f.get('writingHeight')} + 16")
        if not out.get("passUnder", {}).get("passes"):
            problems.append("conversation does not extend under the zone")
    fd = out.get("fade")
    if not fd:
        problems.append("no fade element")
    else:
        if abs(fd.get("height", -1) - 16) > 0.5:
            problems.append(f"fade height {fd.get('height')} != 16")
        if abs(fd.get("bottom", -99) - fd.get("writingTop", -1)) > 1.5:
            problems.append(f"fade bottom {fd.get('bottom')} != writing top {fd.get('writingTop')}")
    r = out.get("resting")
    if r and abs(r.get("lastBottom", -99) - r.get("fadeTop", -2)) > 1.5:
        problems.append(f"resting last message {r.get('lastBottom')} != fade top {r.get('fadeTop')}")
    # ز4: القياس
    if wide:
        if abs(out.get("answerWidth", -1) - 328) > 0.5:
            problems.append(f"wide answer {out.get('answerWidth')} != 328")
        if abs(out.get("questionWidth", -1) - 328) > 0.5:
            problems.append(f"wide question {out.get('questionWidth')} != 328")
    else:
        if out.get("answerWidth", 999) > 328.5:
            problems.append(f"answer {out.get('answerWidth')} exceeds the measure")
        if out.get("questionWidth", 999) > 328.5:
            problems.append(f"question {out.get('questionWidth')} exceeds the measure")
    return problems


def main():
    from common import LocalServer

    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html?view=catalog&tools=1"
    print("target:", base)
    report = {"target": "ds-lab standalone / القرار 75 (ح+ز) جولة اسأل", "engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(base, wait_until="domcontentloaded", timeout=30000)
                page.wait_for_selector("#ask-decision-75", state="attached", timeout=15000)
                page.wait_for_timeout(400)
                at100 = page.evaluate(MEASURE_JS, "#ask-decision-75")
                page.evaluate(
                    "() => { const b = Array.from(document.querySelectorAll('button.lab-key'))"
                    ".find(k => k.textContent.trim() === '200%'); if (b) b.click(); }"
                )
                page.wait_for_timeout(500)
                at200 = page.evaluate(MEASURE_JS, "#ask-decision-75")
                problems100, problems200 = check(at100, False, 1), check(at200, False, 2)
                report["engines"][engine] = {
                    "font-100%": {"pass": not problems100, "problems": problems100, "raw": at100},
                    "font-200%": {"pass": not problems200, "problems": problems200, "raw": at200},
                }
                print(f"--- {engine} 360×780 ---")
                print("100%:", "PASS" if not problems100 else problems100)
                print("200%:", "PASS" if not problems200 else problems200)
                page.close()
                # التابلت 744: قياس القراءة (ز4)
                page2 = s.page(viewport={"width": 744, "height": 900})
                page2.goto(base, wait_until="domcontentloaded", timeout=30000)
                page2.wait_for_selector("#ask-decision-75", state="attached", timeout=15000)
                page2.wait_for_timeout(400)
                wide = page2.evaluate(MEASURE_JS, "#ask-decision-75")
                problems_wide = check(wide, True, 1)
                # في العرض الواسع يُتجاهل توسيط التحية (منطقة المحادثة أعرض)
                problems_wide = [p for p in problems_wide if "centered" not in p]
                report["engines"][engine]["tablet-744"] = {
                    "pass": not problems_wide, "problems": problems_wide, "raw": wide,
                }
                print("744×900:", "PASS" if not problems_wide else problems_wide)
                if not problems_wide:
                    print(f"  measure: answer {wide['answerWidth']} question {wide['questionWidth']} (token 328)")
                page2.close()
        all_pass = all(
            v["pass"]
            for engine_out in report["engines"].values()
            for v in engine_out.values()
        )
        report["pass"] = all_pass
        out = REPO / "reports" / "ds-standard" / "probe-75z-ask-polish.json"
        out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
        print("PASS" if all_pass else "FAIL")
        return 0 if all_pass else 1
    finally:
        server.stop()


if __name__ == "__main__":
    sys.exit(main())
