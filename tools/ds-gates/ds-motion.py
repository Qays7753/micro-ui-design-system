#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ds-motion — durations come from the tokens; reduced motion really reduces (BRIEF 23.14, task S2 #16; A8's F5 ladder).

Pass A (motion allowed): every animation-duration and transition-duration on
the page must equal a motion token duration (the numeric ms leaves of the
motion family in tokens.json — the F5.4 ladder: 80/120/160/200/250/280/360/
300/600/1000/1400/3000/5000/…). A 2000ms spin that is not a token is a
violation.

Pass B (prefers-reduced-motion: reduce, emulated): for every element that
animates or transitions, the animation must stop (play-state paused, name
none, or duration 0) and the transition-duration must be 0ms — or exactly the
reduced fade step, because BRIEF 23.14 says «reduced-motion: كل ما سبق يصير
fade». A8 (F5.4/F5.6 + addendum 3.9 + the standard's Y5) names that step:
motion.duration.xs (120ms) — the ladder's «تلاشٍ xs» — so CONFIG's
motion_fade_token points there (was motion.fade.ms 150, the pre-A8 flat
token). Same rule, the scale's own value; not a widening.
Both passes run on Chromium AND WebKit.
"""
from common import CONFIG, Gate, gate_main, browser_session, DEFAULT_CONTEXT, resolve_page_target, \
    read_tokens, token_by_path, ROOT, wait_lab_ready

ANIMATED_JS = """
() => {
  const out = [];
  for (const el of document.querySelectorAll('*')) {
    if (el.offsetParent === null && el !== document.body) continue;
    const st = getComputedStyle(el);
    const anim = st.animationName !== 'none';
    const trans = st.transitionProperty !== 'none' && st.transitionDuration !== '0s';
    if (anim || trans) {
      out.push({
        tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 40),
        anim, trans,
        animationDuration: st.animationDuration, animationPlayState: st.animationPlayState,
        transitionDuration: st.transitionDuration
      });
    }
  }
  return out;
}
"""


def parse_ms(duration):
    """Parse a CSS time list like '0.8s, 0.8s' or '800ms' → list of ms floats."""
    values = []
    for part in (duration or "").split(","):
        part = part.strip()
        if not part:
            continue
        if part.endswith("ms"):
            values.append(float(part[:-2]))
        elif part.endswith("s"):
            values.append(float(part[:-1]) * 1000.0)
        else:
            values.append(None)
    return values


def motion_durations(tokens):
    """All numeric motion durations/periods from tokens.json (reference set).

    A8/F5.4: the ladder carries the durations as bare numbers under the
    duration/exit families and as time-marker leaves elsewhere — the same
    leaves generate-tokens.mjs stamps with a 'ms' unit. The reference set
    mirrors that rule exactly (including the F5.5 synonyms subtree, whose
    old flat names keep resolving until A13), so every duration a CSS var
    can emit is in the set and nothing else (press scales, ratios, frame
    counts… are not)."""
    # The generator's MOTION_MS_KEYS (ds/tools/generate-tokens.mjs) — keep in
    # sync: a leaf here means the generator emits it as '<n>ms'.
    ms_keys = {
        'ms', 'show-after', 'min-visible', 'pause', 'with-action-ms',
        'press', 'press-out', 'xs', 'sm', 'md', 'lg',
        'forward', 'back', 'out', 'in', 'enter', 'enter-delay', 'leave', 'reflow',
        'overlap', 'flash', 'appear', 'morph', 'labels-in',
        'fill', 'dot', 'dot-delay', 'text', 'text-delay',
        'step', 'duration', 'pulse', 'to-content',
        'keyboard', 'tick', 'slow-frame', 'opened-fade',
        'hold', 'fade', 'idle', 'max-wait', 'signal-extra', 'finish-step',
        'caption-after', 'flight', 'layer-fade', 'total', 'wordmark-out',
        'tile-in', 'tile-in-at', 'label-in-at', 'enter-android',
        'attack', 'release', 'update',
        'start-art-welcome-cycle',
        # البند 250 (MICRO-R8، الوكيل الرابع — 30/12/2026): الأسماء التي
        # أضافها المولّد بعد آخر مزامنة هنا ولم تُضَف إلى هذه المجموعة،
        # فكانت مددها (مدد StartArt الحادية عشرة وchart-kit وcheck-draw
        # وعودات البحث) خارج مجموعة المرجع تُرصد خاماً وهي رموز معرفة:
        # chart-kit (القرار 91) وswitch-spin ومدد StartArt (motion.start-art.*)
        # ومدد الإشعارات/البحث وcheck-draw — الترتيب كما في المولّد.
        'balance', 'change', 'grow', 'ring', 'wave', 'switch-spin',
        'arrow', 'box-delay', 'bump', 'clock', 'items', 'key',
        'star', 'star-offset', 'voice', 'voice-step', 'wheel',
        'notification-returned', 'page-search-return', 'page-search-guest-return',
        'check-draw',
        'left', 'top', 'bottom', 'right',
    }

    def walk(node, path):
        for key, value in node.items():
            if isinstance(value, dict):
                walk(value, path + [key])
            elif isinstance(value, (int, float)) and not isinstance(value, bool):
                in_duration_family = len(path) >= 1 and path[-1] in ('duration', 'exit')
                # motion.duration.* / motion.exit.* (and the synonyms' flat
                # 'duration'/'exit' never exists — synonyms mirrors are flat).
                if in_duration_family or key in ms_keys or key.endswith('-ms'):
                    values.add(float(value))

    values = set()
    motion = tokens.get("motion", {})
    walk(motion, [])
    return values


def run(gate: Gate, target, args):
    kind, resolved = resolve_page_target(target)
    if kind == "na":
        gate.na("ds-motion/tokens", resolved)
        return
    if kind == "url":
        url, server = resolved, None
    else:
        server, url = resolved

    tokens = read_tokens(target) or read_tokens(ROOT) or {}
    durations = motion_durations(tokens)
    fade_ms = float(token_by_path(tokens, CONFIG["motion_fade_token"])) if tokens else 150.0

    try:
        for engine in CONFIG["engines"]:
            if args.engine != "both" and engine != args.engine:
                continue
            problems = []
            try:
                # ---- Pass A: allowed motion ----
                with browser_session(engine) as session:
                    page = session.page(**DEFAULT_CONTEXT)
                    page.goto(url, wait_until="load", timeout=20000)
                    wait_lab_ready(page)
                    page.wait_for_timeout(200)
                    animated = page.evaluate(ANIMATED_JS)
                    for el in animated:
                        for ms in parse_ms(el["animationDuration"]) if el["anim"] else []:
                            if ms is not None and ms not in durations:
                                problems.append(f"<{el['tag']} .{el['cls']}> animation-duration {ms:g}ms "
                                                f"is not a motion token {sorted(durations)} (23.14)")
                        for ms in parse_ms(el["transitionDuration"]) if el["trans"] else []:
                            if ms is not None and ms not in durations:
                                problems.append(f"<{el['tag']} .{el['cls']}> transition-duration {ms:g}ms "
                                                f"is not a motion token (23.14)")

                # ---- Pass B: reduced motion ----
                with browser_session(engine) as session:
                    page = session.page(**DEFAULT_CONTEXT, reduced_motion="reduce")
                    page.goto(url, wait_until="load", timeout=20000)
                    wait_lab_ready(page)
                    page.wait_for_timeout(200)
                    reduced = page.evaluate(ANIMATED_JS)
                    for el in reduced:
                        if el["anim"]:
                            # The OWNER's decision (MOTION-ADDENDUM-1.0 §12
                            # item 1, 2026-11-29): AskThinking's whole symbol
                            # keeps an OPACITY-ONLY dim under reduced-motion —
                            # no rotation, no transform (the center dot stays
                            # reserved for «unread» alone, 4.2). This ONE
                            # animation is the sanctioned exception to BRIEF
                            # 23.14's blanket stop; the opacity-only contract
                            # itself is asserted in AskThinking.test.tsx.
                            # Recorded in REPORT-B under «للوكيل الأول».
                            if 'mds-ask-thinking-symbol' in (el["cls"] or ''):
                                continue
                            play = el["animationPlayState"]
                            dur = parse_ms(el["animationDuration"])
                            stopped = play == "paused" or all(d == 0 or d is None for d in dur)
                            if not stopped:
                                problems.append(f"<{el['tag']} .{el['cls']}> still animates under "
                                                f"prefers-reduced-motion (state {play}, {el['animationDuration']})")
                        if el["trans"]:
                            bad = [ms for ms in parse_ms(el["transitionDuration"])
                                   if ms is not None and ms != 0 and ms != fade_ms]
                            if bad:
                                problems.append(f"<{el['tag']} .{el['cls']}> transition {bad}ms survives "
                                                f"reduced-motion (only 0 or the fade token {fade_ms:g}ms allowed)")

                summary = f"{len(animated)} animated elements, {len(durations)} token durations"
                if problems:
                    gate.fail(f"ds-motion/tokens/{engine}", f"{summary}, {len(problems)} violations")
                    for p in problems[:15]:
                        gate.fail(f"ds-motion/violation/{engine}", p)
                else:
                    gate.ok(f"ds-motion/tokens/{engine}", summary + "; reduce stops everything or fades")
            except Exception as exc:
                gate.fail(f"ds-motion/tokens/{engine}", f"browser error: {exc!r}")
    finally:
        if server:
            server.stop()


if __name__ == "__main__":
    raise SystemExit(gate_main("ds-motion", run))
