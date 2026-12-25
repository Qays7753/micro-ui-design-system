"""
probe-173-order-page.py — لقطات صفحة الطلب P-21 قبل/بعد إصلاح
الجزء 3 عند 360 و320 وبخط 200% على chromium وwebkit: تفتح ورقة
الطلب 1210 من قائمة اليوم (طلب «فستان خطوبة» ببذرة المحاكاة)
وتصوّر الورقة كاملة.

الاستعمال: uv run python tools/ds-gates/probe-173-order-page.py [before|after]
"""
import glob
import json
import os
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'orderpage-173'
OUT.mkdir(parents=True, exist_ok=True)
PORT = 4191
WHEN = sys.argv[1] if len(sys.argv) > 1 else 'after'


def apply_webkit_env():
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


def start_dev() -> subprocess.Popen:
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=SIM,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def wait_ready():
    import urllib.request
    for _ in range(120):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


def run_engine(engine: str) -> dict:
    from playwright.sync_api import sync_playwright
    result = {}
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        for label, vw, font in [('360', 360, 1.0), ('320', 320, 1.0), ('360-200', 360, 2.0)]:
            page = browser.new_page(viewport={'width': vw, 'height': 780}, device_scale_factor=2)
            if font > 1:
                page.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            try:
                page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=4000)
                page.wait_for_timeout(600)
            except Exception:
                pass
            # صف الطلب من قائمة اليوم (فستان خطوبة — الطلب 1210)
            try:
                page.get_by_text('فستان خطوبة', exact=False).first.click(timeout=5000)
                page.wait_for_timeout(1000)
            except Exception as e:
                result[label] = {'error': str(e)[:120]}
                page.close()
                continue
            shot = OUT / f'{WHEN}-{engine}-{label}.png'
            page.screenshot(path=str(shot), full_page=True)
            # قياسات سريعة: عدد أزرار القائمة الظاهرة، والحالة والاسم متلاصقان؟
            m = page.evaluate(
                """() => {
                  const panel = document.querySelector('.mds-sheet-panel');
                  const more = panel ? panel.querySelectorAll('.sim-order-more button').length : 0;
                  const bar = panel ? panel.querySelectorAll('.mds-action-bar button').length : 0;
                  const badges = panel ? panel.querySelectorAll('.mds-status-badge').length : 0;
                  const dupPaid = panel ? [...panel.querySelectorAll('*')].filter((e) => (e.textContent||'').includes('المدفوع') && e.children.length === 0).length : 0;
                  return { more, bar, badges, dupPaid, sheetOpen: Boolean(panel) };
                }"""
            )
            result[label] = {'shot': str(shot.relative_to(REPO)), **m}
            page.close()
        browser.close()
    return result


def main() -> int:
    dev = start_dev()
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        apply_webkit_env()
        out = {}
        for engine in ['chromium', 'webkit']:
            try:
                out[engine] = run_engine(engine)
            except Exception as e:  # noqa: BLE001
                out[engine] = {'error': str(e)[:200]}
        (OUT / f'report-{WHEN}.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
        for engine, data in out.items():
            for label, m in data.items():
                print(engine, label, json.dumps(m, ensure_ascii=False)[:160])
        return 0
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
