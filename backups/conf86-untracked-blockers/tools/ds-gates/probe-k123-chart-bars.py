#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""probe-k123-chart-bars — إعادة إنتاج خ1 وخ2 وخ3 (مواصفة اللوحة §3.8) على ChartBars.

المواصفة (MICRO-DASHBOARD-1.0 §3.8، مؤكدة من المالك في المصدر):
  خ1  العمود يقرأ size.chart-bar-max — رمز غير موجود — فالأعمدة
      ملتصقة بلا فراغ. الصحيح (§3.5): عرض العمود quality.bar-width-ratio
      من خانته (0.6)، وحده الأقصى size.bar-max-width (24).
  خ2  خط الصفر محسوب على ارتفاع الرسم مع التسميات (صندوق الحشو
      للـplot) فينزل عن قاعدة الأعمدة حين يوجد سالب. الصحيح: على
      ارتفاع منطقة الرسم وحدها (160 − 20 = 140).
  خ3  تسمية المحور تركب على العمود السالب (تقف داخل منطقة الرسم لا
      تحت أدنى نقطة فيها) وتُقص من بدايتها حين تضيق الخانة. الصحيح:
      التسمية تحت منطقة الرسم كلها، والأولى والأخيرة تمتدان إلى داخل
      الرسم فلا تقص عند إطار اللوحة.

القياس على حديقة chart-bars في المختبر (previews/ds-lab/standalone.html
‏?view=catalog) على المحركين، على عيّنتين:
  - DAYS        (7 أعمدة موجبة):  عرض العمود، وعرض الخانة، والفراغ
                بين عمودين متجاورين (خ1).
  - NET_WEEKS   (6 أسابيع فيها −35): موضع خط الصفر مقابل قاعدة
                الأعمدة الموجبة (خ2)، وتقاطع مستطيل كل تسمية مع
                مستطيل العمود السالب، وقص التسميات (خ3).

Usage (من جذر المستودع):
  uv run python tools/ds-gates/probe-k123-chart-bars.py --phase before|after
يكتب reports/ds-standard/k123-chart-bars-<phase>.json
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools' / 'ds-gates'))

from common import LocalServer, browser_session, wait_lab_ready  # noqa: E402

STANDALONE = ROOT / 'previews' / 'ds-lab' / 'standalone.html'
OUT_DIR = ROOT / 'reports' / 'ds-standard'

INSPECT_JS = """
() => {
  const roots = Array.from(document.querySelectorAll('[data-ds-check="chart-bars"]'));
  const measure = (root) => {
    const plot = root.querySelector('.mds-chart-bars-plot');
    if (!plot) return null;
    const plotBox = plot.getBoundingClientRect();
    const slots = Array.from(plot.querySelectorAll(':scope > .mds-chart-bars-slot'));
    const bars = Array.from(plot.querySelectorAll('.mds-chart-bars-bar')).filter(
      (b) => !b.className.includes('incomplete'));
    const barsSorted = Array.from(bars).sort((a, b) => a.getBoundingClientRect().x - b.getBoundingClientRect().x);
    const zero = root.querySelector('.mds-chart-bars-zero');
    const labels = Array.from(plot.querySelectorAll('.mds-chart-bars-label-text'));
    const negBar = plot.querySelector('.mds-chart-bars-bar--negative');
    const negValue = plot.querySelector('.mds-chart-bars-negative-value');

    // خ1: عرض الخانة والعمود والفراغ بين عمودين متجاورين.
    const slotW = slots.length ? slots[0].getBoundingClientRect().width : 0;
    const barWs = barsSorted.map((b) => +b.getBoundingClientRect().width.toFixed(1));
    const gaps = [];
    for (let i = 1; i < barsSorted.length; i++) {
      const prev = barsSorted[i - 1].getBoundingClientRect();
      const cur = barsSorted[i].getBoundingClientRect();
      gaps.push(+(Math.abs(cur.x - (prev.x + prev.width)).toFixed(1)));
    }

    // خ2: خط الصفر مقابل قاعدة الأعمدة الموجبة (الحافة السفلية
    // لأي عمود موجب = قاعدته = خط الصفر الحقيقي).
    const posBar = barsSorted.find((b) => !b.className.includes('--negative'));
    const posBarBox = posBar ? posBar.getBoundingClientRect() : null;
    const zeroBox = zero ? zero.getBoundingClientRect() : null;
    const zeroDelta = posBarBox && zeroBox
      ? +((zeroBox.top + zeroBox.height / 2) - (posBarBox.bottom - 0.5)).toFixed(1)
      : null;

    // خ3: تقاطع التسميات مع العمود السالب + القص.
    const negBox = negBar ? negBar.getBoundingClientRect() : null;
    const labelRows = labels.map((l) => {
      const box = l.getBoundingClientRect();
      const clipped = l.scrollWidth > l.clientWidth + 1;
      const crosses = negBox
        ? !(box.bottom <= negBox.top || box.top >= negBox.bottom ||
            box.right <= negBox.left || box.left >= negBox.right)
        : null;
      return { text: l.textContent, top: +(box.top - plotBox.top).toFixed(1),
               bottom: +(box.bottom - plotBox.top).toFixed(1),
               clipped, crossesNegBar: crosses };
    });
    // أدنى نقطة في الرسم = أقصى قاع لأي عمود (سالب كان أم موجب).
    const lowest = barsSorted.reduce((m, b) => Math.max(m, b.getBoundingClientRect().bottom), 0);
    const plotH = plotBox.height;

    const negValueText = negValue ? negValue.textContent : null;
    return {
      labelsText: labels.map((l) => l.textContent),
      slotW: +slotW.toFixed(1),
      plotH: +plotH.toFixed(1),
      barWs, gaps,
      zeroDeltaFromPosBarBase: zeroDelta,
      zeroTop: zeroBox ? +(zeroBox.top - plotBox.top).toFixed(1) : null,
      labels: labelRows,
      negBarBottomFromPlotTop: negBox ? +(negBox.bottom - plotBox.top).toFixed(1) : null,
      lowestBarBottomFromPlotTop: +lowest.toFixed(1) || null,
      negValueText,
    };
  };
  const all = roots.map(measure);
  // التعرف على العيّنتين بنص تسمياتهما لا بترتيب DOM:
  const days = all.find((m) => m && m['labelsText'].includes('23/11') && m['labelsText'].includes('29/11'));
  const net = all.find((m) => m && m['labelsText'].includes('أ 20'));
  return { days, net, all };
}
"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--phase', required=True, choices=['before', 'after'])
    args = parser.parse_args()

    server = LocalServer(str(STANDALONE.parent))
    server.start()
    base = server.url(STANDALONE.name) + '?view=catalog&tools=1'
    out = {'phase': args.phase, 'engines': {}}
    try:
        for engine in ('chromium', 'webkit'):
            with browser_session(engine) as session:
                page = session.page(viewport={'width': 360, 'height': 780})
                page.goto(base, wait_until='load', timeout=30000)
                wait_lab_ready(page, timeout_ms=15000)
                page.wait_for_timeout(300)
                out['engines'][engine] = page.evaluate(INSPECT_JS)
    finally:
        server.stop()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / f'k123-chart-bars-{args.phase}.json'
    path.write_text(json.dumps(out, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'[probe-k123/{args.phase}] wrote {path}')

    problems = []
    for engine, data in out['engines'].items():
        days = data.get('days')
        net = data.get('net')
        if days:
            exp_w = round(min(0.6 * days['slotW'], 24), 1)
            wrong_w = [w for w in days['barWs'] if abs(w - exp_w) > 1.5]
            zero_gap = [g for g in days['gaps'] if g < 1]
            print(f"  {engine}/days:   slot={days['slotW']} bars={days['barWs']} "
                  f"(expected~{exp_w}) gaps={days['gaps']} plotH={days['plotH']}")
            if wrong_w:
                problems.append(f'{engine} خ1: عرض العمود {wrong_w} لا 60% من الخانة (سقف 24)')
            if zero_gap:
                problems.append(f'{engine} خ1: فراغ صفري بين أعمدة متجاورة {zero_gap}')
        if net:
            print(f"  {engine}/net:    zeroTop={net['zeroTop']} zeroDeltaFromPosBarBase={net['zeroDeltaFromPosBarBase']} "
                  f"negBarBottom={net['negBarBottomFromPlotTop']} labels={[(l['text'], l['top'], l['bottom'], l['clipped'], l['crossesNegBar']) for l in net['labels']]} negValue={net['negValueText']}")
            if net['zeroDeltaFromPosBarBase'] is not None and abs(net['zeroDeltaFromPosBarBase']) > 1:
                problems.append(f"{engine} خ2: خط الصفر بعيد عن قاعدة الأعمدة بـ {net['zeroDeltaFromPosBarBase']}px")
            for l in net['labels']:
                if l['crossesNegBar']:
                    problems.append(f"{engine} خ3: تسمية «{l['text']}» تركب العمود السالب")
                    break
            for l in net['labels']:
                if l['clipped']:
                    problems.append(f"{engine} خ3: تسمية «{l['text']}» مقصوصة")
                    break
    if problems:
        for p in problems:
            print('PROBLEM', p)
        if args.phase == 'after':
            raise SystemExit(1)
        print('[probe-k123/before] العيوب حية كما يجب أن تكون في دليل «قبل»')
    else:
        print('[probe-k123] العقد سليم: عرض بالرمز، وفراغ بين الأعمدة، وصفر على القاعدة، وتسميات تحت الرسم')


if __name__ == '__main__':
    main()
