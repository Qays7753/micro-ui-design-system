#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
probe-200-mds-vars.py — دليل البند 200 (DIAGNOSIS-PHONE §200):
قياس الأسماء التسعة غير المعرَّفة قبل الإصلاح وبعده على بناء المختبر،
ولقطات قبل/بعد لكل ما يتغير شكله الظاهر.

الهدف: «تحقق من كل بديل بالقياس قبل اعتماده» — كل بديل يُقاس محسوباً
في المتصفح (Chromium ‏360×780، standalone المختبر view=catalog)،
والفرق بين الطورين يوثق الأثر الظاهر لكل اسم. القياس الحي للعناصر
الموجودة في المختبر، وقراءة CSSOM لقواعد لا تركيب حياً لها هناك
(ورقة التواصل تُفتح بضغطة، وحقل المدة يظهر بعد وقت، وشارات HeroSurface
وFundCard تركيبها في شاشات المحاكاة).

الاستعمال:
    uv run python tools/ds-gates/probe-200-mds-vars.py --phase before
    uv run python tools/ds-gates/probe-200-mds-vars.py --phase after
وطور after يطبع مقارنة الطورين إن وُجد ملف before.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import (  # noqa: E402
    DEFAULT_CONTEXT,
    browser_session,
    resolve_page_target,
    wait_lab_ready,
)

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "logs" / "200-mds-vars"
OUT.mkdir(parents=True, exist_ok=True)

# (المفتاح، المحدد، الخصائص المقيسة بأسماء CSS، لقطة؟)
TARGETS = [
    ("route-ring-draft", ".mds-route-line-dot--ring-draft",
     ["border-top-color", "background-color"], True),
    ("choice-disabled-cell", ".mds-choice-cell:disabled",
     ["border-top-color", "background-color", "color"], True),
    ("choice-resting-cell", ".mds-choice-cell:not(:disabled)",
     ["border-top-color", "background-color", "color"], False),
    ("contact-sheet", ".mds-contact-bar-sheet",
     ["border-top-color"], False),
    ("statement-subtotal", ".mds-statement-row--subtotal",
     ["border-top-color"], True),
    ("track-dot-coming",
     ".mds-status-track-step:not(.mds-status-track-step--done)"
     ":not(.mds-status-track-step--current):not(.mds-status-track-step--problem)"
     " .mds-status-track-dot",
     ["background-color"], True),
    ("track-line-coming", ".mds-status-track-line:not(.mds-status-track-line--done)",
     ["border-top-color"], False),
    ("date-label", ".mds-date-field-label", ["color"], False),
    ("time-label", ".mds-time-field-label", ["color"], False),
    ("party-label", ".mds-party-field-label", ["color"], False),
    ("fund-chips-label", ".mds-fund-chips-label", ["color"], False),
    ("fund-field-label", ".mds-fund-field-label", ["color"], False),
    ("debt-value-line", ".mds-debt-card-value",
     ["column-gap", "row-gap"], True),
    ("movement-badge", ".mds-object-row-caption .mds-status-badge",
     ["margin-inline-start"], True),
]

# قواعد CSSOM تُقرأ نصاً (لا تركيب حياً لها في المختبر أو للتوثيق المزدوج)
# (المفتاح، المحدد، الخاصية) — القاعدة #3 ورقة التواصل ميتة في شجرة
# المكتبة نفسها (صار المحتوى داخل Sheet حقيقي في 4c73803f0) فلا قياس حي
# لها: تُوثق نصاً من CSSOM.
RULE_KEYS = [
    ("hero-badge-margin", ".mds-hero-header .mds-status-badge", "margin-inline-start"),
    ("fund-badge-margin", ".mds-fund-card-last .mds-status-badge", "margin-inline-start"),
    ("duration-label-color", ".mds-duration-field-label", "color"),
    ("track-dot-keyframe", "@keyframes mds-track-dot", "background-color"),
    ("contact-sheet-border", ".mds-contact-bar-sheet", "border"),
]

MEASURE_JS = """
(args) => {
  const root = getComputedStyle(document.documentElement);
  const vars = {};
  for (const name of ['--mds-page-dir', '--mds-landed-fade-to',
                      '--mds-role-draft-edge', '--mds-color-surface-edge',
                      '--mds-color-line-table', '--mds-color-track',
                      '--mds-color-text-primary', '--mds-color-text-secondary',
                      '--mds-space-2', '--mds-space-2xs']) {
    vars[name] = root.getPropertyValue(name).trim();
  }
  // إثبات انحلال البدائل: عنصر مؤقت يحمل الرموز نفسها يُقرأ محسوباً.
  const probe = document.createElement('div');
  probe.style.marginInlineStart = 'var(--mds-space-2)';
  probe.style.borderTopColor = 'var(--mds-role-draft-edge)';
  probe.style.backgroundColor = 'var(--mds-color-track)';
  probe.style.borderLeftColor = 'var(--mds-color-line-table)';
  probe.style.borderBottomColor = 'var(--mds-color-surface-edge)';
  document.body.appendChild(probe);
  const ps = getComputedStyle(probe);
  const resolution = {
    'space-2-resolved': ps.marginInlineStart,
    'role-draft-edge-resolved': ps.borderTopColor,
    'color-track-resolved': ps.backgroundColor,
    'line-table-resolved': ps.borderLeftColor,
    'surface-edge-resolved': ps.borderBottomColor,
  };
  probe.remove();
  // قواعد CSSOM: قراءة نص التصريح من القاعدة نفسها.
  const rules = {};
  const walk = (ruleList) => {
    for (const rule of ruleList) {
      if (rule.cssRules) { walk(rule.cssRules); }
      if (!rule.selectorText && !rule.name) continue;
      for (const [key, needle, prop] of args.ruleKeys) {
        const self = rule.selectorText || ('@' + (rule.cssText.split('{')[0]).trim());
        if (!rules[key] && self.includes(needle)) {
          if (rule.style) { rules[key] = rule.style.getPropertyValue(prop) || ''; }
          else if (rule.cssRules) {
            // keyframes: خذ أول تصريح للخاصية داخل إطاراتها
            for (const fr of rule.cssRules) {
              const v = fr.style && fr.style.getPropertyValue(prop);
              if (v) { rules[key] = v; break; }
            }
          }
        }
      }
    }
  };
  for (const sheet of document.styleSheets) {
    let css;
    try { css = sheet.cssRules; } catch (e) { continue; }
    walk(css);
  }
  const out = { vars, resolution, rules, targets: {} };
  for (const [key, sel, props] of args.targets) {
    const el = document.querySelector(sel);
    if (!el) { out.targets[key] = { found: false, selector: sel }; continue; }
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const entry = { found: true, selector: sel };
    for (const p of props) entry[p] = st.getPropertyValue(p);
    entry.rect = { x: r.x, y: r.y, w: r.width, h: r.height };
    out.targets[key] = entry;
  }
  return out;
}
"""

EXPECT_AFTER = {
    # البدائل المعتمدة (بعد التحقق): القيمة المحسوبة المتوقعة
    "route-ring-draft": {"border-top-color": "rgb(14, 62, 70)"},        # brand-anchor (وفاء جدول التوصيل §2.1.2 — بديل role-draft-edge رفضته بوابة ds-signal m18/m20 بالقياس)
    "choice-disabled-cell": {"border-top-color": "rgb(213, 220, 224)"},  # surface-edge
    # contact-sheet: قاعدة ميتة في الشجرة — تُوثق من CSSOM فقط (أعلاه)
    "statement-subtotal": {"border-top-color": "rgb(227, 231, 234)"},    # line-table
    "track-dot-coming": {"background-color": "rgb(221, 226, 230)"},      # color-track
    "track-line-coming": {"border-top-color": "rgb(221, 226, 230)"},     # color-track
    "date-label": {"color": "rgb(16, 23, 25)"},                          # text-primary (البديل المقترح text-secondary مرفوض بالمواصفة)
    "time-label": {"color": "rgb(16, 23, 25)"},
    "party-label": {"color": "rgb(16, 23, 25)"},
    "fund-chips-label": {"color": "rgb(16, 23, 25)"},
    "fund-field-label": {"color": "rgb(16, 23, 25)"},
    "debt-value-line": {"column-gap": "2px", "row-gap": "2px"},          # space-2
    "movement-badge": {"margin-inline-start": "2px"},                    # space-2
}

EXPECT_AFTER_RULES = {
    "hero-badge-margin": "var(--mds-space-2)",
    "fund-badge-margin": "var(--mds-space-2)",
    "duration-label-color": "var(--mds-color-text-primary)",
    "track-dot-keyframe": "var(--mds-color-track)",
    "contact-sheet-border": "var(--mds-border-hairline) solid var(--mds-color-line-table)",
}


def run_phase(phase: str) -> int:
    kind, value = resolve_page_target(None)
    if kind != "server":
        print(f"probe-200: لا صفحة ({value})")
        return 1
    server, url = value
    problems = []
    try:
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(url, wait_until="load")
            wait_lab_ready(page)
            # ورقة التواصل لا تُفتح: قاعدتها ميتة في الشجرة (لا عنصر يحمل
            # الصنف) فقياسها من CSSOM فقط.
            data = page.evaluate(MEASURE_JS, {
                "targets": [[k, s, p] for (k, s, p, _) in TARGETS],
                "ruleKeys": [list(r) for r in RULE_KEYS],
            })
            # لقطات العناصر: في هذه البيئة لقطة إطار العرض المحدود تخرج
            # بأرضية اللوحة وحدها (لا رسم) بينما full_page يرسم سليماً —
            # فتُخفى كل الأقسام إلا قسم الهدف (style.display مؤقت يُستعاد
            # فوراً) فتصغر الصفحة إلى قسم واحد، تُلتقط full_page ثم تُقص
            # في بيثون إلى مستطيل العنصر المطلق.
            shots = {k: s for (k, s, _p, sh) in TARGETS if sh}
            shots.pop("contact-sheet", None)
            shots["track-line-coming"] = ".mds-status-track"
            # الشارة تتحرك 2px داخل الصف: المرساة صف الحركة ثابت العرض
            # لا سطر الشارة (صندوقه يكبر مع الهامش فتلتقط الصورة نفسها).
            shots["movement-badge"] = ".mds-movement-row:has(.mds-status-badge)"
            rects = {}
            for key, sel in shots.items():
                try:
                    rect = page.evaluate(
                        """(sel) => {
                          const el = document.querySelector(sel);
                          if (!el) return null;
                          el.scrollIntoView({block: 'center'});
                          let sec = el.closest('section[id]');
                          const hidden = [];
                          for (const s of document.querySelectorAll('section[id]')) {
                            if (s !== sec) { s.style.display = 'none'; hidden.push(s); }
                          }
                          const r = el.getBoundingClientRect();
                          const out = {x: r.x, y: r.y + window.scrollY, w: r.width, h: r.height};
                          return out;
                        }""", sel)
                    if not rect:
                        problems.append(f"shot {key}: element gone")
                        continue
                    page.wait_for_timeout(350)
                    page.screenshot(path=str(OUT / f"_page-{key}-{phase}.png"),
                                    full_page=True, animations="disabled")
                    rects[key] = rect
                    page.evaluate(
                        "() => { for (const s of document.querySelectorAll('section[id]'))"
                        " { s.style.display = ''; } }")
                except Exception as exc:  # noqa: BLE001
                    problems.append(f"shot {key}: {type(exc).__name__}")
            page.close()
    finally:
        server.stop()

    # القص إلى مستطيل العنصر (+8px هواء)
    try:
        from PIL import Image
        Image.MAX_IMAGE_PIXELS = None
        for key, rect in rects.items():
            vp = OUT / f"_page-{key}-{phase}.png"
            im = Image.open(vp)
            dsf = im.width / 360
            pad = 8 * dsf
            box = (max(0, int(rect["x"] * dsf - pad)),
                   max(0, int(rect["y"] * dsf - pad)),
                   min(im.width, int((rect["x"] + rect["w"]) * dsf + pad)),
                   min(im.height, int((rect["y"] + rect["h"]) * dsf + pad)))
            if box[2] > box[0] and box[3] > box[1]:
                im.crop(box).save(OUT / f"{key}-{phase}.png")
            vp.unlink()
    except Exception as exc:  # noqa: BLE001
        problems.append(f"crop: {type(exc).__name__}: {exc}")

    (OUT / f"measure-{phase}.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"=== probe-200 [{phase}] ===")
    for key, _sel, props, _shot in TARGETS:
        entry = data["targets"].get(key, {})
        if not entry.get("found"):
            if key == "contact-sheet":
                print("  contact-sheet: قاعدة ميتة في الشجرة — توثيق CSSOM فقط")
                continue
            print(f"  {key}: NOT FOUND ({entry.get('selector')})")
            continue
        vals = " ".join(f"{p}={entry.get(p)}" for p in props)
        print(f"  {key}: {vals}")
    for key, _needle, _prop in RULE_KEYS:
        print(f"  rule {key}: {data['rules'].get(key)!r}")
    print(f"  :root --mds-page-dir = {data['vars']['--mds-page-dir']!r}")
    print(f"  :root --mds-landed-fade-to = {data['vars']['--mds-landed-fade-to']!r}")

    if phase == "after":
        before_file = OUT / "measure-before.json"
        if before_file.is_file():
            before = json.loads(before_file.read_text(encoding="utf-8"))
            print("=== probe-200 comparison (before → after) ===")
            for key, _sel, props, _shot in TARGETS:
                b = before["targets"].get(key, {})
                a = data["targets"].get(key, {})
                for p in props:
                    bv = b.get(p)
                    av = a.get(p)
                    mark = "=" if bv == av else "→"
                    print(f"  {key}.{p}: {bv} {mark} {av}")
            for key, _needle, _prop in RULE_KEYS:
                print(f"  rule {key}: {before['rules'].get(key)!r}"
                      f" → {data['rules'].get(key)!r}")
            for v in ("--mds-page-dir", "--mds-landed-fade-to"):
                print(f"  :root {v}: {before['vars'][v]!r} → {data['vars'][v]!r}")
            # التحقق: كل بديل يعطي القيمة المتوقعة
            print("=== probe-200 verdict ===")
            fails = 0
            for key, expectations in EXPECT_AFTER.items():
                entry = data["targets"].get(key, {})
                for prop, expected in expectations.items():
                    got = entry.get(prop)
                    ok = got == expected
                    if not ok:
                        fails += 1
                    print(f"  {'PASS' if ok else 'FAIL'} {key}.{prop}"
                          f" expected {expected} got {got}")
            for key, expected in EXPECT_AFTER_RULES.items():
                got = data["rules"].get(key)
                ok = got == expected
                if not ok:
                    fails += 1
                print(f"  {'PASS' if ok else 'FAIL'} rule {key}"
                      f" expected {expected!r} got {got!r}")
            for var, expected in (("--mds-page-dir", "-1"),
                                  ("--mds-landed-fade-to", "transparent")):
                got = data["vars"].get(var)
                ok = got == expected
                if not ok:
                    fails += 1
                print(f"  {'PASS' if ok else 'FAIL'} :root {var}"
                      f" expected {expected!r} got {got!r}")
            print(f"probe-200 after: {'ALL PASS' if fails == 0 else str(fails) + ' FAILS'}")
            if fails:
                problems.append(f"{fails} after-expectation failures")
    if problems:
        print("problems:", "; ".join(problems))
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--phase", required=True, choices=["before", "after"])
    args = parser.parse_args()
    raise SystemExit(run_phase(args.phase))


if __name__ == "__main__":
    main()
