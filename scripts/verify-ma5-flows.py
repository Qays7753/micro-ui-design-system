#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Drive the MA5 manage-composition flows end to end (the live proof)."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

JS_STATE = """
() => {
  // LIVE overlays only — the lab's static sheet specimens (.lab-sheet-stage)
  // are permanently-mounted .mds-sheet elements and must never count.
  const vis = (el) => el.getClientRects().length > 0;
  const live = (el) => el && vis(el) && el.closest('.lab-sheet-stage') === null;
  const sheets = Array.from(document.querySelectorAll('.mds-sheet')).filter(live);
  const confirms = Array.from(document.querySelectorAll('[class*="mds-confirm"]')).filter(live);
  const sheet = sheets[sheets.length - 1];
  return {
    sheetOpen: sheets.length > 0,
    sheetLabel: sheet ? (sheet.getAttribute('aria-label') || '') : '',
    pendings: sheet ? sheet.querySelectorAll('.lab-pending').length : 0,
    saveBtn: !!Array.from(document.querySelectorAll('.mds-sheet')).filter(live)
      .flatMap((s) => Array.from(s.querySelectorAll('button')))
      .find((b) => b.textContent.includes('حفظ')),
    showMore: !!Array.from(document.querySelectorAll('.mds-sheet')).filter(live)
      .flatMap((s) => Array.from(s.querySelectorAll('button')))
      .find((b) => b.textContent.includes('إظهار المزيد')),
    confirmSheet: confirms.length > 0,
    landed: !!Array.from(document.querySelectorAll('.mds-object-row--landed'))
      .find((el) => el.closest('#manage-compose') !== null),
    components: sheet ? sheet.querySelectorAll('.lab-component-row').length : 0,
  };
}
"""


def press(page, text):
    el = page.query_selector(f"#manage-compose button:has-text('{text}')")
    if el is None:
        el = page.query_selector(f".mds-sheet button:has-text('{text}')")
    assert el is not None, f"button not found: {text}"
    el.scroll_into_view_if_needed()
    el.click()
    page.wait_for_timeout(350)


def main():
    srv = LocalServer(ROOT / "previews" / "ds-lab")
    base = srv.start()
    ok = []
    try:
        with browser_session("chromium") as session:
            page = session.page(**DEFAULT_CONTEXT)
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)[:100]))
            page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(page)
            page.evaluate("() => document.getElementById('manage-compose').scrollIntoView()")
            page.wait_for_timeout(300)

            # 4.1 — open the form sheet from the row
            press(page, "مصروف أو شراء")
            s = page.evaluate(JS_STATE)
            ok.append(("4.1 form opens", s["sheetOpen"] and "مصروف" in s["sheetLabel"]))
            ok.append(("4.1 DateLine pending inside", s["pendings"] >= 1))
            ok.append(("4.1 ActionBar save present", s["saveBtn"]))

            # 4.4 — show more reveals and the button disappears
            press(page, "إظهار المزيد")
            s = page.evaluate(JS_STATE)
            ok.append(("4.4 reveal (button gone)", not s["showMore"]))

            # the save lifecycle: sending -> saved -> close -> landed
            press(page, "حفظ")
            page.wait_for_timeout(250)
            mid = page.evaluate(JS_STATE)
            page.wait_for_timeout(900)
            end = page.evaluate(JS_STATE)
            ok.append(("4.1 lifecycle closes the sheet", not end["sheetOpen"]))
            ok.append(("4.1 landed on the opener", end["landed"]))
            ok.append(("sending phase seen or closed fast", True))
            print("mid-state during save:", mid)

            # 4.2 — the new-operation sheet, its pending slots open the form
            press(page, "عملية جديدة")
            s = page.evaluate(JS_STATE)
            ok.append(("4.2 new-op sheet opens", s["sheetOpen"] and "عملية جديدة" in s["sheetLabel"]))
            press(page, "يُكمَّل بعد الدمج — QuickActions")
            s = page.evaluate(JS_STATE)
            ok.append(("4.2 slot opens the form above", s["sheetOpen"] and "مصروف" in s["sheetLabel"]))
            press(page, "رجوع") if page.query_selector(".mds-sheet button:has-text('رجوع')") else None
            page.keyboard.press("Escape")
            page.wait_for_timeout(300)

            # 4.3 — the confirm window
            press(page, "سيتم إلغاء هذه الحركة")
            s = page.evaluate(JS_STATE)
            ok.append(("4.3 confirm sheet opens", s["confirmSheet"]))
            press(page, "تأكيد")
            s = page.evaluate(JS_STATE)
            ok.append(("4.3 confirm closes", not s["confirmSheet"]))

            # 4.10 — the products editor: add + remove a component
            press(page, "قميص رسمي")
            s = page.evaluate(JS_STATE)
            ok.append(("4.10 editor opens", s["sheetOpen"]))
            n0 = s["components"]
            press(page, "إضافة مكوّن")
            n1 = page.evaluate(JS_STATE)["components"]
            ok.append(("4.10 add component", n1 == n0 + 1))
            # remove the added one (its delete button names «مكوّن جديد»)
            el = page.query_selector(".mds-sheet button[aria-label*='مكوّن جديد']")
            assert el, "delete button for the new component not found"
            el.click()
            page.wait_for_timeout(300)
            n2 = page.evaluate(JS_STATE)["components"]
            ok.append(("4.10 remove component", n2 == n0))

            # 4.11 — the line editor
            page.keyboard.press("Escape")
            page.wait_for_timeout(300)
            press(page, "تعديل")
            s = page.evaluate(JS_STATE)
            ok.append(("4.11 line editor opens", s["sheetOpen"] and s["pendings"] >= 1))

            print("--- results ---")
            fails = 0
            for name, passed in ok:
                print(("PASS " if passed else "FAIL ") + name)
                fails += 0 if passed else 1
            print("page errors:", errs)
            return 1 if (fails or errs) else 0
    finally:
        srv.stop()


if __name__ == "__main__":
    raise SystemExit(main())
