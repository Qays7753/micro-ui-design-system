"""measure_pub_calendar.py — هل الشهر كامل ظاهر في «الطلبات» المنشورة؟

أمر المالك 2026-12-08: «خذ لقطة على 360 للنسخة المنشورة نفسها واكتب لي هل
الشهر كامل ظاهر». يقيس على أي URL (المنشورة افتراضيًا) على إطار 360×780:
عدد أسابيع MonthGrid في DOM، وأي منها داخل الإطار الظاهر عند scrollTop=0،
وموضع قمة الشبكة ومدى انكشافها — فتُعرف الإجابة بالقياس لا بالانطباع.

Usage: uv run python ds/sim/tools/measure_pub_calendar.py [url]
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / 'tools' / 'ds-gates'))
from common import browser_session  # noqa: E402

URL = sys.argv[1] if len(sys.argv) > 1 else 'https://qays7753.github.io/micro-ui-design-system/'


def main() -> None:
    with browser_session('chromium') as s:
        page = s.page()
        page.set_viewport_size({'width': 360, 'height': 780})
        page.goto(URL)
        page.wait_for_selector('[data-sim-role-screen]', timeout=20000)
        page.wait_for_selector('[data-sim-splash]', state='detached', timeout=20000)
        page.get_by_text('ورشة الياسمين للخياطة').click()
        page.wait_for_selector('[data-sim-screen-body="today"]', timeout=8000)
        page.wait_for_timeout(400)
        page.get_by_role('tab', name='الطلبات').click()
        page.wait_for_selector('.mds-month-grid', timeout=8000)
        page.wait_for_timeout(500)

        data = page.evaluate(
            """() => {
              const grid = document.querySelector('.mds-month-grid');
              const weeks = [...document.querySelectorAll('.mds-month-grid .mds-month-week')];
              const vh = window.innerHeight;
              const rect = grid.getBoundingClientRect();
              const dayNumbers = weeks.map(w => [...w.querySelectorAll('button')].map(b => b.getAttribute('data-day')).filter(Boolean));
              return {
                viewport: { w: window.innerWidth, h: vh },
                grid: { top: rect.top, bottom: rect.bottom, height: rect.height },
                weeksInDom: weeks.length,
                weekDetails: weeks.map((w, i) => {
                  const r = w.getBoundingClientRect();
                  return {
                    index: i,
                    days: dayNumbers[i],
                    fullyVisibleAtTop: r.top >= 0 && r.bottom <= vh,
                  };
                }),
                scrollY: window.scrollY,
                docHeight: document.documentElement.scrollHeight,
                periodLabel: document.querySelector('.mds-period-switcher')?.textContent?.slice(0, 80) ?? null,
              };
            }"""
        )
        print(json.dumps(data, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
