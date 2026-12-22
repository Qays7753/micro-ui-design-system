"""diag_supplier.py — إعادة إنتاج خطوات العدة للمورد مع dump عند كل خطوة."""
import subprocess
import time
import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
PORT = 4197


def start_dev():
    return subprocess.Popen(['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
                            cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_ready():
    import urllib.request
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def main():
    dev = start_dev()
    try:
        assert wait_ready()
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            b = pw.chromium.launch()
            page = b.new_page(viewport={'width': 360, 'height': 780}, device_scale_factor=1)
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.evaluate('localStorage.clear()')
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('مخبز الأصيل للجملة', exact=True).click(timeout=12000)
            page.wait_for_timeout(900)
            for t in [1000, 3000, 6000]:
                page.wait_for_timeout(t)
                state = page.evaluate("""() => ({
                  screen: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body'),
                  qa: document.querySelectorAll('.mds-quick-actions button').length,
                  tiles: [...document.querySelectorAll('.mds-quick-actions-tile')].map((x) => x.textContent?.trim().slice(0,20)),
                  arrival: !!document.querySelector('.sim-arrival'),
                  roleText: document.body.textContent?.includes('كيف تريد استعمال'),
                })""")
                print(t, json.dumps(state, ensure_ascii=False)[:400])
            b.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    main()
