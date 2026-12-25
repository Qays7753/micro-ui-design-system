#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-m09-sample.py — دليل عينة M-09 في حديقة السوق (القسم 6):
الشريط الفرعي بورقة more† (القرار 35/62)، والمربع h1، والعنوان h2
والأقسام h3، والمعرض bleed والحفظ وحده فوق الصورة (القرار 52)،
وشريط التواصل اللاصق على قاع الإطار (2.1.7)، وورقة more† بصفّيها
بأيقونتي share وreport بحجم 24 — على المحركين.
"""
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "tools" / "ds-gates"))

from common import browser_session, apply_webkit_env, LocalServer  # noqa: E402

STRUCTURE_JS = """
() => {
  const stage = document.querySelector('[data-ds-check="m09-detail"]');
  if (!stage) return { missing: 'stage' };
  const bar = stage.querySelector('.mds-context-bar');
  const h1 = bar ? bar.querySelector('h1') : null;
  const h2 = stage.querySelector('.lab-m09-body h2');
  const h3s = [...stage.querySelectorAll('.lab-m09-body h3')].map((e) => e.textContent.trim());
  const gallery = stage.querySelector('.mds-gallery--bleed');
  const galleryR = gallery ? gallery.getBoundingClientRect() : null;
  const stageR = stage.getBoundingClientRect();
  const save = stage.querySelector('.mds-gallery-overlay button');
  const saveR = save ? save.getBoundingClientRect() : null;
  const saveCS = save ? getComputedStyle(save) : null;
  const circle = save ? getComputedStyle(save, '::before') : null;
  const sticky = stage.querySelector('.mds-contact-bar--sticky');
  const stickyR = sticky ? sticky.getBoundingClientRect() : null;
  const galleryTopInStage = galleryR ? Math.round(galleryR.top - stageR.top) : null;
  const itemRect = stage.querySelector('.mds-gallery-item')?.getBoundingClientRect();
  return {
    h1: h1 ? h1.textContent.trim() : null,
    h1Count: stage.querySelectorAll('h1').length,
    h2: h2 ? h2.textContent.trim() : null,
    h3s,
    galleryFullWidth: galleryR ? (Math.abs(galleryR.left - stageR.left) <= 1.5 && Math.abs(galleryR.right - stageR.right) <= 1.5) : false,
    galleryUnderBar: galleryTopInStage,
    galleryHeight: galleryR ? Math.round(galleryR.height) : null,
    ratio: itemRect ? Math.round((itemRect.width / itemRect.height) * 1000) / 1000 : null,
    saveButton: saveR ? {
      w: Math.round(saveR.width * 10) / 10, h: Math.round(saveR.height * 10) / 10,
      circle: circle ? circle.width + ' / ' + circle.backgroundColor : null,
      cursor: saveCS ? saveCS.cursor : null,
      topInGallery: galleryR ? Math.round((saveR.top - galleryR.top) * 10) / 10 : null,
    } : null,
    stickyBar: stickyR ? {
      atStageBottom: Math.abs(stickyR.bottom - stageR.bottom) <= 1.5,
      h: Math.round(stickyR.height * 10) / 10,
    } : null,
    reserve: (() => { const r = stage.querySelector('.lab-m09-reserve'); return r ? Math.round(r.getBoundingClientRect().height) : null; })(),
  };
}
"""

MORE_JS = """
() => {
  const btn = document.querySelector('[data-ds-check="m09-detail"] .mds-context-bar-more');
  if (!btn) return { missing: 'more button' };
  const r = btn.getBoundingClientRect();
  return { found: true, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
}
"""

SHEET_JS = """
() => {
  const sheet = document.querySelector('.lab-m09-more');
  if (!sheet) return { missing: 'sheet' };
  const rows = [...sheet.querySelectorAll('.mds-object-row, button')];
  const icons = [...sheet.querySelectorAll('svg')];
  return {
    rows: rows.map((r) => (r.textContent || '').trim().slice(0, 30)),
    iconSizes: icons.map((i) => i.getAttribute('width')),
    srText: [...sheet.querySelectorAll('p')].map((p) => p.textContent.trim().slice(0, 40)),
  };
}
"""


def main():
    server = LocalServer(REPO / "previews" / "ds-lab")
    base = server.start() + "/standalone.html"
    print("target:", base)
    report = {"engines": {}}
    try:
        for engine in ("chromium", "webkit"):
            with browser_session(engine) as s:
                page = s.page(viewport={"width": 360, "height": 780})
                page.goto(f"{base}?view=catalog&tools=1")
                page.wait_for_selector("[data-ds-check]", state="attached", timeout=8000)
                # jump straight to the M-09 section
                page.evaluate(
                    "() => { const s = document.querySelector('[data-ds-check=\"m09-detail\"]');"
                    " if (s) s.scrollIntoView({ block: 'start' }); }"
                )
                page.wait_for_timeout(600)
                structure = page.evaluate(STRUCTURE_JS)
                more = page.evaluate(MORE_JS)
                if more.get("found"):
                    # a REAL trusted press (usePress wants the pointer pair);
                    # element click scrolls the button clear of the lab header
                    page.click('[data-ds-check="m09-detail"] .mds-context-bar-more', timeout=4000)
                    page.wait_for_timeout(400)
                sheet = page.evaluate(SHEET_JS)
                ok_h1 = structure.get("h1") == "تفاصيل الإعلان" and structure.get("h1Count") == 1
                ok_h2 = bool(structure.get("h2"))
                ok_h3 = len(structure.get("h3s") or []) >= 3
                ok_gallery = structure.get("galleryFullWidth") and structure.get("ratio") and abs(structure["ratio"] - 4 / 3) < 0.02
                save = structure.get("saveButton") or {}
                ok_save = save.get("w") == 48 and save.get("h") == 48 and save.get("cursor") == "pointer"
                ok_circle = bool(save.get("circle") and save["circle"].startswith("40px"))
                ok_top8 = save.get("topInGallery") is not None and abs(save["topInGallery"] - 4) <= 1.5
                sticky = structure.get("stickyBar") or {}
                ok_sticky = bool(sticky.get("atStageBottom"))
                ok_more = (more or {}).get("found") and "شارك" in "".join(sheet.get("rows") or []) \
                    and "أبلغ عن الإعلان" in "".join(sheet.get("rows") or [])
                ok_icons = (sheet.get("iconSizes") or []).count("24") >= 2
                engine_out = {
                    "pass": all([ok_h1, ok_h2, ok_h3, ok_gallery, ok_save, ok_circle, ok_top8, ok_sticky, ok_more, ok_icons]),
                    "checks": {
                        "barH1": ok_h1, "titleH2": ok_h2, "sectionsH3": ok_h3,
                        "galleryBleed43": ok_gallery, "saveTouch48": ok_save,
                        "saveCircle40": ok_circle, "saveBoxTop4CircleAt8": ok_top8,
                        "stickyAtStageBottom": ok_sticky, "moreSheetRows": ok_more,
                        "shareReport24": ok_icons,
                    },
                    "structure": structure, "sheet": sheet,
                }
                report["engines"][engine] = engine_out
                print(f"--- {engine} ---")
                print("checks:", json.dumps(engine_out["checks"], ensure_ascii=False))
                print("structure:", json.dumps(structure, ensure_ascii=False))
                print("sheet:", json.dumps(sheet, ensure_ascii=False))
                page.close()
    finally:
        server.stop()
    out = REPO / "reports" / "ds-a14" / "probe-m09-sample.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    ok = all(e.get("pass") for e in report["engines"].values()) and report["engines"]
    print("VERDICT:", "ALL PASS" if ok else "FAIL")
    print("report:", out)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
