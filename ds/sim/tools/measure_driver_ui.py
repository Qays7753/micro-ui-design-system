"""measure_driver_ui.py — قياس DOM لعناصر واجهة السائق التي أثارها الفحص
البصري (VLM) على WebKit: كلمة «سائق» في الشريط (هل تُقص فوق/تحت؟)، و
caption صفوف الطلبات (هل القص ellipsis داخل الصف أم خارج الحدود؟)، وارتفاع
الشريط السفلي وتبويبه (64 صافية).

الاستعمال: uv run python ds/sim/tools/measure_driver_ui.py <engine>
"""
import pathlib
import sys
import tempfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / 'tools' / 'ds-gates'))
from common import browser_session  # noqa: E402

SIM = 'http://localhost:4173/micro-ui-design-system/'


def main() -> None:
    engine = sys.argv[1] if len(sys.argv) > 1 else 'webkit'
    with browser_session(engine) as s:
        page = s.page()
        page.set_viewport_size({'width': 390, 'height': 844})
        page.goto(SIM)
        page.wait_for_selector('[data-sim-role-screen]', timeout=20000)
        page.wait_for_selector('[data-sim-splash]', state='detached', timeout=20000)
        page.wait_for_timeout(1000)
        page.get_by_text('عمر الزعبي').click()
        page.wait_for_selector('[data-sim-screen-body="driverOrders"]', timeout=10000)
        page.wait_for_timeout(2000)
        m = page.evaluate(
            """() => {
              const out = {};
              // 1) كلمة «سائق» في الشريط: هل النص مقصوص من صندوقه؟
              const cap = [...document.querySelectorAll('span,div')].find(e => e.textContent === 'سائق' && e.closest('.mds-context-bar, [data-sim-context-bar], header, .sim-bar'));
              if (cap) {
                const r = cap.getBoundingClientRect();
                out.accountWord = {
                  box: { x: r.x, y: r.y, w: r.width, h: r.height },
                  clippedTop: r.y < 0,
                  clippedBottom: r.bottom > innerHeight,
                  overflowVisible: getComputedStyle(cap).overflow,
                  textFits: cap.scrollWidth <= cap.clientWidth && cap.scrollHeight <= cap.clientHeight,
                };
              } else { out.accountWord = 'not found'; }
              // 2) caption الصفوف: ellipsis داخل الحدود؟
              const cap1 = document.querySelector('.mds-order-row-caption-part');
              if (cap1) {
                const cs = getComputedStyle(cap1);
                out.rowCaption = { textOverflow: cs.textOverflow, overflow: cs.overflow, w: cap1.getBoundingClientRect().width };
              }
              const capLine = document.querySelector('.mds-order-row-caption');
              if (capLine) {
                const r = capLine.getBoundingClientRect();
                out.rowCaptionLine = {
                  w: r.width,
                  clippedByViewport: r.right > innerWidth || r.left < 0,
                  scrollW: capLine.scrollWidth,
                  clientW: capLine.clientWidth,
                  shrinkRatio: capLine.scrollWidth / Math.max(1, capLine.clientWidth),
                };
              }
              // 3) الشريط السفلي: ارتفاع التبويب وارتفاع الشريط
              const tab = document.querySelector('.mds-tab');
              const bar = document.querySelector('.mds-tab-bar');
              if (tab && bar) {
                out.tabBar = {
                  tabH: tab.getBoundingClientRect().height,
                  barH: bar.getBoundingClientRect().height,
                  barTop: bar.getBoundingClientRect().top,
                  viewH: innerHeight,
                };
              }
              // 4) أي عنصر خارج العرض (افقي) في كل الشاشة
              out.hOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
              return out;
            }"""
        )
        import json
        print(json.dumps(m, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
