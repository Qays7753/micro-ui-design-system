#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug-freeze.py — هندسة طبقة الخروج في أول انتقال أمامي من السوق."""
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
            # لوحة المحاكاة من شاشة الأدوار: شريط المطوّر كما في المسبار
            page.locator('.sim-version').first.dispatch_event('pointerdown')
            page.wait_for_timeout(700)
            page.get_by_role('switch', name='إظهار شريط المطوّر').click()
            page.wait_for_timeout(300)
            page.keyboard.press('Escape')
            page.wait_for_timeout(400)
            if page.locator('.mds-sheet').count() > 0:
                try:
                    page.locator('.mds-sheet-scrim').first.click(timeout=1500)
                except Exception:
                    pass
                page.wait_for_timeout(500)
            if page.locator('.mds-sheet').count() > 0:
                page.mouse.click(180, 60)
                page.wait_for_timeout(600)
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
            page.wait_for_timeout(900)
            page.get_by_role('tab', name='السوق').click()
            page.wait_for_timeout(800)
            pre = page.evaluate("""
              (() => {
                const host = document.querySelector('.sim-screen-host');
                const h1 = host.querySelector('h1, h2');
                return { hostTop: Math.round(host.getBoundingClientRect().top), h1Top: Math.round(h1.getBoundingClientRect().top),
                         barH: Math.round(document.querySelector('.sim-bar').getBoundingClientRect().height) };
              })()
            """)
            print('PRE:', json.dumps(pre))
            page.evaluate('window.__t0 = performance.now(); window.__frames = []; window.__cap = () => { const host = document.querySelector(".sim-screen-host"); window.__frames.push({ t: Math.round(performance.now()), layers: Array.from(host.children).map((el) => ({ cls: String(el.className).slice(0, 44), attr: el.getAttribute("data-ds-screen"), top: Math.round(el.getBoundingClientRect().top), styleTop: el.style.top, styleH: el.style.height, scrollTop: el.scrollTop, h1Top: el.querySelector("h1, h2") ? Math.round(el.querySelector("h1, h2").getBoundingClientRect().top) : null, height: Math.round(el.getBoundingClientRect().height) })), hostTop: Math.round(host.getBoundingClientRect().top) }); if (window.__on) requestAnimationFrame(window.__cap); }; window.__on = true; requestAnimationFrame(window.__cap);')
            page.locator('.mds-listing-card').first.click()
            page.wait_for_timeout(140)
            frames = page.evaluate('(() => { window.__on = false; return window.__frames; })()')
            for f in frames[:8]:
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
