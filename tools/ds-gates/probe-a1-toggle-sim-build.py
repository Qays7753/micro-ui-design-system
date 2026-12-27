#!/usr/bin/env python3
"""probe-a1-toggle-sim-build.py — the connected Toggle's drawing in the
SIMULATION BUILD (not the lab): long-press the role screen's version badge,
the sim panel opens with its Toggle rows, and the track must be the model's
own 52×32 box (Switch.css rides the build through Toggle's imported
SwitchDrawing part — before the fix the classes had no rules in the sim
bundle: a bare ✓ with no track and no ball).

Serves ds/sim/dist (the production vite build) over http like the gates do.
Also greps the built CSS asset for the drawing's own rules — the proof that
Switch.css is inside the simulation build's bundle.

Usage: uv run python tools/ds-gates/probe-a1-toggle-sim-build.py
"""
import functools
import glob
import http.server
import json
import os
import socketserver
import sys
import threading
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SIM_DIST = REPO / 'ds' / 'sim' / 'dist'
OUT = REPO / 'logs' / 'probe-a1-toggle-sim-build'
PORT = 8831


def apply_webkit_env():
    """نمط frame_probe: webkit بلايفيرايت يحتاج EGL surfaceless وتخطي
    تحقق المتطلبات في هذه البيئة."""
    installs = sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/webkit-*')))
    if not installs:
        return False
    sysdir = os.path.join(installs[-1], 'minibrowser-wpe', 'sys')
    egl_vendor, dri = os.path.join(sysdir, 'egl_vendor'), os.path.join(sysdir, 'lib', 'dri')
    if not (os.path.isdir(egl_vendor) and os.path.isdir(dri)):
        return False
    for k, v in {
        'PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS': '1',
        'EGL_PLATFORM': 'surfaceless',
        'LIBGL_ALWAYS_SOFTWARE': '1',
        'LIBGL_ALWAYS_INDIRECT': '0',
        '__EGL_VENDOR_LIBRARY_DIRS': egl_vendor,
        'LIBGL_DRIVERS_PATH': dri,
    }.items():
        os.environ.setdefault(k, v)
    return True


MEASURE = """
() => {
  const rows = [...document.querySelectorAll('[data-ds-check="toggle"]')];
  return rows.map((row) => {
    const track = row.querySelector('.mds-switch-track');
    const thumb = row.querySelector('.mds-switch-thumb');
    const svg = row.querySelector('.mds-switch-thumb svg');
    const input = row.querySelector('input.mds-switch-input');
    if (!track) return { row: (row.textContent || '').slice(0, 24), track: null };
    const r = track.getBoundingClientRect();
    const cs = getComputedStyle(track);
    const t = thumb ? thumb.getBoundingClientRect() : null;
    return {
      row: (row.querySelector('.mds-toggle-label')?.textContent || '').slice(0, 24),
      track: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      radius: cs.borderRadius,
      bg: cs.backgroundColor,
      border: cs.border,
      thumb: t ? { w: +t.width.toFixed(1), h: +t.height.toFixed(1) } : null,
      svgPresent: !!svg,
      inputPresent: !!input,
    };
  });
}
"""


def built_css_has_switch_rules():
    """The proof inside the bundle: the drawing's rules are in the built
    CSS asset (they were absent before — Toggle emitted the classes with no
    importer of Switch.css)."""
    hits = {}
    for css in sorted(glob.glob(str(SIM_DIST / 'assets' / '*.css'))):
        text = Path(css).read_text(encoding='utf-8')
        for needle in ('.mds-switch-track', '.mds-switch-thumb', 'mds-switch-spin'):
            if needle in text:
                hits.setdefault(Path(css).name, []).append(needle)
    return hits


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def translate_path(self, path):
            """The build's base is the GitHub Pages subpath
            (/micro-ui-design-system) — strip it so http serves dist."""
            if path.startswith('/micro-ui-design-system/'):
                path = path[len('/micro-ui-design-system'):]
            return super().translate_path(path)

    handler = functools.partial(Quiet, directory=str(SIM_DIST))
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', PORT), handler)
    srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    css_hits = built_css_has_switch_rules()
    print('built css drawing rules:', json.dumps(css_hits, ensure_ascii=False))
    apply_webkit_env()  # before the driver starts (chromium's run too)
    srv = serve()
    from playwright.sync_api import sync_playwright
    report = {}
    with sync_playwright() as pw:
        for engine in ('chromium', 'webkit'):
            browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
            page = browser.new_page(viewport={'width': 360, 'height': 780}, device_scale_factor=2)
            page.goto(f'http://127.0.0.1:{PORT}/', wait_until='networkidle')
            badge = page.wait_for_selector('.sim-version', timeout=20000)
            # 500ms long-press (VersionBadge) opens the sim panel with the Toggle rows.
            box = badge.bounding_box()
            page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
            page.mouse.down()
            page.wait_for_timeout(650)
            page.mouse.up()
            page.wait_for_selector('[data-ds-check="toggle"]', timeout=10000)
            page.wait_for_timeout(400)
            rows = page.evaluate(MEASURE)
            report[engine] = rows
            browser.close()
    srv.shutdown()
    (OUT / 'measure.json').write_text(
        json.dumps({'css': css_hits, 'rows': report}, indent=1, ensure_ascii=False),
        encoding='utf-8',
    )
    print(json.dumps(report, indent=1, ensure_ascii=False))
    ok = bool(css_hits)
    for engine, rows in report.items():
        if not isinstance(rows, list):
            ok = False
            continue
        ok &= bool(rows)
        for r in rows:
            t = r.get('track')
            ok &= bool(t and abs(t['w'] - 52) <= 1 and abs(t['h'] - 32) <= 1 and r.get('thumb'))
    print('TOGGLE-SIM-BUILD', 'OK' if ok else 'FAIL')
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
