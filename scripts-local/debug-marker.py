#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""debug-marker.py — تشخيص واحد: ماذا ترسم طبقتا الانتقال في أول إطارات؟"""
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
            page.get_by_role('tab', name='السوق').click()
            page.wait_for_timeout(700)
            page.evaluate("""
              window.__log = [];
              window.__cap = () => {
                const host = document.querySelector('.sim-screen-host');
                const layers = host ? Array.from(host.children) : [];
                window.__log.push({
                  t: Math.round(performance.now()),
                  screen: (document.querySelector('main.sim-shell-screen')||{}).getAttribute('data-sim-screen'),
                  scrollY: Math.round(window.scrollY),
                  layers: layers.map((el) => {
                    const h2 = el.querySelector('h1, h2');
                    const card = el.querySelector('.mds-listing-card');
                    return {
                      cls: String(el.className),
                      attr: el.getAttribute('data-ds-screen'),
                      firstH2: h2 ? h2.textContent.trim().slice(0, 30) : null,
                      firstCard: card ? card.textContent.trim().slice(0, 24) : null,
                    };
                  }),
                });
                if (window.__on) requestAnimationFrame(window.__cap);
              };
              window.__on = true;
              requestAnimationFrame(window.__cap);
            """)
            pre = page.evaluate("""
              (() => {
                const host = document.querySelector('.sim-screen-host');
                const el = host.querySelector('.mds-object-row, .mds-listing-card, .mds-driver-card, .mds-entity-mark, .sim-mov-head, h1, h2');
                return el ? { tag: el.tagName, cls: String(el.className).slice(0, 40), text: el.textContent.trim().slice(0, 30) } : null;
              })()
            """)
            print('PRE-MARKER:', json.dumps(pre, ensure_ascii=False))
            page.locator('.mds-listing-card').first.click()
            page.wait_for_timeout(120)
            dump = page.evaluate("""
              (() => {
                const host = document.querySelector('.sim-screen-host');
                const layers = Array.from(host.children);
                return layers.map((el) => ({
                  cls: String(el.className),
                  attr: el.getAttribute('data-ds-screen'),
                  childTags: Array.from(el.querySelectorAll('h1, h2')).slice(0, 5).map((h) => h.textContent.trim().slice(0, 24)),
                  firstScreens: Array.from(el.querySelectorAll('.sim-screen')).slice(0, 3).map((s) => s.getAttribute('data-sim-screen-body') || '(none)'),
                  head: el.innerHTML.slice(0, 300),
                }));
              })()
            """)
            print('LAYER-DUMP:')
            for d in dump:
                print(json.dumps(d, ensure_ascii=False)[:420])
            page.wait_for_timeout(600)
            log = page.evaluate('(() => { window.__on = false; return window.__log; })()')
            for f in log[:6]:
                print(json.dumps(f, ensure_ascii=False)[:300])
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
