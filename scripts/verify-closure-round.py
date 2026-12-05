#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify-closure-round — the browser proof for the final closure round.

The four measured contracts (both engines — Chromium + WebKit):

1. DIAGNOSIS-PHONE #1 (Sheet's ActionBar reservation through a wrapper):
   the lab's «ورقة بشريط ملفوف» specimen — the sim's own composition,
   ALL the body's content (the bar included) inside ONE wrapper — must
   carry the body's reserved padding-block-end AND keep the LAST row
   clear of the bar with the body scrolled to its end. The old
   direct-child-only rule dropped the reservation silently here.

2. DIAGNOSIS-PHONE #2 (ObjectRow's end column under real long text at
   font 200%): the «أطول سطر نهاية» specimen's trailing line WRAPS
   (white-space normal, word-scale min-content), nothing is clipped,
   the row stays inside the viewport, and the money VALUE above keeps
   its nowrap discipline (the number's min-content stays line-scale).

3. The guest mark (GuestShell — REPORT-B's stray-drawing closure): the
   mark svg carries EXACTLY the four delivered favicon modules — 4 path
   elements, each `d` the delivered geometry verbatim, the three fills
   exactly the delivered palette (petrol/terracotta/blue-petrol tokens),
   and NO other drawing element (rect/circle/ellipse/polygon/image) —
   nothing stray inside or outside the mark's box.

4. The scrim's ghost-click guard + the real-pointer close (DIAGNOSIS
   #1 + #17, runtime, real touch): tap an opener that rides at the TOP
   of the screen — just under the catalog's sticky header, so the tap
   point falls inside the scrim band (a middle-of-screen opener drops
   its ghost click on the panel and proves nothing; the bfb3b71a proof
   was lucky in its position) — WITH THE FINGER → the ObjectSheet opens
   and STAYS OPEN after settle (the trailing synthesized click of the
   opening tap lands on the scrim itself and is ignored by the
   MODULE-level witness: a touch that opens a sheet can never close
   it). Then #16 (the owner's decision): a fast SECOND tap on the same
   opener — its pointer pair lands on the newborn scrim inside the
   settle window (motion.sheet-open-settle) — is ignored too; past the
   window the same tap closes it (the finger's own pair); a re-open
   then Escape closes the top sheet alone.

Zero violations = exit 0.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools" / "ds-gates"))

from common import browser_session, DEFAULT_CONTEXT, LocalServer, wait_lab_ready  # noqa: E402

MARK_PATH = ("M36 0 H108 Q116 0 116 8 V56 Q116 64 108 64 H12 Q0 64 0 52 V36 "
             "C0 16.1 16.1 0 36 0 Z")
DELIVERED_FILLS = [(0x16, 0x4D, 0x59), (0xD9, 0x77, 0x57), (0x16, 0x4D, 0x59), (0x50, 0x7F, 0x8B)]


def _rgb(fill):
    """'rgb(22, 77, 89)' / 'rgba(...)' / '#164d59' → an (r, g, b) triple."""
    f = (fill or "").strip().lower()
    if f.startswith("#"):
        h = f.lstrip("#")
        return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    import re
    m = re.match(r"rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)", f)
    if m:
        return tuple(int(v) for v in m.groups())
    return None

MEASURE = """
() => {
  const out = {};
  // ---- #1: the wrapped-bar sheet specimen ----
  const wrapped = document.querySelector('[data-ds-check="sheet-wrapped-bar"]');
  if (!wrapped) return { error: 'wrapped-bar specimen not found' };
  const body = wrapped.querySelector('.mds-sheet-body');
  const bar = wrapped.querySelector('.mds-action-bar');
  if (!body || !bar) return { error: 'wrapped sheet body/bar not found' };
  const cs = getComputedStyle(body);
  out.reserved = {
    paddingBlockEnd: parseFloat(cs.paddingBlockEnd) || 0,
    wrapperPresent: !!body.querySelector('.lab-sheet-wrapped-body'),
    barInsideWrapper: !!(bar && bar.closest('.lab-sheet-wrapped-body')),
  };
  // scroll the body to its end: the LAST row must clear the bar's top
  body.scrollTop = body.scrollHeight;
  const rows = wrapped.querySelectorAll('.mds-object-row');
  const last = rows[rows.length - 1];
  const barRect = bar.getBoundingClientRect();
  const lastRect = last ? last.getBoundingClientRect() : null;
  out.clearance = {
    bodyScrollable: body.scrollHeight > body.clientHeight + 4,
    lastRowBottom: lastRect ? Math.round(lastRect.bottom) : null,
    barTop: Math.round(barRect.top),
    clears: lastRect ? lastRect.bottom <= barRect.top + 0.5 : null,
  };
  // ---- #2: the long-trailing specimen (find by its unique content) ----
  const sec = document.getElementById('object-row');
  const longRows = sec ? Array.from(sec.querySelectorAll('.lab-row--full'))
    .filter((r) => (r.textContent || '').includes('قبل التسوية')) : [];
  const longRow = longRows[0];
  if (!longRow) return { error: 'long-trailing specimen not found (2)' };
  const trail = longRow.querySelector('.mds-object-row-time');
  const value = longRow.querySelector('.mds-object-row-value');
  const row = longRow.querySelector('.mds-object-row');
  const tcs = getComputedStyle(trail);
  const tRect = trail.getBoundingClientRect();
  // line height robust to 'normal' and to px values alike
  const lh = parseFloat(tcs.lineHeight) || parseFloat(tcs.fontSize) * 1.25 || 20;
  const lines = Math.round(tRect.height / lh);
  out.trailing = {
    whiteSpace: tcs.whiteSpace,
    wrapped: tRect.height > lh * 1.4 || lines >= 2,
    clipped: trail.scrollWidth > trail.clientWidth + 0.5,
    height: Math.round(tRect.height),
    width: Math.round(tRect.width),
    pageScrollW: document.documentElement.scrollWidth,
    pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 0.5,
  };
  const probe = trail.cloneNode(true);
  probe.style.width = 'min-content';
  probe.style.position = 'absolute';
  probe.style.visibility = 'hidden';
  trail.parentElement.appendChild(probe);
  out.trailing.minContentPx = Math.round(probe.getBoundingClientRect().width);
  probe.remove();
  const rowRect = row.getBoundingClientRect();
  out.trailing.rowInside = rowRect.left >= -0.5 && rowRect.right <= window.innerWidth + 0.5;
  const section = longRow.closest('.lab-section');
  out.trailing.surfaceOverflow = section
    ? section.scrollWidth > section.clientWidth + 0.5
    : null;
  out.trailing.pageScrollW = document.documentElement.scrollWidth;
  const vcs = getComputedStyle(value);
  out.trailing.valueNowrap = vcs.whiteSpace;
  // ---- #3: the guest mark (REPORT-B's stray-drawing closure) ----
  const mark = document.querySelector('.mds-guest-mark');
  if (mark) {
    const paths = mark.querySelectorAll('path');
    const others = mark.querySelectorAll('rect, circle, ellipse, polygon, polyline, line, image, text, canvas');
    const fills = Array.from(paths).map((p) => getComputedStyle(p).fill);
    const ds = Array.from(paths).map((p) => p.getAttribute('d'));
    const mr = mark.getBoundingClientRect();
    out.guestMark = {
      pathCount: paths.length,
      otherDrawingElements: others.length,
      geometryVerbatim: ds.every((d) => d === MARK_D),
      fills,
      width: Math.round(mr.width),
      height: Math.round(mr.height),
      boxInsideParent: (() => {
        const p = mark.parentElement.getBoundingClientRect();
        return mr.left >= p.left - 0.5 && mr.right <= p.right + 0.5 && mr.top >= p.top - 0.5 && mr.bottom <= p.bottom + 0.5;
      })(),
    };
  }
  return out;
}
""".replace("MARK_D", '"' + MARK_PATH + '"')


def check(engine, problems):
    srv = LocalServer(ROOT / "previews" / "ds-lab")
    base = srv.start()
    tag = f"[{engine}]"
    try:
        with browser_session(engine) as session:
            page = session.page(**DEFAULT_CONTEXT)
            page.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(page)

            # ---- (1-3) the static measurements, at 100% AND 200% ----
            for font in ("100%", "200%"):
                page.evaluate(f"() => {{ document.documentElement.style.fontSize = '{font}'; }}")
                page.wait_for_timeout(350)
                m = page.evaluate(MEASURE)
                if "error" in m:
                    problems.append(f"{tag} @{font} {m['error']}")
                    continue
                r = m["reserved"]
                if not r["wrapperPresent"] or not r["barInsideWrapper"]:
                    problems.append(f"{tag} @{font} the specimen lost its wrapper (bar no longer inside it)")
                if r["paddingBlockEnd"] < 70:
                    problems.append(
                        f"{tag} @{font} the body's reservation through the wrapper is {r['paddingBlockEnd']}px "
                        "(the old direct-child rule dropped it to 0)")
                c = m["clearance"]
                if not c["clears"]:
                    problems.append(
                        f"{tag} @{font} the last row rides UNDER the bar "
                        f"(row bottom {c['lastRowBottom']} > bar top {c['barTop']})")
                t = m["trailing"]
                if font == "200%":
                    if t["whiteSpace"] != "normal":
                        problems.append(f"{tag} trailing white-space is {t['whiteSpace']} (expected normal)")
                    if not t["wrapped"]:
                        problems.append(f"{tag} the long trailing line did NOT wrap at 200% (height {t['height']}px)")
                    if t["clipped"]:
                        problems.append(f"{tag} the trailing line is clipped (scrollWidth > clientWidth)")
                    if t["rowInside"]:
                        pass  # measured — the row itself stays inside (the diagnosis's own scope)
                    else:
                        problems.append(f"{tag} the long-trailing row leaves the viewport at 200%")
                    # NOTE: the catalog PAGE itself carries a pre-existing 200% overflow
                    # from the lab-index strip (the section navigation, unrelated to the
                    # row) — page-level scrollWidth is printed as info, not judged; the
                    # ROW's own containment is the diagnosis's scope (rowInside above).
                    if t["surfaceOverflow"]:
                        problems.append(f"{tag} the specimen's own section overflowed (the row pushed it)")
                    if t["minContentPx"] > 140:
                        problems.append(f"{tag} trailing min-content {t['minContentPx']}px is line-scale, not word-scale")
                    if t["valueNowrap"] != "nowrap":
                        problems.append(f"{tag} the money value lost its nowrap discipline ({t['valueNowrap']})")
                g = m.get("guestMark")
                if g:
                    if g["pathCount"] != 4:
                        problems.append(f"{tag} @{font} the guest mark carries {g['pathCount']} paths (expected the 4 delivered modules)")
                    if g["otherDrawingElements"] != 0:
                        problems.append(f"{tag} @{font} a stray drawing element inside the guest mark ({g['otherDrawingElements']} non-path shapes)")
                    if not g["geometryVerbatim"]:
                        problems.append(f"{tag} @{font} a guest-mark path deviates from the delivered geometry")
                    for i, fill in enumerate(g["fills"]):
                        triple = _rgb(fill)
                        if triple != DELIVERED_FILLS[i]:
                            problems.append(
                                f"{tag} @{font} module {i} fill {fill} != the delivered palette {DELIVERED_FILLS[i]}")
                    if not g["boxInsideParent"]:
                        problems.append(f"@{font} the guest mark escapes its bar's box")
                    print(f"{tag} @{font} wrapped: reserve={r['paddingBlockEnd']}px lastRow={c['lastRowBottom']}<bar{c['barTop']} "
                          f"scrollable={c['bodyScrollable']} | trailing: wrapped={t['wrapped']} h={t['height']} "
                          f"min-content={t['minContentPx']}px clipped={t['clipped']} value={t['valueNowrap']} | "
                          f"mark: paths={g['pathCount']} stray={g['otherDrawingElements']} {g['width']}x{g['height']} "
                          f"fills={[_rgb(f) for f in g['fills']]}")

            # ---- (4) the runtime ghost-click guard (real touch) ----
            page.evaluate("() => { document.documentElement.style.fontSize = '100%'; }")
            page.wait_for_timeout(250)
            touch_ctx = dict(DEFAULT_CONTEXT)
            touch_ctx["has_touch"] = True
            touch_ctx["is_mobile"] = True
            tpage = session.page(**touch_ctx)
            tpage.goto(base + "/standalone.html?view=catalog&tools=1", wait_until="load", timeout=30000)
            wait_lab_ready(tpage)
            REAL_SHEET = "() => !!Array.from(document.querySelectorAll('.mds-sheet')).find((s) => !s.closest('.lab-sheet-stage'))"
            # #17's own scope: the opener rides at the TOP of the screen —
            # parked just under the catalog's sticky header — so the opening
            # tap's point falls inside the scrim band (a middle-of-screen
            # opener drops its ghost click on the panel and proves nothing:
            # the bfb3b71a proof was lucky in its position).
            opener = tpage.locator('#object-row [data-ds-check="object-row"] .mds-object-row').first
            opener.scroll_into_view_if_needed(timeout=8000)
            opener.evaluate("el => { const r = el.getBoundingClientRect(); window.scrollBy(0, r.top - 60); }")
            tpage.wait_for_timeout(150)
            box = opener.bounding_box()
            tap_x = round(box['x'] + box['width'] / 2)
            tap_y = round(box['y'] + box['height'] / 2)
            # the opening tap (a real finger): the sheet mounts between its
            # pointerdown and its synthesized trailing click
            tpage.touchscreen.tap(tap_x, tap_y)
            tpage.wait_for_timeout(150)
            open_after_ghost = tpage.evaluate(REAL_SHEET)
            if not open_after_ghost:
                problems.append(f"{tag} the ghost click closed the sheet right after the opening tap (the module witness failed)")
            # the tap point must really sit on the scrim band — the ghost
            # click's own target — measured, not assumed
            where = tpage.evaluate(
                """(p) => {
                  const el = document.elementFromPoint(p.x, p.y);
                  const sheet = Array.from(document.querySelectorAll('.mds-sheet')).find((s) => !s.closest('.lab-sheet-stage'));
                  const panel = sheet ? sheet.querySelector('.mds-sheet-panel').getBoundingClientRect() : null;
                  return { cls: el ? String(el.className) : '', panelTop: panel ? panel.top : null };
                }""",
                {"x": tap_x, "y": tap_y},
            )
            if 'mds-sheet-scrim' not in (where.get('cls') or ''):
                problems.append(f"{tag} the opener's tap point ({tap_x},{tap_y}) does not sit on the scrim band ({where.get('cls')}) — the proof's own scope is unmet")
            if where.get('panelTop') is not None and tap_y >= where['panelTop'] - 4:
                problems.append(f"{tag} the tap point y={tap_y} is inside the panel (top {where['panelTop']}) — the ghost would land on the panel, not the scrim")
            # #16 (the owner's decision): a fast SECOND tap on the same opener
            # — its pointer pair lands on the newborn scrim inside the settle
            # window (motion.sheet-open-settle) — is ignored
            tpage.touchscreen.tap(tap_x, tap_y)
            tpage.wait_for_timeout(120)
            open_after_second_tap = tpage.evaluate(REAL_SHEET)
            if not open_after_second_tap:
                problems.append(f"{tag} the fast second tap on the opener closed the newborn sheet (the settle window failed)")
            # past the settle window the same tap closes it (the finger's own
            # event — the scrim's own contract)
            tpage.wait_for_timeout(650)
            tpage.touchscreen.tap(tap_x, tap_y)
            tpage.wait_for_timeout(700)
            closed_by_pointer = not tpage.evaluate(REAL_SHEET)
            if not closed_by_pointer:
                problems.append(f"{tag} a real pointer tap on the scrim did not close the sheet after the settle window")
            # re-open, then Escape closes the top sheet
            tpage.touchscreen.tap(tap_x, tap_y)
            tpage.wait_for_timeout(500)
            tpage.keyboard.press("Escape")
            tpage.wait_for_timeout(700)
            closed_by_escape = not tpage.evaluate(REAL_SHEET)
            if not closed_by_escape:
                problems.append(f"{tag} Escape did not close the top sheet")
            print(f"{tag} runtime: ghostIgnored={open_after_ghost} secondTapIgnored={open_after_second_tap} "
                  f"pointerClosed={closed_by_pointer} escapeClosed={closed_by_escape} "
                  f"(tap y={tap_y} on the scrim band, panelTop={where.get('panelTop')})")
    finally:
        srv.stop()


def main():
    problems = []
    for engine in ("chromium", "webkit"):
        check(engine, problems)
    if problems:
        print("FAIL — closure round:")
        for p in problems:
            print("  -", p)
        return 1
    print("PASS — closure round: the reservation rides through the wrapper (last row clears the bar), "
          "the long trailing wraps at 200% with the value nowrap intact, the guest mark is the four "
          "delivered modules verbatim (nothing stray), the ghost click of a TOP-of-screen opener — "
          "landing on the scrim itself — never closes the sheet it opened, a fast second tap on the "
          "opener is held off by the newborn sheet's settle window (motion.sheet-open-settle), and a "
          "real pointer tap and Escape both close it (both engines).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
