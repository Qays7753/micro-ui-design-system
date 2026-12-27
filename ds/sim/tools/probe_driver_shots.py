"""probe_driver_shots.py — لقطات واجهة السائق (شاشات الخطة 1.3) على محرك
بعينه: ينتظر زوال شاشة البداية حقيقةً (تختفي عناصرها) ثم يمشي التبويبات
الأربعة وتفاصيل الحجز، ويكتب لقطة لكل شاشة + أخطاء الكونسول.

الاستعمال: uv run python ds/sim/tools/probe_driver_shots.py <engine>
"""
import os
import sys
import pathlib
import tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / 'tools' / 'ds-gates'))
from common import browser_session  # noqa: E402

SIM = 'http://localhost:4173/micro-ui-design-system/'


def main() -> None:
    engine = sys.argv[1] if len(sys.argv) > 1 else 'chromium'
    out = pathlib.Path(tempfile.gettempdir()) / f'driver-probe-{engine}'
    out.mkdir(parents=True, exist_ok=True)
    errors: list[str] = []
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 390, 'height': 844})
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(SIM)
        page.wait_for_selector('[data-sim-role-screen]', timeout=20000)
        # شاشة البداية: انتظر اختفاءها ثم تحقق أن صفوف الأدوار ظاهرة فعلاً.
        page.wait_for_selector('[data-sim-splash]', state='detached', timeout=20000)
        page.wait_for_timeout(1200)
        page.screenshot(path=str(out / f'00-role-{engine}.png'))
        # السائق
        page.get_by_text('عمر الزعبي').click()
        page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=10000)
        page.wait_for_timeout(2500)
        info = page.evaluate(
            """() => {
              const b = document.querySelector('[data-sim-screen-body="driverOrders"]');
              const hero = document.querySelector('.mds-hero');
              const rows = document.querySelectorAll('.mds-order-row, .mds-agenda').length;
              const splash = document.querySelector('[data-sim-splash]');
              return {
                bodyLen: b ? b.innerHTML.length : -1,
                bodyText: b ? (b.textContent || '').slice(0, 200) : '',
                hero: Boolean(hero),
                rows,
                splash: splash ? 'present' : 'detached',
                ready: document.readyState,
              };
            }"""
        )
        print('D05 state:', info)
        page.screenshot(path=str(out / f'D05-طلبات-{engine}.png'))
        for tab, body in (('عملي', 'myJobs'), ('سجلّي', 'driverLog'), ('ملفي', 'driverMine')):
            page.get_by_role('tab', name=tab).click()
            page.wait_for_selector(f'[data-sim-screen-body="{body}"]', timeout=10000)
            page.wait_for_timeout(700)
            page.screenshot(path=str(out / f'{body}-{engine}.png'))
        # تفاصيل الحجز: أول صف في عملي (حجز مؤكد)
        page.get_by_role('tab', name='عملي').click()
        page.wait_for_selector('[data-sim-screen-body="myJobs"]', timeout=10000)
        page.wait_for_timeout(400)
        rows = page.locator('.mds-order-row')
        if rows.count() > 0:
            rows.first.click()
            page.wait_for_selector('[data-sim-screen-body="driverBooking"]', timeout=10000)
            page.wait_for_timeout(900)
            page.screenshot(path=str(out / f'D09-تفاصيل-{engine}.png'))
        overflow = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
        print(f'{engine}: h-overflow={overflow}px consoleErrors={len(errors)}')
        for e in errors[:5]:
            print('  console:', e[:160])
    print('saved to', out)


if __name__ == '__main__':
    main()
