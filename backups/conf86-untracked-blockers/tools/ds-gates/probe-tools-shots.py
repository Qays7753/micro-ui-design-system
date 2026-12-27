"""
probe-tools-shots.py — الجزء 3-3 من أمر الوكيل الرابع: لقطات في متصفح
لكل أداة من الأدوات الخمس وشاشة «أدواتي» عند 360 و320 وبخط 200%،
بالدخول من المداخل الحقيقية (زر البطاقة وصفوف الشاشة)، مع قياس:
التمرير الأفقي (ممنوع)، وزر ActionBar الأساسي ظاهر داخل الإطار،
وحواف الشاشة. chromium، والخارج logs/probe-tools/.

الاستعمال: uv run python tools/ds-gates/probe-tools-shots.py
"""
import glob
import json
import os
import subprocess
import sys
import time
from pathlib import Path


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


REPO = Path(__file__).resolve().parents[2]
SIM = REPO / 'ds' / 'sim'
OUT = REPO / 'logs' / 'probe-tools'
OUT.mkdir(parents=True, exist_ok=True)

PORT = 4193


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
  const bar = document.querySelector('.mds-action-bar');
  const barRect = bar ? bar.getBoundingClientRect() : null;
  const vw = window.innerWidth, vh = window.innerHeight;
  // عناصر تتجاوز عرض الإطار (قص أفقي) — بلا محتوى الصفحة الأوسع.
  const wide = [...document.querySelectorAll('.sim-screen *')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 4)
    .map((el) => el.className && el.className.baseVal !== undefined ? 'svg' : String(el.className).split(' ')[0]);
  return {
    viewport: { w: vw, h: vh },
    scrollWidth: document.documentElement.scrollWidth,
    horizontalScroll: document.documentElement.scrollWidth > vw + 1,
    actionBar: bar ? { visible: barRect.top < vh && barRect.bottom > 0 && barRect.left >= 0 && barRect.right <= vw + 1, bottomGap: Math.round(vh - barRect.bottom) } : null,
    wideElements: wide,
  };
}
"""


def fill(page, label, value):
    page.get_by_label(label, exact=True).fill(value)
    page.wait_for_timeout(350)


def run_engine(engine: str) -> dict:
    from playwright.sync_api import sync_playwright
    result = {}
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        for label, vw, font in [('360', 360, 1.0), ('320', 320, 1.0), ('360-200', 360, 2.0)]:
            page = browser.new_page(viewport={'width': vw, 'height': 780}, device_scale_factor=1)
            if font > 1:
                page.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")
            page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
            page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=8000)
            page.wait_for_timeout(700)

            def shot(name):
                page.wait_for_timeout(500)
                page.screenshot(path=str(OUT / f'{name}-{engine}-{label}.png'))
                return page.evaluate(MEASURE)

            # المدخل الحقيقي: زر «أدواتي» في بطاقة «مبيعات اليوم».
            page.locator('[data-section-kind="now"] button', has_text='أدواتي').first.click(timeout=6000)
            page.wait_for_timeout(700)
            result[f'tools-{label}'] = {'shot': f'tools-{engine}-{label}.png', **shot('tools')}

            # الأداة 1 «التكلفة والسعر»: أقصر طريق — 7 و10 فالربح حي.
            page.locator('[data-sim-tools-list] .mds-object-row', has_text='التكلفة والسعر').click()
            page.wait_for_timeout(700)
            fill(page, 'تكلفة الوحدة', '7')
            fill(page, 'سعر بيع الوحدة', '10')
            result[f'pricing-{label}'] = {'shot': f'pricing-{engine}-{label}.png', **shot('pricing')}

            def back():
                page.locator('button[aria-label^="رجوع"]').first.click()
                page.wait_for_timeout(500)
                # الأداة 1 بحقول مكتوبة تسأل «تتجاهل التغييرات؟» (5.8) —
                # «تجاهل» هو الخروج المقصود في الجولة.
                try:
                    page.get_by_role('button', name='تجاهل', exact=True).click(timeout=2500)
                except Exception:
                    pass
                page.wait_for_timeout(700)

            # الأداة 3 «كم أحتاج أن أبيع؟».
            back()
            page.locator('[data-sim-tools-list] .mds-object-row', has_text='كم أحتاج أن أبيع؟').click()
            page.wait_for_timeout(500)
            fill(page, 'سعر بيع الوحدة', '10')
            fill(page, 'تكلفة الوحدة', '6')
            fill(page, 'مصاريف الشهر الثابتة', '200')
            fill(page, 'ربح إضافي تريده', '100')
            page.get_by_role('button', name='احسب').click()
            result[f'quantity-{label}'] = {'shot': f'quantity-{engine}-{label}.png', **shot('quantity')}

            # الأداة 2 «قيمة ساعة عملك».
            back()
            page.locator('[data-sim-tools-list] .mds-object-row', has_text='قيمة ساعة عملك').click()
            page.wait_for_timeout(500)
            fill(page, 'كم تريد مقابل عملك في الشهر؟', '300')
            fill(page, 'أيام العمل في الشهر', '20')
            fill(page, 'الساعات المنتجة في اليوم', '5')
            page.get_by_role('button', name='احسب').click()
            result[f'hour-{label}'] = {'shot': f'hour-{engine}-{label}.png', **shot('hour')}

            # الأداة 4 «نصيب المشروع من فاتورة».
            back()
            page.locator('[data-sim-tools-list] .mds-object-row', has_text='نصيب المشروع من فاتورة').click()
            page.wait_for_timeout(500)
            fill(page, 'قيمة الفاتورة', '80')
            page.get_by_text('أعرف النسبة', exact=True).click()
            page.wait_for_timeout(300)
            fill(page, 'نسبة المشروع (%)', '25')
            page.get_by_role('button', name='احسب').click()
            result[f'share-{label}'] = {'shot': f'share-{engine}-{label}.png', **shot('share')}

            # الأداة 5 «راجع فكرتك».
            back()
            page.locator('[data-sim-tools-list] .mds-object-row', has_text='راجع فكرتك').click()
            page.wait_for_timeout(500)
            fill(page, 'ماذا ستبيع أو تقدم؟', 'صناديق هدايا جاهزة')
            fill(page, 'من سيشتري؟', 'أصدقاء المدرسة')
            fill(page, 'كم تتوقع تكلفة الوحدة وسعرها؟', 'التكلفة 7 والسعر 10')
            page.get_by_role('button', name='راجع الإجابات').click()
            result[f'idea-{label}'] = {'shot': f'idea-{engine}-{label}.png', **shot('idea')}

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
        for engine in ['chromium']:
            try:
                out[engine] = run_engine(engine)
            except Exception as e:  # noqa: BLE001
                out[engine] = {'error': str(e)[:300]}
        (OUT / 'report.json').write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding='utf-8')
        ok = True
        for engine, data in out.items():
            for key, m in data.items():
                if not isinstance(m, dict):
                    print(f'FAIL {engine}/{key}: {m}')
                    ok = False
                    continue
                problems = []
                if m.get('horizontalScroll'):
                    problems.append('تمرير أفقي')
                if not m.get('actionBar') or not m['actionBar'].get('visible'):
                    # شاشة «أدواتي» بلا ActionBar — الاستثناء الوحيد.
                    if key.split('-')[0] != 'tools':
                        problems.append('الزر الأساسي خارج الإطار')
                if m.get('wideElements'):
                    problems.append(f"عناصر خارج الإطار: {m['wideElements']}")
                print(('FAIL ' if problems else 'OK ') + f'{engine}/{key}: ' + ('؛ '.join(problems) if problems else f"زر={bool(m.get('actionBar') and m['actionBar'].get('visible'))}"))
                if problems:
                    ok = False
        return 0 if ok else 2
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
