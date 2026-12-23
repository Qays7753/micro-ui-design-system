#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug-back.py — هندسة طبقة الخروج في الرجوع من الحركات الممرَّرة."""
import json
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
PORT = 4177


def wait_ready():
    import urllib.request
    for _ in range(60):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def main():
    from playwright.sync_api import sync_playwright
    proc = subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    try:
        if not wait_ready():
            print('no dev')
            return 1
        with sync_playwright() as pw:
            b = pw.chromium.launch()
            page = b.new_page(viewport={'width': 360, 'height': 780})
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='المالية').click()
            page.wait_for_timeout(700)
            page.locator('[data-section-kind="history"] .mds-section-see-all').first.click()
            page.wait_for_timeout(800)
            page.evaluate('window.scrollTo(0, 480)')
            page.wait_for_timeout(500)
            page.evaluate("""
              window.__f = [];
              window.__cap = () => {
                const host = document.querySelector('.sim-screen-host');
                window.__f.push({
                  t: Math.round(performance.now()), sy: Math.round(window.scrollY),
                  hostTop: Math.round(host.getBoundingClientRect().top),
                  layers: Array.from(host.children).map((el) => ({
                    cls: String(el.className).slice(0, 40), attr: el.getAttribute('data-ds-screen'),
                    rectTop: Math.round(el.getBoundingClientRect().top), styleTop: el.style.top,
                    scrollH: el.scrollHeight, st: el.scrollTop,
                    h1: el.querySelector('h1, h2') ? Math.round(el.querySelector('h1, h2').getBoundingClientRect().top) : null,
                  })),
                });
                if (window.__on) requestAnimationFrame(window.__cap);
              };
              window.__on = true; requestAnimationFrame(window.__cap);
            """)
            page.locator('button[aria-label^="رجوع إلى"]').first.click()
            page.wait_for_timeout(700)
            frames = page.evaluate('(() => { window.__on = false; return window.__f; })()')
            for f in frames[:12]:
                print(json.dumps(f, ensure_ascii=False)[:400])
            b.close()
        return 0
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=8)
        except Exception:
            proc.kill()


if __name__ == '__main__':
    sys.exit(main())
