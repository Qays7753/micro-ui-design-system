#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-measure — exact dimensions from the tokens, ±0.5px (BRIEF 29, plan S2 #13).

The gate opens a page (default: the lab standalone when it exists; --target
accepts a URL, an html file, or a directory containing page.html) and measures
every element carrying data-ds-check="<id>" with getBoundingClientRect.

Expected values come from a spec file the future builder (S3+) extends:
  default:  tools/ds-gates/measure-spec.json
  fixtures: <target>/measure-spec.json (used automatically when present)
Spec entry:  {"id": "icon-button", "width": {"token": "size.touch-min"},
               "height": {"token": "size.touch-min"}}            — token ref
              {"id": "movement-type-control", "selector": "[role='radiogroup']",
               "height": {"token": "size.segmented"}}            — an optional CSS
              `selector` narrows the measured set to the marked elements that
              match it (the root, when a component marks its parts too)
              {"id": "row-two-lines", "height": {"px": 72}}     — fixed number
              {"id": "entity-mark-md", "center": {"child":
               ".mds-entity-mark-initial"}}                      — centering:
              the child's rect center must sit within the measure tolerance
              (±0.5px) of the element's rect center on BOTH axes (ج1 as
              widened by addendum 1.6 و-2 item 7: the EntityMark initial is
              among the centered things). A missing child is a FAIL — a check
              that finds nothing proves nothing.
              {"id": "radio", "gap": {"from": ".mds-radio-circle",
               "to": ".mds-radio-text", "px": 12}}          — control→text
              gap (ملاصقة 0.18.0): the inline-axis distance between the
              `from` and `to` children of every marked element, measured
              at the lab's font scale 100% AND 200% (the root font-size
              override the lab's own scale key applies) — both must hold.
Token paths resolve against docs/design-system/tokens.json at the target root.
Runs on Chromium AND WebKit; every engine must pass.
"""
import json
from pathlib import Path

from common import CONFIG, ROOT, Gate, gate_main, browser_session, DEFAULT_CONTEXT, \
    read_tokens, token_by_path, resolve_page_target, wait_lab_ready

TOLERANCE = CONFIG["measure_tolerance_px"]

MEASURE_JS = """
(elements) => elements.map(el => {
  const r = el.getBoundingClientRect();
  return {tag: el.tagName.toLowerCase(), w: r.width, h: r.height};
})
"""

CENTER_JS = """
(args) => args.elements.map(el => {
  const child = el.querySelector(args.selector);
  if (!child) return null;
  const c = child.getBoundingClientRect();
  const p = el.getBoundingClientRect();
  return {
    dx: (c.x + c.width / 2) - (p.x + p.width / 2),
    dy: (c.y + c.height / 2) - (p.y + p.height / 2),
  };
})
"""

CENTER_PARENT_JS = """
(args) => args.elements.flatMap(el =>
  Array.from(el.querySelectorAll(args.selector)).map(child => {
    // The spec centers the segment's CONTENT: when the label rides alone,
    // center the label; when the segment is icon-prefixed, the spec centers
    // the GROUP (icon + label as one flex row) — centering the bare label
    // would misread a perfectly centered group by the icon's width.
    const p = child.parentElement;
    const siblings = Array.from(p.children);
    const subject = siblings.length > 1 ? p : child;
    const c = subject.getBoundingClientRect();
    const pp = p.getBoundingClientRect();
    return {
      dx: (c.x + c.width / 2) - (pp.x + pp.width / 2),
      dy: (c.y + c.height / 2) - (pp.y + pp.height / 2),
    };
  }))
"""

# Control→text gap (ملاصقة Radio/Checkbox 0.18.0): the inline-axis distance
# between the `from` and `to` children of a marked element — RTL-aware (the
# first child sits at the inline start, its visual left edge in RTL; the
# gap stays positive; an overlap reads negative so it can never pass).
GAP_JS = """
(args) => args.elements.map(el => {
  const f = el.querySelector(args.from);
  const t = el.querySelector(args.to);
  if (!f || !t) return null;
  const fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect();
  let gap;
  if (tr.right <= fr.left) gap = fr.left - tr.right;
  else if (fr.right <= tr.left) gap = tr.left - fr.right;
  else gap = -((Math.min(fr.right, tr.right)) - (Math.max(fr.left, tr.left)));
  return { gap: Math.round(gap * 100) / 100 };
})
"""


def load_spec(target, args_spec, view="catalog"):
    if args_spec:
        raw = json.loads(Path(args_spec).read_text(encoding="utf-8"))
        spec_path = Path(args_spec)
    else:
        candidate = Path(target) / "measure-spec.json"
        if candidate.is_file():
            raw = json.loads(candidate.read_text(encoding="utf-8"))
            spec_path = candidate
        else:
            raw = json.loads((ROOT / "tools" / "ds-gates" / "measure-spec.json").read_text(encoding="utf-8"))
            spec_path = ROOT / "tools" / "ds-gates" / "measure-spec.json"
    # G2: per-view specs. A view that declares entries in spec["views"] runs
    # THEM (its own real elements); a view without a declaration runs the
    # default specimen spec. Missing elements fail on every view — a check
    # that finds nothing proves nothing.
    #
    # Domains extension (plan B, B0): the main spec's views carry a
    # "_domains_extends" pointer (one linking line) to
    # tools/ds-gates/measure-spec-domains.json — agent-2's own measurement
    # checks. The default catalog list merges them (after the batch-1
    # checks); a per-view declaration stays untouched. A missing pointer
    # file is a FAIL, not a silent skip: a private file outside every
    # check proves nothing.
    views = raw.get("views") or {}
    domains_rel = views.get("_domains_extends") if isinstance(views, dict) else None
    if not (isinstance(views, dict) and view in views):
        if domains_rel:
            domains_path = Path(target) / domains_rel
            if not domains_path.is_file():
                domains_path = ROOT / domains_rel
            if not domains_path.is_file():
                return None, f"views._domains_extends points to a missing file: {domains_rel}"
            domains_raw = json.loads(domains_path.read_text(encoding="utf-8"))
            merged = list(raw.get("checks") or []) + list(domains_raw.get("checks") or [])
            return {"checks": merged}, domains_path
        return raw, spec_path
    return {"checks": views[view]}, spec_path


def check_selector(cid, entry):
    """`[data-ds-check="id"]`, narrowed by the entry's optional CSS `selector`.

    A component may mark its PARTS with its own id (MovementTypeControl
    marks every segment `movement-type-control` as well as the radiogroup
    root); a spec that describes the ROOT then adds `"selector"` so only
    the matching elements are measured (DIAGNOSIS 320/341)."""
    base = f'[data-ds-check="{cid}"]'
    extra = entry.get("selector")
    return f'{base}{extra}' if extra else base


def expected_value(spec_value, tokens):
    if "token" in spec_value:
        return float(token_by_path(tokens, spec_value["token"]))
    if "any_token" in spec_value:
        # A state-agnostic check: ANY of the listed tokens is acceptable (e.g.
        # icon-button probes both the default 48 touch-min and the driver-density
        # 56 touch-driver gardens — both are legit states, not defects).
        return [float(token_by_path(tokens, t)) for t in spec_value["any_token"]]
    if "any_px" in spec_value:
        # Same for fixed sizes: the text-field default (84) and its error state
        # (116 — the caption line) are both legitimate anatomy heights.
        return [float(v) for v in spec_value["any_px"]]
    return float(spec_value["px"])


def run(gate: Gate, target, args):
    kind, resolved = resolve_page_target(target)
    if kind == "na":
        gate.na("ds-measure/dimensions", resolved)
        return
    if kind == "url":
        url, server = resolved, None
    else:
        server, url = resolved

    spec_result = load_spec(target, getattr(args, "spec", None),
                            "compose" if "view=compose" in url else "catalog")
    if spec_result is None or isinstance(spec_result, str):
        gate.fail("ds-measure/dimensions", spec_result)
        return
    spec, spec_path = spec_result
    tokens = read_tokens(ROOT if kind != "url" and target == str(ROOT) else target)
    if tokens is None:
        tokens = read_tokens(ROOT)
    checks = spec.get("checks") or []

    try:
        for engine in CONFIG["engines"]:
            if args.engine != "both" and engine != args.engine:
                continue
            check_id = f"ds-measure/dimensions/{engine}"
            problems = []
            measured = 0
            try:
                with browser_session(engine) as session:
                    page = session.page(**DEFAULT_CONTEXT)
                    page.goto(url, wait_until="load", timeout=20000)
                    wait_lab_ready(page)
                    page.wait_for_timeout(150)
                    # ── Control→text gaps run at BOTH font scales first
                    #    (ملاصقة Radio/Checkbox: the lab's own scale key
                    #    applies a root font-size override — the same
                    #    override is applied here, then restored, so the
                    #    width/height/center passes below stay at 100%). ──
                    gap_entries = [e for e in checks if "gap" in e]
                    for entry in gap_entries:
                        cid = entry["id"]
                        gspec = entry["gap"]
                        handle = page.query_selector_all(check_selector(cid, entry))
                        if not handle:
                            problems.append(f"[{cid}] no element with data-ds-check=\"{cid}\" on the page")
                            continue
                        want = expected_value(gspec, tokens)
                        non_exempt = [
                            el for i, el in enumerate(handle)
                            if not page.evaluate(
                                """(args) => args.els[args.i].hasAttribute('data-ds-exempt')
                                            || args.els[args.i].closest('[data-ds-exempt]') !== null""",
                                {"els": handle, "i": i},
                            )
                        ]
                        for scale, css_font in (("f100", "100%"), ("f200", "200%")):
                            page.evaluate(
                                "(v) => { document.documentElement.style.fontSize = v; }", css_font)
                            page.wait_for_timeout(120)
                            gaps = page.evaluate(
                                GAP_JS,
                                {"elements": non_exempt,
                                 "from": gspec["from"], "to": gspec["to"]})
                            for i, g in enumerate(gaps):
                                measured += 1
                                if g is None:
                                    problems.append(
                                        f"[{cid} #{i}@{scale}] gap children '{gspec['from']}'/'{gspec['to']}' "
                                        "not found — a check that finds nothing proves nothing")
                                    continue
                                if abs(g["gap"] - want) > TOLERANCE:
                                    problems.append(
                                        f"[{cid} #{i}@{scale}] gap {g['gap']:.2f}px != {want:g}px "
                                        f"(tolerance ±{TOLERANCE}px, {gspec})")
                        page.evaluate(
                            "() => { document.documentElement.style.fontSize = ''; }")
                    for entry in checks:
                        if "gap" in entry:
                            continue
                        cid = entry["id"]
                        handle = page.query_selector_all(check_selector(cid, entry))
                        if not handle:
                            problems.append(f"[{cid}] no element with data-ds-check=\"{cid}\" on the page")
                            continue
                        rects = page.evaluate(MEASURE_JS, handle)
                        for i, rect in enumerate(rects):
                            measured += 1
                            # The lab's own convention: data-ds-exempt marks an
                            # intentional deviation (sm variants etc.) — the probe
                            # skips exempt-marked elements exactly like the other
                            # probe gates.
                            if page.evaluate(
                                """(args) => args.els[args.i].hasAttribute('data-ds-exempt')
                                            || args.els[args.i].closest('[data-ds-exempt]') !== null""",
                                {"els": handle, "i": i},
                            ):
                                continue
                            for axis in ("width", "height"):
                                if axis not in entry:
                                    continue
                                want = expected_value(entry[axis], tokens)
                                got = rect["w"] if axis == "width" else rect["h"]
                                if isinstance(want, list):
                                    if all(abs(got - w) > TOLERANCE for w in want):
                                        problems.append(
                                            f"[{cid} #{i}] {axis} {got:.2f}px != any of "
                                            f"{[f'{w:g}px' for w in want]} "
                                            f"(tolerance ±{TOLERANCE}px, {entry[axis]})")
                                elif abs(got - want) > TOLERANCE:
                                    problems.append(
                                        f"[{cid} #{i}] {axis} {got:.2f}px != token {want:g}px "
                                        f"(tolerance ±{TOLERANCE}px, {entry[axis]})")
                            if "center" in entry:
                                child_sel = entry["center"]["child"]
                                if entry["center"].get("of") == "parent":
                                    deltas = page.evaluate(
                                        CENTER_PARENT_JS, {"elements": handle, "selector": child_sel})
                                    if not deltas:
                                        problems.append(
                                            f"[{cid} #{i}] center child '{child_sel}' not found under any "
                                            "marked element — a check that finds nothing proves nothing")
                                        continue
                                else:
                                    deltas = page.evaluate(
                                        CENTER_JS, {"elements": handle, "selector": child_sel})
                                for j, delta in enumerate(deltas):
                                    if delta is None:
                                        problems.append(
                                            f"[{cid} #{i}#{j}] center child '{child_sel}' not found — "
                                            "a check that finds nothing proves nothing")
                                        continue
                                    if abs(delta["dx"]) > TOLERANCE or abs(delta["dy"]) > TOLERANCE:
                                        problems.append(
                                            f"[{cid} #{i}#{j}] center off by "
                                            f"dx {delta['dx']:+.2f}px dy {delta['dy']:+.2f}px "
                                            f"(tolerance ±{TOLERANCE}px, child '{child_sel}')")
            except Exception as exc:
                problems.append(f"browser error: {exc!r}")
            if problems:
                gate.fail(check_id, f"{len(checks)} spec checks, {measured} elements measured, {len(problems)} violations")
                for p in problems[:20]:
                    gate.fail(f"ds-measure/violation/{engine}", p)
            else:
                gate.ok(check_id, f"{len(checks)} spec checks, {measured} elements within ±{TOLERANCE}px (spec: {spec_path.name})")
    finally:
        if server:
            server.stop()


def extra_args(parser):
    parser.add_argument("--spec", help="path to the measure spec JSON (default: measure-spec.json near the target)")


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-measure", run, extra_args))
