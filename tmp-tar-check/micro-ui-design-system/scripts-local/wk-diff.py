import subprocess, sys, time
from pathlib import Path
REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / 'tools' / 'ds-gates'))
import importlib.util
spec = importlib.util.spec_from_file_location('probe_ghost', REPO / 'tools' / 'ds-gates' / 'probe-ghost-frames.py')
probe_ghost = importlib.util.module_from_spec(spec)
spec.loader.exec_module(probe_ghost)
probe_ghost.apply_webkit_env()
from playwright.sync_api import sync_playwright
proc = subprocess.Popen(['npm','run','dev','--','--port','4179','--strictPort'], cwd=REPO/'ds/sim', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
import urllib.request
for _ in range(60):
    try:
        urllib.request.urlopen('http://localhost:4179/', timeout=2); break
    except Exception: time.sleep(1)
try:
    with sync_playwright() as pw:
        b = pw.webkit.launch()
        page = b.new_page(viewport={'width':360,'height':780})
        page.goto('http://localhost:4179/', wait_until='networkidle')
        page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=20000)
        page.wait_for_timeout(900)
        page.get_by_role('tab', name='السوق').click()
        page.wait_for_timeout(700)
        card = page.locator('.mds-listing-card').first
        card.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        card.click()
        page.wait_for_timeout(340)
        page.screenshot(path='/tmp/wk-340.png')
        page.wait_for_timeout(600)
        page.screenshot(path='/tmp/wk-settled.png')
        b.close()
finally:
    proc.terminate()
    try:
        proc.wait(timeout=8)
    except Exception:
        proc.kill()

from PIL import Image, ImageChops
import numpy as np
a = Image.open('/tmp/wk-340.png').convert('RGB')
s = Image.open('/tmp/wk-settled.png').convert('RGB')
diff = ImageChops.difference(a, s)
bbox = diff.getbbox()
arr = np.asarray(diff)
nonzero = (arr.max(axis=2) > 12)
print('bbox of diff:', bbox)
print('pixels differing >12:', int(nonzero.sum()), '/', arr.shape[0]*arr.shape[1])
rows = np.where(nonzero.any(axis=1))[0]
print('diff rows:', (int(rows.min()), int(rows.max())) if len(rows) else None)
