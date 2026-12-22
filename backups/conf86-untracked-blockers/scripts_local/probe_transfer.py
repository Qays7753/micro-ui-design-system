"""
probe_transfer.py — لقطات قبل/بعد لوحدات النقل (الوكيل الخامس): أوراق السوق
(الموقع بثلاثة أوضاع، ⋮، هل وصلت، اختيار القسم والوحدة)، والمحرر (شريطه
وأزراره)، وأسعار السائق وورقته وتوسته، وإعدادات الحساب — على chromium عند
360 و320 وبخط 200%، من المداخل الحقيقية، مع قياس: تمرير أفقي (ممنوع)
وعناصر خارج الإطار.

الاستعمال: uv run python scripts_local/probe_transfer.py --phase before|after
الخارج: logs/probe-transfer/<phase>/ + report-<phase>.json
"""
import argparse
import glob
import json
import os
import subprocess
import sys
import time
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SIM = REPO / 'ds' / 'sim'
OUTROOT = REPO / 'logs' / 'probe-transfer'
PORT = 4195


def apply_webkit_env():
    installs = sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/webkit-*')))
    if not installs:
        return False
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
    for _ in range(150):
        try:
            urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
            return True
        except Exception:
            time.sleep(1)
    return False


MEASURE = """
() => {
  const vw = window.innerWidth, vh = window.innerHeight;
  const scope = document.querySelector('.mds-sheet') || document.querySelector('.sim-screen') || document.body;
  const wide = [...scope.querySelectorAll('*')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 4)
    .map((el) => (el.className && el.className.baseVal !== undefined ? 'svg' : String(el.className).split(' ')[0]));
  return {
    viewport: { w: vw, h: vh },
    scrollWidth: document.documentElement.scrollWidth,
    horizontalScroll: document.documentElement.scrollWidth > vw + 1,
    wideElements: wide,
  };
}
"""


def dismiss_sheet(page):
    """إغلاق الورقة الحالية بجرّها للأسفل (سحب vaul). Escape لا يجيب في
    بناء التطوير: StrictMode يمسح رمز الورقة من سجل الأوراق الحية ولا
    يعيده (بند DIAGNOSIS موثق) — فالجرّ هو المخرج الحقيقي الوحيد."""
    try:
        for _ in range(2):
            if page.locator('.mds-sheet-panel').count() == 0:
                return
            panel = page.locator('.mds-sheet-panel').first
            box = panel.bounding_box()
            if not box:
                return
            cx = box['x'] + box['width'] / 2
            page.mouse.move(cx, box['y'] + 26)
            page.mouse.down()
            page.mouse.move(cx, box['y'] + 430, steps=10)
            page.mouse.up()
            page.wait_for_timeout(650)
    except Exception:
        pass


def enter_role(page, role_text):
    """جلسة نظيفة: المحاكاة تحفظ حالتها في localStorage فنمسحها أولاً."""
    page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
    try:
        page.evaluate('localStorage.clear()')
        page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
    except Exception:
        pass
    page.get_by_text(role_text, exact=True).click(timeout=12000)
    page.wait_for_timeout(900)


def run_supplier(page, shot, log):
    """مسار المورد: أوراق الموقع والمزيد والوصول والمحرر."""
    enter_role(page, 'مخبز الأصيل للجملة')

    # ── ورقة الموقع (filter) من M-03: قسم «التغليف والتعبئة» ثم خلية «الموقع».
    page.get_by_role('button', name='التغليف', exact=True).first.click(timeout=8000)
    page.wait_for_timeout(800)
    page.get_by_role('button', name='الموقع').first.click(timeout=8000)
    page.wait_for_timeout(800)
    log(shot('location-filter'))
    # الصفحة الثانية: مدينة عمان.
    page.locator('.sim-sheet-rows button, .mds-sheet .mds-object-row', has_text='عمان').first.click()
    page.wait_for_timeout(500)
    log(shot('location-filter-city'))
    # نتائج البحث.
    dismiss_sheet(page)
    page.get_by_role('button', name='الموقع').first.click(timeout=8000)
    page.wait_for_timeout(600)
    page.get_by_label('ابحث عن مدينة أو منطقة').fill('خلد')
    page.wait_for_timeout(500)
    log(shot('location-search'))
    dismiss_sheet(page)
    # رجوع إلى M-01 ثم فتح إعلان المورد نفسه.
    page.get_by_role('button', name='رجوع').first.click(timeout=8000)
    page.wait_for_timeout(700)

    page.get_by_text('طحين فاخر مخصص للمخابز — كيس 50 كغ').first.click(timeout=8000)
    page.wait_for_timeout(900)

    # ── ورقة ⋮ (شارك/أوقف/احذف/بلّغ).
    page.get_by_role('button', name='المزيد').click(timeout=8000)
    page.wait_for_timeout(700)
    log(shot('more'))
    dismiss_sheet(page)

    # ── المحرر من زر «عدّل» في شريط المورد.
    page.get_by_role('button', name='عدّل', exact=True).last.click(timeout=8000)
    page.wait_for_timeout(900)
    log(shot('editor-step1'))

    # ورقة اختيار القسم + صفحتها الثانية.
    page.get_by_label('القسم').first.click(timeout=8000)
    page.wait_for_timeout(700)
    log(shot('categorypicker'))
    page.locator('.mds-sheet .mds-object-row', has_text='المواد الغذائية والمشروبات').first.click(timeout=8000)
    page.wait_for_timeout(500)
    log(shot('categorypicker-sub'))
    # اختر فرعاً (لا «كل القسم»: مسح الفرع يفشل تحقق الخطوة 1).
    page.locator('.mds-sheet .mds-object-row', has_text='مواد أساسية').first.click(timeout=8000)
    page.wait_for_timeout(500)

    # الخطوة 2: خيارات الإعلان (زر «عدّل» الخام) + ورقة الوحدة.
    page.get_by_role('button', name='التالي').first.click(timeout=8000)
    page.wait_for_timeout(700)
    try:
        page.get_by_text('للمنتج أحجام أو أنواع بأسعار مختلفة؟').first.click(timeout=5000)
        page.wait_for_timeout(500)
    except Exception:
        pass
    log(shot('editor-step2'))
    page.get_by_label('وحدة البيع').first.click(timeout=8000)
    page.wait_for_timeout(600)
    log(shot('unitpicker'))
    dismiss_sheet(page)

    # الخطوة 3: الملخص أولاً (edit) — «عدّل» يكشف الحقول، ثم ورقتا الموقع ويوصّل إلى.
    page.get_by_role('button', name='التالي').first.click(timeout=8000)
    page.wait_for_timeout(700)
    try:
        page.get_by_role('button', name='عدّل', exact=True).first.click(timeout=4000)
        page.wait_for_timeout(500)
    except Exception:
        pass
    page.get_by_label('الموقع').first.click(timeout=8000)
    page.wait_for_timeout(600)
    page.locator('.mds-sheet .mds-object-row, .sim-sheet-rows button', has_text='عمان').first.click(timeout=8000)
    page.wait_for_timeout(500)
    log(shot('location-picker-area'))
    dismiss_sheet(page)
    # ملاحظة: صفحة مدينة وضع cities فرع ميت في البناء الحالي (M-08: بلا
    # مناطق في cities) فلا لقطة لها — موثق في TRANSFER-CLEANUP.


def run_driver(page, shot, log):
    """مسار السائق: أسعاري + ورقة أضف سعراً + توست الحذف."""
    enter_role(page, 'عمر الزعبي')
    tab = page.get_by_role('tab', name='ملفي')
    tab.click(timeout=8000)
    page.wait_for_timeout(600)
    page.get_by_role('button', name='أسعاري').first.click(timeout=8000)
    page.wait_for_timeout(800)
    log(shot('driver-prices'))
    page.get_by_role('button', name='أضف سعراً').first.click(timeout=8000)
    page.wait_for_timeout(600)
    log(shot('driver-addprice'))
    dismiss_sheet(page)
    page.get_by_role('button', name='احذف سعر').first.click(timeout=8000)
    page.wait_for_timeout(700)
    log(shot('driver-toast'))


def run_owner(page, shot, log):
    """مسار المالك: السوق ← تواصل ← «هل وصلت للمورد؟»، ثم لوحة الحساب ←
    إعدادات الحساب (إعلان غير مالكه يعرض شريط التواصل، وإعلانه يعرض
    شريط المورد — فالوصول يُحرّك من إعلان خطيب)."""
    enter_role(page, 'ورشة الياسمين للخياطة')
    page.get_by_role('tab', name='السوق').click(timeout=8000)
    page.wait_for_timeout(900)
    page.get_by_text('شرنك تغليف شفاف 50 سم — رول 500 م').first.click(timeout=8000)
    page.wait_for_timeout(900)

    # ── «هل وصلت للمورد؟»: تواصل (بعد النصيحة) ثم 31 ثانية ثم عودة الظهور.
    print('  [owner] اتصل #1 count:', page.get_by_role('button', name='اتصل').count(), flush=True)
    page.get_by_role('button', name='اتصل').first.click(timeout=8000)
    page.wait_for_timeout(600)
    try:
        page.get_by_role('button', name='فهمت، تابع').click(timeout=3000)
        page.wait_for_timeout(400)
    except Exception:
        pass
    # بعد النصيحة يتحول «اتصل» إلى رابط tel: (الكشف) — لا زراً — فالضغطة الثانية بالنص.
    page.get_by_text('اتصل', exact=True).first.click(timeout=8000)
    page.wait_for_timeout(600)
    page.wait_for_timeout(31_000)
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    page.wait_for_timeout(700)
    try:
        page.get_by_role('button', name='لا', exact=True).click(timeout=6000)
        page.wait_for_timeout(500)
        log(shot('reached'))
    except Exception as e:
        log({'reached': {'error': str(e)[:200]}})
    dismiss_sheet(page)

    # ── لوحة الحساب ← إعدادات الحساب: رجوع إلى M-01 أولاً (لا شريط في التفاصيل).
    try:
        page.get_by_role('button', name='رجوع').first.click(timeout=6000)
        page.wait_for_timeout(700)
    except Exception:
        pass
    try:
        page.get_by_role('tab', name='مشروعي الآن').click(timeout=4000)
    except Exception:
        page.get_by_role('tab', name='اليوم').click(timeout=6000)
    page.wait_for_timeout(800)
    page.get_by_role('button', name='القائمة').first.click(timeout=8000)
    page.wait_for_timeout(700)
    page.get_by_role('button', name='إعدادات الحساب').first.click(timeout=8000)
    page.wait_for_timeout(800)
    log(shot('account-settings'))


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('--phase', choices=['before', 'after'], required=True)
    ap.add_argument('--flow', choices=['supplier', 'driver', 'owner'], default=None)
    ap.add_argument('--label', default=None, help='حالة عرض واحدة: 360 أو 320 أو 360-200')
    args = ap.parse_args()
    out = OUTROOT / args.phase
    out.mkdir(parents=True, exist_ok=True)

    dev = start_dev()
    results = {}
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            cases = [('360', 360, 1.0), ('320', 320, 1.0), ('360-200', 360, 2.0)]
            if args.label:
                cases = [c for c in cases if c[0] == args.label]
            for label, vw, font in cases:
                page = browser.new_page(viewport={'width': vw, 'height': 780}, device_scale_factor=1)
                if font > 1:
                    page.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")

                def shot(name, _page=page, _label=label, _out=out):
                    _page.wait_for_timeout(500)
                    path = _out / f'{name}-{_label}.png'
                    _page.screenshot(path=str(path))
                    m = _page.evaluate(MEASURE)
                    results[f'{name}-{_label}'] = {'shot': path.name, **m}
                    return results[f'{name}-{_label}']

                def log(entry, _label=label, _results=results):
                    for k, v in entry.items():
                        _results[f'{k}-{_label}'] = v

                flows_all = (run_supplier, run_driver, run_owner)
                flows = [f for f in flows_all if args.flow is None or f.__name__ == f'run_{args.flow}']
                for flow in flows:
                    # عزل كامل: صفحة جديدة لكل دور (الحالة والسجلات لا تتسرب).
                    fpage = browser.new_page(viewport={'width': vw, 'height': 780}, device_scale_factor=1)
                    if font > 1:
                        fpage.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")

                    def fshot(name, _page=fpage, _label=label, _out=out):
                        return shot(name, _page=fpage)

                    try:
                        flow(fpage, fshot, log)
                    except Exception as e:  # noqa: BLE001
                        log({f'error-{flow.__name__}': {'error': str(e)[:300]}})
                        try:
                            fpage.screenshot(path=str(out / f'error-{flow.__name__}-{label}.png'))
                        except Exception:
                            pass
                    finally:
                        fpage.close()
                page.close()
            browser.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()

    (OUTROOT / f'report-{args.phase}.json').write_text(
        json.dumps(results, ensure_ascii=False, indent=2), encoding='utf-8')
    ok = all(not v.get('horizontalScroll') for k, v in results.items() if isinstance(v, dict) and 'horizontalScroll' in v)
    print(f"PHASE {args.phase}: {len(results)} entries; horizontalScroll anywhere: {not ok}")
    return 0 if ok else 2


if __name__ == '__main__':
    raise SystemExit(main())
