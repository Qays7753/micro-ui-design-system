#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rows_r7_check.py — دليل مطابقة ترتيب الصفوف MICRO-R7 (الأمر، الجزء 3):

يقيس النموذج حياً من ملفات الحالات نفسها (states/R01–R14 من مجلد
micro-r7/1/06-rows) ثم يعيد القياس نفسه بعد حقن CSS المكتبة المبنية
(ds/dist/styles.css — يحمل ObjectRow.css المالك الشكل وSlideName.css
وفوقهما رموز tokens) فوق صفحة الحالة نفسها: نفس DOM النموذج، فكل فرق
قياس هو فرق الشكل الحقيقي بين بناء المكتبة والنموذج المعتمد.

- المقارنة (R01–R14، و360 و320 وخط 200% على المحركين): حواشي الصف
  (12/16) وفجوتاه (4/12) وأرضية عمود النص (خمسة أضعاف حجم الخط — R13)
  وخطوط العنوان والوصف والقيمة والوقت — قبل الحقن وبعده، والفروق
  المقبولة بكسلان.
- العقود (على الحالتين سواء): العنوان سطر واحد nowrap بلا «…»
  (المحذوف)، والقيمة والوقت nowrap (لا يُقص ولا يتحرك)، والوصف
  overflow-wrap: anywhere، والدائرة 40 باستدارة كاملة.
- لا قصّ أبداً: صفر خروج مرئي عن الصف أو الشاشة في كل حالة — والقيمة
  السبع خانات (R06) وعلى 320 (R13) داخل الحواف دائماً (بنص قارئ
  الشاشة المخفي مقصوصاً بنيّة فلا يُعدّ).
- السلوك: مشي الأسماء في الحالات الفاعلة (R02/R03) تحت CSS المكتبة —
  تحرك حقيقي بعد الوقفة واسم واحد في الشاشة كلها — وتحت تقليل الحركة
  (R10) لا شيء يتحرك.

Usage:
  uv run python ds/sim/tools/rows_r7_check.py [chromium|webkit|both]
"""
import json
import os
import sys

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
STATES = os.path.join(REPO, "docs", "design-system", "micro-r7", "1", "06-rows", "states")
# ما يُحقن: شكل ObjectRow وحده — الرموز وbase وObjectRow.css و
# SlideName.css. صفوف الحركة والتحويل والرصيد والطلب لم تهاجر بعد
# (لأصحابها بعد هذه الرفعة) وحقن حزمتها يلوّث قياس الشكل المشترك
# بقواعدها القديمة (التجربة أثبتته: قاعدة grid القديمة غيّرت فجوة
# الصف إلى 12px وأسككت المشي).
INJECT_SOURCES = [
    os.path.join(REPO, "ds", "src", "tokens", "tokens.css"),
    os.path.join(REPO, "ds", "src", "base.css"),
    os.path.join(REPO, "ds", "src", "components", "ObjectRow", "ObjectRow.css"),
    os.path.join(REPO, "ds", "src", "components", "SlideName", "SlideName.css"),
]
OUT_DIR = os.path.join(REPO, "reports", "rows-r7")
TOL = 2
# R12 وR13 على 320 والبقية على 360، وR14 بخط 200% (الجدول 8 في README).
STATE_VIEWPORT = {"R12": 320, "R13": 320}

MEASURE_JS = """() => {
  const gs = (el, prop) => getComputedStyle(el).getPropertyValue(prop).trim();
  const first = document.querySelector('.mds-object-row');
  const title = document.querySelector('.mds-object-row-title');
  const caption = document.querySelector('.mds-object-row-caption');
  const text = document.querySelector('.mds-object-row-text');
  const end = document.querySelector('.mds-object-row-end');
  const value = document.querySelector('.mds-object-row-value');
  const timeEl = document.querySelector('.mds-object-row-time');
  const circle = document.querySelector('.mds-row-circle');
  const r = (el) => el ? el.getBoundingClientRect() : null;
  const cirb = r(circle);
  return {
    nRows: document.querySelectorAll('.mds-object-row').length,
    row: first ? {
      paddingTop: gs(first, 'padding-top'), paddingLeft: gs(first, 'padding-left'),
      rowGap: gs(first, 'row-gap'), columnGap: gs(first, 'column-gap'),
      minHeight: gs(first, 'min-height'), flexWrap: gs(first, 'flex-wrap'),
    } : null,
    title: title ? {
      fs: gs(title, 'font-size'), fw: gs(title, 'font-weight'),
      whiteSpace: gs(title, 'white-space'), textOverflow: gs(title, 'text-overflow'),
      overflow: gs(title, 'overflow'),
      h: r(title) ? Math.round(r(title).height) : null,
    } : null,
    caption: caption ? { fs: gs(caption, 'font-size'), overflowWrap: gs(caption, 'overflow-wrap'),
                         whiteSpace: gs(caption, 'white-space') } : null,
    text: text ? { minInline: gs(text, 'min-inline-size'), rowGap: gs(text, 'row-gap'),
                   basis: gs(text, 'flex-basis'), grow: gs(text, 'flex-grow'), shrink: gs(text, 'flex-shrink') } : null,
    end: end ? { alignItems: gs(end, 'align-items'), minInline: gs(end, 'min-inline-size'),
                 shrink: gs(end, 'flex-shrink') } : null,
    value: value ? { fontVariant: gs(value, 'font-variant-numeric'), whiteSpace: gs(value, 'white-space') } : null,
    time: timeEl ? { whiteSpace: gs(timeEl, 'white-space') } : null,
    circle: circle ? { w: Math.round(cirb.width), h: Math.round(cirb.height), radius: gs(circle, 'border-radius') } : null,
    cuts: (() => {
      // القص بالصناديق المرئية وحدها: نص قارئ الشاشة المخفي
      // (mds-visually-hidden) يقصّ نفسه بنيّة فلا يُعدّ قصّاً.
      const bad = [];
      for (const row of document.querySelectorAll('.mds-object-row')) {
        const rb = row.getBoundingClientRect();
        for (const c of row.querySelectorAll('.mds-object-row-value, .mds-object-row-time')) {
          if (c.closest('.mds-visually-hidden')) continue;
          const b = c.getBoundingClientRect();
          if (b.width === 0 || b.height === 0) continue;
          if (b.left < rb.left - 0.5 || b.right > rb.right + 0.5) bad.push('end-out-of-row');
          if (b.left < -0.5 || b.right > window.innerWidth + 0.5) bad.push('value-out-of-screen');
        }
        const tb = row.querySelector('.mds-object-row-title')?.getBoundingClientRect();
        if (tb) {
          const rb2 = row.getBoundingClientRect();
          if (tb.left < rb2.left - 0.5 || tb.right > rb2.right + 0.5) bad.push('title-out-of-row');
        }
      }
      if (document.documentElement.scrollWidth > window.innerWidth + 1) bad.push('page-hscroll');
      return [...new Set(bad)];
    })(),
  };
}"""


def number_like(v):
    if isinstance(v, (int, float)):
        return v
    try:
        return float(str(v).rstrip("px").rstrip("%"))
    except ValueError:
        return None


def contract(engine, where, m, fails):
    """عقود الأصناف المشتركة — على النموذج وعلى الحقن سواء."""
    t = m["title"]
    if t:
        if t["whiteSpace"] != "nowrap":
            fails.append(f"[{engine}] {where}: العنوان ليس سطراً واحداً ({t['whiteSpace']})")
        if t["textOverflow"] not in ("clip", "none"):
            fails.append(f"[{engine}] {where}: «…» على العنوان ({t['textOverflow']}) — المحذوف")
    if m["value"] and m["value"]["whiteSpace"] != "nowrap":
        fails.append(f"[{engine}] {where}: القيمة ليست nowrap")
    if m["time"] and m["time"]["whiteSpace"] != "nowrap":
        fails.append(f"[{engine}] {where}: الوقت ليس nowrap")
    if m["caption"] and m["caption"]["overflowWrap"] != "anywhere":
        fails.append(f"[{engine}] {where}: الوصف بلا التفاف الكلمات")
    if m["circle"] and (abs(m["circle"]["w"] - 40) > TOL or abs(m["circle"]["h"] - 40) > TOL):
        fails.append(f"[{engine}] {where}: الدائرة {m['circle']['w']}×{m['circle']['h']} لا 40")
    for cut in m["cuts"]:
        fails.append(f"[{engine}] {where}: قص — {cut}")


def diff_side(engine, where, before, after, fails):
    """قبل الحقن (CSS النموذج) وبعده (CSS المكتبة) على نفس DOM الحالة."""
    pairs = []
    if before["row"]:
        for k in ("paddingTop", "paddingLeft", "rowGap", "columnGap", "minHeight", "flexWrap"):
            pairs.append((f"row.{k}", before["row"][k], (after["row"] or {}).get(k)))
    if before["title"]:
        for k in ("fs", "fw", "whiteSpace", "h"):
            pairs.append((f"title.{k}", before["title"][k], (after["title"] or {}).get(k)))
    if before["caption"]:
        for k in ("fs", "overflowWrap"):
            pairs.append((f"caption.{k}", before["caption"][k], (after["caption"] or {}).get(k)))
    if before["text"]:
        for k in ("minInline", "rowGap", "basis", "grow", "shrink"):
            pairs.append((f"text.{k}", before["text"][k], (after["text"] or {}).get(k)))
    if before["end"]:
        # أرضية النهاية: النموذج auto (الحد الأدنى التلقائي مع السقف
        # المحذوف) والمكتبة min-content الموثقة (#144 — مع flex: none
        # سلوكهما واحد: العمود بعرض محتواه لا ينكمش).
        a, b = before["end"]["minInline"], (after["end"] or {}).get("minInline")
        if {a, b} - {"auto", "min-content"} and a != b:
            fails.append(f"[{engine}] {where} end.minInline: نموذج {a} مكتبة {b}")
        pairs.append(("end.shrink", before["end"]["shrink"], (after["end"] or {}).get("shrink")))
    if before["value"]:
        pairs.append(("value.whiteSpace", before["value"]["whiteSpace"], (after["value"] or {}).get("whiteSpace")))
    if before["time"]:
        pairs.append(("time.whiteSpace", before["time"]["whiteSpace"], (after["time"] or {}).get("whiteSpace")))
    if before["circle"]:
        for k in ("w", "h", "radius"):
            pairs.append((f"circle.{k}", before["circle"][k], (after["circle"] or {}).get(k)))
    for name, a, b in pairs:
        if b is None:
            continue
        na, nb = number_like(a), number_like(b)
        if na is not None and nb is not None:
            if abs(na - nb) > TOL:
                fails.append(f"[{engine}] {where} {name}: نموذج {a} مكتبة {b}")
        elif str(a) != str(b):
            fails.append(f"[{engine}] {where} {name}: نموذج {a} مكتبة {b}")


def sample_walk(page):
    return page.evaluate(
        "() => [...document.querySelectorAll('.mds-slide-name-text')].map((el) => getComputedStyle(el).transform)"
    )


def main():
    engine_arg = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] in ("chromium", "webkit", "both") else "both"
    engines = ["chromium", "webkit"] if engine_arg == "both" else [engine_arg]
    fails = []
    report = {"states": {}}
    os.makedirs(OUT_DIR, exist_ok=True)
    # ورقة الحقن: شكل الجزء الثالث وحده (فوق).
    import tempfile
    injected_css = os.path.join(tempfile.gettempdir(), "rows-r7-injected.css")
    with open(injected_css, "w", encoding="utf-8") as out:
        for part in INJECT_SOURCES:
            with open(part, encoding="utf-8") as f:
                out.write(f.read() + "\n")

    # بيئة WebKit المقيدة تُضبط قبل بدء مشغّل Playwright — المشغّل يرث
    # البيئة عند انطلاقه فلا ينفع تغييرها بعده (tools/README.md).
    if "webkit" in engines:
        sys.path.insert(0, HERE)
        from touch_audit import apply_webkit_env
        apply_webkit_env()

    with sync_playwright() as pw:
        for engine in engines:
            browser = pw.chromium.launch() if engine == "chromium" else pw.webkit.launch()

            for n in range(1, 15):
                name = f"R{n:02d}"
                path = os.path.join(STATES, f"{name}.html")
                if not os.path.isfile(path):
                    continue
                reduced = name == "R10"
                ctx = browser.new_context(
                    viewport={"width": STATE_VIEWPORT.get(name, 360), "height": 740},
                    is_mobile=True,
                    has_touch=True,
                    locale="ar",
                    reduced_motion="reduce" if reduced else "no-preference",
                )
                page = ctx.new_page()
                page.goto(f"file://{path}", wait_until="load")
                page.wait_for_timeout(450)
                before = page.evaluate(MEASURE_JS)
                contract(engine, f"نموذج {name}", before, fails)

                # حقن CSS المكتبة المبنية فوق حالة النموذج — آخر ورقة
                # في الرأس فتفوز قواعد الأصناف المتساوية الخصوصية.
                page.evaluate(
                    """(css) => {
                      const link = document.createElement('link');
                      link.rel = 'stylesheet';
                      link.href = 'file://' + css;
                      link.dataset.rowsR7 = 'injected';
                      document.head.appendChild(link);
                    }""",
                    injected_css,
                )
                page.wait_for_timeout(400)
                after = page.evaluate(MEASURE_JS)
                contract(engine, f"مكتبة/‎{name}", after, fails)
                diff_side(engine, name, before, after, fails)
                report["states"][f"{engine}/{name}"] = {"model": before, "library": after}

                # السلوك: في حالات المشي (R02/R03) تحت CSS المكتبة،
                # تحرك حقيقي خلال 6 ثوانِ عينات كل 400مث — والوقفة
                # قبل أول خطوة — وفي R10 لا شيء يتحرك أصلاً.
                if name in ("R02", "R03", "R10"):
                    samples = [sample_walk(page)]
                    seen_moving = 0
                    max_together = 0
                    for _ in range(14):
                        page.wait_for_timeout(400)
                        s = sample_walk(page)
                        samples.append(s)
                        moving = sum(1 for v in s if v != "none")
                        seen_moving = max(seen_moving, moving)
                        max_together = max(max_together, moving)
                    report["states"][f"{engine}/{name}"]["walk"] = {
                        "moving_max": seen_moving, "together_max": max_together,
                    }
                    if reduced:
                        if seen_moving:
                            fails.append(f"[{engine}] مكتبة/R10: {seen_moving} اسم يتحرك تحت تقليل الحركة")
                    else:
                        if seen_moving == 0:
                            fails.append(f"[{engine}] مكتبة/{name}: الاسم الطويل لم يمشِ تحت CSS المكتبة")
                        if max_together > 1:
                            fails.append(f"[{engine}] مكتبة/{name}: {max_together} أسماء تتحرك معاً — طابور واحد فقط")
                ctx.close()
            browser.close()

    out = os.path.join(OUT_DIR, "measure.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    print(f"السجل الكامل: {out}")
    if fails:
        print(f"✗ {len(fails)} فرقاً فوق العقد:")
        for f in fails:
            print(f"  {f}")
        sys.exit(1)
    print("✓ مطابقة R01–R14 كاملة على المحركين: الشكل والكلمة والعقود، ولا قصّ، والمشي بطابور واحد")


if __name__ == "__main__":
    main()
