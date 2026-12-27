"""
probe-171-p60-sheet.py — دليل البند 171: نموذج «بيع أو طلب» P-60
على ورقة المكتبة الحقيقية (Sheet size="full") بعد أن كان div
بلا تموضع (static y=1962) ثم استضافة fixed أدنى.

يقيس DOM (رأس الورقة وزر الرجوع وActionBar المثبت والهوامش)
ويصوّر 360×780 و320×780 وبخط 200%، على chromium وwebkit،
قبل (لا شيء — النموذج مغلق) وبعد فتح P-60 من «بيع» في الأفعال
السريعة.

الاستعمال: uv run python tools/ds-gates/probe-171-p60-sheet.py
"""
import glob
import json
import os
import subprocess
import sys
import time
from pathlib import Path


def apply_webkit_env():
    """نمط frame_probe نفسه: webkit بلايفيرايت يحتاج EGL surfaceless
    وتخطي تحقق المتطلبات في هذه البيئة."""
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

REPO = Path(__file__).resolve().parents[2]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'probe-171'
OUT.mkdir(parents=True, exist_ok=True)

PORT = 4183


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


MEASURE = """
() => {
  const panel = document.querySelector('.mds-sheet-panel');
  if (!panel) return { open: false };
  const header = panel.querySelector('.mds-sheet-contextbar, .mds-sheet-header');
  const back = panel.querySelector('.mds-sheet-back, button.mds-button--text');
  const bar = panel.querySelector('[data-ds-check="action-bar"], .mds-action-bar');
  const title = panel.querySelector('.mds-sheet-title-full, .mds-sheet-title, h2');
  const rect = panel.getBoundingClientRect();
  const barRect = bar ? bar.getBoundingClientRect() : null;
  return {
    open: true,
    panel: { top: Math.round(rect.top), left: Math.round(rect.left), width: Math.round(rect.width), height: Math.round(rect.height), bottom: Math.round(window.innerHeight - rect.bottom) },
    header: Boolean(header),
    back: Boolean(back),
    actionBar: Boolean(bar),
    title: title ? title.textContent : null,
    actionPinned: barRect ? Math.round(window.innerHeight - barRect.bottom) : null,
    backInside: back ? Math.round(back.getBoundingClientRect().top) >= 0 && Math.round(back.getBoundingClientRect().left) >= 0 : false,
    viewport: { w: window.innerWidth, h: window.innerHeight },
  };
}
"""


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
            # الدخول كمالك (زر المشروع) ثم تبويب اليوم إن لزم
            try:
                page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=4000)
            except Exception:
                pass
            try:
                tab = [t for t in page.get_by_role('tab').all() if (t.text_content() or '').strip() == 'اليوم']
                if tab:
                    tab[0].click()
                    page.wait_for_timeout(400)
            except Exception:
                pass
            # قبل: لا ورقة نموذج
            before = page.evaluate("() => Boolean(document.querySelector('.mds-sheet-panel'))")
            # افتح P-60 من «بيع» (الأفعال السريعة في الشاشة الرئيسية)
            page.get_by_text('بيع', exact=True).first.click(timeout=5000)
            page.wait_for_timeout(900)
            m = page.evaluate(MEASURE)
            shot = OUT / f'171-{engine}-{label}.png'
            page.screenshot(path=str(shot))
            result[label] = {'beforeSheetInDom': before, **m, 'shot': str(shot.relative_to(REPO))}
            page.close()
        browser.close()
    return result


def main() -> int:
    dev = start_dev()
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        out = {}
        apply_webkit_env()
        for engine in ['chromium', 'webkit']:
            try:
                out[engine] = run_engine(engine)
            except Exception as e:  # noqa: BLE001 — نسجل وناكمل المحرك الآخر
                out[engine] = {'error': str(e)[:200]}
        (OUT / 'report.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
        ok = True
        for engine, data in out.items():
            for label, m in data.items():
                if not isinstance(m, dict) or not m.get('open'):
                    print(f'FAIL {engine}/{label}: sheet not open — {m if isinstance(m, dict) else m}')
                    ok = False
                    continue
                missing = [k for k in ('header', 'back', 'actionBar') if not m.get(k)]
                if missing:
                    print(f'FAIL {engine}/{label}: missing {missing}')
                    ok = False
                else:
                    print(f'OK {engine}/{label}: title={m.get("title")!r} panelTop={m["panel"]["top"]} margins={m["panel"]["left"]} pinnedBottom={m.get("actionPinned")}')
        return 0 if ok else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
