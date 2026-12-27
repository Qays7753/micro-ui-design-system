"""
probe-j2-orderpage-metrics.py — قياس النقاط الثماني لصفحة الطلب
P-21 (الجزء 2 من جولة conf86) بـgetBoundingClientRect لا بحضور
النص وحده. يقيس على 360 و320 وبخط 200%، للحالات الخمس
(مجدول، متأخر، مُسلّم-بانتظار، مكتمل، ملغى)، على chromium
وwebkit، ويلتقط لقطات قبل/بعد إلى logs/orderpage-173/.

الاستعمال: uv run python tools/ds-gates/probe-j2-orderpage-metrics.py before|after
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
PORT = 4193
WHEN = sys.argv[1] if len(sys.argv) > 1 else 'after'

# الحالات الخمس: بذرة المحاكاة معروفة — 1210 مجدول (تاريخ مستقبل)،
# 1203 مجدول، و1190 مجدول بلا سعر (بيانات ناقصة). المتأخر والمُسلّم
# والملغى والمكتمل نبنيها في الصفحة نفسها بأفعال الreducer من
# خلال واجهة الاختبار (expose في window.__simDispatch عبر dev؟)
# — أبسط: نستعمل طلبات البذرة بمفاتيحها الحقيقية:
#   متأخر: 1192 «فستان خطوبة» (dueDate 27/11 = اليوم؟) — نتحقق من
#   البذرة مباشرة عند التشغيل ونطابق الحالة من DOM.
# النص الرئيسي لكل طلب (المعرف داخل caption مدمج مع نص آخر —
# الضغط على المحتوى يفتح الورقة).
SEED_TEXTS = {
    '1210': 'جلسة قياس',
    '1195': 'فستان خطوبة مقاس 38',
    '1172': 'عباءة مطرزة',
    '1207': 'ستائر محل',
    '1180': 'طقم عرس كامل',
}

# يوم الاستحقاق في خلية التقويم (رقم اليوم وحده)
DUE_DAYS = {'1180': '14', '1207': '27'}

SEED_CASES = {
    'scheduled': '1210',
    'overdue': '1195',
    'deliveredUnpaid': '1172',
    'cancelled': '1207',
    'completed': '1180',
}

METRICS_JS = """() => {
  const panel = document.querySelector('.mds-sheet-panel') || document.body;
  const rect = (el) => { const r = el.getBoundingClientRect(); return { l: +r.left.toFixed(1), r: +r.right.toFixed(1), t: +r.top.toFixed(1), b: +r.bottom.toFixed(1), w: +r.width.toFixed(1) }; };
  const sections = [...panel.querySelectorAll('.mds-section')].map((s) => ({
    title: (s.querySelector('.mds-section-title, h2, h3')?.textContent || '').trim().slice(0, 24),
    rect: rect(s),
  }));
  const rows = [...panel.querySelectorAll('.mds-object-row')].map((r) => ({ text: (r.textContent || '').trim().slice(0, 26), rect: rect(r) }));
  const progress = panel.querySelector('[data-ds-check="payment-progress"]');
  const trackerBtns = [...panel.querySelectorAll('button')].filter((b) => (b.textContent || '').includes('متتبّع')).map((b) => ({ text: (b.textContent || '').trim().slice(0, 30), rect: rect(b) }));
  const menuBtn = [...panel.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'إجراءات');
  const actionBar = panel.querySelector('.mds-action-bar');
  const closeBtn = panel.querySelector('button[aria-label="أغلق"]');
  // المسافات بين الأقسام: gap = next.top - prev.bottom
  const gaps = [];
  for (let i = 1; i < sections.length; i++) gaps.push({ from: sections[i-1].title, to: sections[i].title, gap: +(sections[i].rect.t - sections[i-1].rect.b).toFixed(1) });
  // تطابق الحواف: يسار العنوان الأول مقابل يسار أول صف
  const firstSection = sections[0];
  const firstRow = rows[0];
  const edgeTitle = firstSection ? +firstSection.rect.l.toFixed(1) : null;
  const edgeRow = firstRow ? +firstRow.rect.l.toFixed(1) : null;
  // النقطة 2: حافة السطح (لا حافة النص داخله) — أول Surface
  const firstSurface = panel.querySelector('.mds-section .mds-surface');
  const edgeSurface = firstSurface ? +firstSurface.getBoundingClientRect().left.toFixed(1) : null;
  const edgeSurfaceEnd = firstSurface ? +firstSurface.getBoundingClientRect().right.toFixed(1) : null;
  const edgeTitleEnd = firstSection ? +firstSection.rect.r.toFixed(1) : null;
  // هامش PaymentProgress مقابل هامش أول صف
  const progEdge = progress ? +progress.getBoundingClientRect().left.toFixed(1) : null;
  // أزرار متلاصقة: أي زرين متتاليين في القائمة (ورقة إجراءات) بمسافة أفقية < 4
  const sheetBtns = [...panel.querySelectorAll('.mds-sheet .mds-sheet-panel button')];
  const tightPairs = [];
  const allBtns = [...panel.querySelectorAll('button')];
  for (let i = 1; i < allBtns.length; i++) {
    const a = allBtns[i-1].getBoundingClientRect(), b = allBtns[i].getBoundingClientRect();
    if (Math.abs(a.top - b.top) < 2 && b.left - a.right > -2 && b.left - a.right < 4 && a.width > 10) {
      tightPairs.push([(allBtns[i-1].textContent || '').trim().slice(0, 14), (allBtns[i].textContent || '').trim().slice(0, 14)]);
    }
  }
  // تكرار نص زر بين الصفحة والقائمة المفتوحة لاحقًا يقاس في الاختبار.
  return {
    sections: sections.map((s) => ({ t: s.title, l: s.rect.l, t0: s.rect.t })),
    rows: rows.slice(0, 14).map((r) => ({ t: r.text, l: r.rect.l })),
    gaps,
    edgeTitle, edgeRow, edgeSurface, edgeSurfaceEnd, edgeTitleEnd, progEdge,
    trackerCount: trackerBtns.length,
    trackerInMenu: 0,
    menuBtnTop: menuBtn ? +menuBtn.getBoundingClientRect().top.toFixed(1) : null,
    closeTop: closeBtn ? +closeBtn.getBoundingClientRect().top.toFixed(1) : null,
    actionBarBottom: actionBar ? +actionBar.getBoundingClientRect().bottom.toFixed(1) : null,
    tightPairs,
    customerRowInBody: rows.some((r) => r.text.startsWith('سلمى الحوراني') || (r.text.includes('العميل') && r.text.length < 30)),
    priceSection: sections.some((s) => s.title === 'السعر النهائي'),
    profitSection: sections.some((s) => s.title === 'الربح المتوقع'),
  };
}"""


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
        cwd=SIM, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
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


def open_order(page, order_id: str):
    """فتح ورقة الطلب: من صف اليوم إن وُجد، وإلا من تبويب
    «الطلبات» بعرض القائمة (الحالات غير اليومية)."""
    page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
    try:
        page.get_by_text('ورشة الياسمين للخياطة', exact=True).click(timeout=4000)
        page.wait_for_timeout(700)
    except Exception:
        pass
    txt = SEED_TEXTS.get(order_id, f'طلب {order_id}')
    try:
        page.get_by_text(txt, exact=False).first.click(timeout=3500)
        page.wait_for_timeout(1100)
        if page.locator('.mds-sheet-panel').count() > 0:
            return True
    except Exception:
        pass
    # الملغى: لا تعرضه أي قائمة في المحاكاة (قسم اليوم scheduled
    # فقط والتقويم يستثنيه) — يُقاس في كواسر jsdom
    # (OrderPageVisual/OrderPage.test: الشارة «ملغى» بلا أزرار
    # مالية). مسار فتحه من الواجهة عمل الوكيل الرابع (التقويم).
    if order_id == '1207':
        print(f'SKIP-cancelled {order_id}: لا مخرج من الواجهة — يقيسه كاسر jsdom')
        return False

    # من تبويب «الطلبات»: التقويم افتراضيًا — خلية يوم الاستحقاق
    # ثم الصف (القسم §4.3: طلبات اليوم المحدد تحت الشبكة).
    try:
        page.get_by_role('tab', name='الطلبات').click(timeout=4000)
        page.wait_for_timeout(900)
        day = DUE_DAYS.get(order_id)
        if day:
            cell = page.locator('.mds-month-grid button').filter(has_text=day).first
            cell.click(timeout=3000)
            page.wait_for_timeout(800)
        page.get_by_text(txt, exact=False).first.click(timeout=5000)
        page.wait_for_timeout(1100)
        return page.locator('.mds-sheet-panel').count() > 0
    except Exception as e:
        print(f'OPEN-FAIL {order_id}:', str(e).splitlines()[0][:100])
        return False


def run_engine(engine: str) -> dict:
    from playwright.sync_api import sync_playwright
    out = {}
    with sync_playwright() as pw:
        browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
        for label, vw, font in [('360', 360, 1.0), ('320', 320, 1.0), ('360-200', 360, 2.0)]:
            page = browser.new_page(viewport={'width': vw, 'height': 780}, device_scale_factor=2)
            if font > 1:
                page.add_init_script("try { document.documentElement.style.fontSize = '200%'; } catch (e) {}")
            res = {}
            for case, oid in SEED_CASES.items():
                if not open_order(page, oid):
                    res[case] = {'openError': True}
                    continue
                m = page.evaluate(METRICS_JS)
                shot = OUT / f'{WHEN}-{engine}-{label}-{case}.png'
                page.screenshot(path=str(shot), full_page=True)
                m['shot'] = str(shot.relative_to(REPO))
                res[case] = m
                # إغلاق الورقة قبل الحالة التالية
                try:
                    page.keyboard.press('Escape')
                    page.wait_for_timeout(400)
                    scrim = page.locator('.mds-sheet-scrim').first
                    if scrim.count() > 0:
                        scrim.click(timeout=1200)
                        page.wait_for_timeout(500)
                except Exception:
                    pass
            out[label] = res
            page.close()
        browser.close()
    return out


def main() -> int:
    dev = start_dev()
    try:
        if not wait_ready():
            print('dev server did not come up')
            return 1
        apply_webkit_env()
        report = {}
        for engine in ['chromium', 'webkit']:
            try:
                report[engine] = run_engine(engine)
            except Exception as e:  # noqa: BLE001
                report[engine] = {'error': str(e)[:200]}
        (OUT / f'metrics-{WHEN}.json').write_text(
            json.dumps(report, ensure_ascii=False, indent=1), encoding='utf-8')
        # ملخص مركزي
        for engine, sizes in report.items():
            if 'error' in sizes:
                print(engine, 'ERROR', sizes['error'][:80]); continue
            for label, cases in sizes.items():
                for case, m in cases.items():
                    if 'openError' in m:
                        print(f'{engine} {label} {case}: OPEN-ERROR'); continue
                    gaps = [g['gap'] for g in m.get('gaps', [])]
                    tight = len(m.get('tightPairs', []))
                    print(f"{engine} {label} {case}: sections={len(m.get('sections', []))} "
                          f"gaps={gaps[:4]} edgeTitle={m.get('edgeTitle')} edgeRow={m.get('edgeRow')} "
                          f"edgeSurf={m.get('edgeSurface')}..{m.get('edgeSurfaceEnd')} titleEnd={m.get('edgeTitleEnd')} progEdge={m.get('progEdge')} tracker={m.get('trackerCount')} "
                          f"menuTop={m.get('menuBtnTop')} closeTop={m.get('closeTop')} tight={tight} "
                          f"custRow={m.get('customerRowInBody')} priceSec={m.get('priceSection')} profitSec={m.get('profitSection')}")
        return 0
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=5)
        except Exception:
            dev.kill()


if __name__ == '__main__':
    sys.exit(main())
