#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار القرار 78(ج) — الخط الرفيع في كل قوائم المكتبة، بالمحركين.

(أ) قائمة عارية بلا Surface أصلاً (حديقة list-divider-78): الصف
    الأول بلا خط (لا شيء فوق أوله)، والثاني (بعلامة EntityMark
    كعقدة — بند #21: العقدة تركب خانة الأيقونة فرصاصها الأيقوني)
    خطه يبدأ بعد الخانة عند بداية النص (16 + 20 + 12 = 48px)،
    والثالث الأجرد خطه يبدأ عند نصه (16px) — border.hairline (1px)
    بلون color.line-table، وعرضه محسوب من العرض الكامل − الحشوتين
    − الرصاص.
(ب) «القادمة» (AgendaList في تركيب المختبر): صفوفها ObjectRow داخل
    Surface عادية (بلا density="list") — الخط يصلها من القاعدة
    المشتركة الجديدة لا من قاعدة السطح.
(ج) لا خط بعد آخر صف: لا ::before إلا على الصف الثاني من كل زوج —
    القائمة ذاتها تحمل آخر خط بين الثاني والثالث، ولا شيء تحتها.
(د) خط 100% و200% في كل محرك (الرصاص بكسلات فلا يتحرك مع الخط)،
    والجذر يُتحقق منه قبل كل قياس.

الناتج: reports/review-phone/probe-158-list-divider.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-158-list-divider.json"

BARE_JS = """() => {
  const garden = document.querySelector('[data-ds-check="list-divider-78"]');
  if (!garden) return null;
  const rows = Array.from(garden.querySelectorAll(':scope > [data-ds-row]'));
  if (rows.length !== 3) return { rowCount: rows.length };
  const read = (row) => {
    const cs = getComputedStyle(row, '::before');
    const r = row.getBoundingClientRect();
    return {
      content: cs.content,
      borderWidth: cs.borderTopWidth,
      borderColor: cs.borderTopColor,
      inset: cs.insetInlineStart,
      width: cs.width,
      rowW: Math.round(r.width * 100) / 100,
    };
  };
  return { rows: rows.map(read) };
}"""

AGENDA_JS = """() => {
  const surface = document.querySelector('[data-ds-check="list-divider-78-surface"]');
  if (!surface) return null;
  const rows = Array.from(surface.querySelectorAll(':scope > [data-ds-row]'));
  if (rows.length < 2) return { rowCount: rows.length };
  const first = getComputedStyle(rows[0], '::before');
  const second = getComputedStyle(rows[1], '::before');
  return {
    surfaceIsList: surface.classList.contains('mds-surface--list'),
    firstBefore: { content: first.content, w: first.borderTopWidth },
    secondBefore: { content: second.content, w: second.borderTopWidth, color: second.borderTopColor, inset: second.insetInlineStart },
  };
}"""


def run_one(engine, font):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="list-divider-78"] [data-ds-row]', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(300)
        root_font = page.evaluate("() => getComputedStyle(document.documentElement).fontSize")
        bare = page.evaluate(BARE_JS)
        # نمط «القادمة»: نفس الصفوف داخل Surface عادية (بلا density=list)
        surface = page.evaluate(AGENDA_JS)
        page.close()
    return {
        "engine": engine, "font": font, "rootFont": root_font,
        "bare": bare, "surface": surface,
    }


LINE_COLOR = "rgb(227, 231, 234)"  # #E3E7EA = color.line-table
HAIRLINE = "1px"


def judge(row):
    bad = []
    tag = f"{row['engine']}/{row['font']}%"
    expected_root = "16px" if row["font"] == 100 else "32px"
    if row["rootFont"] != expected_root:
        bad.append(f"{tag}/root-font={row['rootFont']} (المتوقع {expected_root})")
    # (أ) القائمة العارية
    b = row["bare"]
    if not b:
        bad.append(f"{tag}/bare-garden-missing")
        return bad
    if b.get("rowCount") is not None:
        bad.append(f"{tag}/bare-rows={b['rowCount']} (المتوقع 3)")
        return bad
    rows = b["rows"]
    # الأول: لا خط
    if rows[0]["content"] == "none" or rows[0]["borderWidth"] == "0px":
        pass
    else:
        bad.append(f"{tag}/first-row-has-a-line ({rows[0]})")
    # الثاني (علامة عقدة — #21: علامة EntityMark كعقدة تركب خانة
    # الأيقونة فرصاصها الأيقوني 20+12): 1px بلون الجدول بعد الخانة
    # (16+20+12 = 48px) بعرض محسوب
    r2 = rows[1]
    if r2["borderWidth"] != HAIRLINE:
        bad.append(f"{tag}/row2-border-width={r2['borderWidth']}")
    if r2["borderColor"] != LINE_COLOR:
        bad.append(f"{tag}/row2-border-color={r2['borderColor']}")
    if abs(float(r2["inset"].replace("px", "")) - 48) > 0.5:
        bad.append(f"{tag}/row2-inset={r2['inset']} (المتوقع 48px: 16 + 20 + 12 — رصاص الأيقونة، بند #21: العقدة تركب خانة الأيقونة)")
    want_w = r2["rowW"] - 2 * 16 - 32
    if abs(float(r2["width"].replace("px", "")) - want_w) > 1:
        bad.append(f"{tag}/row2-width={r2['width']} (المتوقع {want_w})")
    # الثالث (أجرد): الخط عند نصه (16px)
    r3 = rows[2]
    if r3["borderWidth"] != HAIRLINE:
        bad.append(f"{tag}/row3-border-width={r3['borderWidth']}")
    if abs(float(r3["inset"].replace("px", "")) - 16) > 0.5:
        bad.append(f"{tag}/row3-inset={r3['inset']} (المتوقع 16px)")
    # (ج) لا خط بعد آخر صف: القائمة تحمل خطين فقط (فوق الثاني وفوق الثالث)
    if not (rows[1]["content"] == '""' or "normal" not in rows[1]["content"]):
        bad.append(f"{tag}/row2-content={rows[1]['content']}")
    # (ب) نمط «القادمة»: صفوف داخل Surface عادية — الخط من القاعدة المشتركة
    a = row["surface"]
    if not a:
        bad.append(f"{tag}/surface-garden-missing")
        return bad
    if a.get("rowCount") is not None:
        bad.append(f"{tag}/surface-rows={a['rowCount']} (المتوقع 2)")
        return bad
    if a["surfaceIsList"]:
        bad.append(f"{tag}/surface-garden is density=list (المتوقع سطح عادية)")
    if a["firstBefore"]["w"] != "0px":
        bad.append(f"{tag}/surface first row has a line ({a['firstBefore']})")
    if a["secondBefore"]["w"] != HAIRLINE:
        bad.append(f"{tag}/surface second row line={a['secondBefore']}")
    elif a["secondBefore"]["color"] != LINE_COLOR:
        bad.append(f"{tag}/surface second row color={a['secondBefore']['color']}")
    return bad


def main():
    rows_all, bad = [], []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            row = run_one(engine, font)
            rows_all.append(row)
            b = judge(row)
            bad.extend(b)
            b2 = row["bare"]
            a = row["surface"]
            print(f"{row['engine']} {row['font']}%: root={row['rootFont']} "
                  f"bare={[('none' if r['content']=='none' else r['borderWidth'], r['inset']) for r in (b2['rows'] if b2 else [])]} "
                  f"surface={(a.get('secondBefore', {}).get('w') if a else 'MISSING')} "
                  f"{'OK' if not b else 'BAD ' + '; '.join(b[:3])}")
    out = {"rows": rows_all, "bad": bad, "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main())
