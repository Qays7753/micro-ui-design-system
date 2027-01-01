#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-states — pressed and disabled states actually change the style (BRIEF 23.2, task S2 #15).

For every visible interactive element (button, [role="button"]) on the page,
on Chromium AND WebKit:
  - :active  — the element is really pressed (mouse down on its center) and
    the computed style (background-color, color, border-color, opacity,
    transform) must differ from the resting state (23.2: الضغط يغيّر الخلفية
    أو scale — لا عنصر تفاعلي صامت اللمس)
  - :disabled — native buttons get disabled temporarily; the computed style
    must differ from the resting state (disabled-fg / disabled-bg, 23.2)
[role="button] elements are exempt from the disabled half (no native
disabled semantics — 23.18 handles that per component).

Per-press isolation (the live lab's real lesson): the scan presses in DOM
order and a press can OPEN a real overlay (a sheet, a dialog). A user never
presses a button that lies under an open overlay, so the gate must not
either — after every element it checks whether the press left a new
dialog/sheet on the page and, if so, closes it THE USER'S WAY (Escape, then
a touch on the backdrop) and waits out the exit motion before the next
element. An overlay that refuses to close is itself recorded as a violation
(«ورقة لا تُغلق») — never skipped, never ignored. The element list is
collected ONCE before any press (the scan follows remounts through the
probe-path resolution), so a sheet's own buttons can never close it for the
scan — isolation after every press is the only honest ordering.
"""
import json
import os
from pathlib import Path

from common import CONFIG, Gate, gate_main, browser_session, DEFAULT_CONTEXT, LocalServer, resolve_page_target, wait_lab_ready

STYLE_PROPS = ("backgroundColor", "color", "borderTopColor", "opacity", "transform")

BASE_JS = """
() => {
  // Stable CSS path for re-resolution: the honest close flow (و-2 item
  // 30: exit motion, THEN onDismiss, THEN the app removes it) makes the
  // lab's sheet samples remount MID-SCAN (the app removes + reopens the
  // specimen). The press assertion itself never changes — the scan only
  // follows the DOM when the tagged node is replaced by a fresh,
  // structurally identical one (same path, new node).
  const pathOf = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && node !== document.body) {
      if (node.id) { parts.unshift('#' + (window.CSS && CSS.escape ? CSS.escape(node.id) : node.id)); break; }
      let sel = node.tagName.toLowerCase();
      const parent = node.parentElement;
      if (parent) {
        const sibs = Array.from(parent.children).filter(c => c.tagName === node.tagName);
        if (sibs.length > 1) sel += ':nth-of-type(' + (sibs.indexOf(node) + 1) + ')';
      }
      parts.unshift(sel);
      node = parent;
    }
    return parts.join(' > ');
  };
  return Array.from(document.querySelectorAll('button, [role="button"]'))
  .filter(el => el.offsetParent !== null)
  // DIAGNOSIS 283: an element the component hides with visibility:hidden
  // (MonthGrid's folded first week — «لا شبح قابل للتركيز تحت الإصبع»)
  // takes no press and no focus: it is not interactive, so the 23.2 scan
  // does not count it. display:none is already out through offsetParent.
  .filter(el => getComputedStyle(el).visibility !== 'hidden')
  // Lab chrome that swaps catalog/compose views unmounts the probed
  // DOM mid-scan; such view toggles are outside the 23.2 scope. The
  // exemption is SCOPED to the view-toggle token: a bare
  // data-ds-exempt="" (a size exemption for ds-small-screen) must NOT
  // exclude a button from the press scan (23.2 applies to everything).
  .filter(el => !el.closest('[data-ds-exempt~="view-toggle"]'))
  .map((el, i) => {
    el.setAttribute('data-ds-state-probe', i);
    const r = el.getBoundingClientRect();
    const sec = el.closest('section[id]');
    return {i, path: pathOf(el), tag: el.tagName.toLowerCase(), x: r.x + r.width / 2, y: r.y + r.height / 2,
            w: r.width, h: r.height,
            // Element identity = the READABLE NAME (aria-label first, the
            // visible text second): an icon-only button carries its name in
            // aria-label alone, so a text-only identity left it unresolvable
            // after an honest remount. The fallbacks below match THIS name.
            text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 32),
            sec: sec ? sec.id : ''};
  })
}
"""

VIEW_TOGGLE_FILTER = "  .filter(el => !el.closest('[data-ds-exempt~=\"view-toggle\"]'))"


def elements_js():
    """BASE_JS with the configured press-exemption scopes rendered in.

    `states_press_exempt_scopes` in config.json maps a lab `data-ds-check`
    id to its reason. Every interactive element INSIDE a marked garden is
    left out of the 23.2 press scan — a frozen-motion specimen (MonthGrid's
    collapse gardens, DIAGNOSIS 348) is parked mid-animation on purpose, so
    a day button's centre can sit on the clip edge; the real motion passes
    in 200ms. A scope is registered by id with its reason, never bare:
    a bare data-ds-exempt="" stays scanned (the exempt-scope fixture)."""
    scopes = CONFIG.get("states_press_exempt_scopes") or {}
    if not scopes:
        return BASE_JS
    selector = ",".join(f'[data-ds-check="{cid}"]' for cid in scopes)
    return BASE_JS.replace(VIEW_TOGGLE_FILTER,
                           VIEW_TOGGLE_FILTER + f"\n  .filter(el => !el.closest('{selector}'))", 1)


# Re-resolve a probe: by tag first, by stable path when the tagged node
# was replaced (honest remount mid-scan — same assertion, fresh node).
RESOLVE_JS = """
(args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) {
    el = document.querySelector(args.path);
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el && args.text && args.sec) {
    // honest-remount fallback: same readable name (aria-label first, then
    // the visible text), same section — the specimen rebuilt its tree
    // (mode switch, key remount) and both the probe tag and the structural
    // path moved; identity never did.
    const sec = document.getElementById(args.sec);
    if (sec) {
      el = Array.from(sec.querySelectorAll(args.tag || 'button'))
        .find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.text)
        || null;
      if (el) el.setAttribute('data-ds-state-probe', String(args.i));
    }
  }
  return !!el;
}
"""

SNAPSHOT_JS = """
(args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) {
    el = document.querySelector(args.path);
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el && args.text && args.sec) {
    // honest-remount fallback: same readable name (aria-label first, then
    // the visible text), same section — the specimen rebuilt its tree
    // (mode switch, key remount) and both the probe tag and the structural
    // path moved; identity never did.
    const sec = document.getElementById(args.sec);
    if (sec) {
      el = Array.from(sec.querySelectorAll(args.tag || 'button'))
        .find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.text)
        || null;
      if (el) el.setAttribute('data-ds-state-probe', String(args.i));
    }
  }

  if (!el) return null;
  const st = getComputedStyle(el);
  const props = %s;
  return props.map(p => st[p]).join('|');
}
""" % json.dumps(list(STYLE_PROPS))

# Re-resolve the probe AND re-apply the disabled property in one step:
# a remount between samples leaves the fresh twin enabled; sampling it
# as-is would fake a violation. The assertion itself never changes.
REDISABLE_JS = """
(args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) {
    el = document.querySelector(args.path);
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el && args.text && args.sec) {
    const sec = document.getElementById(args.sec);
    if (sec) {
      el = Array.from(sec.querySelectorAll(args.tag || 'button'))
        .find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.text)
        || null;
      if (el) el.setAttribute('data-ds-state-probe', String(args.i));
    }
  }
  if (el) el.disabled = true;
  return !!el;
}
"""

# Measure AT REST (23.2 is a resting-state contract): wait out any running
# animation/transition in the element's subtree (e.g. the honest sheet
# exit motion the previous probe's press started) before snapshotting.
STABLE_JS = """
async (args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) {
    el = document.querySelector(args.path);
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el && args.text && args.sec) {
    // honest-remount fallback: same readable name (aria-label first, then
    // the visible text), same section — the specimen rebuilt its tree
    // (mode switch, key remount) and both the probe tag and the structural
    // path moved; identity never did.
    const sec = document.getElementById(args.sec);
    if (sec) {
      el = Array.from(sec.querySelectorAll(args.tag || 'button'))
        .find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.text)
        || null;
      if (el) el.setAttribute('data-ds-state-probe', String(args.i));
    }
  }

  if (!el) return false;
  const t0 = performance.now();
  while (performance.now() - t0 < 800) {
    // The element's own subtree AND its ancestor chain: the honest sheet
    // exit (و-2 item 30) runs on the PANEL — an ancestor of the probed
    // button — so subtree-only misses it and the press lands mid-flight.
    const nodes = [];
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) nodes.push(n);
    const anims = nodes.flatMap(n => (n.getAnimations ? n.getAnimations({ subtree: true }) : []));
    if (!anims.some(a => a.playState === 'running')) return true;
    await new Promise(r => setTimeout(r, 40));
  }
  return true;
}
"""

# Fixture helper: resolve a probed element's id (exempt-scope proof).
ID_PROBE_JS = """
(i) => document.querySelector(`[data-ds-state-probe="${i}"]`).id
"""

# Center after scrolling: the lab pages grow stage by stage, so the gate
# scrolls every element into the viewport before pressing it (a mouse event
# outside the viewport never hits the element and would fake a violation).
CENTER_JS = """
async (args) => {
  let el = document.querySelector(`[data-ds-state-probe="${args.i}"]`);
  if (!el && args.path) {
    el = document.querySelector(args.path);
    if (el) el.setAttribute('data-ds-state-probe', String(args.i));
  }
  if (!el && args.text && args.sec) {
    // honest-remount fallback: same readable name (aria-label first, then
    // the visible text), same section — the specimen rebuilt its tree
    // (mode switch, key remount) and both the probe tag and the structural
    // path moved; identity never did.
    const sec = document.getElementById(args.sec);
    if (sec) {
      el = Array.from(sec.querySelectorAll(args.tag || 'button'))
        .find(n => (n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 32) === args.text)
        || null;
      if (el) el.setAttribute('data-ds-state-probe', String(args.i));
    }
  }

  if (!el) return null;
  // 390(أ): the press must land ON the element. After scrollIntoView the
  // hit-test can disagree with the rect just read (WebKit, a sticky bar over
  // the element's corner): wait two frames, then take the first point of the
  // element's box that elementFromPoint resolves to the element or a child
  // of it. A second scroll is tried once. No such point: the element is
  // reported covered (by what), never pressed on a neighbour.
  const frames = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
  const hit = (x, y) => { const t = document.elementFromPoint(x, y); return !!t && (t === el || el.contains(t)); };
  const point = () => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return null;
    const xs = [0.5, 0.3, 0.7, 0.15, 0.85], ys = [0.5, 0.3, 0.7, 0.15, 0.85];
    for (const fy of ys) for (const fx of xs) {
      const x = r.x + r.width * fx, y = r.y + r.height * fy;
      if (x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight && hit(x, y)) return { x, y };
    }
    return null;
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    el.scrollIntoView({ block: 'center' });
    await frames();
    const p = point();
    if (p) return p;
  }
  const r = el.getBoundingClientRect();
  const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  // the top element being the element's OWN ancestor (its scroller) is the
  // component's own hit shape, not a neighbour: pressed at the centre as
  // always — only a foreign element (a sticky bar, a neighbour) is «covered».
  if (t && t !== el && t.contains(el)) return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  return { x: r.x + r.width / 2, y: r.y + r.height / 2, covered: t ? (t.tagName + '.' + String(t.className).slice(0, 40)) : 'nothing' };
}
"""


CLEANUP_JS = """
async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const vis = (el) => el.getClientRects().length > 0;
  // The lab is LIVE (batch-2 2.1): a press opens real sheets/toasts. Close
  // the page-level sheets (never the static garden stages) and wait out the
  // page Toast (layer 70 intercepts the next press) so every element is
  // measured on the same clean page — the precondition the scan assumes.
  let rounds = 0;
  while (rounds < 5) {
    // أ16: the live SidePanel joins the sheet list (its closer is the
    // header's own IconButton — the first .mds-icon-button inside it).
    const sheets = Array.from(document.querySelectorAll('.mds-sheet, .mds-side-panel, [class*="mds-confirm"]'))
      .filter(el => el.closest('.lab-sheet-stage') === null && vis(el));
    if (!sheets.length) break;
    for (const sheet of sheets) {
      // The Sheet's close button carries the SHEET's title as its
      // accessible name (not «إغلاق») — find it structurally: the header's
      // icon button. ConfirmSheet has none; its closer is «رجوع».
      const closer = sheet.querySelector('[class*="sheet-head"] .mds-icon-button, [class*="sheet"] > [class*="icon-button"]')
        || sheet.querySelector('.mds-icon-button')
        || Array.from(sheet.querySelectorAll('button'))
          .find(b => (b.textContent || '').trim() === 'رجوع');
      if (closer) {
        const o = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
        closer.dispatchEvent(new PointerEvent('pointerdown', o));
        closer.dispatchEvent(new PointerEvent('pointerup', o));
        closer.dispatchEvent(new MouseEvent('click', o));
      }
    }
    await sleep(240);
    rounds++;
  }
  let waited = 0;
  while (waited < 4200) {
    const toast = Array.from(document.querySelectorAll('.mds-toast'))
      .find(el => el.closest('.lab-toast-stage') === null && vis(el));
    if (!toast) break;
    await sleep(150);
    waited += 150;
  }
  return true;
}
"""

# --- Per-press isolation (the live lab's real lesson) ---------------------
# A real overlay opened by a press must be closed the user's way before the
# next element is probed: a user never presses under an open sheet. The
# overlay set is snapshots of VISIBLE page-level dialogs ([role=dialog] or
# the confirm/sheet anatomy, never the lab's static garden stages).
OVERLAYS_JS = """
() => {
  const vis = (el) => el.getClientRects().length > 0;
  // K1.3/K1.4 (A4): the EXPANDED ContextBar search is an overlay too — it
  // hides the bar's own tiles (visibility: hidden), so an element probed
  // under it can never answer its press. It joins the overlay set with a
  // fixed label; the isolation below closes it the USER'S way (Escape —
  // K1.3's own exit path, then the field's back tile), never skipped.
  const searching = Array.from(document.querySelectorAll('.mds-context-bar--searching'))
    .filter(vis)
    .map(() => 'context-search@');
  // micro-r5/2 (PageSearch): the OPEN page search is the same overlay
  // anatomy — its results layer covers the page under the bar, so an
  // element probed under it can never answer its press. Same fixed label,
  // same user-way isolation below (the field's own «إلغاء»).
  const pageSearch = Array.from(document.querySelectorAll('.mds-page-search--open'))
    .filter(vis)
    .map(() => 'page-search@');
  // The filter dropdown (ADDENDUM-B 1ج): role="presentation" by design —
  // a transparent full-inset layer whose own pointerdown closes ONLY the
  // menu (it never presses what sits under it). It covers the page below,
  // so a probe under it can never answer; it joins the overlay set and the
  // isolation below closes it the USER'S way (the outside press).
  const menus = Array.from(document.querySelectorAll('.mds-filter-menu'))
    .filter(vis)
    .map(() => 'filter-menu@');
  return searching.concat(pageSearch, menus,
    Array.from(document.querySelectorAll('[role="dialog"], [class*="mds-confirm"]'))
    .filter(el => el.closest('.lab-sheet-stage') === null && vis(el))
    .map(el => {
      // A stable identity: the dialog's label (aria-label) + its level, so
      // a remounted equivalent still counts as the same overlay.
      const label = el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || '';
      return label + '@' + (el.getAttribute('data-ds-sheet-level') || '');
    }))
    .sort();
}
"""

# Close every overlay the user's way, in order: Escape first (the keyboard
# path every dialog honors), then a real click on the backdrop for anything
# that survives. Returns the labels that are STILL open after both attempts.
ISOLATE_JS = """
async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const vis = (el) => el.getClientRects().length > 0;
  const openOverlays = () => Array.from(document.querySelectorAll('[role="dialog"], .mds-side-panel, [class*="mds-confirm"], .mds-context-bar--searching, .mds-filter-menu, .mds-page-search--open'))
    .filter(el => el.closest('.lab-sheet-stage') === null && vis(el));
  // Order matters (the flapping-violations lesson): a window-level
  // Escape is heard by EVERY mounted Sheet — including the lab's inline
  // sheet SPECIMEN stage, which would close and remount itself
  // (sheetSampleKey), removing the very button under probe. So the
  // BACKDROP TAP comes first: it is scoped to the one scrim it touches
  // and never propagates to innocent bystanders. Escape remains the
  // second path (a dialog whose scrim ignores taps) — fired only after
  // the tap failed, accepting its blast radius as the price of proving
  // the dialog closable at all.
  let rounds = 0;
  while (openOverlays().length && rounds < 8) {
    // K1.3/K1.4 (A4): an expanded ContextBar search closes the USER'S way
    // first — the window Escape (the component's own exit path, heard by
    // its window-level listener), waited past the closing clip motion;
    // the field's back tile is the touch user's path if Escape is
    // unavailable. The tiles never remount on close, so no blast radius.
    const searching = document.querySelector('.mds-context-bar--searching');
    if (searching && vis(searching)) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
      await sleep(450);
      const still = document.querySelector('.mds-context-bar--searching');
      if (still && vis(still)) {
        const back = still.querySelector('.mds-context-bar-back');
        if (back) {
          const o = { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', isPrimary: true, clientX: 0, clientY: 0 };
          back.dispatchEvent(new PointerEvent('pointerdown', o));
          back.dispatchEvent(new PointerEvent('pointerup', o));
          back.dispatchEvent(new MouseEvent('click', o));
        }
        await sleep(450);
      }
    }
    // micro-r5/2 (PageSearch): the open page search closes the USER'S way
    // first — a real press on its own «إلغاء» button (the component's
    // documented exit; its Escape is heard on the INPUT, not on window, so
    // the window-level Escape below can't reach it).
    const psOpen = document.querySelector('.mds-page-search--open');
    if (psOpen && vis(psOpen)) {
      const cancel = psOpen.querySelector('.mds-page-search-cancel:not([disabled])');
      if (cancel) {
        const o = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch' };
        cancel.dispatchEvent(new PointerEvent('pointerdown', o));
        cancel.dispatchEvent(new PointerEvent('pointerup', o));
        cancel.dispatchEvent(new MouseEvent('click', o));
      }
      await sleep(450);
    }
    // 0) The filter dropdown closes the USER'S way first: a pointerdown
    //    on its transparent layer (the component's own close path — the
    //    layer swallows the press and closes ONLY the menu, never
    //    pressing what sits under it). No scrim, no Escape needed.
    for (const menu of Array.from(document.querySelectorAll('.mds-filter-menu')).filter(vis)) {
      const o = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: 1, clientY: 1 };
      menu.dispatchEvent(new PointerEvent('pointerdown', o));
      menu.dispatchEvent(new PointerEvent('pointerup', o));
    }
    await sleep(200);
    // 1) A real tap on the BACKDROP — the scrim is a CHILD of the dialog
    //    (the real sheet anatomy: fixed full-inset root, the scrim child
    //    behind the panel). React's handler sits on the scrim child, so
    //    the tap must be dispatched ON THE SCRIM (an event synthesized
    //    on the parent never reaches a child listener), at a point the
    //    scrim occupies — the top-left of the dialog, well above the
    //    bottom-docked panel.
    for (const el of openOverlays()) {
      const r = el.getBoundingClientRect();
      const scrim = el.querySelector('.mds-sheet-scrim, .mds-side-panel-scrim') || el;
      const tap = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.left + 8, clientY: r.top + 8 };
      scrim.dispatchEvent(new PointerEvent('pointerdown', tap));
      scrim.dispatchEvent(new PointerEvent('pointerup', tap));
      scrim.dispatchEvent(new MouseEvent('click', tap));
    }
    await sleep(260);
    // 2) Still open? Escape — the standard keyboard dismiss. The blast
    //    radius of a window keydown is every mounted Sheet, but the lab's
    //    inline SPECIMEN stages are permanently-open presentation frames,
    //    not the user's overlays. Freeze them for the duration of the key
    //    stroke: stop their capture-phase keydown listeners (React 17+
    //    attaches at the ROOT container, so stopPropagation at the stage
    //    root in the CAPTURE phase intercepts before React's delegate
    //    sees it), then unfreeze. The press-opened APP sheet still hears
    //    the Escape (its listeners live above the frozen stages) and the
    //    specimens keep their buttons in the DOM.
    if (openOverlays().length) {
      const frozen = [];
      for (const stage of document.querySelectorAll('.lab-sheet-stage')) {
        const freeze = (e) => { if (e.key === 'Escape') e.stopPropagation(); };
        stage.addEventListener('keydown', freeze, true);
        frozen.push([stage, freeze]);
      }
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await sleep(220);
      for (const [stage, freeze] of frozen) stage.removeEventListener('keydown', freeze, true);
    }
    rounds++;
  }
  return openOverlays().map(el => el.getAttribute('aria-label') || el.textContent.trim().slice(0, 24) || '').sort();
}
"""


def _parse_slice(spec):
    """--slice START:END (0-based, either side optional) -> (start, end).

    A diagnosis aid for bisecting large pages: probe only part of the
    collected element list. The verdict line says "slice" so a partial run
    is never mistaken for the full gate.
    """
    if ":" not in spec:
        raise SystemExit("--slice expects START:END (0-based, either side optional), e.g. 0:40 or 40:")
    start_s, _, end_s = spec.partition(":")
    try:
        start = int(start_s) if start_s.strip() else None
        end = int(end_s) if end_s.strip() else None
    except ValueError:
        raise SystemExit("--slice expects integers: START:END, e.g. 0:40") from None
    if (start is not None and start < 0) or (end is not None and end < 0):
        raise SystemExit("--slice indices are 0-based and non-negative")
    return start, end


def run(gate: Gate, target, args):
    kind, resolved = resolve_page_target(target)
    if kind == "na":
        gate.na("ds-states/interaction", resolved)
        return
    if kind == "url":
        url, server = resolved, None
    else:
        server, url = resolved
    try:
        for engine in CONFIG["engines"]:
            if args.engine != "both" and engine != args.engine:
                continue
            problems = []
            n_elements = 0
            try:
                with browser_session(engine) as session:
                    page = session.page(**DEFAULT_CONTEXT)
                    page.goto(url, wait_until="load", timeout=20000)
                    wait_lab_ready(page)
                    page.wait_for_timeout(150)
                    elements = page.evaluate(elements_js())
                    n_elements = len(elements)
                    # --slice: a diagnosis window over the collected list —
                    # the gate says so in its verdict, never silently.
                    slice_spec = getattr(args, "slice", None)
                    if slice_spec:
                        s, e = _parse_slice(slice_spec)
                        elements = elements[s:e]
                        gate.ok(f"ds-states/slice/{engine}",
                                f"--slice {slice_spec}: probing {len(elements)} of {n_elements} collected elements "
                                "(a partial diagnosis window, NOT the full gate verdict)")
                    for el in elements:
                        arg = {"i": el["i"], "path": el["path"], "text": el["text"], "sec": el["sec"], "tag": el["tag"]}
                        # Per-press isolation precondition: the overlay set
                        # as it stands BEFORE this element's press. Whatever
                        # the press adds gets closed the user's way below.
                        overlays_before = page.evaluate(OVERLAYS_JS)
                        await_stable = page.evaluate(STABLE_JS, arg)
                        base = page.evaluate(SNAPSHOT_JS, arg)
                        # --- :disabled (native buttons only) — BEFORE the press (390ب):
                        # a button that removes itself by its press («امسح البحث»)
                        # was gone before this probe ran; its disabled style
                        # is measured first, the element is restored, then
                        # pressed. Same requirement, honest order. ---
                        if el["tag"] == "button":
                            # An element ALREADY disabled at rest (a garden
                            # specimen of the unavailable state — §3.6's
                            # «غير متاح» slot) makes el.disabled = true a
                            # no-op: base already equals the disabled style,
                            # so the classic probe would flag an honest
                            # component on scan timing. For those the honest
                            # 23.2 measure is the disabled style against the
                            # ENABLED style: temporarily enable, let it rest,
                            # restore, compare. Identical = a silent disabled
                            # style — a real violation, STRONGER than the
                            # flapping no-op read it replaces (it now catches
                            # always-disabled buttons with no :disabled
                            # tokens at all).
                            was_disabled = page.evaluate(
                                "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                "if (!el && args.path) { el = document.querySelector(args.path);"
                                "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                "return el ? el.disabled === true : null; }", arg)
                            if was_disabled:
                                # The enabled twin must lose the DISABLED
                                # CLASS too, not just the pseudo (union:
                                # origin's measured class-stripping probe —
                                # a bare disabled=false leaves the class
                                # pinning the disabled style, the
                                # amount-keypad dot lesson).
                                page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path);"
                                    "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                    "if (el) { el.dataset.mdsDisabledClasses ="
                                    "(el.className.match(/\\S*--disabled/g) || []).join(' ');"
                                    "el.className = el.className.replace(/\\S*--disabled/g, '').replace(/\\s+/g, ' ').trim();"
                                    "el.disabled = false; } }", arg)
                                page.wait_for_timeout(80)
                                enabled_rest = page.evaluate(SNAPSHOT_JS, arg)
                                page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path);"
                                    "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                    "if (el) { if (el.dataset.mdsDisabledClasses)"
                                    "el.className = (el.className + ' ' + el.dataset.mdsDisabledClasses).replace(/\\s+/g, ' ').trim();"
                                    "el.disabled = true; } }", arg)
                                page.wait_for_timeout(60)
                                disabled_now = page.evaluate(SNAPSHOT_JS, arg)
                                # restore the specimen's intended state (it
                                # WAS disabled at rest; leave it disabled)
                                if enabled_rest is None or disabled_now is None or disabled_now == enabled_rest:
                                    problems.append(
                                        f"<button> «{el['text']}» shows no :disabled style change (23.2)")
                            else:
                                page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path);"
                                    "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                    "if (el) el.disabled = true; }", arg)
                                # same multi-sample honesty as :active: sample
                                # while the disabled state persists, first at
                                # 60ms then spread through ~500ms. The catalog
                                # legitimately hosts infinite skeleton pulses
                                # (23.10 loading state, by design) that never
                                # settle, and a heavy page can restyle late —
                                # a real disabled style PERSISTS, so any
                                # differing sample counts; a silent restyle
                                # differs at none of them.
                                # One snapshot at 60ms — the proven-stable
                                # cadence (284/284 clean across whole sessions):
                                # multi-sample windows catch the lab's honest
                                # specimen REMOUNT mid-window (a fresh enabled
                                # twin replaces the disabled node) and fake
                                # flapping violations that say nothing about
                                # the component. The isolation (which runs
                                # BEFORE this probe, closing what the press
                                # opened) is what makes the single honest
                                # window enough: the probe runs on a clean,
                                # settled page.
                                page.wait_for_timeout(60)
                                disabled = page.evaluate(SNAPSHOT_JS, arg)
                                if disabled is None:
                                    # SNAPSHOT_JS null = the node is GONE (a
                                    # real interactive specimen: pressing the
                                    # mic started recording and the row became
                                    # a bar — the DOM the app's user lives
                                    # in). "Gone" is not silence: resolve
                                    # once more (the specimen rebuilds the
                                    # row), and a node that exists and stays
                                    # disabled-silent is the only real
                                    # violation. Measured on the mic specimen
                                    # (DBG: disable=None live=None) — folding
                                    # vanish into silence mislabeled an
                                    # honest IconButton.
                                    fresh = page.evaluate(RESOLVE_JS, arg)
                                    if fresh:
                                        page.wait_for_timeout(120)
                                        base2 = page.evaluate(SNAPSHOT_JS, arg)
                                        if base2 is not None:
                                            page.evaluate(
                                                "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                                "if (!el && args.path) { el = document.querySelector(args.path);"
                                                "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                                "if (el) el.disabled = true; }", arg)
                                            page.wait_for_timeout(80)
                                            disabled = page.evaluate(SNAPSHOT_JS, arg)
                                            if disabled is not None and disabled != base2:
                                                disabled = "changed"
                                            base = base2
                                    if disabled is None:
                                        problems.append(
                                            f"<button> «{el['text']}» vanished from the page before the :disabled probe (23.2)")
                                        page.evaluate(CLEANUP_JS)
                                        continue
                                if disabled is not None and disabled == base:
                                    # The specimen may have REMOUNTED between the
                                    # press and this snapshot (stage honest loop):
                                    # the resolver then hands a FRESH ENABLED twin
                                    # whose rest == base — a stage race, not a
                                    # component gap. One retry from a fresh base:
                                    # re-wait rest, re-snapshot base, re-disable.
                                    # Still silent = a REAL violation.
                                    fresh = page.evaluate(RESOLVE_JS, arg)
                                    if fresh:
                                        page.wait_for_timeout(120)
                                        base2 = page.evaluate(SNAPSHOT_JS, arg)
                                        page.evaluate(
                                            "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                            "if (!el && args.path) { el = document.querySelector(args.path);"
                                            "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                            "if (el) el.disabled = true; }", arg)
                                        page.wait_for_timeout(80)
                                        disabled = page.evaluate(SNAPSHOT_JS, arg)
                                        if disabled is not None and disabled != base2:
                                            disabled = "changed"  # differs from the fresh rest
                                        base = base2
                                page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path);"
                                    "if (el) el.setAttribute('data-ds-state-probe', String(args.i)); }"
                                    "if (el) el.disabled = false; }", arg)
                                if disabled is None or disabled == base:
                                    problems.append(
                                        f"<button> «{el['text']}» shows no :disabled style change (23.2)")
                                    if os.environ.get("DS_STATES_DEBUG"):
                                        print(f"DBG disabled «{el['text']}» i={el['i']} sec={el['sec']}", flush=True)
                                        print(f"  base    = {base}", flush=True)
                                        print(f"  disable = {disabled}", flush=True)
                                        # the resolver's current target, live:
                                        live = page.evaluate(
                                            "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                            "if (!el && args.path) { el = document.querySelector(args.path); }"
                                            "return el ? el.getAttribute('aria-label') + '/' + (el.disabled ? 'dis' : 'en') + '/' + el.closest('section[id]')?.id : null; }", arg)
                                        print(f"  live    = {live}", flush=True)
                        # --- :active via a real press (mouse down, hold) ---
                        center = page.evaluate(CENTER_JS, arg)
                        if center is None or base is None or not await_stable:
                            problems.append(f"<{el['tag']}> «{el['text']}» vanished from the page mid-scan")
                            continue
                        if center.get("covered"):
                            # 390(أ): no point of the element answers the hit-test —
                            # pressed anyway it would land on a neighbour. Reported
                            # as covered (a real finding: something sits over it).
                            problems.append(f"<{el['tag']}> «{el['text']}» is covered by {center['covered']} — no point of it takes a press (23.2 not measurable here)")
                            page.evaluate(CLEANUP_JS)
                            continue
                        # An element ALREADY disabled at rest is not
                        # interactive: pointer events are suppressed on
                        # disabled controls, so touch-silence is the
                        # CORRECT 23.2 behavior — the disabled probe below
                        # owns its styling. Press it anyway (a disabled
                        # specimen must never open an overlay either), but
                        # exempt it from the :active assertion only.
                        press_exempt = page.evaluate(
                            "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                            "if (!el && args.path) { el = document.querySelector(args.path); }"
                            "return el ? el.disabled === true : false; }", arg)
                        page.mouse.move(center["x"], center["y"])
                        page.mouse.down()
                        # :active sampled WHILE HELD at three cumulative
                        # times (70/150/260ms): a heavy page (WebKit,
                        # 280+ elements) can start the pressed transition
                        # late, so a single 120ms snapshot may catch the
                        # resting value mid-jitter. A REAL pressed style
                        # lasts as long as the finger is down — the state
                        # counts as changed when ANY sample differs. A
                        # silent button differs at NONE (stronger, not
                        # weaker: three chances to catch a real press,
                        # zero tolerance for silence).
                        active = None
                        for ms in (70, 80, 110):
                            page.wait_for_timeout(ms)
                            active = page.evaluate(SNAPSHOT_JS, arg)
                            if active is not None and active != base:
                                break
                        page.mouse.up()
                        if not press_exempt and (active is None or active == base):
                            problems.append(
                                f"<{el['tag']}> «{el['text']}» shows no :active style change "
                                "(23.2: الضغط يغيّر الخلفية/الشكل)")
                            if os.environ.get("DS_STATES_DEBUG"):
                                # diagnosis only — no measurement changes
                                print(f"DBG active «{el['text']}» i={el['i']} sec={el['sec']} tag={el['tag']}", flush=True)
                                print(f"  base   = {base}", flush=True)
                                print(f"  active = {active}", flush=True)
                                live = page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path); }"
                                    "return el ? (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 32) + '/' + el.closest('section[id]')?.id : null; }", arg)
                                print(f"  live   = {live}", flush=True)
                                # #88's transient: WHO covered the press at
                                # this very moment — the top element at the
                                # press point, its rect and stage membership,
                                # and the fixed dialogs alive right now.
                                # Diagnosis only; no measurement changes.
                                cover = page.evaluate(
                                    "(args) => { let el = document.querySelector(`[data-ds-state-probe=\"${args.i}\"]`);"
                                    "if (!el && args.path) { el = document.querySelector(args.path); }"
                                    "if (!el) return 'no-node';"
                                    "const r = el.getBoundingClientRect();"
                                    "const cx = r.x + r.width / 2, cy = r.y + r.height / 2;"
                                    "const t = document.elementFromPoint(cx, cy);"
                                    "if (!t) return 'no-top (point outside viewport — el rect y=' + Math.round(r.top) + '..' + Math.round(r.bottom) + ')';"
                                    "const tr = t.getBoundingClientRect();"
                                    "const stage = t.closest('.lab-sheet-stage');"
                                    "const dialogs = Array.from(document.querySelectorAll('[role=\"dialog\"]').values())"
                                    "  .filter((d) => d.getClientRects().length > 0 && getComputedStyle(d).position === 'fixed');"
                                    "return t.tagName + '.' + String(t.className).slice(0, 44) + ' rect=[' + Math.round(tr.top) + ',' + Math.round(tr.bottom) + ']'"
                                    "  + ' stage=' + (stage ? 'yes' : 'no') + ' fixedDialogs=' + dialogs.length;"
                                    "}", arg)
                                print(f"  cover  = {cover}", flush=True)
                        # --- Per-press isolation: a press that OPENED a new
                        # overlay must be closed the user's way (Escape, then
                        # the backdrop) and the exit motion waited out, so the
                        # NEXT element is never pressed under an open sheet —
                        # exactly the world the user lives in. An overlay that
                        # refuses to close is itself a violation (recorded,
                        # never skipped). ---
                        # Close ONLY what THIS press opened (new_overlays).
                        # Escape is a window-level keydown every mounted Sheet
                        # hears — firing it while the lab's inline sheet
                        # SPECIMEN (a permanently-open stage) is on the page
                        # would close the specimen too and remount it
                        # (sheetSampleKey), removing the very button under
                        # probe. The specimen is not the user's overlay; the
                        # press-opened app sheet is. (measured:
                        # DIV.mds-sheet--closing removed from lab-sheet-stage
                        # by the blind Escape — the 8 flapping :disabled
                        # violations' root cause).
                        overlays_after = page.evaluate(OVERLAYS_JS)
                        new_overlays = [o for o in overlays_after if o not in overlays_before]
                        if new_overlays:
                            stuck = page.evaluate(ISOLATE_JS)
                            if stuck:
                                problems.append(
                                    f"«{stuck[0]}» ورقة لا تُغلق "
                                    "(Escape والخلفية كلاهما يفشل — 23.11/23.15)")
                            else:
                                # the exit motion played; rest before the next
                                # element's resting-state snapshot
                                page.wait_for_timeout(150)
                        # live-lab hygiene: a press opens real sheets/toasts —
                        # restore the clean page before the next element
                        page.evaluate(CLEANUP_JS)
            except Exception as exc:
                problems.append(f"browser error: {exc!r}")
            if problems:
                gate.fail(f"ds-states/interaction/{engine}", f"{n_elements} interactive elements, {len(problems)} violations"
                          + (f" [slice {getattr(args, 'slice', None)}]" if getattr(args, "slice", None) else ""))
                for p in problems[:15]:
                    gate.fail(f"ds-states/violation/{engine}", p)
            else:
                gate.ok(f"ds-states/interaction/{engine}",
                        f"{n_elements} interactive elements, every :active and :disabled differs from rest"
                        + (f" [slice {getattr(args, 'slice', None)}: {len(elements)} probed]" if getattr(args, "slice", None) else ""))

        # --- exempt-scope fixture: proves the press scan's exclusion is
        # scoped to the view-toggle token ONLY. A bare data-ds-exempt=""
        # (a SIZE exemption for ds-small-screen) must stay scanned. ---
        if args.engine in ("both", "chromium"):
            fixture_dir = Path(__file__).resolve().parent / "fixtures" / "ds-states-exempt-scope"
            fserver = LocalServer(fixture_dir)
            try:
                base_url = fserver.start()
                with browser_session("chromium") as fsess:
                    fpg = fsess.page(**DEFAULT_CONTEXT)
                    fpg.goto(base_url + "/page.html")
                    fpg.wait_for_timeout(100)
                    scanned = fpg.evaluate(BASE_JS)
                    ids = []
                    for el in scanned:
                        ids.append(fpg.evaluate(ID_PROBE_JS, el["i"]))
                if "size-exempt" in ids and "plain" in ids and "view-toggle" not in ids:
                    gate.ok("ds-states/exempt-scope-fixture",
                            "bare data-ds-exempt stays scanned; view-toggle excluded")
                else:
                    gate.fail("ds-states/exempt-scope-fixture",
                              f"press scan set wrong: {sorted(ids)}")
            finally:
                fserver.stop()
    finally:
        if server:
            server.stop()


if __name__ == "__main__":
    # --slice rides the SHARED parser now (common.gate_main defines it for
    # the long per-element gates — ds-states and ds-lab-live both consume
    # it via args.slice; البند 230 جولة الثانية).
    raise SystemExit(gate_main("ds-states", run))
