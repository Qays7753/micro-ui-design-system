/**
 * فحص المنسّق على main (MICRO-R8، البند 2): مطابقة الأشكال التسعة لصورها
 * (1-answers/states). ما يثبته هذا الملف من البناء في jsdom، والقياس في
 * chromium الحقيقي مقابل states/ في reports/ (أمر الوكيل الخامس):
 *  - قائمة (301): الأول في بطاقة وحده مع «سجّل تحصيل» داخلها، ولا يتكرر
 *    تحتها؛ و«لك» بالأخضر؛ والبطاقة تتبع «الأكبر».
 *  - مواعيد (601): المجموع رقماً كبيراً مع عدد الدفعات، و«دفعتها» عند كل
 *    دفعة، والعمر «منذ N يوماً» لا تاريخ 1/10، والعنوان بلون التنبيه.
 *  - ملخص (801): بلا رقم كبير، ومعه الأيقونات؛ «عليك» بلا سالب وبلا أحمر.
 *  - نص (701): صفوف السعر والمدفوع والباقي، و«افتح الطلب» مرة واحدة.
 *  - المصدر في الأسئلة كلها من أين جاء الرقم، لا وصف للشكل.
 *  - العدد: «13 طلباً» لا «13 طلبات».
 */
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { initialState } from '../state/initial';
import { parts84 } from './questions84';
import type { SimState } from '../state/types';
import { SIM_TODAY, orderStatusOf } from '../data';
import { moneyText } from '../screens/parts';
import { QUESTIONS_84, findQuestion84 } from './questions84';
import { Answer84View, type ListOrder84 } from './Answer84View';
import type { Answer84 } from './q84/shared';

const owner = (): SimState => ({ ...initialState(), role: 'owner' }) as SimState;
const ask84 = (q: string): Answer84 => {
  const m = findQuestion84(q);
  if (m === undefined) throw new Error(`لا سؤال 84 يطابق «${q}»`);
  return m.q.build(owner(), m.param);
};
const flat = (el: Element | null | undefined): string =>
  (el?.textContent ?? '').replace(/[\u00A0\u200E\u200F\s]/g, '');
const rowsText = (root: HTMLElement, sel: string): string[] => [...root.querySelectorAll(sel)].map(flat);
const fl = (text: string): string => text.replace(/[\u00A0\u200E\u200F\s]/g, '');
/** نص مرئي: ينسخ العنصر ويحذف ما للمقرئة فقط (.mds-visually-hidden). */
const flatV = (el: Element | null | undefined): string => {
  if (el === null || el === undefined) return '';
  const c = el.cloneNode(true) as Element;
  for (const h of c.querySelectorAll('.mds-visually-hidden')) h.remove();
  return flat(c);
};

describe('البند 2 — قائمة (301): الأول في بطاقة ولا يتكرر', () => {
  it('البطاقة الأولى مع «سجّل تحصيل» داخلها، والقائمة تحتها بلا تكرار، و«لك» بالأخضر', () => {
    const x = ask84('مين أحصّل منه أول؟');
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    const card = root.querySelector('.sim-ask-first')!;
    expect(card).not.toBeNull();
    expect(flat(card.querySelector('.mds-object-row-title'))).toBe(fl(x.list!.first!.label));
    expect([...card.querySelectorAll('.mds-button')].map((b) => flat(b))).toEqual(['سجّلتحصيل']);
    expect(card.querySelector('.mds-button--primary')).not.toBeNull();
    // القائمة تحت البطاقة: كل الصفوف ما عدا الأول
    const below = rowsText(root, '.mds-surface--list .mds-object-row-title');
    expect(below.length).toBe(x.list!.rows.length - 1);
    expect(below).not.toContain(fl(x.list!.first!.label));
    // ولا زر ثانٍ خارج البطاقة
    expect([...root.querySelectorAll('.mds-button')].map((b) => flat(b))).toEqual(['سجّلتحصيل']);
    // «لك» الأخضر: كل المبالغ في الصفوف داخل/تحت البطاقة بلون الدخل
    for (const m of root.querySelectorAll('.mds-object-row .mds-money')) expect(m.className, m.textContent ?? '').toContain('mds-money--in');
    // الجملة تقول الاسم الأول («ابدأ بخالد»)، والصف يبقى الاسم كما كُتب
    const words = x.sentence.map((p) => ('text' in p ? p.text : '')).join('');
    expect(words).toContain(`ابدأ ب${x.list!.first!.label.split(' ')[0]}`);
    expect(words).not.toContain('بـ ');
  });

  it('ضغط «الأكبر»: البطاقة تتبع الترتيب (الأكبر أولاً)، والجملة الكبرى جاهزة للشاشة', () => {
    const x = ask84('مين أحصّل منه أول؟');
    const largest = [...x.list!.rows].sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0))[0]!;
    const view = (order: ListOrder84): HTMLElement =>
      render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} order={order} />).container;
    expect(flat(view('oldest').querySelector('.sim-ask-first .mds-object-row-title'))).toBe(fl(x.list!.first!.label));
    expect(flat(view('largest').querySelector('.sim-ask-first .mds-object-row-title'))).toBe(fl(largest.label));
    // قاعدة 2: جملة «الأكبر» موجودة في بيانات الجواب
    expect(x.sentenceByOrder?.largest?.map((p) => ('text' in p ? p.text : '')).join('')).toContain(largest.label.split(' ')[0]!);
  });

  it('أكثر من خمسة (307): «كل المنتجات (N)» داخل السطح، بلا زر فعل تحت القائمة', () => {
    const x = ask84('شو المنتجات اللي ما حطيت تكلفتها؟');
    // أكثر من خمسة: نزرع ستة صفوف بلا تكلفة في نسخة من الجواب (بيانات المحاكاة فيها أقل)
    const noCost = Array.from({ length: 6 }, (_, i) => ({ id: `p${i}`, label: `منتج ${i + 1}`, amount: null }));
    const more: Answer84 = { ...x, list: { rows: noCost, more: { label: 'كل المنتجات (8)', count: 8 } } };
    const root = render(<Answer84View answer={more} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    expect(more.list!.rows.length).toBe(6);
    const all = [...root.querySelectorAll('.mds-surface .mds-button')].map((b) => flat(b));
    expect(all).toEqual([fl(more.list!.more!.label)]);
    expect(root.querySelectorAll('.mds-surface .mds-object-row').length).toBe(5);
    expect(root.querySelector('.sim-ask-first')).toBeNull();
  });
});

describe('البند 2 — مواعيد (601): المجموع وعدد الدفعات و«دفعتها» عند كل دفعة', () => {
  it('«في دفعة فات موعدها؟»: الرقم الكبير مجموع المتأخرة، والمصدر عددها، والعنوان بلون التنبيه', () => {
    const x = ask84('في دفعة فات موعدها؟');
    const late = x.schedule!.groups[0]!.rows;
    expect(x.schedule!.groups[0]!.label).toBe('فات موعدها');
    expect(x.schedule!.groups[0]!.late).toBe(true);
    expect(x.value).toEqual({ fils: late.reduce((t, r) => t + (r.amount ?? 0), 0) });
    expect(x.source).toMatch(/^\d+ دفع|دفعة واحدة|دفعتان/);
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    expect(flat(root.querySelector('.mds-ask-computed-value bdi'))).toBe(moneyText((x.value as { fils: number }).fils));
    expect(flat(root.querySelector('.mds-ask-computed-context'))).toBe(x.source.replace(/\s/g, ''));
    const heading = root.querySelector('.sim-ask-group h3')!;
    expect(heading.className).toContain('sim-ask-late');
    expect(flat(heading)).toBe('فاتموعدها');
    // «دفعتها» عند كل دفعة، وبلا زر تحت المجموعات
    expect([...root.querySelectorAll('.mds-object-row .mds-button')].map((b) => flat(b))).toEqual(late.map(() => 'دفعتها'));
    expect(root.querySelector('.sim-ask-group ~ .mds-button, .sim-a84 > .mds-button')).toBeNull();
  });

  it('العمر «منذ N يوماً» لا تاريخ 1/10 — و«دفعتها» تفتح بطاقة المراجعة لا تحفظ', () => {
    const x = ask84('في دفعة فات موعدها؟');
    const reviewed: string[] = [];
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={(label, target) => reviewed.push(`${label}:${target}`)} />).container;
    for (const r of x.schedule!.groups[0]!.rows) {
      expect(r.caption).toMatch(/منذ /);
      expect(r.caption).not.toMatch(/^\d{1,2}\/\d{1,2}$/);
    }
    const buttons = [...root.querySelectorAll('.mds-object-row .mds-button')];
    expect(buttons.length).toBeGreaterThan(0);
    fireEvent.click(buttons[0]!);
    expect(reviewed).toHaveLength(1);
    expect(reviewed[0]).toMatch(/^دفعتها:/);
  });

  it('«شو عندي اليوم؟» (606): بلا رقم كبير، وطلبات اليوم قيمتها وقتها', () => {
    const x = ask84('شو عندي اليوم؟');
    expect(x.value).toBeNull();
    const today = owner().orders.filter((o) => o.project === 'yasmine' && o.dueDate === SIM_TODAY && orderStatusOf(o, SIM_TODAY) === 'scheduled');
    const group = x.schedule!.groups.find((g) => g.label === 'طلبات اليوم')!;
    expect(group.rows.length).toBe(today.length);
    for (const r of group.rows) {
      expect(r.text).toMatch(/^\d{1,2}:\d{2}\s(ص|م)$/);
      expect(r.amount).toBeNull();
      expect(r.caption).toMatch(/^× \d+، /);
      expect(r.pay).not.toBe(true);
    }
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
    expect(root.querySelectorAll('.mds-isolated-value').length).toBe(today.length);
    // الصيغة: «13 طلباً» لا «13 طلبات»
    const words = x.sentence.map((p) => ('text' in p ? p.text : String('n' in p ? p.n : ''))).join(' ');
    if (today.length > 10) expect(fl(words)).toContain(`${today.length} طلباً`.replace(/\s/g, ''));
    expect(words).not.toMatch(/1[1-9] طلبات/);
  });
});

describe('البند 2 — ملخص (801): بلا رقم كبير، ومعه الأيقونات، و«عليك» بلا سالب', () => {
  it('«كيف وضعي المالي؟»: خمسة أسطر بأيقوناتها، و«عليك» موجب بلون الخارج لا أحمر', () => {
    const x = ask84('كيف وضعي المالي؟');
    expect(x.value).toBeNull();
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
    const rows = [...root.querySelectorAll('.mds-object-row--icon')];
    expect(rows.length).toBe(x.summary!.lines.length);
    expect(rows.every((r) => r.querySelector('.mds-object-row-icon') !== null && r.querySelector('.mds-object-row-icon svg') !== null)).toBe(true);
    expect(rows.map((r) => flat(r.querySelector('.mds-object-row-title')))).toEqual(['الرصيدالمتاح', 'لكعندالناس', 'عليك', 'ربحهذاالشهر', 'فاتموعدها']);
    const owing = rows[2]!.querySelector('.mds-money')!;
    expect(owing.className).toContain('mds-money--out');
    expect(owing.className).not.toContain('mds-money--loss');
    expect(owing.textContent).not.toContain('−');
    expect(owing.textContent).not.toContain('-');
    const late = rows[4]!;
    expect(late.querySelector('.sim-ask-late')).not.toBeNull();
    expect(flat(late.querySelector('.mds-object-row-value'))).toMatch(/دفع/);
  });

  it('«شو أهم إشي أعمله اليوم؟» (805): الأول في بطاقة مع «دفعتها»، واثنان على الأكثر تحتها', () => {
    const x = ask84('شو أهم إشي أعمله اليوم؟');
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    const card = root.querySelector('.sim-ask-first')!;
    expect(card).not.toBeNull();
    expect([...card.querySelectorAll('.mds-button')].map((b) => flat(b))).toEqual(['دفعتها']);
    // صف البطاقة بلا زر «دفعتها» في نهايته — زر البطاقة هو الفعل وحده
    expect(card.querySelectorAll('.mds-object-row .mds-button').length).toBe(0);
    expect(root.querySelectorAll('.mds-surface--list .mds-object-row').length).toBeLessThanOrEqual(2);
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
  });
});

describe('البند 2 — نص (701): صفوف السعر والمدفوع والباقي، و«افتح الطلب» مرة واحدة', () => {
  it('«وين صار طلب رنا؟»: الرابط في الرقم وحده، والصفوف تحتها، والمصدر موعد الطلب', () => {
    const x = ask84('وين صار طلب رنا؟');
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    expect(flat(root.querySelector('.mds-ask-computed-link'))).toBe('افتحالطلب');
    expect([...root.querySelectorAll('.mds-button')].filter((b) => flat(b) === 'افتحالطلب')).toHaveLength(0);
    expect(root.querySelectorAll('.mds-segmented').length).toBe(0);
    const titles = rowsText(root, '.mds-object-row-title');
    expect(titles[0]).toBeTruthy();
    expect(titles.slice(1)).toEqual(x.list!.rows.slice(1).map((r) => fl(r.label)));
    expect(titles[titles.length - 1]).toBe('باقٍعليها');
    const prices = [...root.querySelectorAll('.mds-object-row .mds-money')].map(flatV);
    // كما في التصميم: المبلغ ووحدته «د» (701: «450.000 د»)
    expect(prices[0]).toBe(`${moneyText(x.list!.rows[0]!.amount!)}د`);
    // «دفعت مقدماً» إن وُجد بلون الدخل، والباقي بلا لون (701)
    const titlesAll = rowsText(root, '.mds-object-row-title');
    const prepaidAt = titlesAll.findIndex((t) => t === 'دفعتمقدماً');
    if (prepaidAt >= 0) expect(rowsText(root, '.mds-object-row')[prepaidAt] && root.querySelectorAll('.mds-object-row')[prepaidAt]!.querySelector('.mds-money')?.className).toContain('mds-money--in');
    const last = root.querySelectorAll('.mds-object-row')[root.querySelectorAll('.mds-object-row').length - 1]!;
    expect(last.querySelector('.mds-money')?.className ?? '').not.toMatch(/mds-money--(in|out|loss)/);
    expect(x.source).toMatch(/^(اليوم|غداً|\d{1,2}\/\d{1,2}) \d{1,2}:\d{2}\s?(ص|م)$/);
  });
});

describe('البند 2 — المقارنة (401): المصدر، وصندوق هذا الشهر باللون المعتمد', () => {
  it('«ليش ربحي نزل أو زاد؟»: المصدر «زيادة/نقص عن الشهر الماضي»، وصندوقا الفترتين و«ما الذي غيّره؟»', () => {
    const x = ask84('ليش ربحي نزل أو زاد؟');
    expect(x.source).toMatch(/^(زيادة|نقص) عن /);
    expect(x.compare!.a.label).toBe('هذا الشهر');
    const root = render(<Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />).container;
    const wells = [...root.querySelectorAll('.sim-ask-pair .mds-well')];
    expect(wells.length).toBe(2);
    expect(wells.map((w) => w.querySelector('.mds-type-caption')?.textContent)).toEqual([x.compare!.b.label, 'هذا الشهر']);
    expect(wells[1]!.className).toContain('sim-ask-pair-now');
    expect(wells[0]!.className).not.toContain('sim-ask-pair-now');
    expect(flat(root.querySelector('.sim-ask-why h3'))).toBe('ماالذيغيّره؟');
    const values = [...root.querySelectorAll('.mds-chart-ranked-value .mds-money')];
    expect(values.map((v) => v.className.includes('mds-money--in'))).toEqual([true, false]);
    expect(values.map((v) => v.className.includes('mds-money--out'))).toEqual([false, true]);
  });
});

describe('البند 2 — المصدر الحقيقي، والعدد بصيغه', () => {
  it('كل مصدر في الـ84 من أين جاء الرقم — لا كلام من عمود «تحتها» في التصميم', () => {
    const designWords = /أعمدة|^كلمة:|الأول في بطاقة|كل اسم ومبلغه|ثم ما الذي|ثم أربعة|ثم اثنان|الأشياء مرتبة|^ما ينقص$|^التجربة$|خمسة، ثم|^الشهران$|كل يوم وما فيه|كل طلب و|بشريط/;
    for (const q of QUESTIONS_84) {
      const m = findQuestion84(q.question.replace(/\s\(أو[^)]*\)/, ''));
      if (m === undefined) continue;
      const x = m.q.build(owner(), m.param);
      expect(x.source, `#${q.n} «${x.source}»`).not.toMatch(designWords);
      expect(x.source.trim(), `#${q.n}`).not.toBe('');
    }
  });

  it('«بسلّم بالموعد؟»: «33 من 37 طلباً» — صيغة العدد للكثير بلا «طلبات»', () => {
    const x = ask84('بسلّم بالموعد؟');
    const word = (x.value as { word: string }).word;
    expect(word).toMatch(/^(\d+ من )?(طلب واحد|طلبين|طلبان|\d+ طلبات|\d+ طلباً)$/);
    expect(word).not.toMatch(/1[1-9] طلبات|2\d طلبات/);
    expect(x.source).toBe('الطلبات المسلّمة في آخر 3 أشهر');
  });

  it('«كم معدل الطلب عندي؟» (101): المصدر «معدل N طلباً» بالصيغة نفسها', () => {
    const x = ask84('كم معدل الطلب عندي؟');
    expect(x.source).toMatch(/^معدل (طلب واحد|طلبان|\d+ طلبات|\d+ طلباً)$/);
    expect(x.source).not.toMatch(/1[1-9] طلبات/);
  });
});

describe('البند 2 — الحالات الخاصة من الصور (102، 205، 303، 304، 402، 403، 503، 703، 704، 803، 405)', () => {
  const withState = (mod: (s: SimState) => void): SimState => {
    const s = owner();
    mod(s);
    return s;
  };
  const build = (q: string, s: SimState): Answer84 => {
    const m = findQuestion84(q);
    if (m === undefined) throw new Error(`لا سؤال 84 يطابق «${q}»`);
    return m.q.build(s, m.param);
  };
  const viewOf84 = (x: Answer84, onOpen: (t: string) => void = () => undefined): HTMLElement =>
    render(<Answer84View answer={x} hidden={false} onOpen={onOpen} onReview={() => undefined} />).container;
  const buttons = (root: HTMLElement): string[] => [...root.querySelectorAll('.mds-button')].map((b) => fl(b.textContent ?? ''));

  it('102: لا طلب له سعر — جملة التصميم وزر «أضف طلباً» الثانوي', () => {
    const s = withState((st) => { st.orders = []; });
    const x = build('كم معدل الطلب عندي؟', s);
    expect(x.value).toBeNull();
    expect(fl(x.sentence.map((p) => ('text' in p ? p.text : '')).join(''))).toBe(fl('لم تسلّم أي طلب له سعر بعد، فلا معدل أحسبه.'));
    expect(x.action).toEqual({ label: 'أضف طلباً', target: 'newOrder' });
    expect(buttons(viewOf84(x))).toEqual(['أضفطلباً']);
    expect(viewOf84(x).querySelector('.mds-button--secondary')).not.toBeNull();
  });

  it('303: شخص واحد — «وحده عليه فلوس لك»، وبطاقته بلا مفتاح ترتيب', () => {
    const s = withState((st) => { st.debts = st.debts.filter((d) => d.side === 'forYou' && !d.settled && d.remaining > 0).slice(0, 1); });
    const x = build('مين أحصّل منه أول؟', s);
    expect(x.list!.rows.length).toBe(1);
    expect(x.list!.sort).toBeUndefined();
    const words = x.sentence.map((p) => ('text' in p ? p.text : '')).join('');
    expect(words).toMatch(/^.+ وحده عليه فلوس لك\.$/);
    const root = viewOf84(x);
    expect(root.querySelector('.mds-segmented')).toBeNull();
    expect(buttons(root)).toEqual(['سجّلتحصيل']);
  });

  it('304: لا أحد — «لا أحد عليه فلوس لك الآن»، وبلا قائمة ولا زر', () => {
    const s = withState((st) => { st.debts = st.debts.filter((d) => d.side !== 'forYou'); for (const o of st.orders) o.status = 'completed'; });
    const x = build('مين أحصّل منه أول؟', s);
    expect(x.list!.rows.length).toBe(0);
    expect(x.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('لا أحد عليه فلوس لك الآن.');
    const root = viewOf84(x);
    expect(root.querySelector('.sim-ask-first')).toBeNull();
    expect(buttons(root)).toEqual([]);
  });

  it('402: شهر خاسر — «خسرت هذا الشهر، لأن…»، والمصدر الشهر حتى اليوم', () => {
    const s = withState((st) => { st.movements.push({ id: 'حخ1', op: 'expense', date: '2026-11-20', time: '10:00', type: 'out', fund: 'cash', amount: 6_000_000, party: null, note: 'اختبار', saved: true } as never); });
    const x = build('ليش ربحي نزل أو زاد؟', s);
    const words = x.sentence.map((p) => ('text' in p ? p.text : '')).join('');
    expect(words).toMatch(/^خسرت هذا الشهر، لأن مبيعاتك (نزلت|كما كانت) ومصاريفك (زادت|كما كانت)\.$/);
    expect(x.source).toBe('تشرين الثاني حتى اليوم');
  });

  it('403: أول شهر — لا مقارنة ولا رقم', () => {
    const s = withState((st) => { st.movements = st.movements.filter((m) => m.date >= '2026-11-01'); });
    const x = build('ليش ربحي نزل أو زاد؟', s);
    expect(x.value).toBeNull();
    expect(x.compare).toBeUndefined();
    expect(x.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('هذا أول شهر لك. أقارنه بالشهر القادم حين ينتهي.');
    const root = viewOf84(x);
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
    expect(root.querySelector('.sim-ask-pair')).toBeNull();
  });

  it('503/504: شهر واحد بلا رقم ولا رسم؛ والمبالغ المخفية جملتها «والرسم يظهر حين تُظهر المبالغ»', () => {
    const s = withState((st) => { st.movements = st.movements.filter((m) => m.date >= '2026-11-01'); });
    const one = build('شو أحسن شهر ربحت فيه؟', s);
    expect(one.value).toBeNull();
    expect(one.time).toBeUndefined();
    expect(one.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('بدأت هذا الشهر، فلا شهر آخر أقارنه به.');
    const full = build('شو أحسن شهر ربحت فيه؟', owner());
    expect(full.sentenceHidden).toBeDefined();
    const shown = parts84(full, true).find((p) => p.kind === 'answer')!;
    expect('inline' in shown && shown.inline.map((t) => ('text' in t ? t.text : '')).join('')).toContain('والرسم يظهر حين تُظهر المبالغ');
  });

  it('703: أكثر من اسم — «أيهما تقصد؟» وزرا الاسمان يسألان سؤالهما الكامل', () => {
    const s = withState((st) => { st.orders.push({ id: '2099', project: 'yasmine', customer: 'رنا', content: 'توزيعة اختبار × 5', price: 50000, dueDate: '2026-12-02', time: null, durationMinutes: null, status: 'scheduled', lines: [] } as never); });
    const x = build('وين صار طلب رنا؟', s);
    expect(x.clarify).toBeDefined();
    expect(x.clarify!.options.map((o) => o.label).sort()).toEqual(['رنا', 'رنا العبادي']);
    expect(x.clarify!.options.every((o) => o.question.startsWith('وين صار طلب ') && o.question.endsWith('؟'))).toBe(true);
    expect(x.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('عندك أكثر من رنا. أيهما تقصد؟');
    const opened: string[] = [];
    const root = viewOf84(x, (t) => opened.push(t));
    const replies = [...root.querySelectorAll('.mds-ask-reply')];
    expect(replies.length).toBe(2);
    fireEvent.click(replies.find((r) => r.textContent?.includes('رنا العبادي'))!);
    expect(opened).toEqual(['ask:وين صار طلب رنا العبادي؟']);
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
  });

  it('704: لا طلب بهذا الاسم — جملة التصميم وزر «ابحث في الطلبات»', () => {
    const x = build('وين صار طلب فلان؟', owner());
    expect(x.value).toBeNull();
    expect(x.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('لا طلب باسم فلان. جرّب اسم المنتج، أو الاسم كما كتبته في الطلب.');
    expect(x.action).toEqual({ label: 'ابحث في الطلبات', target: 'screen:orders' });
    const root = viewOf84(x);
    expect(buttons(root)).toEqual(['ابحثفيالطلبات']);
    expect(root.querySelector('.mds-button--secondary')).not.toBeNull();
    expect(root.querySelector('.mds-ask-computed-link')).toBeNull();
  });

  it('205/803: الرصيد الافتتاحي غير معروف — «—» للناقص، وزر لكتابته، ولا حكم بالكفاية', () => {
    const s = withState((st) => { st.toggles = { ...st.toggles, unknownOpening: true }; });
    const money = build('كم معي الآن؟', s);
    expect(money.value).toBeNull();
    expect(money.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('لا أعرف بعد. لم تكتب كم كان في النقد حين بدأت.');
    expect(money.action!.label).toBe('اكتب كم في النقد');
    const root = viewOf84(money);
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
    expect(root.querySelector('.mds-object-row .mds-money-missing')).not.toBeNull();
    expect(buttons(root)).toEqual(['اكتبكمفيالنقد']);
    const summary = build('كيف وضعي المالي؟', s);
    expect(summary.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toBe('لا أعرف كم معك، فلم تكتب رصيدك الأول.');
    expect(summary.summary!.lines.map((l) => l.label)).toEqual(['الرصيد المتاح', 'لك عند الناس', 'عليك', 'ربح هذا الشهر']);
    expect(summary.action!.label).toBe('اكتب كم معك');
  });

  it('405: «الإعلانات زادت مبيعاتي؟» — عنوانان وصندوقا كل منهما، بلا رقم كبير ولا رسم', () => {
    const x = ask84('الإعلانات زادت مبيعاتي؟');
    expect(x.value).toBeNull();
    expect(x.compare).toBeUndefined();
    expect(x.pairs!.map((p) => p.title)).toEqual(['الإعلانات', 'المبيعات']);
    const root = viewOf84(x);
    expect(root.querySelector('.mds-ask-computed')).toBeNull();
    expect([...root.querySelectorAll('.sim-ask-why h3')].map((h) => h.textContent)).toEqual(['الإعلانات', 'المبيعات']);
    expect(root.querySelectorAll('.sim-ask-pair').length).toBe(2);
    expect(root.querySelector('.mds-chart-ranked')).toBeNull();
    expect(x.sentence.map((p) => ('text' in p ? p.text : '')).join('')).toMatch(/لا أعرف إن كان الإعلان هو السبب\.$/);
  });

  it('106: «N من طلبين» بعد «من» مجرورة، والمصدر كما في التصميم', () => {
    const x = ask84('بسلّم بالموعد؟');
    const word = (x.value as { word: string }).word;
    expect(word).not.toMatch(/من طلبان/);
    expect(x.source).toBe('الطلبات المسلّمة في آخر 3 أشهر');
  });
});
