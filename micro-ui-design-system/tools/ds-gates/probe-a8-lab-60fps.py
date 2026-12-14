#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-a8-lab-60fps.py — A8's check 31 (the browser half): the motion lab's
measured windows under CPU throttle ×4, simulated input.

The lab's three «شغّل» rows (ح05 open / ح06 open-then-close / ح07 drag-open)
share one frame counter (useFrameStats) over the LIBRARY's real Sheet — the
heaviest ladder motion (scrim opacity + panel transform on lg/exit.lg). This
probe runs each row in order and records the counter's own verdict per window:
total frames, frames slower than tier.slow-frame (34ms), longest frame.

The static half of check 31 — «ولا تحريك لـwidth أو height أو inset-*» — is
probe-a8-motion's 26c (green): every ladder animation rides transform/opacity/
clip-path/color only, the property set that holds 60fps on the compositor.

HARDWARE CEILING (recorded honestly, not excused): this sandbox renders with
software GL (no GPU). Under CPU×4 the counter measures the BOX, not the
motion — the addendum's own tier system (motion.tier: 3+ slow frames in a
360ms motion → tier=light) is the designed answer for such hardware, and this
probe's unthrottled reference pass isolates the box's ceiling. On real
hardware the property scan is the 60fps guarantee; the owner's S25 is the
eye (the K5 precedent).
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
PORT = 8793
BASE = f'http://127.0.0.1:{PORT}/micro-ui-design-system/'


def read_stats(page):
    texts = page.locator('[data-sim-frame-stats]').all_inner_texts()
    for s in texts:
        parts = s.replace('إطارًا', '').replace('إطارا', '').split('·')
        try:
            yield {
                'frames': int(parts[0].strip()),
                'slow': int(parts[1].replace('بطيء', '').strip()),
                'longestMs': parts[2].replace('أطول', '').replace('ms', '').strip(),
                'totalMs': parts[3].replace('ms', '').strip(),
            }
        except (ValueError, IndexError):
            continue


def last_stats(page):
    values = list(read_stats(page))
    return values[-1] if values else None


def run_pass(throttle):
    with browser_session('chromium') as session:
        ctx = dict(DEFAULT_CONTEXT)
        ctx['viewport'] = {'width': 360, 'height': 780}
        page = session.page(**ctx)
        if throttle:
            cdp = page.context.new_cdp_session(page)
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': throttle})
        page.goto(BASE, wait_until='load', timeout=60000)
        page.wait_for_selector('[data-sim-version]', timeout=30000)
        page.wait_for_timeout(800)

        # The lab: long-press the version badge (hold-confirm 600) → the
        # panel → the lab row.
        badge = page.locator('[data-sim-version]').first
        box = badge.bounding_box()
        page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
        page.mouse.down()
        page.wait_for_timeout(800)
        page.mouse.up()
        page.wait_for_selector('[data-sim-open-motion-lab]', timeout=8000)
        page.click('[data-sim-open-motion-lab]')
        page.wait_for_selector('.sim-motion-lab__run', timeout=8000)
        page.wait_for_timeout(500)

        runs = page.locator('.sim-motion-lab__run', has_text='شغّل')
        n = runs.count()
        results = []
        for i in range(min(n, 3)):
            row = runs.nth(i)
            row.scroll_into_view_if_needed()
            row.click()
            page.wait_for_timeout(1900)  # lg + exit.lg + margins, scaled
            results.append({'row': f'ح0{5 + i}', 'stats': last_stats(page)})
            # Close the demo sheet between rows the way the lab itself does:
            # the scrim dismisses it (the #16 quiet window is long over at
            # 1900ms). ح06 auto-closes its own sheet; ح05/ح07 leave it open.
            scrim = page.locator('.mds-sheet-scrim:visible')
            if scrim.count():
                try:
                    # The panel covers the scrim's lower half — click the
                    # OPEN scrim area near the top of the viewport.
                    scrim.first.click(timeout=1500, position={'x': 180, 'y': 60})
                except Exception:
                    pass
            page.wait_for_timeout(900)
        return results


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
        throttled = run_pass(4)
        reference = run_pass(1)
        out = {
            'engine': 'chromium',
            'lab_rows': 'ح05/ح06/ح07 — the library Sheet windows (shared frame counter)',
            'throttled_x4': throttled,
            'reference_unthrottled': reference,
            'tier_thresholds': {'slow_frame_ms': 34, 'slow_max': 3, 'min_frames': 15},
            'hardware_note': ('software-GL sandbox: the throttled counter measures the '
                              'box ceiling; the property scan (26c) is the compositor '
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
