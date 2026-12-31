#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-icon-layer — an icon is never painted under its button's own background.

The round's independent review found the same defect twice (lib-review batch 3
detail 3, Gallery; and DateQuickChips): a button draws its white disc with a
positioned ::before, and the ::before paints AFTER the button's static content,
so the icon disappears under the disc — an empty circle where a save button
should be. The fix is one rule (lift the icon: position: relative + a layer
token), and this gate keeps it from coming back anywhere.

Browser, both engines, catalog and compose views: every button / [role=button]
that contains an svg or an img is inspected. It is flagged when a ::before or
::after pseudo-element OF THE BUTTON or of a wrapper between the button and
the icon (a) is positioned (absolute / fixed), (b) paints something (a
background, an image, or a visible border), (c) covers the icon's box, and
(d) nothing between the icon and that owner lifts the icon above it (no
positioned or z-indexed element on the way). Elements marked data-ds-exempt
and their descendants are skipped (lab chrome samples).
"""
from common import CONFIG, Gate, gate_main, browser_session, DEFAULT_CONTEXT, \
    resolve_page_target, wait_lab_ready, rel_of

PROBE_JS = r"""
() => {
  const exempt = (el) => el.hasAttribute('data-ds-exempt') || el.closest('[data-ds-exempt]') !== null;
  const alpha = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return c === 'transparent' ? 0 : 1;
    const p = m[1].split(',').map(s => s.trim()); return p.length === 4 ? parseFloat(p[3]) : 1; };
  const paints = (cs) => (cs.backgroundColor && alpha(cs.backgroundColor) > 0) || cs.backgroundImage !== 'none'
    || (parseFloat(cs.borderTopWidth) > 0 && alpha(cs.borderTopColor) > 0)
    || (parseFloat(cs.borderBottomWidth) > 0 && alpha(cs.borderBottomColor) > 0);
  const covers = (cs, owner) => {
    const t = cs.insetBlockStart, b = cs.insetBlockEnd, l = cs.insetInlineStart, r = cs.insetInlineEnd;
    if ([t, b, l, r].every(v => v === '0px')) return true;
    if (cs.width === '100%' && cs.height === '100%') return true;
    const w = parseFloat(cs.width), h = parseFloat(cs.height);
    if (t === '0px' && l === '0px' && Math.abs(w - owner.getBoundingClientRect().width) < 1
        && Math.abs(h - owner.getBoundingClientRect().height) < 1) return true;
    return false;
  };
  const lifted = (from, to) => { for (let n = from; n && n !== to; n = n.parentElement) {
      const cs = getComputedStyle(n); if (cs.position !== 'static' || cs.zIndex !== 'auto') return true; } return false; };
  const out = [];
  document.querySelectorAll('button, [role="button"]').forEach((btn) => {
    if (exempt(btn)) return;
    const icons = Array.from(btn.querySelectorAll('svg, img')).filter(i => !exempt(i) && i.getBoundingClientRect().width > 0);
    if (!icons.length) return;
    // owners whose pseudo may cover: the button and every ancestor of the first icon up to it
    const chain = []; for (let n = icons[0].parentElement; n; n = n.parentElement) { chain.push(n); if (n === btn) break; }
    for (const owner of chain) {
      for (const pseudo of ['::before', '::after']) {
        const cs = getComputedStyle(owner, pseudo);
        if (cs.content === 'none' || cs.content === 'normal') continue;
        if (cs.position !== 'absolute' && cs.position !== 'fixed') continue;
        if (!paints(cs)) continue;
        if (!covers(cs, owner)) continue;
        // the icon must be below the owner (a descendant) and not lifted above it
        const icon = icons[0];
        if (!owner.contains(icon) || owner === icon) continue;
        if (lifted(icon, owner)) continue;
        out.push({ tag: btn.tagName.toLowerCase(), cls: (btn.className || '').toString().slice(0, 60),
                   text: (btn.textContent || '').trim().slice(0, 30), owner: (owner.className || owner.tagName).toString().slice(0, 40), pseudo,
                   section: (btn.closest('section[id]') || {}).id || '' });
      }
    }
  });
  return out;
}
"""


def run(gate: Gate, target, args):
    kind, value = resolve_page_target(args.target)
    server = None
    if kind == "url":
        url = value
    elif kind == "server":
        server, url = value  # already started by resolve_page_target
    else:
        gate.na("ds-icon-layer/covered", value)
        return
    try:
        base = url.split("?")[0]
        views = [("catalog", url), ("compose", base + "?view=compose&tools=1")]
        for engine in CONFIG["engines"]:
            if getattr(args, "engine", "both") != "both" and engine != args.engine:
                continue
            for view, vurl in views:
                try:
                    with browser_session(engine) as session:
                        page = session.page(**DEFAULT_CONTEXT)
                        page.goto(vurl, wait_until="load", timeout=20000)
                        wait_lab_ready(page)
                        page.wait_for_timeout(200)
                        hits = page.evaluate(PROBE_JS)
                        page.close()
                except Exception as exc:  # noqa: BLE001
                    gate.fail(f"ds-icon-layer/{view}/{engine}", f"probe crashed: {exc!r}")
                    continue
                if hits:
                    for h in hits[:8]:
                        gate.fail(f"ds-icon-layer/{view}/{engine}",
                                  f"{h['pseudo']} of {h['owner']} paints over the icon of <{h['tag']}> "
                                  f"«{h['text']}» ({h['cls']}) in #{h['section']}")
                else:
                    gate.ok(f"ds-icon-layer/{view}/{engine}", "no icon painted under its button's background")
    finally:
        if server:
            server.stop()


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-icon-layer", run))
