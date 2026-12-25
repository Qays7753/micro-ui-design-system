#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a10-lab-60fps.py — A10's check 31: the motion lab's A10 rows — the
PORTED LIBRARY components (Decision 43) — under CPU throttle x4 with
simulated input, plus the mid-animation evidence and the reduced-motion
half of «كل حركة بتقليل الحركة».

Rounds:
  measure(throttle x4 + reference x1) — every A10 row's window on the lab's
    shared frame counter (the counter's own verdict: frames / slow / longest):
      ح21 advance 440+margin, ح14 enter 280+200, ح15 leave 120+200,
      ح26 landed 200+600, ح39 the measured clip md 280, ح17 swap 120/200/800.
  evidence (unthrottled) — the mid-animation proof: the segment's scaleX
    growth FROM THE LINE'S START (ق2: transform-origin right in RTL) with a
    screenshot, and the expand's clip mid-round.
  reduced — BOTH channels: the OS media emulation (the CSS rules) AND the
    sim's own «تقليل الحركة» toggle (the app provider's data-ds-motion-reduced
    mirror — the sim redirects matchMedia to its synthetic phone setting, so
    the toggle IS the JS channel inside the sim): the track's fill/dot/label
    stop with only the row's xs cross-fade, and the expand's calm path plants
    no clip at all.

Hardware note: the software-GL sandbox's throttled counter measures the
box, not the motion (the A8 probe's recorded ceiling); the property scan
(26c, probe-a8-motion) stays the compositor guarantee — transform,
opacity, clip-path and the ladder's own color steps only.
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import browser_session, DEFAULT_CONTEXT  # noqa: E402

SIM = Path(__file__).resolve().parent.parent.parent / 'ds' / 'sim'
REPORTS = Path(__file__).resolve().parent.parent.parent / 'reports' / 'ds-standard'
PORT = 8795
BASE = f'http://127.0.0.1:{PORT}/micro-ui-design-system/'


def last_stats(page):
    texts = page.locator('[data-sim-frame-stats]').all_inner_texts()
    for s in reversed(texts):
        parts = s.replace('إطارًا', '').replace('إطارا', '').split('·')
        try:
            return {
                'frames': int(parts[0].strip()),
                'slow': int(parts[1].replace('بطيء', '').strip()),
                'longestMs': parts[2].replace('أطول', '').replace('ms', '').strip(),
                'totalMs': parts[3].replace('ms', '').strip(),
            }
        except (ValueError, IndexError):
            continue
    return None


def open_lab(page):
    page.goto(BASE, wait_until='load', timeout=60000)
    page.wait_for_selector('[data-sim-version]', timeout=30000)
    page.wait_for_timeout(800)
    badge = page.locator('[data-sim-version]').first
    box = badge.bounding_box()
    page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
    page.mouse.down()
    page.wait_for_timeout(800)
    page.mouse.up()
    page.wait_for_selector('[data-sim-open-motion-lab]', timeout=8000)
    page.click('[data-sim-open-motion-lab]')
    page.wait_for_selector("[data-lab-motion='a10-lib-track']", timeout=8000)
    page.wait_for_timeout(500)


def new_page(session):
    ctx = dict(DEFAULT_CONTEXT)
    ctx['viewport'] = {'width': 360, 'height': 780}
    return session.page(**ctx)


def run_window(page, label, click_sel, wait_ms, results, scroll_sel=None):
    if scroll_sel:
        page.locator(scroll_sel).scroll_into_view_if_needed()
    page.click(click_sel)
    page.wait_for_timeout(wait_ms)
    results.append({'row': label, 'stats': last_stats(page)})


def measure_pass(throttle):
    with browser_session('chromium') as session:
        page = new_page(session)
        if throttle:
            cdp = page.context.new_cdp_session(page)
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': throttle})
        open_lab(page)
        results = []
        run_window(page, 'ح21 advance (StatusTrack)', '[data-lab-lib-track-advance]', 700, results)
        run_window(page, 'ح14 enter (rows+flip)', '[data-lab-lib-rows-add]', 760, results)
        run_window(page, 'ح15 leave (rows+flip)', '[data-lab-lib-rows-remove]', 600, results)
        run_window(page, 'ح26 landed frequent', '[data-lab-lib-rows-land]', 1080, results)
        run_window(page, 'ح39 expand (InsightCard)',
                   "[data-lab-lib-expand] .mds-insight-card-wrap", 560, results,
                   scroll_sel="[data-lab-motion='a10-lib-expand']")
        run_window(page, 'ح17 swap (Money)', '[data-lab-lib-swap-run]', 1080, results,
                   scroll_sel="[data-lab-motion='a10-lib-swap']")
        return results


def evidence_pass():
    """The unthrottled mid-animation proof (ق2's origin + the clip mid-round)."""
    REPORTS.mkdir(parents=True, exist_ok=True)
    with browser_session('chromium') as session:
        page = new_page(session)
        open_lab(page)
        out = {}
        # ح21: read the segment mid-fill — scaleX in flight from origin right.
        page.click('[data-lab-lib-track-advance]')
        try:
            page.wait_for_selector("[data-ds-track='advancing']", timeout=3000)
        except Exception:
            out['track_debug_html'] = page.evaluate(
                "() => document.querySelector('[data-lab-motion=\"a10-lib-track\"]').innerHTML.slice(0, 300)")
            out['track_debug_root'] = page.evaluate(
                "() => document.querySelector('.mds-status-track')?.getAttribute('data-ds-track')")
            raise
        page.wait_for_timeout(100)
        # ONE roundtrip — sequential evaluates lag past the 280ms fill
        # (the A10 timeline probe proved the motion itself exact).
        out['track_midfill'] = page.evaluate(
            "() => { const seg = document.querySelector(\"[data-ds-track='advancing'] .mds-status-track-line[data-ds-fill='new']\");"
            " const dot = document.querySelector(\"[data-ds-track='advancing'] .mds-status-track-step--current .mds-status-track-dot\");"
            " if (!seg || !dot) return null;"
            " const st = getComputedStyle(seg);"
            " return { transform: st.transform, transformOrigin: st.transformOrigin,"
            " segmentWidth: seg.getBoundingClientRect().width,"
            " fillName: st.animationName, fillDuration: st.animationDuration,"
            " dotTransform: getComputedStyle(dot).transform }; }")
        page.locator('[data-lab-motion="a10-lib-track"]').screenshot(
            path=str(REPORTS / 'a10-track-midfill-chromium.png'))
        page.wait_for_timeout(500)
        # the settled end: no transform left on the segment (ق2's after-state).
        # (a phase-scoped locator is gone at rest — the segment keeps its
        # own done class, so read it phase-less.)
        settled_seg = page.locator(
            "[data-lab-motion='a10-lib-track'] .mds-status-track-line--done").first
        out['track_settled'] = {
            'segmentTransform': settled_seg.evaluate('e => getComputedStyle(e).transform'),
            'rootPhase': page.evaluate(
                "() => document.querySelector('.mds-status-track').getAttribute('data-ds-track')"),
        }
        # ح39: the clip mid-round on the real card.
        page.locator("[data-lab-motion='a10-lib-expand']").scroll_into_view_if_needed()
        page.click("[data-lab-lib-expand] .mds-insight-card-wrap")
        page.wait_for_timeout(80)
        surface = page.locator("[data-lab-motion='a10-lib-expand'] .mds-insight-card").first
        out['expand_midclip'] = {
            'phase': surface.evaluate('e => e.getAttribute("data-ds-expand")'),
            'clipPath': surface.evaluate('e => getComputedStyle(e).clipPath'),
            'height': surface.evaluate('e => e.getBoundingClientRect().height'),
            'transitionDuration': surface.evaluate('e => getComputedStyle(e).transitionDuration'),
        }
        page.locator("[data-lab-motion='a10-lib-expand']").screenshot(
            path=str(REPORTS / 'a10-expand-midclip-chromium.png'))
        return out


def reduced_pass():
    """«كل حركة بتقليل الحركة» — BOTH channels on the library rows."""
    with browser_session('chromium') as session:
        page = new_page(session)
        page.emulate_media(reduced_motion='reduce')
        open_lab(page)
        page.get_by_text('تقليل الحركة', exact=True).first.click()
        page.wait_for_timeout(300)
        out = {}
        # ح21: ONE roundtrip — the fill/dot/label stop, the row cross-fades xs.
        page.click('[data-lab-lib-track-advance]')
        page.wait_for_timeout(100)
        out['track_reduced'] = page.evaluate(
            "() => { const seg = document.querySelector(\"[data-ds-track='advancing'] .mds-status-track-line[data-ds-fill='new']\");"
            " const row = document.querySelector(\"[data-ds-track='advancing'] .mds-status-track-row\");"
            " if (!seg || !row) return null;"
            " const st = getComputedStyle(seg); const rt = getComputedStyle(row);"
            " return { segmentName: st.animationName, segmentTransform: st.transform,"
            " rowName: rt.animationName, rowDuration: rt.animationDuration }; }")
        # ح39: ONE roundtrip — the content fades xs and the calm path
        # plants no clip at all (the phase sits at growing for the fade).
        page.locator("[data-lab-motion='a10-lib-expand']").scroll_into_view_if_needed()
        page.click("[data-lab-lib-expand] .mds-insight-card-wrap")
        page.wait_for_timeout(100)
        out['expand_reduced'] = page.evaluate(
            "() => { const surface = document.querySelector(\"[data-lab-motion='a10-lib-expand'] .mds-insight-card\");"
            " const content = document.querySelector(\"[data-lab-motion='a10-lib-expand'] [data-ds-expand-content]\");"
            " if (!surface || !content) return null;"
            " const st = getComputedStyle(surface); const ct = getComputedStyle(content);"
            " return { phase: surface.getAttribute('data-ds-expand'), clipPath: st.clipPath,"
            " contentName: ct.animationName, contentDuration: ct.animationDuration }; }")
        return out


def main():
    server = subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort', '--host', '127.0.0.1'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        start_new_session=True,
    )
    for _ in range(60):
        try:
            urllib.request.urlopen(BASE, timeout=1)
            break
        except Exception:
            time.sleep(1)
    try:
        print('== measure x4 ==', file=sys.stderr)
        throttled = measure_pass(4)
        print('== measure x1 ==', file=sys.stderr)
        reference = measure_pass(1)
        print('== evidence ==', file=sys.stderr)
        evidence = evidence_pass()
        print('== reduced ==', file=sys.stderr)
        reduced = reduced_pass()
        print('== done ==', file=sys.stderr)
        out = {
            'engine': 'chromium',
            'rows': 'A10 — the ported LIBRARY components on the motion lab page',
            'throttled_x4': throttled,
            'reference_unthrottled': reference,
            'evidence_mid_animation': evidence,
            'reduced_motion_both_channels': reduced,
            'tier_thresholds': {'slow_frame_ms': 34, 'slow_max': 3, 'min_frames': 15},
            'hardware_note': ('software-GL sandbox: the throttled counter measures the '
                              'box ceiling; the 26c property scan is the compositor '
                              'guarantee; the unthrottled reference isolates the throttle.'),
        }
        print(json.dumps(out, ensure_ascii=False, indent=1))
    finally:
        import os
        import signal
        try:
            os.killpg(os.getpgid(server.pid), signal.SIGTERM)
        except Exception:
            pass
        time.sleep(1)


if __name__ == '__main__':
    main()
