/**
 * فحص المنسّق على main (MICRO-R8، البند 1): المبالغ في رسوم الأجوبة.
 * Answer84View كان يمرّر الفلس إلى ChartStacked وChartRanked وChartBars
 * وهي تنتظر الدينار (قيمتها تذهب إلى Money مباشرة كما في لوحة المؤشرات:
 * value / 1000)، فظهر الحساب «1,379,000.000» بدل «1,379.000» والفرق
 * «219,750.000» بدل «219.750». لكل رسم اختبار يقارن النص الظاهر بالمبلغ
 * الصحيح (ومنه قيمة العمود عند الضغط)، وجولة على الـ84 كلها: كل مبلغ
 * ظاهر في التفصيل يساوي قيمته في بيانات الجواب.
 */
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider } from '@micro/ds';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { PRODUCTS } from '../data';
import { moneyText } from '../screens/parts';
import { findQuestion84, QUESTIONS_84 } from './questions84';
import { Answer84View } from './Answer84View';
import type { Answer84 } from './q84/shared';

const owner = (): SimState => ({ ...initialState(), role: 'owner' }) as SimState;

/** الأسئلة التي فيها [اسم] أو [منتج] — تُكتب باسم حقيقي من البيانات (كما في questions84.test). */
const TYPED_OF: Readonly<Record<number, (s: SimState) => string>> = {
  42: (s) => `كم ضل على ${s.debts.find((d) => d.side === 'forYou' && !d.settled)?.party ?? 'رنا'}؟`,
  56: (s) => `وين صار طلب ${s.orders.find((o) => o.project === 'yasmine')?.customer ?? 'رنا'}؟`,
  64: () => `كم بربح بالحبة من ${PRODUCTS[0]!.name}؟`,
  66: () => `شو أغلى مكوّن ${PRODUCTS[0]!.name}؟`,
};
const typed = (q: (typeof QUESTIONS_84)[number], s: SimState): string => TYPED_OF[q.n]?.(s) ?? q.question.replace(/\s\(أو[^)]*\)/, '');

/** نص المبلغ الظاهر كما يقرؤه المستخدم: الجزء البصري وحده (بلا نص قارئ
 *  الشاشة)، الأرقام والوحدة بلا مسافات ولا محارف عزل. */
const shown = (el: Element): string =>
  ((el.querySelector('.mds-money-visual') ?? el).textContent ?? '')
    .replace(/[\u00A0\u200E\u200F\s]/g, '')
    .replace(/د$/, '');
const moneyIn = (root: ParentNode, selector: string): string[] => [...root.querySelectorAll(selector)].map(shown);

/** كما في الشاشة: إخفاء المبالغ سياق المكتبة (Money يخفي نفسه من السياق)،
 *  والـprop «hidden» هنا للرسوم والرقم الكبير. */
const view = (x: Answer84, hidden = false): HTMLElement =>
  render(
    <AmountVisibilityProvider hidden={hidden}>
      <Answer84View answer={x} hidden={hidden} onOpen={() => undefined} onReview={() => undefined} />
    </AmountVisibilityProvider>,
  ).container;

/** نص عنصر كاملاً كما يُقرأ (المبلغ ثم «· 61%» مثلاً) بلا نص قارئ الشاشة
 *  ولا مسافات ولا عزل، والوحدة مرة واحدة في آخر المبلغ. */
const flat = (el: Element): string => {
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll('.mds-visually-hidden').forEach((n) => n.remove());
  return (clone.textContent ?? '').replace(/[\u00A0\u200E\u200F\s]/g, '').replace(/د·/g, '·').replace(/د$/, '');
};

const ask84 = (q: string, s: SimState = owner()): Answer84 => {
  const m = findQuestion84(q);
  if (m === undefined) throw new Error(`لا سؤال 84 يطابق «${q}»`);
  return m.q.build(s, m.param);
};

/** كل مبلغ في بيانات الجواب (فلساً) بما يظهر منه: القيم المطلقة للرسوم. */
function amountsOf(x: Answer84): number[] {
  const out: number[] = [];
  if (x.value !== null && 'fils' in x.value) out.push(x.value.fils);
  for (const r of x.list?.rows ?? []) if (r.amount !== null && r.amount !== undefined) out.push(r.amount);
  if (x.list?.first?.amount !== undefined && x.list.first.amount !== null) out.push(x.list.first.amount);
  if (x.compare !== undefined) {
    out.push(x.compare.a.amount, x.compare.b.amount);
    for (const ch of x.compare.changes ?? []) out.push(Math.abs(ch.delta));
  }
  for (const b of x.time?.bars ?? []) out.push(Math.abs(b.value));
  for (const g of x.schedule?.groups ?? []) for (const r of g.rows) if (r.amount !== null && r.amount !== undefined) out.push(r.amount);
  for (const l of x.summary?.lines ?? []) if (l.amount !== null) out.push(l.amount);
  for (const p of x.pairs ?? []) out.push(p.a.amount, p.b.amount);
  return out;
}

describe('البند 1 — الرسوم تعرض الدينار لا الفلس', () => {
  it('ChartStacked: «كم معي الآن؟» — كل جزء بمبلغه من بيانات الجواب، لا مضروباً بألف', () => {
    const x = ask84('كم معي الآن؟');
    expect(x.list?.rows.length).toBeGreaterThanOrEqual(2);
    const root = view(x);
    const names = [...root.querySelectorAll('.mds-chart-stacked-name')].map((n) => n.textContent);
    const values = [...root.querySelectorAll('.mds-chart-stacked-value')].map(flat);
    expect(values.length).toBe(x.list!.rows.length);
    // 201: الأكبر أولاً في الشريط والمفتاح
    const rows = [...x.list!.rows].sort((p, q) => (q.amount ?? 0) - (p.amount ?? 0));
    rows.forEach((r, i) => {
      expect(names[i]).toBe(r.label);
      expect(r.amount).not.toBeNull();
      // «1,379.000 د · 61%» — المبلغ كما في الصورة 201، ثم النسبة
      expect(values[i]).toMatch(new RegExp(`^${moneyText(r.amount!).replace(/[.,]/g, '\\$&')}·\\d+%$`));
    });
    // الرقم الكبير = مجموع الجزأين (نص الرقم في عزله، والوحدة عنصر أخ)
    const head = root.querySelector('.mds-ask-computed-value bdi')?.textContent ?? '';
    expect(head).toBe(moneyText(x.value && 'fils' in x.value ? x.value.fils : 0));
  });

  it('ChartRanked: «ليش ربحي نزل أو زاد؟» — قيمة كل صف هي مقدار تغيّره بالدينار', () => {
    const x = ask84('ليش ربحي نزل أو زاد؟');
    expect(x.compare?.changes?.length).toBeGreaterThan(0);
    const root = view(x);
    const values = moneyIn(root, '.mds-chart-ranked-value');
    expect(values).toEqual(x.compare!.changes!.map((ch) => moneyText(Math.abs(ch.delta))));
  });

  it('ChartBars: «أي شهر خسرت فيه؟» — قيمة العمود السالب مكتوبة تحت الخط بالدينار', () => {
    const x = ask84('أي شهر خسرت فيه؟');
    const negative = x.time!.bars.filter((b) => b.value < 0);
    const root = view(x);
    const written = moneyIn(root, '.mds-chart-bars-negative-value');
    if (negative.length > 0 && x.time!.bars.length <= 6) {
      expect(written).toEqual(negative.map((b) => moneyText(Math.abs(b.value))));
    } else {
      expect(written).toEqual([]);
    }
  });

  it('ChartBars: القيمة التي تظهر عند ضغط العمود — دينار لا فلس', () => {
    const x = ask84('شو أحسن شهر ربحت فيه؟');
    const bars = x.time!.bars;
    expect(bars.length).toBeGreaterThan(1);
    const root = view(x);
    const plot = root.querySelector<HTMLElement>('.mds-chart-bars-plot')!;
    // jsdom لا يخطّط: نعطي منطقة الرسم عرضاً معروفاً لنضغط وسط كل عمود
    plot.getBoundingClientRect = () => ({ left: 0, top: 0, right: 120, bottom: 100, width: 120, height: 100, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    bars.forEach((b, i) => {
      fireEvent.pointerDown(plot, { clientX: (i + 0.5) * (120 / bars.length), pointerId: 1 });
      const badge = moneyIn(root, '.mds-chart-bars-badge .mds-money');
      expect(badge, b.label).toEqual([moneyText(Math.abs(b.value))]);
      fireEvent.pointerUp(plot, { pointerId: 1 });
      expect(moneyIn(root, '.mds-chart-bars-badge .mds-money')).toEqual([]);
    });
  });

  it('الـ84 كلها: كل مبلغ ظاهر في الجواب يساوي قيمته في بيانات الجواب', () => {
    const s = owner();
    let checked = 0;
    for (const q of QUESTIONS_84) {
      const m = findQuestion84(typed(q, s))!;
      const x = m.q.build(s, m.param);
      const root = view(x);
      // التجربة (67، 68) قيمها من كتالوج المنتجات لا من بيانات الجواب
      if (x.trial !== undefined) continue;
      const expected = new Set(amountsOf(x).map(moneyText));
      const shownAll = moneyIn(root, '.mds-money');
      for (const text of shownAll) {
        // المجهول «—» ليس مبلغاً؛ وكل ما عدده موجود في بيانات الجواب
        expect(expected.has(text) || text === '—', `#${q.n} «${q.question}» ظهر «${text}» وليس في بيانات الجواب`).toBe(true);
        checked += 1;
      }
      // المبالغ المخفية: لا رقم مالي يبقى في الجواب
      const hiddenRoot = view(x, true);
      for (const text of moneyIn(hiddenRoot, '.mds-money')) expect(text, `#${q.n} مخفي «${text}»`).not.toMatch(/\d/);
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('المبالغ مخفية (قاعدة 6، الصورة 204): الرسم لا يظهر — الأسطر بأسمائها و«••••» من سياق المكتبة', () => {
    const x = ask84('كم معي الآن؟');
    const root = view(x, true);
    expect(root.querySelector('.mds-chart-stacked')).toBeNull();
    const rows = [...root.querySelectorAll('.mds-object-row')];
    expect(rows.map((r) => r.querySelector('.mds-object-row-title')?.textContent)).toEqual(x.list!.rows.map((r) => r.label));
    for (const r of rows) expect(r.querySelector('.mds-money--hidden'), 'المبلغ المخفي «••••»').not.toBeNull();
    // والزمن (504): لا رسم ولا تلميح
    const t = view(ask84('شو أحسن شهر ربحت فيه؟'), true);
    expect(t.querySelector('.mds-chart-bars')).toBeNull();
    expect(t.querySelector('.sim-ask-hint')).toBeNull();
  });
});
