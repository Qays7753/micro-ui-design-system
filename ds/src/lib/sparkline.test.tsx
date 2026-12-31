/**
 * sparkline.test.tsx — لوحة المؤشرات §2.1/§2.4: مقياس الخط العمودي.
 *
 * 'period' (الافتراضي): من أدنى قيمة في الفترة إلى أعلاها — «رصيدك»
 * (§2.4: «من أدنى رصيد في الفترة، لا من صفر» — الرصيد يتغير قليلاً،
 * ومن صفر يصير الخط مستقيماً لا يقول شيئاً).
 * 'zero': من الصفر — «قاعدة المقارنة الصادقة» في «مبيعات اليوم»
 * (§2.1: «يبدأ مقياس الخط من صفر، فيوم بلا مبيعات يلامس القاعدة»).
 */
import { describe, expect, it } from 'vitest';
import { sparkGeometry } from './sparkline';

const H = 32; // size.hero-sparkline-height
const PAD = 3 + 1; // dot-signal 6/2 + signal-line 2/2

describe('sparkline scale (لوحة المؤشرات §2.1/§2.4)', () => {
  it('period (الافتراضي): أدنى الفترة يلامس القاعدة — سلوك اليوم كما هو', () => {
    const g = sparkGeometry([10, 20, 15, 5], H);
    const ys = g.points.split(' ').map((p) => Number(p.split(',')[1]));
    // min (5) at the bottom pad, max (20) at the top pad
    expect(ys[3]).toBeCloseTo(H - PAD, 1);
    expect(ys[1]).toBeCloseTo(PAD, 1);
  });

  it('zero: يوم بلا مبيعات يلامس القاعدة (§2.1 قاعدة المقارنة الصادقة)', () => {
    const g = sparkGeometry([0, 10, 6, 0], H, 'zero');
    const ys = g.points.split(' ').map((p) => Number(p.split(',')[1]));
    // both zero days sit ON the baseline
    expect(ys[0]).toBeCloseTo(H - PAD, 1);
    expect(ys[3]).toBeCloseTo(H - PAD, 1);
    // the peak (10) rides the top pad
    expect(ys[1]).toBeCloseTo(PAD, 1);
  });

  it('zero: سلسلة كلها صفر تظل على القاعدة لا في المنتصف', () => {
    const g = sparkGeometry([0, 0, 0], H, 'zero');
    const ys = g.points.split(' ').map((p) => Number(p.split(',')[1]));
    for (const y of ys) expect(y).toBeCloseTo(H - PAD, 1);
  });

  it('period: سلسلة ثابتة تبقى في المنتصف (كما كانت)', () => {
    const g = sparkGeometry([4, 4, 4], H);
    const ys = g.points.split(' ').map((p) => Number(p.split(',')[1]));
    for (const y of ys) expect(y).toBeCloseTo(H / 2, 1);
  });
});

describe('sparkGeometry scale — one scale for two lines (ROUND-FIX B4, 4-dashboard §4.1)', () => {
  it('maps both series by the shared minimum and maximum instead of their own', () => {
    const period = sparkGeometry([10, 20], 32, 'period', { min: 0, max: 40 });
    const previous = sparkGeometry([0, 40], 32, 'period', { min: 0, max: 40 });
    const top = (points: string) => Number(points.split(' ')[1].split(',')[1]);
    // 20 of 40 sits mid-height; 40 touches the padded top — the same map for both
    expect(top(period.points)).toBeGreaterThan(top(previous.points));
    expect(top(period.points)).toBeCloseTo(32 / 2, 0);
  });
});

