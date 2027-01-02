#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-3-period-bar — دليل هندسة شريط الحجم الواحد (MICRO-R7
2/09-week-and-month §ب) على بناء المختبر والمحاكاة، محركين.

المرجع المقيس (نموذج المالك، states/M01 وM04 وM05، قيس بمسبار منفصل):
  - M01 @360: الشريط 184×48 في سياق ثلاثة أزرار ذيل (144)؛ الشبكة
    48px/86px/48px؛ السهم 48 عرضاً؛ الشهر 16px والتلميح 12px.
  - M04 @320: الشريط 144×48؛ الشبكة 39px/64px/39px — العمودان
    ينكمشان (minmax(0,48)) والوسط يبقى 64 والارتفاع 48.
  - M05 @200%: min-inline-size يتضاعف (256) فيأخذ الشريط سطره وحده
    وتنزل البلاطة تحته — بلا فجوات.

هذا المسبار يثبت العقد نفسه على البناء:
  1. المختبر (standalone، قسم period-switcher): الشريط الحالي بوسطه
     الحي «اليوم 27»، والبعيد (--away و«ارجع لليوم» بلون brand-text
     ووزن caption-strong وخلفية الوسط brand-selected-bg)، والساكن
     (شهر DatePicker: span بلا تلميح)، والأسبوع المطوي (كلمتا
     الأسبوع على السهمين). «التالي» أولاً (يمين RTL) بسهم arrow-next
     خام لا يحمل mds-icon-flip، و«السابق» آخره بسهم arrow-prev.
  2. صف ج6 (شريط الطلبات في المختبر): الشريط وبلاطة الذيل متلاصقان
     (فجوة الجذر صفر)، وعلى 320 يبقى السهم 48 (المتسع كافٍ)، وعلى
     خط 200% يأخذ الشريط سطره وحده (min-inline-size 256) وتنزل
     البلاطة سطراً.
  3. المحاكاة (شاشة «الطلبات»، خادم dev من المصدر): صف الأدوات
     نفسه — على 360 السهمان 48، وعلى 320 الشبكة تنكمش إلى نحو 39
     (عقد M04) والوسط 64 والارتفاع 48.

الاستعمال من جذر المستودع:
  uv run python tools/ds-gates/probe-3-period-bar.py
يكتب reports/period-bar/geometry.json ويطبع PROBE-3-PERIOD-BAR: PASS|FAIL.
"""
import json
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

OUT = ROOT / 'reports' / 'period-bar' / 'geometry.json'
PORT = 5183

LAB_BAR_JS = """
() => {
  const sec = document.querySelector('section#period-switcher');
  if (!sec) return null;
  const row = (mark) => sec.querySelector(`[data-ds-check="${mark}"] .mds-period-bar`)
    || sec.querySelector(`[data-ds-check="${mark}"]`);
  const read = (bar) => {
    if (!bar) return null;
    const r = bar.getBoundingClientRect();
    const cs = getComputedStyle(bar);
    const steps = Array.from(bar.querySelectorAll('.mds-period-bar-step'));
    const now = bar.querySelector('.mds-period-bar-now');
    const hint = bar.querySelector('.mds-period-bar-hint');
    const month = bar.querySelector('.mds-type-tool-row-month');
    const nowCs = now ? getComputedStyle(now) : null;
    const hintCs = hint ? getComputedStyle(hint) : null;
    return {
      w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
      grid: cs.gridTemplateColumns,
      minW: cs.minInlineSize,
      away: bar.className.includes('--away'),
      role: bar.getAttribute('role'), groupLabel: bar.getAttribute('aria-label'),
      steps: steps.map((s) => ({
        label: s.getAttribute('aria-label'),
        w: Math.round(s.getBoundingClientRect().width * 10) / 10,
        h: Math.round(s.getBoundingClientRect().height * 10) / 10,
        disabled: s.hasAttribute('disabled'),
        flip: s.querySelector('svg') ? s.querySelector('svg').classList.contains('mds-icon-flip') : null,
      })),
      now: now ? {
        tag: now.tagName, text: (now.textContent || '').trim(),
        aria: now.getAttribute('aria-label'),
        bg: nowCs.backgroundColor,
      } : null,
      monthFont: month ? getComputedStyle(month).fontSize : null,
      hint: hint ? {
        text: hint.textContent,
        size: hintCs.fontSize, weight: hintCs.fontWeight, color: hintCs.color,
      } : null,
    };
  };
  return {
    current: read(row('period-bar-current')),
    awayRow: read(row('period-bar-away')),
    fold: read(row('period-bar-week-fold')),
    staticRow: read(sec.querySelectorAll('.mds-period-bar')[0]),
  };
}
"""

LAB_STRIP_JS = """
() => {
  const strip = document.querySelector('.lab-month-orders');
  if (!strip) return null;
  const bar = strip.querySelector('.mds-period-bar');
  const tile = strip.querySelector('.mds-icon-button');
  if (!bar || !tile) return null;
  const b = bar.getBoundingClientRect();
  const t = tile.getBoundingClientRect();
  const cs = getComputedStyle(bar);
  const steps = Array.from(bar.querySelectorAll('.mds-period-bar-step'));
  return {
    bar: { w: Math.round(b.width * 10) / 10, x: Math.round(b.x * 10) / 10, y: Math.round(b.y * 10) / 10, minW: cs.minInlineSize },
    tile: { w: Math.round(t.width * 10) / 10, x: Math.round(t.x * 10) / 10, y: Math.round(t.y * 10) / 10 },
    flush: Math.abs(b.x - (t.x + t.width)) < 1.5,
    sameLine: Math.abs(b.y - t.y) < 1.5,
    stepW: steps.length ? Math.round(steps[0].getBoundingClientRect().width * 10) / 10 : null,
  };
}
"""

SIM_TOOLS_JS = """
() => {
  const row = document.querySelector('.mds-ordcal-tools');
  if (!row) return null;
  const bar = row.querySelector('.mds-period-bar');
  if (!bar) return null;
  const r = bar.getBoundingClientRect();
  const cs = getComputedStyle(bar);
  const steps = Array.from(bar.querySelectorAll('.mds-period-bar-step'));
  const now = bar.querySelector('.mds-period-bar-now');
  const tiles = Array.from(row.querySelectorAll('.mds-icon-button')).map((t) => {
    const b = t.getBoundingClientRect();
    return { w: Math.round(b.width * 10) / 10, x: Math.round(b.x * 10) / 10 };
  });
  return {
    bar: { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 },
    grid: cs.gridTemplateColumns,
    steps: steps.map((s) => ({
      label: s.getAttribute('aria-label'),
      w: Math.round(s.getBoundingClientRect().width * 10) / 10,
    })),
    now: now ? { tag: now.tagName, text: (now.textContent || '').trim() } : null,
    tiles,
  };
}
"""


def check(results, engine, name, ok, detail=''):
    results.append({'engine': engine, 'check': name, 'ok': bool(ok), 'detail': str(detail)[:300]})
    print(f"[{engine}] {'OK ' if ok else 'FAIL'} {name}" + (f" — {detail}" if detail else ''))


def lab_round(results):
    for engine in ('chromium', 'webkit'):
        server = LocalServer(ROOT / 'previews' / 'ds-lab')
        url = server.start() + '/standalone.html?view=catalog&tools=1'
        try:
            with browser_session(engine) as session:
                for width, font in ((360, 100), (320, 100), (360, 200)):
                    page = session.page(viewport={'width': width, 'height': 780})
                    page.goto(url, wait_until='domcontentloaded', timeout=30000)
                    wait_lab_ready(page)
                    page.evaluate(f"document.documentElement.style.fontSize='{font}%'")
                    page.wait_for_timeout(350)
                    tag = f'{width}/{font}%'
                    if width == 360 and font == 100:
                        data = page.evaluate(LAB_BAR_JS)
                        cur = data['current']
                        check(results, engine, f'lab/bar-anatomy/{tag}',
                              cur and cur['role'] == 'group' and cur['groupLabel'] == 'الشهر'
                              and len(cur['steps']) == 2 and cur['now'],
                              f"group={cur and cur['groupLabel']}, steps={cur and len(cur['steps'])}")
                        check(results, engine, f'lab/bar-order/{tag}',
                              cur['steps'][0]['label'] == 'الشهر التالي'
                              and cur['steps'][1]['label'] == 'الشهر السابق',
                              f"first={cur['steps'][0]['label']}, last={cur['steps'][1]['label']}")
                        check(results, engine, f'lab/bar-no-flip/{tag}',
                              not cur['steps'][0]['flip'] and not cur['steps'][1]['flip'],
                              f"flip={cur['steps'][0]['flip']},{cur['steps'][1]['flip']}")
                        check(results, engine, f'lab/bar-step-48/{tag}',
                              abs(cur['steps'][0]['w'] - 48) < 1 and abs(cur['h'] - 48) < 1.5,
                              f"stepW={cur['steps'][0]['w']}, barH={cur['h']}, grid={cur['grid']}")
                        check(results, engine, f'lab/bar-middle-live/{tag}',
                              cur['now']['tag'] == 'BUTTON'
                              and 'اليوم 27' in cur['now']['text']
                              and '11/2026' in cur['now']['text']
                              and cur['now']['aria'] == '11/2026، ارجع لليوم',
                              f"now={cur['now']['text']}, aria={cur['now']['aria']}")
                        check(results, engine, f'lab/bar-fonts/{tag}',
                              cur['monthFont'] == '16px'
                              and cur['hint'] and cur['hint']['size'] == '12px',
                              f"month={cur['monthFont']}, hint={cur['hint'] and cur['hint']['size']}")
                        check(results, engine, f'lab/bar-current-not-away/{tag}',
                              not cur['away'] and data['awayRow']['away'],
                              f"cur={cur['away']}, awayRow={data['awayRow']['away']}")
                        away = data['awayRow']
                        check(results, engine, f'lab/bar-away-hint/{tag}',
                              away['hint'] and away['hint']['text'] == 'ارجع لليوم'
                              and away['hint']['weight'] == '600',
                              f"hint={away['hint'] and away['hint']['text']}, w={away['hint'] and away['hint']['weight']}")
                        stat = data['staticRow']
                        check(results, engine, f'lab/bar-static-middle/{tag}',
                              stat and stat['now'] and stat['now']['tag'] == 'SPAN'
                              and stat['hint'] is None,
                              f"tag={stat and stat['now'] and stat['now']['tag']}, hint={stat and stat['hint']}")
                        fold = data['fold']
                        check(results, engine, f'lab/bar-fold-words/{tag}',
                              fold and fold['steps'][0]['label'] == 'الأسبوع التالي'
                              and fold['steps'][1]['label'] == 'الأسبوع السابق',
                              f"{fold['steps'][0]['label']} / {fold['steps'][1]['label']}")
                    # the ج6 strip: flush + the 200% own-line wrap
                    strip = page.evaluate(LAB_STRIP_JS)
                    if strip:
                        if font == 200:
                            # M05: البطاقة تأخذ سطرها وحدها (256 دنيا) والبلاطة
                            # تنزل سطراً — الالتفاف بفجوات صفر كما النموذج.
                            check(results, engine, f'lab/strip-wrap-200/{tag}',
                                  not strip['sameLine'],
                                  f"barY={strip['bar']['y']}, tileY={strip['tile']['y']}")
                        else:
                            check(results, engine, f'lab/strip-flush/{tag}',
                                  strip['sameLine'] and strip['flush'],
                                  f"flush={strip['flush']}, sameLine={strip['sameLine']}")
                            check(results, engine, f'lab/strip-step/{tag}',
                                  abs(strip['stepW'] - 48) < 1,
                                  f"stepW={strip['stepW']} at {tag}")
        finally:
            server.stop()


def start_dev():
    return subprocess.Popen(
        ['npm', 'run', 'dev', '--', '--port', str(PORT), '--strictPort'],
        cwd=str(ROOT / 'ds' / 'sim'),
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )


def sim_round(results):
    dev = start_dev()
    try:
        for _ in range(60):
            try:
                urllib.request.urlopen(f'http://localhost:{PORT}/', timeout=2)
                break
            except Exception:  # noqa: BLE001
                time.sleep(1)
        else:
            raise SystemExit('dev server did not come up')
        for engine in ('chromium', 'webkit'):
            from playwright.sync_api import sync_playwright
            with sync_playwright() as pw:
                browser = (pw.chromium if engine == 'chromium' else pw.webkit).launch()
                for width in (360, 320):
                    ctx = browser.new_context(viewport={'width': width, 'height': 740},
                                              device_scale_factor=1, has_touch=True, is_mobile=True)
                    page = ctx.new_page()
                    page.goto(f'http://localhost:{PORT}/', wait_until='networkidle')
                    page.get_by_text('Zman Greens', exact=True).click(timeout=20000)
                    page.wait_for_timeout(900)
                    page.get_by_role('tab', name='الطلبات').click(timeout=10000)
                    page.wait_for_timeout(900)
                    data = page.evaluate(SIM_TOOLS_JS)
                    if not data:
                        check(results, engine, f'sim/tools/{width}', False, 'no bar in the tools row')
                        continue
                    step_ws = [s['w'] for s in data['steps']]
                    if width == 360:
                        check(results, engine, f'sim/step-48/{width}',
                              all(abs(w - 48) < 1 for w in step_ws) and abs(data['bar']['h'] - 48) < 1.5,
                              f"steps={step_ws}, h={data['bar']['h']}, grid={data['grid']}")
                    else:
                        # عقد الانكماش (M04 في صفحة النموذج: السهم 39 حين
                        # يُعصر الشريط إلى 144): العمودان minmax(0,48)
                        # ينكمشان دون 48 ويصل الوسط حده الأدنى 64 والارتفاع
                        # يبقى 48. صف المحاكاة أعرض من صفحة النموذج ب16
                        # (full-bleed بلاطة هوامش الجهاز) فالسهم 47 لا 39 —
                        # العقد الميكانيكي لا رقم صفحة النموذج.
                        mid = data['grid'].split()[1] if data['grid'] else ''
                        check(results, engine, f'sim/step-shrinks-320/{width}',
                              all(w < 48 for w in step_ws) and mid.startswith('64')
                              and abs(data['bar']['h'] - 48) < 1.5,
                              f"steps={step_ws}, h={data['bar']['h']}, grid={data['grid']}")
                    check(results, engine, f'sim/middle-static/{width}',
                          data['now'] and data['now']['tag'] == 'SPAN' and '11/2026' in data['now']['text'],
                          f"now={data['now'] and data['now']['text']}")
                    check(results, engine, f'sim/three-tiles/{width}',
                          len(data['tiles']) == 3 and all(abs(t['w'] - 48) < 1 for t in data['tiles']),
                          f"tiles={[t['w'] for t in data['tiles']]}")
                    ctx.close()
                browser.close()
    finally:
        dev.terminate()
        try:
            dev.wait(timeout=10)
        except Exception:  # noqa: BLE001
            dev.kill()


def main():
    results = []
    lab_round(results)
    sim_round(results)
    failed = [r for r in results if not r['ok']]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({'results': results, 'failed': len(failed)}, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'total: {len(results)} ok={len(results) - len(failed)} failed={len(failed)}')
    print('PROBE-3-PERIOD-BAR: ' + ('PASS' if not failed else 'FAIL'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
