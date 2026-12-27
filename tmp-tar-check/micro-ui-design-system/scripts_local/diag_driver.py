"""diag_driver.py — لماذا يفشل النقر على «احذف سعر» بعد إغلاق ورقة أضف سعراً."""
import subprocess
import time
import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
PORT = 4198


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
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=12000)
            page.wait_for_timeout(1200)
            page.get_by_role('tab', name='السوق').click(timeout=8000)
            page.wait_for_timeout(900)
            page.get_by_text('شرنك تغليف شفاف 50 سم — رول 500 م').first.click(timeout=8000)
            page.wait_for_timeout(1000)
            # لا حاجة لخطوات الإغلاق هنا — صفحة التفاصيل مباشرة
            if True:
                pass
            else:
              pass
            _ = None
            page.get_by_role('button', name='اتصل').first.click(timeout=8000)
            page.wait_for_timeout(600)
            try:
                page.get_by_role('button', name='فهمت، تابع').click(timeout=3000)
                page.wait_for_timeout(500)
            except Exception:
                pass
            print('after safety — bar buttons:', page.evaluate("() => [...document.querySelectorAll('.mds-contact-bar button, .sim-market-gate-bar button, .sim-market-supplier-bar button')].map((b) => (b.getAttribute('aria-label') ?? b.textContent ?? '').trim())"))
            print('get_by_role atcel:', page.get_by_role('button', name='اتصل').count())
            print('get_by_text atcel:', page.get_by_text('اتصل', exact=True).count())
            js = """
() => {
  const b = [...document.querySelectorAll('button')].filter((x) => (x.textContent ?? '').includes('اتصل'));
  return b.map((x) => {
    const chain = [];
    let n = x;
    while (n && n !== document.body) {
      if (n.getAttribute && (n.getAttribute('aria-hidden') || n.hasAttribute('inert') || n.getAttribute('hidden') != null)) {
        chain.push(n.tagName + ':' + String(n.className).slice(0, 40) + ':' + (n.getAttribute('aria-hidden') ?? (n.hasAttribute('inert') ? 'inert' : 'hidden')));
      }
      n = n.parentElement;
    }
    return { label: x.getAttribute('aria-label'), role: x.getAttribute('role'), hiddenChain: chain, hidden: x.hidden };
  });
}
"""
            print('btn roles:', page.evaluate(js))
            b.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    main()
