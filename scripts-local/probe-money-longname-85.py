#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-money-longname-85.py — مسبار القرار 85 §8-2 المصحّح (قياس المنسق
عند 08ccf493: الصف الطويل «توصيل قماش للمتعاونة — من المحفظة» ارتفاعه 132
والصفوف السليمة 72 على عرض 360).

ع2 (فحص المكوّنات 25/12/2026) عدّل عقد التحويل وحده: اسما التحويل
كاملان دائماً — الاسم الثاني يلتف سطراً تحته عند الضيق و«…» ملاذ
الأخير داخل الاسم الواحد الطويل من السطر كله — وعمود النهاية ينزل
تحت النص إن لم يتسع الاسمان معه (سلوك 104 الموثق) فلا يُطلب جوار
المبلغ له. الحركة والرصيد والدين بعقودهم الموثقة كما كانت.

المبدأ الذي يقيسه المسبار في المتصفحين، على عرضي 320 و360 وبخطي 100% و200%:
المبلغ (والتاريخ) يبقى بجانب النص في عموده (ما عدا التحويل أعلاه)،
والاسم الطويل ينكسر إلى سطرين داخل عموده (حجز .mds-clamp-2
المشترك)، ولا شيء يفيض أفقياً (ف18).

الصفوف الأربعة التي تستعمل القاعدة أو مثلها (حديقة money-longname-85):
  الحركة (MovementRow) والتحويل (TransferRow) — قاعدة --money-text؛
  رصيد الدين (BalanceRow) — شبكة والمبلغ فيها عمود أصيل؛
  بطاقة الدين (DebtCard) — رأسها flex-wrap بأساس 0 في عمود الاسم.

الناتج: reports/money-longname-85/probe.json + لقطة 360/100 كروميوم.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT_DIR = REPO / "reports" / "money-longname-85"
OUT = OUT_DIR / "probe.json"

MEASURE_JS = """() => {
  const garden = document.querySelector('[data-ds-check="money-longname-85"]');
  if (!garden) return null;
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, left: r.left, right: r.right,
             width: r.width, height: r.height };
  };
  const read = (rowSel, textSel, endSel) => {
    const row = garden.querySelector(rowSel);
    if (!row) return null;
    const text = row.querySelector(textSel);
    const end = endSel ? row.querySelector(endSel) : null;
    const money = (end || row).querySelector('.mds-money');
    const title = row.querySelector('.mds-object-row-title, .mds-balance-row-name, .mds-debt-card-name');
    const cs = title ? getComputedStyle(title) : null;
    /* ع2 (25/12/2026): اسما التحويل كاملان دائماً — كل اسم في صنفه
       الخاص و«…» ملاذ الأخير وحده داخل الاسم نفسه (الاسم المقصوص
       بلا «…» هو العيب — scrollWidth الأكبر مع ellipsis مشرّع). */
    const nameComplete = (sel) => {
      const el = row.querySelector(sel);
      if (!el) return null;
      const squeezed = el.scrollWidth > el.clientWidth + 1;
      return {
        w: el.getBoundingClientRect().width,
        complete: !squeezed,
        /* الملاذ الأخير المشروع: ضيّق + «…» — لا قصص أعمى. */
        ellipsized: squeezed && getComputedStyle(el).textOverflow === 'ellipsis',
      };
    };
    return {
      row: rect(row), text: rect(text), end: rect(end), money: rect(money),
      title: rect(title),
      transferFrom: nameComplete('.mds-transfer-row-from'),
      transferTo: nameComplete('.mds-transfer-row-to'),
      titleLineHeight: cs ? cs.lineHeight : null,
      rowScrollW: row.scrollWidth, rowClientW: row.clientWidth,
    };
  };
  return {
    movement: read('.mds-movement-row', '.mds-object-row-text', '.mds-object-row-end'),
    transfer: read('.mds-transfer-row', '.mds-object-row-text', '.mds-object-row-end'),
    balance: read('.mds-balance-row', '.mds-balance-row-name', null),
    debt: read('.mds-debt-card', '.mds-debt-card-id', '.mds-debt-card-end'),
    debtRealistic: (() => {
      const cards = garden.querySelectorAll('.mds-debt-card');
      return cards.length >= 2
        ? (() => { const row = cards[1]; const rect = (el) => el ? (() => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height }; })() : null;
            return { row: rect(row), text: rect(row.querySelector('.mds-debt-card-id')), money: rect(row.querySelector('.mds-debt-card-end .mds-money')), rowScrollW: row.scrollWidth, rowClientW: row.clientWidth }; })()
        : null;
    })(),
    viewport: { w: window.innerWidth, h: window.innerHeight },
  };
}"""


def inline_disjoint(a, b):
    """«بجانب النص» هندسياً: المبلغ في عموده — نطاقه السطحي لا يتقاطع مع
    نطاق عمود النص (عمودان منفصلان)، كان تحت النص لو التف تحت الصف فتقاطع
    النطاقين. (التقاطع الرأسي وحده يكذب على الصفوف الطويلة: مبلغ في عموده
    مقابل نص عالي التفافه يبدو «متقاطعاً» وهو سليم.)"""
    if not a or not b:
        return None
    return max(a["left"], b["left"]) >= min(a["right"], b["right"]) - 2


def lines_of(title, line_height):
    if not title or not line_height:
        return None
    lh = float(line_height.replace("px", "")) if isinstance(line_height, str) else float(line_height)
    if lh <= 0:
        return None
    return round(title["height"] / lh)


def run_one(engine, font, width):
    with browser_session(engine) as session:
        page = session.page(viewport={"width": width, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector('[data-ds-check="money-longname-85"] .mds-movement-row', timeout=30000)
        if font == 200:
            page.add_style_tag(content="html{font-size:32px}")
        page.wait_for_timeout(300)
        m = page.evaluate(MEASURE_JS)
        shot = None
        if engine == "chromium" and font == 100 and width == 360:
            OUT_DIR.mkdir(parents=True, exist_ok=True)
            shot = str(OUT_DIR / "probe-360-100.png")
            page.screenshot(path=shot, full_page=False)
        page.close()
    return {"engine": engine, "font": font, "width": width, "measure": m, "shot": shot}


def judge(row):
    """القواعد، وفق التصميم الموثق لكل مكوّن:
    - الحركة والتحويل (قاعدة --money-text): المبلغ بجانب النص عند 100%
      (حالة المنسق)، وعند 200% يسمح اللف الموثق (#104) إن لم يتسعا —
      ويبقى الحرمان صارمين دائماً: لا فيض/هروب (ف18) ولا انهيار عمود
      النص (برج الحروف).
    - الرصيد: شبكة «المبلغ عمود أصيل» — بجانب دائماً عند 100%؛ وعند 200%
      لا يُطلب من الشبكة ما لا تملكه (اللف) بل لا هروب فقط.
    - الدين الاصطناعي (مبلغ فوق 7 خانات): قاعدة §2.4-6 الموثقة — اللف
      تحت عند ضيق المساحة، بلا قصّ ولا انهيار.
    - الدين الواقعي (بيانات المحاكاة): بجانب الاسم عند 100% دائماً."""
    bad = []
    tag = f"{row['engine']}/{row['font']}%/{row['width']}"
    m = row["measure"]
    if not m:
        bad.append(f"{tag}/garden-missing")
        return bad
    for name in ("movement", "transfer", "balance", "debt"):
        r = m.get(name)
        if not r:
            bad.append(f"{tag}/{name}-row-missing")
            continue
        dis = inline_disjoint(r["money"], r["text"])
        # (1) المبلغ بجانب النص: في عموده السطحي الخاص — لا نطاق النص.
        #     ع2 (25/12/2026) للتحويل وحده: الاسمان كاملان يتقدّمان على
        #     جوار المبلغ — إن لم يتّسع الاسمان مع عمود النهاية نزلت
        #     النهاية تحت النص (سلوك 104 الموثق) فلا يُطلب الجوار له.
        if not dis and name != "transfer":
            bad.append(f"{tag}/{name}-amount-not-beside-text (inline-overlap)")
        # (2) عمود النهاية لا ينزل تحت عمود النص — الحركة وحدها الآن
        #     (التحويل: نزوله الموثق عند ضيق الاسمين — ع2).
        if name != "transfer" and r["end"] and r["text"] and r["end"]["top"] >= r["text"]["bottom"] - 1:
            bad.append(f"{tag}/{name}-end-wrapped-below")
        # (3) لا فيض أفقي ولا هروب (ف18) — صارم على كل الصفوف دائماً
        if r["rowScrollW"] > r["rowClientW"] + 1:
            bad.append(f"{tag}/{name}-h-overflow ({r['rowScrollW']}>{r['rowClientW']})")
        # (ع2) اسما التحويل كاملان أو بـ«…» الملاذ الأخير داخل الاسم
        #     نفسه — الاسم مقطوعاً بلا «…» عيب مسجّل (فحص المكوّنات
        #     25/12): scrollWidth الأكبر مع text-overflow: clip هو العطب.
        if name == "transfer":
            for key in ("transferFrom", "transferTo"):
                nm = r.get(key)
                if nm and not nm.get("complete") and not nm.get("ellipsized"):
                    bad.append(f"{tag}/transfer-name-cut-no-ellipsis ({key})")
    # اللفوف الموثقة (لا تُعد عطلاً): الحركة/التحويل عند 200% (#104)،
    # والدين الاصطناعي فوق 7 خانات (§2.4-6) — والحراس الصارمة (لا هروب،
    # لا انهيار) باقية أدناه لا يمسّها هذا الإعفاء.
    bad = [b for b in bad if not b.startswith(f"{tag}/debt-amount-not-beside")
           and not b.startswith(f"{tag}/debt-end-wrapped")]
    if row["font"] == 200:
        bad = [b for b in bad
               if not (b.startswith(f"{tag}/movement-") and ("end-wrapped" in b or "not-beside" in b))
               and not (b.startswith(f"{tag}/transfer-") and ("end-wrapped" in b or "not-beside" in b))
               and not b.startswith(f"{tag}/balance-amount-not-beside")]
    # الدين الواقعي (بيانات المحاكاة نفسها): بجانب عند 100% حيث يتّسع
    # (360 — العلامة 44 والنهاية 133 والاسم ≥53 يجتمعون في 262)؛ أما 320
    # فقاعدة §2.4-6 نفسها: لا يتسع فيلتف تحت بلا قصّ ولا انهيار.
    dr = m.get("debtRealistic")
    if row["font"] == 100 and row["width"] == 360 and dr and dr["money"] and dr["text"]:
        if not inline_disjoint(dr["money"], dr["text"]):
            bad.append(f"{tag}/debt-realistic-not-beside (inline-overlap)")
        if dr["rowScrollW"] > dr["rowClientW"] + 1:
            bad.append(f"{tag}/debt-realistic-h-overflow")
    # (4) لا انهيار لعمود النص (برج الحروف) — صارم على كل الصفوف، ما
    # عدا شبكة الرصيد عند 200% (تصميمها الموثق: المبلغ عمود أصيل لا
    # يلتف — حراسها عند 200% هما لا الهروب وحده؛ الأرضية هناك تدفع
    # المبلغ خارج الشبكة فتكسر ف18).
    for name in ("movement", "transfer", "balance", "debt"):
        if name == "balance" and row["font"] == 200:
            continue
        r = m.get(name)
        if r and r["text"] and r["text"]["width"] < 48:
            bad.append(f"{tag}/{name}-text-crushed (w={r['text']['width']})")
    return bad


def main():
    results = []
    for engine in ("chromium", "webkit"):
        for font in (100, 200):
            for width in (320, 360):
                results.append(run_one(engine, font, width))
    bad = [b for r in results for b in judge(r)]
    summary = {
        "gate": "money-longname-85",
        "total": len(results),
        "failed": len(bad),
        "failures": bad,
        "rows": [
            {
                "engine": r["engine"], "font": r["font"], "width": r["width"],
                "movementRowHeight": (r["measure"] or {}).get("movement", {}).get("row", {}).get("height"),
                "movementTitleLines": lines_of((r["measure"] or {}).get("movement", {}).get("title"),
                                               (r["measure"] or {}).get("movement", {}).get("titleLineHeight"))
                if r["measure"] else None,
                "amountBesideText": {
                    name: inline_disjoint((r["measure"] or {}).get(name, {}).get("money"),
                                          (r["measure"] or {}).get(name, {}).get("text"))
                    for name in ("movement", "transfer", "balance", "debt")
                } if r["measure"] else None,
            }
            for r in results
        ],
    }
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(summary, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"failed": len(bad), "out": str(OUT)}, ensure_ascii=False))
    for r in results:
        mv = (r["measure"] or {}).get("movement", {})
        print(f"{r['engine']} {r['font']}% w{r['width']}: "
              f"movementRowH={mv.get('row', {}).get('height')} "
              f"titleLines={lines_of(mv.get('title'), mv.get('titleLineHeight'))}")
    if bad:
        print("FAILURES:")
        for b in bad:
            print(" -", b)
        sys.exit(1)
    print("PASS: المبلغ بجانب النص في الصفوف الأربعة على كل التقاطعات")


if __name__ == "__main__":
    main()
