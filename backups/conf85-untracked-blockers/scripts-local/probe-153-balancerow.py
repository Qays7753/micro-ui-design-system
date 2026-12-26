#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مسبار البند 153 — عقود وصف BalanceRow بالمحركين.

(أ) العزل (الفحص 21): نسخة فاحص المسح نفسها (TreeWalker بأشكاله الثلاثة:
    تاريخ/وقت/هاتف) تجري على قسم حديقة الصف — صفر سلسلة خارج العزل،
    والتاريخان «30/11» و«14/07/2026» داخل bdi[dir=ltr] والكلمات خارجها.
    وإعادة الإنتاج الحية: عقدة خام بحقن مباشر (وصف قديم بتاريخ غير معزول)
    يرصدها الفاحص (1) — نفس إسقاط الفحص 21 الموثق قبل الإصلاح.
(ب) «وصل هنا» (ح26): اللمس يشعل data-ds-landed ثم ينطفئ.

الناتج: reports/review-phone/probe-153-balancerow.json
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))
from common import browser_session, wait_lab_ready  # noqa: E402

STANDALONE = REPO / "previews" / "ds-lab" / "standalone.html"
OUT = REPO / "reports" / "review-phone" / "probe-153-balancerow.json"

# نفس أشكال الفحص 21 حرفياً من design-standard-check.py
WALK_JS = r"""
(scopeSel) => {
  const scope = document.querySelector(scopeSel);
  if (!scope) return null;
  const DATE_RE = /\d{1,2}\/\d{1,2}(\/\d{2,4})?/;
  const TIME_RE = /\d{1,2}:\d{2}/;
  const PHONE_RE = /(\+962|07\d{2}\s?\d{3}\s?\d{3}|07\d{7})/;
  const unisolated = [];
  const bdis = [];
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  let tn;
  while ((tn = walker.nextNode())) {
    const txt = tn.textContent;
    if (!/\d/.test(txt)) continue;
    const hit = DATE_RE.test(txt) || TIME_RE.test(txt) || PHONE_RE.test(txt);
    if (!hit) continue;
    const el = tn.parentElement;
    let node = el, isolated = false;
    while (node && node !== scope.parentElement) {
      if (node.tagName === 'BDI' || node.getAttribute('dir') === 'ltr') { isolated = true; break; }
      node = node.parentElement;
    }
    if (!isolated) unisolated.push(txt.trim().slice(0, 26));
  }
  for (const b of scope.querySelectorAll('bdi.mds-isolated-value')) {
    bdis.push({ text: (b.textContent || '').trim(), dir: b.getAttribute('dir') });
  }
  return { unisolated, bdis };
}
"""

INJECT_RAW_JS = r"""
() => {
  const sec = document.querySelector('#balance-row');
  const div = document.createElement('div');
  div.id = 'probe153-raw';
  div.textContent = 'يستحق 30/11 · طلب 1175';
  sec.appendChild(div);
  return true;
}
"""

REMOVE_RAW_JS = "() => { const d = document.querySelector('#probe153-raw'); if (d) d.remove(); return true; }"


def measure(engine):
    rows = {"engine": engine}
    with browser_session(engine) as session:
        page = session.page(viewport={"width": 360, "height": 780}, device_scale_factor=3)
        page.goto(STANDALONE.as_uri() + "?view=catalog", wait_until="load")
        wait_lab_ready(page)
        page.wait_for_selector("#balance-row", timeout=30000)
        page.wait_for_timeout(400)
        # (أ) العزل على قسم الحديقة كاملاً
        rows["section"] = page.evaluate(WALK_JS, "#balance-row")
        # إعادة الإنتاج الحية: وصف خام غير معزول يرصده الفاحص
        page.evaluate(INJECT_RAW_JS)
        page.wait_for_timeout(150)
        rows["rawRepro"] = page.evaluate(WALK_JS, "#probe153-raw")
        page.evaluate(REMOVE_RAW_JS)
        # (ب) ضوء «وصل هنا»: الصف الثاني من عينة البند (سلمى) يضيء باللمس
        demo = page.locator("#balance-row .mds-balance-row").nth(4)
        demo.click()
        page.wait_for_timeout(150)
        rows["landedArmed"] = page.evaluate(
            "() => document.querySelectorAll('#balance-row [data-ds-landed]').length")
        page.wait_for_timeout(1500)
        rows["landedCleared"] = page.evaluate(
            "() => document.querySelectorAll('#balance-row [data-ds-landed]').length")
        page.close()
    return rows


def judge(rows):
    bad = []
    for r in rows:
        e = r["engine"]
        sec = r["section"]
        if sec is None:
            bad.append(f"{e}/section-missing")
            continue
        if sec["unisolated"]:
            bad.append(f"{e}/unisolated={sec['unisolated']}")
        texts = sorted(b["text"] for b in sec["bdis"])
        if texts != sorted(["30/11", "14/07/2026"]):
            bad.append(f"{e}/bdis={texts} (المتوقع التاريخان معزولين)")
        for b in sec["bdis"]:
            if b["dir"] != "ltr":
                bad.append(f"{e}/bdi-dir={b['dir']}")
        # إعادة الإنتاج: الوصف الخام يرصده الفاحص
        if not r["rawRepro"] or not r["rawRepro"]["unisolated"]:
            bad.append(f"{e}/raw-repro-not-caught (الفاحص لا يرصد الوصف الخام؟)")
        elif r["rawRepro"]["unisolated"] != ["يستحق 30/11 · طلب 1175"]:
            bad.append(f"{e}/raw-repro={r['rawRepro']['unisolated']}")
        if r["landedArmed"] != 1:
            bad.append(f"{e}/landed-armed={r['landedArmed']}")
        if r["landedCleared"] != 0:
            bad.append(f"{e}/landed-cleared={r['landedCleared']}")
    return bad


def main():
    rows = [measure(engine) for engine in ("chromium", "webkit")]
    bad = judge(rows)
    out = {"rows": rows, "bad": bad, "verdict": "PASS" if not bad else f"FAIL({len(bad)})"}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("WROTE", OUT)
    print("VERDICT:", out["verdict"])
    for r in rows:
        print(f"  {r['engine']}: unisolated={r['section'] and r['section']['unisolated']} "
              f"bdis={[b['text'] for b in (r['section'] or {}).get('bdis', [])]} "
              f"rawRepro={r['rawRepro'] and r['rawRepro']['unisolated']} "
              f"landed={r['landedArmed']}→{r['landedCleared']}")
    for b in bad:
        print("  BAD:", b)
    return 0 if not bad else 1


if __name__ == "__main__":
    raise SystemExit(main())
