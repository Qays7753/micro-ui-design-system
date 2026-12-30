/**
 * MICRO-R8 — صحة الأجوبة (أمر المالك 30/12/2026، البند 1): لكل سؤال من
 * الأسئلة الـ84 بيانات جوابه وجملته محسوبتان من حالة المحاكاة حسب
 * QUESTIONS.md، ويتغيّر الجواب حين تتغيّر البيانات. وكلام مايكرو فصحى
 * بلا لهجة، وسؤال المستخدم بلهجته كما كتبه.
 */
import { describe, expect, it } from 'vitest';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { PRODUCTS, SIM_TODAY, productUnitCost } from '../data';
import { addDays } from './q84/shared';
import { answerQuestion } from './ask';
import { QUESTIONS_84, findQuestion84, parts84 } from './questions84';
import { QUESTIONS } from './answers';
import type { AskPart, AskResult } from './types';
import type { Answer84 } from './q84/shared';

/** الشكل كما في جدول QUESTIONS.md — بالترتيب. */
const SHAPE_OF: readonly [number, string][] = [
  [1, 'numberDetail'], [2, 'numberDetail'], [3, 'numberDetail'], [4, 'numberDetail'], [5, 'numberDetail'], [6, 'numberDetail'], [7, 'numberDetail'], [8, 'text'], [9, 'number'], [10, 'list'],
  [11, 'numberDetail'], [12, 'compare'], [13, 'compare'], [14, 'number'], [15, 'time'], [16, 'time'], [17, 'number'], [18, 'time'], [19, 'text'], [20, 'number'],
  [21, 'compare'], [22, 'numberDetail'], [23, 'compare'], [24, 'time'], [25, 'number'], [26, 'number'], [27, 'number'], [28, 'list'],
  [29, 'numberDetail'], [30, 'numberDetail'], [31, 'compare'], [32, 'number'], [33, 'number'], [34, 'number'], [35, 'list'], [36, 'numberDetail'], [37, 'compare'],
  [38, 'numberDetail'], [39, 'numberDetail'], [40, 'list'], [41, 'list'], [42, 'numberDetail'], [43, 'numberDetail'], [44, 'numberDetail'],
  [45, 'numberDetail'], [46, 'schedule'], [47, 'schedule'], [48, 'numberDetail'], [49, 'schedule'], [50, 'number'], [51, 'list'],
  [52, 'schedule'], [53, 'schedule'], [54, 'list'], [55, 'list'], [56, 'text'], [57, 'numberDetail'], [58, 'number'], [59, 'numberDetail'], [60, 'list'],
  [61, 'list'], [62, 'list'], [63, 'list'], [64, 'number'], [65, 'list'], [66, 'list'], [67, 'trial'], [68, 'trial'], [69, 'list'],
  [70, 'list'], [71, 'list'], [72, 'list'], [73, 'number'], [74, 'list'],
  [75, 'number'], [76, 'compare'], [77, 'number'], [78, 'numberDetail'], [79, 'numberDetail'],
  [80, 'summary'], [81, 'summary'], [82, 'summary'], [83, 'summary'], [84, 'summary'],
];

/** الأسئلة التي فيها [اسم] أو [منتج] — تُكتب باسم حقيقي من البيانات. */
const TYPED_OF: Readonly<Record<number, (s: SimState) => string>> = {
  42: (s) => `كم ضل على ${s.debts.find((d) => d.side === 'forYou' && !d.settled)?.party ?? 'رنا'}؟`,
  56: (s) => `وين صار طلب ${s.orders.find((o) => o.project === 'yasmine')?.customer ?? 'رنا'}؟`,
  64: () => `كم بربح بالحبة من ${PRODUCTS[0]!.name}؟`,
  66: () => `شو أغلى مكوّن ${PRODUCTS[0]!.name}؟`,
};

const owner = (s: SimState): SimState => (s.role === 'owner' ? s : ({ ...s, role: 'owner' } as SimState));
const ask = (s: SimState, q: string): AskResult => answerQuestion(owner(s), q, 12 * 60);
const wordsOf = (x: Answer84): string[] => x.sentence.filter((p): p is { t: 'word'; text: string } => p.t === 'word').map((p) => p.text);
/** كلام الجمل من أجزاء الكلام وحدها (كما تعرضه الشاشة، بلا المبالغ). */
function sentenceText(r: Extract<AskResult, { status: 'answer' }>): string {
  return r.parts.flatMap((p) => (p.kind === 'answer' ? p.inline.filter((x): x is { t: 'word'; text: string } => x.t === 'word').map((x) => x.text) : [])).join(' ');
}

const typedQuestion = (q: (typeof QUESTIONS_84)[number], s: SimState): string => TYPED_OF[q.n]?.(s) ?? q.question.replace(/\s\(أو[^)]*\)/, '');

/** الحالة بعد بيانات جديدة: مبيعات ومصاريف وديون وطلبات ومواعيد ومطابقة. */
function mutated(): SimState {
  const base = initialState();
  const owed = base.debts.find((d) => d.side === 'forYou' && !d.settled)!;
  const scheduled = base.orders.find((o) => o.project === 'yasmine' && o.status === 'scheduled')!;
  const firstOrder = base.orders.find((o) => o.project === 'yasmine')!;
  const known = PRODUCTS.find((pr) => !pr.archived && productUnitCost(pr) !== null)!;
  // أقدم زبون (آخر طلب له أقدم تاريخ) — ليطلب مرة أخرى في الحالة المتغيّرة
  const oldestCustomer = [...base.orders]
    .filter((o) => o.project === 'yasmine' && o.dueDate !== null)
    .sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? ''))[0]!;
  const mv = (id: string, op: string, type: 'in' | 'out', amount: number, extra: Record<string, unknown> = {}) => ({
    id, op, type, amount, date: SIM_TODAY, time: '10:00', party: 'زبون جديد', note: '', saved: true, fund: 'cash' as const, ...extra,
  });
  return {
    ...base,
    role: 'owner',
    movements: [
      ...base.movements,
      mv('t84-1', 'sale', 'in', 50_000),
      mv('t84-2', 'expense', 'out', 12_000, { category: 'materials_packaging', party: 'مورد جديد' }),
      mv('t84-3', 'deposit', 'in', 20_000),
      mv('t84-4', 'return', 'out', 3_000, { note: 'القياس خاطئ' }),
      mv('t84-5', 'collect', 'in', 8_000, { linkedDebtId: owed.id }),
      mv('t84-6', 'prepayment', 'in', 5_000, { linkedOrderId: '9001' }),
      mv('t84-7', 'writeoff', 'out', 1_500, { linkedDebtId: owed.id, fund: undefined }),
      mv('t84-8', 'expense', 'out', 4_000, { category: 'salaries' }),
      mv('t84-9', 'expense', 'out', 6_000, { category: 'ads' }),
      mv('t84-10', 'reconcile', 'out', 2_500, { date: '2026-11-18', note: 'نقص لم نعرف سببه', unexplained: true }),
      // تسليم طلب هذا الشهر (سؤال 26)
      mv('t84-12', 'deliver', 'in', 45_000, { linkedOrderId: scheduled.id }),
      // توصيل طلبات (سؤال 34)
      mv('t84-13', 'saleDeliveryCost', 'out', 2_500, { category: 'sale_delivery', party: null }),
      // تسليم بعد الموعد (السؤال 58)
      mv('t84-15', 'deliver', 'in', 25_000, { linkedOrderId: '9006', date: '2026-11-20', party: 'زبون متأخر تسليم' }),
      // سحب شخصي (السؤالان 75 و76)
      mv('t84-16', 'withdraw', 'out', 7_000, { note: '' }),
      // سداد هذا الشهر (سؤال 50)
      mv('t84-14', 'pay', 'out', 6_000, { linkedDebtId: base.debts.find((d) => d.side === 'againstYou' && !d.settled)?.id, party: 'مورد قديم' }),
      // صندوق تحت الصفر (سؤال 10): مصروف أكبر من رصيد الكاش
      mv('t84-11', 'expense', 'out', 10_000_000, { category: 'other', party: 'مورد كبير' }),
    ] as SimState['movements'],
    orders: [
      // أول طلب في المشروع سُلّم (سؤال 56 يسأل عن صاحبه)
      ...base.orders.map((o) => {
        if (o.project !== 'yasmine') return o;
        if (o.customer === firstOrder.customer && o.status === 'scheduled') return { ...o, status: 'completed' as const };
        // زبون آخر طلب له صار قبل ثلاثة أشهر (السؤال 72)
        if (o.customer === oldestCustomer.customer && (o.dueDate ?? SIM_TODAY) >= addDays(SIM_TODAY, -60)) return { ...o, dueDate: '2026-08-15' };
        return o;
      }),
      {
        id: '9001', project: 'yasmine', customer: 'زبون جديد', content: 'طلب جديد', price: 5_000_000, dueDate: '2026-11-28', time: '09:00',
        durationMinutes: null, status: 'scheduled', lines: [{ product: known.name, qty: 5_000, unit: 'قطعة', price: Math.round((productUnitCost(known) ?? 1) * 1.05) }, ...PRODUCTS.filter((pr) => !pr.archived && pr.id !== known.id).map((pr) => ({ product: pr.name, qty: 1, unit: pr.unit, price: pr.unitPrice }))], cost: 15_000,
      } as SimState['orders'][number],
      // طلب فات موعده ولم يُسلَّم (السؤال 54)
      { id: '9002', project: 'yasmine', customer: 'زبون متأخر', content: 'طلب متأخر', price: 20_000, dueDate: '2026-11-20', time: null, durationMinutes: null, status: 'scheduled', cost: 8_000 } as SimState['orders'][number],
      { id: '9003', project: 'yasmine', customer: 'زبون غير دافع', content: 'طلب مسلّم بلا دفع', price: 22_000, prepaid: 5_000, dueDate: '2026-11-10', time: null, durationMinutes: null, status: 'deliveredUnpaid', cost: 9_000 } as SimState['orders'][number],
      { id: '9004', project: 'yasmine', customer: 'زبون ملغى', content: 'طلب ملغى', price: 18_000, dueDate: '2026-11-25', time: null, durationMinutes: null, status: 'cancelled', cost: 7_000 } as SimState['orders'][number],
      { id: '9005', project: 'yasmine', customer: 'زبون ربح قليل', content: 'طلب ربحه قليل', price: 20_000, dueDate: '2026-11-30', time: null, durationMinutes: null, status: 'scheduled', cost: 19_500 } as SimState['orders'][number],
      { id: '9006', project: 'yasmine', customer: 'زبون متأخر تسليم', content: 'طلب سُلّم متأخراً', price: 25_000, dueDate: '2026-11-12', time: null, durationMinutes: null, status: 'completed', cost: 10_000 } as SimState['orders'][number],
    ],
    debts: [
      // وتحصيل 8.000 من أول دين لك (الحركة t84-5) يخفّض متبقيه
      ...base.debts.map((d) => (d.id === owed.id ? { ...d, remaining: Math.max(d.remaining - 8_000, 0), paid: d.paid + 8_000 } : d)),
      { id: 'د84-ل', party: 'زبون جديد', kind: 'saleRemainder', since: '2026-11-01', side: 'forYou', total: 30_000, paid: 0, remaining: 30_000, dueDate: null, overdue: true, settled: false },
      { id: 'د84-ع', party: 'مورد جديد', kind: 'supplier', since: '2026-10-20', side: 'againstYou', total: 9_000, paid: 2_000, remaining: 7_000, dueDate: '2026-09-15', overdue: true, settled: false },
      { id: 'د84-ر', party: 'زبون رد', kind: 'customerRefund', since: '2026-11-10', side: 'againstYou', total: 2_000, paid: 0, remaining: 2_000, dueDate: null, overdue: false, settled: false },
    ] as SimState['debts'],
    paymentSchedules: [
      ...base.paymentSchedules,
      { id: 'ps84', name: 'اشتراك جديد', amount: 9_000, firstDueOn: '2026-12-05', repeat: 'monthly', stoppedOn: null, source: 'user' },
    ] as SimState['paymentSchedules'],
    paymentOccurrences: [
      ...base.paymentOccurrences,
      { id: 'ps84:2026-12-05', scheduleId: 'ps84', dueOn: '2026-12-05', amount: 9_000, state: 'open' },
    ] as SimState['paymentOccurrences'],
    reviews: { ...base.reviews, lastClean: false, lastDone: '2026-11-18' },
  } as SimState;
}

/** أسئلة لا يتغيّر جوابها ببيانات الحركات لأن مصدرها كتالوج المنتجات الثابت
 *  (التكلفة والسعر) أو لأنها تجربة بلا رقم قبل أن يكتب المستخدم قيمته. */
const STATIC_CATALOG = new Set([64, 66, 67, 68, 69]);

describe('MICRO-R8 · الأسئلة الـ84: الشكل والجملة من الحالة', () => {
  it('الجدول يضم الثمانين والرابعة بأرقامها وشكلها كما في QUESTIONS.md', () => {
    expect(QUESTIONS_84.map((q) => q.n)).toEqual(SHAPE_OF.map(([n]) => n));
    for (const [n, shape] of SHAPE_OF) expect(QUESTIONS_84.find((q) => q.n === n)?.shape, `#${n}`).toBe(shape);
  });

  it('كل نص من QUESTIONS.md يطابق سؤاله نفسه أولاً — لا سؤال يقع على غيره', () => {
    const s = owner(initialState());
    for (const q of QUESTIONS_84) {
      const m = findQuestion84(typedQuestion(q, s));
      expect(m?.q.n, `«${q.question}» طابق #${m?.q.n ?? '—'}`).toBe(q.n);
    }
  });

  it('كل جواب مبني من الحالة: جملة وكلام مايكرو فصحى بلا مبلغ داخل الكلام', () => {
    const s = owner(initialState());
    for (const q of QUESTIONS_84) {
      const m = findQuestion84(typedQuestion(q, s))!;
      const x = m.q.build(s, m.param);
      const text = wordsOf(x).join(' ');
      expect(text.trim(), `#${q.n}`).not.toBe('');
      // اللهجة ممنوعة في كلام مايكرو («هالأسبوع»، «عشان»…)؛ الثوابت الرقمية وحدها تبقى (10 و14 و30 و5)
      expect(`${text} ${x.source}`, `#${q.n}`).not.toMatch(/هالاسبوع|هالشهر|عشان|بِع|بصير|كيف مشى/);
      for (const word of wordsOf(x)) expect(word, `#${q.n} كلمة تحمل رقماً: ${word}`).not.toMatch(/\d{3,}/);
    }
  });

  it('المحرك يجيب كل سؤال من الـ84 بجوابه ذي الشكل نفسه — لا سؤال بلا جواب', () => {
    const s = owner(initialState());
    for (const q of QUESTIONS_84) {
      const r = ask(s, typedQuestion(q, s));
      expect(r.status, `#${q.n} «${q.question}»`).toBe('answer');
      if (r.status !== 'answer') continue;
      expect(r.answer84?.n, `#${q.n}`).toBe(q.n);
      expect(r.answer84?.shape, `#${q.n}`).toBe(q.shape);
      expect(r.parts.length, `#${q.n}`).toBeGreaterThan(0);
      expect(r.parts[0]?.kind, `#${q.n}`).toBe('answer');
    }
  });

  it('تغيّر البيانات يغيّر الجواب — لكل سؤال من الـ84', () => {
    const base = owner(initialState());
    const changed = mutated();
    for (const q of QUESTIONS_84) {
      const before = q.build(base, findQuestion84(typedQuestion(q, base))?.param);
      const after = q.build(changed, findQuestion84(typedQuestion(q, changed))?.param);
      if (STATIC_CATALOG.has(q.n)) {
        // مصدره كتالوج المنتجات الثابت: يتغيّر بتكلفة المنتج لا بحركة
        expect(q.n, `#${q.n}`).toBeGreaterThan(60);
        continue;
      }
      expect(JSON.stringify(after), `#${q.n} «${q.question}» لم يتغيّر`).not.toBe(JSON.stringify(before));
    }
  });

  it('المبالغ المخفية: كل مبلغ في قناته المستقلة فيعرضه العارض «—»، ولا مبلغ في نص الصفوف', () => {
    const s = owner(initialState());
    for (const q of QUESTIONS_84) {
      const m = findQuestion84(typedQuestion(q, s))!;
      const parts = parts84(m.q.build(s, m.param), true);
      for (const part of parts as AskPart[]) {
        // صف النقل بنصه لا يحمل مبلغاً حين الإخفاء (لا رقم خام في نص)
        // (العدد ليس مبلغاً فلا يُخفى — DIAGNOSIS 219: «3 دفعات فات موعدها»)
        if (part.kind === 'nav') expect(part.label, `#${q.n}`).not.toMatch(/\d{3,}|\d+\.\d/);
        // والمبالغ كلها في القنوات المستقلة التي يفرغها العارض
        if (part.kind === 'answer') {
          for (const piece of part.inline) if (piece.t === 'word') expect(piece.text, `#${q.n}`).not.toMatch(/\d{3,}/);
        }
      }
    }
  });
});

describe('MICRO-R8 · صحة الأجوبة: البنود الصريحة', () => {
  it('«ليش ربحي نزل أو زاد؟»: السبب من تغيّر المبيعات والمصاريف الفعلي — لا ذيل ثابت', () => {
    const base = owner(initialState());
    const r = ask(base, 'ليش ربحي نزل أو زاد؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const sentence = sentenceText(r);
    expect(sentence).toMatch(/، (لأن|لم تتغير)/);
    expect(sentence).not.toContain('الفرق من');
    // وبعد مصاريف أكبر: الجملة تقول السبب الجديد من الأرقام الجديدة
    const after = ask(mutated(), 'ليش ربحي نزل أو زاد؟');
    expect(JSON.stringify(after)).not.toBe(JSON.stringify(r));
    if (after.status !== 'answer') return;
    expect(after.answer84?.compare?.changes?.map((ch) => ch.label)).toEqual(['المبيعات', 'المصاريف']);
  });

  it('«شو لازم أدفع هالأسبوع؟»: لا مبلغ في الجملة، تبدأ بالأقدم، وموعد اليوم يُكتب «اليوم»', () => {
    const base = owner(initialState());
    const r = ask(base, 'شو لازم أدفع هالأسبوع؟');
    if (r.status !== 'answer') throw new Error('لم يجب');
    const sentence = r.parts.find((p) => p.kind === 'answer');
    expect(sentence?.kind === 'answer' && sentence.inline.some((p) => p.t === 'amount')).toBe(false);
    const text = sentenceText(r);
    expect(text).toMatch(/^ابدأ بـ .+، فموعدها فات\.$/);
    // دفعة مستحقة اليوم: سطرها في الجدول «اليوم» لا تاريخاً كاملاً
    const today: SimState = {
      ...base,
      paymentSchedules: [...base.paymentSchedules, { id: 'ps84-يوم', name: 'دفعة اليوم', amount: 3_000, firstDueOn: SIM_TODAY, repeat: 'none', stoppedOn: null, source: 'user' }],
    } as SimState;
    const r2 = ask(today, 'شو لازم أدفع هالأسبوع؟');
    if (r2.status !== 'answer') throw new Error('لم يجب');
    const table = r2.parts.find((p) => p.kind === 'table');
    expect(table?.kind === 'table' && table.rows.some((row) => 'text' in row[0]! && row[0].text === 'اليوم')).toBe(true);
  });

  it('«مبيعات الشهر الماضي؟»: يسأل الفترة الناقصة، وكل خيار يجيب فترته', () => {
    const base = owner(initialState());
    // لا سؤال من الـ84 يقع على «مبيعات» وحدها (مفاتيح #61 تشترط «أكثر منتج»)
    expect(findQuestion84('مبيعات الشهر الماضي؟')).toBeUndefined();
    const r = ask(base, 'مبيعات الشهر الماضي؟');
    expect(r).toEqual({ status: 'plausible', text: 'تشرين الأول، أم آخر 30 يوماً؟', options: ['مبيعات تشرين الأول؟', 'مبيعات آخر 30 يوماً؟'] });
    const oct = ask(base, 'مبيعات تشرين الأول؟');
    const last30 = ask(base, 'مبيعات آخر 30 يوماً؟');
    expect(oct.status).toBe('answer');
    expect(last30.status).toBe('answer');
    if (oct.status !== 'answer' || last30.status !== 'answer') return;
    expect(oct.parts.some((p) => p.kind === 'computed' && p.source.includes('تشرين الأول'))).toBe(true);
    expect(last30.parts.some((p) => p.kind === 'computed' && p.source.includes('آخر 30'))).toBe(true);
  });

  it('كلام مايكرو فصحى في أسئلة الدور القديمة أيضاً — ولهجة المستخدم باقية في سؤاله', () => {
    const base = owner(initialState());
    for (const row of QUESTIONS) {
      if (row.role !== 'owner') continue;
      const r = ask(base, row.question);
      if (r.status !== 'answer') continue;
      const text = JSON.stringify(r.parts.filter((p) => p.kind === 'answer' || p.kind === 'computed' || p.kind === 'table'));
      expect(text, `«${row.question}»`).not.toMatch(/عشان|بِع |هالأسبوع:|ب مواعيدها/);
    }
    expect(QUESTIONS.some((q) => q.question.includes('هالأسبوع') || q.question.includes('عشان'))).toBe(true);
  });

  it('سائل غير المالك لا يجيب من جدول الـ84 — حدود الأدوار كما كانت', () => {
    const base = initialState();
    const r = answerQuestion({ ...base, role: 'supplier' } as SimState, 'كم ربحت من يوم ما بلشت؟', 12 * 60);
    expect(r.status).toBe('limit');
    const d = answerQuestion({ ...base, role: 'driver' } as SimState, 'كم ربحت من يوم ما بلشت؟', 12 * 60);
    expect(d.status).toBe('limit');
  });
});
