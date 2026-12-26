"""diag_probe.py — تشخيص مسارات عدة النقل: ماذا يظهر على الشاشة فعلاً."""
import json
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
PORT = 4196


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


DUMP = """
() => ({
  screen: document.querySelector('[data-sim-screen-body]')?.getAttribute('data-sim-screen-body') ?? null,
  buttons: [...document.querySelectorAll('button')].slice(0, 40).map((b) => ({
    label: b.getAttribute('aria-label') ?? b.textContent?.trim().slice(0, 40),
    cls: String(b.className).slice(0, 60),
  })),
  quickActions: [...document.querySelectorAll('.mds-quick-actions button, [class*=quick-action] button')].map((b) => b.textContent?.trim().slice(0, 30)),
  sections: [...document.querySelectorAll('.mds-section__label, h2, h3')].map((h) => h.textContent?.trim().slice(0, 40)).slice(0, 12),
})
"""


def main():
    dev = start_dev()
    try:
        assert wait_ready()
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            b = pw.chromium.launch()
            page = b.new_page(viewport={'width': 360, 'height': 780})
            out = {}

            # المورد
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.evaluate('localStorage.clear()')
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('مخبز الأصيل للجملة', exact=True).click(timeout=12000)
            page.wait_for_timeout(1500)
            out['supplier_m01'] = page.evaluate(DUMP)

            # المالك ← السوق ← إعلان خطيب
            page.evaluate('localStorage.clear()')
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=12000)
            page.wait_for_timeout(1200)
            page.get_by_role('tab', name='السوق').click(timeout=8000)
            page.wait_for_timeout(1200)
            out['owner_market'] = page.evaluate(DUMP)
            page.get_by_text('شرنك تغليف شفاف 50 سم — رول 500 م').first.click(timeout=8000)
            page.wait_for_timeout(1200)
            out['owner_detail'] = page.evaluate(DUMP)

            # السائق ← أسعاري
            page.evaluate('localStorage.clear()')
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('عمر الزعبي', exact=True).click(timeout=12000)
            page.wait_for_timeout(1200)
            tab = page.get_by_role('tab', name='ملفي')
            out['driver_tabs'] = page.evaluate("() => [...document.querySelectorAll('[role=tab]')].map((t) => t.textContent?.trim())")
            tab.click(timeout=8000)
            page.wait_for_timeout(800)
            out['driver_file'] = page.evaluate(DUMP)
            btn = page.get_by_role('button', name='أسعاري').first
            btn.click(timeout=8000)
            page.wait_for_timeout(1000)
            out['driver_prices'] = page.evaluate(DUMP)
            b.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()
    Path('/tmp/diag_full.json').write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    print('written /tmp/diag_full.json')


if __name__ == '__main__':
    main()
