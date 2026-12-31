/**
 * صدق أرقام «اسأل مايكرو» — الاختبار الدائم (أمر المالك 27/12/2026، الجزء 1).
 * البيانات صارت Zman Greens وفي اليوم 13 طلباً — والمطلوب أن يقول «اسأل»
 * الرقم نفسه الذي تعرضه الشاشة. كل مقارنة هنا من مصدر الشاشة في البيانات
 * (المحددات التي ترسم الشاشات في data/index.ts) لا برقم مكتوب بيد:
 *
 * 1) الجدول: كل سؤال مقترح وكل جواب والشاشة التي تعرض الرقم نفسه —
 *    يُكتب في reports/ask-truth/answers-screens.md من البناء نفسه في كل
 *    تشغيل، فالجدول الدليل قياسٌ لا كتابة.
 * 2) كل جواب == محدد شاشته على الحالة الحية: قبل أي حركة، وبعد حفظ بيع
 *    من «اسأل»، وبعد «تراجع» — الثلاثة يقارنون بالمحددات نفسها.
 * 3) الشاشات تعرض الأرقام نفسها التي يقولها «اسأل» (على البناء كاملاً:
 *    مشروعي الآن والمالية والمحادثة فوقهما).
 * 4) رحلة كاملة من «اسأل»: بيع 25 دينار لرنا العبادي من الكاش ثم
 *    «تراجع» — الجواب والشاشة يتغيران معاً في المرتين.
 * 5) لا رقم احتياطي مخترع (لا ?? 0 ولا || 0)؛ المفقود «—»؛ ومع إخفاء
 *    المبالغ لا يظهر مبلغ في الجواب ولا في قارئ الشاشة ولا في «انسخ»،
 *    والنسبة تسقط كما تسقط في الشاشة، والعدد يبقى (ليس مبلغاً).
 * 6) السائق والمورد والزائر لا يرون أرقام المالك.
 */
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useEffect, useState } from 'react';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { AmountVisibilityProvider, pluralAr } from '@micro/ds';
import { App } from '../App';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { reducer } from '../state/reducer';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { AskWatcher } from '../motion/askWatcher';
import { AskJourneyToast, AskScreen, __resetAskSession } from './AskScreen';
import { __resetAskJourney } from './journey';
import { answerQuestion, availableQuestions } from './ask';
import { moneyText } from '../screens/parts';
import { TodayScreen } from '../screens/owner/TodayScreen';
import {
  DEBTS,
  FUNDS,
  MOVEMENTS,
  ORDERS,
  SIM_TODAY,
  WEEK_END,
  WEEK_START,
  debtsSummary,
  fundBalance,
  incomeBetween,
  orderStatusOf,
  outBetween,
  totalBalance,
} from '../data';
import type { Debt, Movement, Order } from '../data';
import type { AskPart, AskResult } from './types';
import answersSource from './answers.ts?raw';
import { daySalesOf as figuresDaySalesOf } from '../indicators/figures';

/** جذر المستودع من cwd (سكربتات الفحوص تعمل من ds/sim): أول أبٍ فيه
 *  أدوات المستودع — فلا يتأثر الجدول بموضع تشغيل الفاحص. */
function repoRootOf(): string {
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (existsSync(resolve(dir, 'tools/sandbox-setup.sh'))) return dir;
    dir = dirname(dir);
  }
  return process.cwd();
}
const TABLE_PATH = resolve(repoRootOf(), 'reports/ask-truth/answers-screens.md');

const S = () => initialState();
const NOON = 12 * 60;

/** سؤال المالك على الحالة الحية — يفشل الاختبار إن لم يكن جواباً. */
function askOwner(state: SimState, question: string): Extract<AskResult, { status: 'answer' }> {
  const r = answerQuestion({ ...state, role: 'owner', project: state.project ?? 'yasmine' } as SimState, question, NOON);
  expect(r.status, `«${question}»`).toBe('answer');
  return r as Extract<AskResult, { status: 'answer' }>;
}

/** كل المبالغ في الجواب بترتيبه: الجملة، فالنتيجة، فالجدول، فالبطاقة. */
function amountsOf(parts: readonly AskPart[]): number[] {
  const out: number[] = [];
  for (const part of parts) {
    if (part.kind === 'answer') for (const p of part.inline) if (p.t === 'amount') out.push(p.fils);
    if (part.kind === 'computed') out.push(part.fils);
    if (part.kind === 'table') for (const row of part.rows) for (const c of row) if ('amount' in c) out.push(c.amount);
    if (part.kind === 'draft') out.push(part.amount);
  }
  return out;
}

/** كل الأعداد في قناة العدّ المستقلة (DIAGNOSIS 219). */
function countsOf(parts: readonly AskPart[]): number[] {
  const out: number[] = [];
  for (const part of parts) {
    if (part.kind === 'answer') for (const p of part.inline) if (p.t === 'count') out.push(p.n);
  }
  return out;
}

/** كلمات الجواب كلها (لتحرّي الأرقام فوق الكلمات). */
function wordsOf(parts: readonly AskPart[]): string {
  const out: string[] = [];
  for (const part of parts) {
    if (part.kind === 'answer') for (const p of part.inline) if (p.t === 'word') out.push(p.text);
    if (part.kind === 'limit') out.push(part.text);
  }
  return out.join(' ');
}

// ── مصادر الشاشات من البيانات — المحددات نفسها التي ترسم الشاشات ────────

const openForYouOf = (debts: readonly Debt[]) => debts.filter((d) => !d.settled && d.side === 'forYou');
const openAgainstOf = (debts: readonly Debt[]) => debts.filter((d) => !d.settled && d.side === 'againstYou');
const overdueOf = (debts: readonly Debt[]) => openForYouOf(debts).filter((d) => d.overdue);
const overdueOrdersOf = (orders: readonly Order[]) => orders.filter((o) => orderStatusOf(o) === 'overdue');
/** مشروعي الآن «اليوم» وشاشة الطلبات: المجدولة المستحقة اليوم وحدها. */
const todayScheduledOf = (orders: readonly Order[]) =>
  orders.filter((o) => orderStatusOf(o) === 'scheduled' && o.dueDate === SIM_TODAY);
/** بطل «مبيعات اليوم»: الدالة الواحدة في indicators/figures (B8 —
 *  البيع المسلَّم حركة «تسليم» بثمنه كاملاً)؛ كان هنا نسخة تحسب «بيع»
 *  وحده فخالف الجواب البطاقة. */
const daySalesOf = (movements: readonly Movement[]) => figuresDaySalesOf(movements, SIM_TODAY);
const yesterdayIsoOf = (iso: string): string => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
};
const weekDaysTotalsOf = (movements: readonly Movement[]) =>
  [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = new Date(`${WEEK_START}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + i);
    const iso = d.toISOString().slice(0, 10);
    return movements
      .filter((m) => m.saved && m.type === 'in' && m.date === iso)
      .reduce((t, m) => t + m.amount, 0);
  });
const month = SIM_TODAY.slice(0, 7);
const topPayersOf = (movements: readonly Movement[]) => {
  const map = new Map<string, { total: number; ids: string[] }>();
  for (const m of movements) {
    if (!m.saved || m.type !== 'in' || !m.party || !m.date.startsWith(month)) continue;
    const entry = map.get(m.party) ?? { total: 0, ids: [] };
    entry.total += m.amount;
    entry.ids.push(m.id);
    map.set(m.party, entry);
  }
  return [...map.entries()]
    .map(([party, v]) => ({ party, total: v.total, ids: [...v.ids] }))
    .sort((x, y) => y.total - x.total);
};

// ── الجدول: كل سؤال مقترح، وأرقام جوابه، والشاشة التي تعرض الرقم نفسه ──

interface TruthRow {
  q: string;
  screen: string;
  /** مصدر الشاشة من البيانات على الحالة نفسها — بترتيب مبالغ الجواب. */
  source: (s: SimState) => number[];
  /** الأعداد في قناة العد (لا مبالغ) — إن كان للجواب عدد في قناته. */
  sourceCounts?: (s: SimState) => number[];
}

const TRUTH_ROWS: readonly TruthRow[] = [
  {
    q: 'كم دخل هذا الأسبوع؟',
    screen: 'المالية — رسم «دخل هذا الأسبوع» (WeekBars على weekDays) وبطاقة «هذا الأسبوع»',
    source: (s) => {
      const week = incomeBetween(s.movements, WEEK_START, WEEK_END);
      return [week.total, week.total, ...weekDaysTotalsOf(s.movements)];
    },
  },
  {
    q: 'كم في الصناديق الآن؟',
    screen: 'المالية — البطل وشبكة الصناديق (fundBalance/totalBalance)',
    source: (s) => [
      totalBalance(s.movements),
      totalBalance(s.movements),
      ...FUNDS.map((f) => fundBalance(s.movements, f.id)),
    ],
  },
  {
    q: 'كم رصيدي الآن؟',
    screen: 'مشروعي الآن — بطاقة «الرصيد المتاح» (totalBalance) وسطرها «في صندوقين»',
    source: (s) => [totalBalance(s.movements), totalBalance(s.movements)],
  },
  {
    q: 'كم مبيعات اليوم؟',
    screen: 'مشروعي الآن — بطل «مبيعات اليوم» (حركات «بيع» اليوم وحدها)',
    source: (s) => [daySalesOf(s.movements), daySalesOf(s.movements)],
  },
  {
    q: 'كم خرج هذا الأسبوع؟',
    screen: 'المالية — بطاقة «هذا الأسبوع» (الخرج من outBetween والصافي دخل−خرج)',
    source: (s) => {
      const out = outBetween(s.movements, WEEK_START, WEEK_END);
      const income = incomeBetween(s.movements, WEEK_START, WEEK_END);
      return [out.total, income.total - out.total, out.total];
    },
  },
  {
    q: 'مين عليه دين لي؟',
    screen: 'المالية — مجموعة «لك» (debtsSummary.forYou وصفوفها)',
    source: (s) => [debtsSummary(s.debts).forYou, ...openForYouOf(s.debts).map((d) => d.remaining)],
  },
  {
    q: 'كم ديوني؟',
    screen: 'المالية — مجموعة «عليك» (debtsSummary.againstYou وصفوفها)',
    source: (s) => [debtsSummary(s.debts).againstYou, ...openAgainstOf(s.debts).map((d) => d.remaining)],
    sourceCounts: (s) => [openAgainstOf(s.debts).length],
  },
  {
    q: 'شو عندي اليوم؟',
    screen: 'مشروعي الآن — قسم «اليوم» وشاشة «الطلبات» (المجدولة المستحقة اليوم)',
    source: () => [],
    sourceCounts: (s) => [todayScheduledOf(s.orders).length],
  },
  {
    q: 'شو المتأخر؟',
    screen: 'مشروعي الآن — شارة «متأخر» على بطاقة «لك»، و«يتطلب إجراءً» في المالية، وقسم «المتأخرة»',
    source: (s) => [overdueOf(s.debts).reduce((t, d) => t + d.remaining, 0), ...overdueOf(s.debts).map((d) => d.remaining)],
  },
  {
    q: 'مين أكثر زبون دفع هالشهر؟',
    screen: 'من البيانات مباشرة (ترتيب أطراف الشهر) — لا شاشة تعرضه فيتيمم بالمحدد نفسه',
    source: (s) => {
      const ranked = topPayersOf(s.movements);
      return [ranked[0]!.total, ranked[0]!.total, ...ranked.slice(0, 3).map((r) => r.total)];
    },
    sourceCounts: (s) => [topPayersOf(s.movements)[0]!.ids.length],
  },
];

/** مقارنة سؤالٍ بمصدر شاشته على حالة — لا رقم مكتوب بيد. */
function expectTruth(state: SimState) {
  for (const row of TRUTH_ROWS) {
    const r = askOwner(state, row.q);
    const expected = row.source(state);
    const got = amountsOf(r.parts);
    expect(got, `مبالغ «${row.q}»`).toEqual(expected);
    if (row.sourceCounts) {
      expect(countsOf(r.parts), `أعداد «${row.q}»`).toEqual(row.sourceCounts(state));
    }
  }
  // س4: صفوف جدوله بعدد طلبات اليوم نفسه
  const s4 = askOwner(state, 'شو عندي اليوم؟');
  const table4 = s4.parts.find((p) => p.kind === 'table')!;
  expect(table4.rows).toHaveLength(todayScheduledOf(state.orders).length);
  // س3/س15: عدد الأطراف في الجملة — كلمات مانج للأعداد الصغيرة، وقناة
  // العدّ لما فوقها (DIAGNOSIS 219)، والمجموع في كليهما من debtsSummary
  const forYou = openForYouOf(state.debts);
  const s3 = askOwner(state, 'مين عليه دين لي؟');
  expect(wordsOf(s3.parts)).toContain(partyWordFor(forYou.length, 'زبون'));
  const overdue = overdueOf(state.debts);
  const s15 = askOwner(state, 'شو المتأخر؟');
  if (overdue.length === 0) {
    expect(wordsOf(s15.parts)).toContain('لا متأخر لك');
  } else if (overdue.length === 1) {
    expect(wordsOf(s15.parts)).toContain('مبلغ متأخر واحد');
    expect(wordsOf(s15.parts)).toContain(overdue[0]!.party);
  } else if (overdue.length === 2) {
    expect(wordsOf(s15.parts)).toContain('متأخران');
  } else {
    expect(countsOf(s15.parts)).toContain(overdue.length);
  }
  // الطلبات المتأخرة مع مستحقات المتأخر في الجواب (البذرة: صفر منها)
  const overdueOrders = overdueOrdersOf(state.orders);
  if (overdueOrders.length > 0) {
    expect(wordsOf(s15.parts)).toContain('طلب');
  } else {
    expect(wordsOf(s15.parts)).not.toContain('طلبات متأخرة');
  }
}

/** كلمة العدد الصحيح للأطراف كما في الشاشات (كلمات مانج لا أرقام). */
function partyWordFor(n: number, noun: string): string {
  if (n === 1) return `${noun} واحد`;
  if (n === 2) return noun === 'زبون' ? 'زبونين' : 'طرفين';
  if (n === 3) return noun === 'زبون' ? 'ثلاثة زبائن' : 'ثلاثة أطراف';
  return String(n);
}

describe('صدق أرقام «اسأل» · الجدول والمقارنة الدائمة', () => {
  test('كل جواب == مصدر شاشته من البيانات على البذرة الحية', () => {
    expectTruth(S());
  });

  test('الجدول يُكتب من البناء نفسه (reports/ask-truth/answers-screens.md)', () => {
    const state = S();
    const lines: string[] = [];
    lines.push('# جدول صدق أرقام «اسأل مايكرو» — قياس من البناء');
    lines.push('');
    lines.push(`اليوم المثبت: \`${SIM_TODAY}\` — بيانات Zman Greens (القرار 92). كل رقم في العمود الثالث`);
    lines.push('محسوب بمحددات الشاشات نفسها (data/index.ts) على الحالة الحية، والعمود الرابع');
    lines.push('الشاشة التي تعرض الرقم نفسه. يُعاد توليد هذا الجدول مع كل تشغيل');
    lines.push('لاختبار `askTruth` فلا يهرم مع البيانات.');
    lines.push('');
    lines.push('| السؤال المقترح | الرقم الذي يقوله «اسأل» | مصدر الشاشة من البيانات | الشاشة التي تعرض الرقم نفسه |');
    lines.push('|---|---|---|---|');
    for (const row of TRUTH_ROWS) {
      const r = askOwner(state, row.q);
      const expected = row.source(state);
      const got = amountsOf(r.parts);
      expect(got, row.q).toEqual(expected);
      const shown = got.length ? moneyText(expected[0]!) : '—';
      const counts = row.sourceCounts?.(state) ?? countsOf(r.parts);
      const countsText = counts.length ? ` (عدد: ${counts.join('، ')})` : '';
      lines.push(`| ${row.q} | ${shown}${countsText} | ${expected.map((n) => moneyText(n)).join('، ')} | ${row.screen} |`);
    }
    // الأسئلة التي لا تحمل أرقام شاشات: المسودتان (نية من كلام المستخدم)
    // والحدّان والمهام وطلب بعينه — ليكون الجدول كل الأسئلة المقترحة.
    const s6 = askOwner(state, 'سجّل مصروف 7 دنانير طباعة من الدرج');
    const s7 = askOwner(state, 'سجّل بيع 25 دينار لرنا العبادي');
    lines.push(`| سجّل مصروف 7 دنانير طباعة من الدرج | مسودة: ${moneyText(amountsOf(s6.parts)[0]!)} | نية المستخدم من كلام سؤاله — لا رقم شاشة | رحلة البطاقة في «اسأل» (البطاقة نفسها هي المراجعة) |`);
    lines.push(`| سجّل بيع 25 دينار لرنا العبادي | مسودة: ${moneyText(amountsOf(s7.parts)[0]!)} | نية المستخدم من كلام سؤاله — لا رقم شاشة | رحلة البطاقة في «اسأل» (الصندوق ناقص يُسأل) |`);
    const s9 = answerQuestion({ ...state, role: 'owner' } as SimState, 'كم ربحت هالشهر؟', NOON);
    // بند 3 (أمر المالك 30/12/2026): الربح يُجاب من حساب المؤشرات نفسه
    expect(s9.status).toBe('answer');
    lines.push(`| كم ربحت هالشهر؟ | ${moneyText(amountsOf((s9 as { parts: AskPart[] }).parts)[0]!)} | حساب الربح المعروض في المؤشرات (صافي المبيعات ناقص المصاريف) | المؤشرات (البطاقة «ربح») |`);
    const s10 = answerQuestion({ ...state, role: 'driver' } as SimState, 'شو مهامي اليوم؟', NOON);
    expect(s10.status).toBe('answer');
    const mine = state.deliveries.filter((d) => d.driver === 'عمر الزعبي' && d.status === 'inProgress');
    // عدّ المهام: كلمات للأعداد الصغيرة وقناة العدّ لما فوقها (219)
    expect(mine.length > 2 ? countsOf((s10 as { parts: AskPart[] }).parts) : []).toEqual(
      mine.length > 2 ? [mine.length] : [],
    );
    if (mine.length === 1) expect(wordsOf((s10 as { parts: AskPart[] }).parts)).toContain('مهمة جارية');
    lines.push(`| شو مهامي اليوم؟ (السائق) | عدد: ${mine.length} | توصيلاته الجارية وحدها | شاشة التوصيل للسائق |`);
    const s5 = askOwner(state, 'وين طلب 1175؟');
    expect(amountsOf(s5.parts)).toEqual([]);
    lines.push('| وين طلب 1175؟ | لا مبالغ — حالة الطلب وموعد تسليمه | حالة الطلب من الخمس (orderStatusOf) | صفحة الطلب نفسها |');
    mkdirSync(dirname(TABLE_PATH), { recursive: true });
    writeFileSync(TABLE_PATH, `${lines.join('\n')}\n`, 'utf-8');
    expect(TABLE_PATH.endsWith('answers-screens.md')).toBe(true);
  });

  test('بعد حفظ بيع من «اسأل» كل جواب يعاد من الحالة الجديدة، وبعد «تراجع» يعود', () => {
    // نية س7 من كلام السؤال نفسه: بيع 25 دينار لرنا العبادي (الملحق §5.3)
    const SALE: { type: 'in'; fund: 'cash'; amount: number; party: string; note: string } = {
      type: 'in',
      fund: 'cash',
      amount: 25_000,
      party: 'رنا العبادي',
      note: 'بيع',
    };
    const before = S();
    const saved = reducer(before, { type: 'movement/save', input: SALE });
    const id = saved.movements[saved.movements.length - 1]!.id;
    expectTruth(before);
    // بعد البيع: الجواب والشاشة (المحددات) يتغيران معاً
    expectTruth(saved);
    expect(totalBalance(saved.movements)).toBe(totalBalance(before.movements) + SALE.amount);
    expect(daySalesOf(saved.movements)).toBe(daySalesOf(before.movements) + SALE.amount);
    // وبعد «تراجع»: يعودان معاً
    const undone = reducer(saved, { type: 'movement/undo', id });
    expectTruth(undone);
    expect(totalBalance(undone.movements)).toBe(totalBalance(before.movements));
    expect(daySalesOf(undone.movements)).toBe(daySalesOf(before.movements));
  });
});

// ── الشاشات تعرض الأرقام نفسها (على البناء كاملاً) ──────────────────────

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  await act(async () => {
    await new Promise((r) => setTimeout(r, 80));
  });
}

/** كلمة «متأخر» كما تكتبها بطاقة «لك» (pluralAr بنفس الكلمات). */
function overdueWordOf(n: number): string {
  return pluralAr(n, { zero: 'لا متأخر', one: 'مبلغ متأخر واحد', two: 'متأخران', few: 'متأخرة', many: 'متأخراً' });
}

describe('صدق أرقام «اسأل» · الشاشة والمحادثة يقولان الرقم نفسه', () => {
  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    window.history.replaceState({}, '');
    __resetAskSession();
    __resetAskJourney();
  });

  test(
    'مشروعي الآن والمالية والمحادثة فوقهما — نفس الأرقام',
    async () => {
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));

    // ── مشروعي الآن: معك الآن، ومبيعات اليوم، وشارة «متأخر» ──
    const total = totalBalance(MOVEMENTS);
    const sales = daySalesOf(MOVEMENTS);
    const overdueWord = overdueWordOf(overdueOf(DEBTS).length);
    const todayBody = await waitFor(
      () => document.querySelector('[data-sim-screen-body="today"]') as HTMLElement,
      { timeout: 4000 },
    );
    expect(todayBody.textContent).toContain(moneyText(total)); // بطاقة «الرصيد المتاح»
    expect(todayBody.textContent).toContain(moneyText(sales)); // بطل «مبيعات اليوم»
    expect(todayBody.textContent).toContain(overdueWord); // شارة «مبلغ متأخر واحد»
    expect(todayBody.textContent).toContain(FUNDS.length === 2 ? 'في صندوقين' : 'في صناديق');

    // ── المالية: الصندوقان ولك وعليك ──
    const summary = debtsSummary(DEBTS);
    const financeTab = [...document.querySelectorAll('.mds-tab-bar button')].find(
      (b) => b.textContent === 'المالية',
    )!;
    await press(financeTab);
    const financeBody = await waitFor(
      () => document.querySelector('[data-sim-screen-body="finance"]') as HTMLElement,
      { timeout: 4000 },
    );
    expect(financeBody.textContent).toContain(moneyText(total));
    for (const f of FUNDS) expect(financeBody.textContent).toContain(moneyText(fundBalance(MOVEMENTS, f.id)));
    expect(financeBody.textContent).toContain(moneyText(summary.forYou));
    expect(financeBody.textContent).toContain(moneyText(summary.againstYou));

    // ── «اسأل» فوق الشاشات: أجوبته تحمل الأرقام نفسها ──
    const askBtn = await waitFor(() => screen.getByRole('button', { name: 'اسأل مايكرو' }), { timeout: 4000 });
    await press(askBtn);
    const field = () => screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    const send = async (q: string) => {
      fireEvent.change(field(), { target: { value: q } });
      const btn = screen.getByRole('button', { name: 'أرسل' });
      fireEvent.pointerDown(btn, { pointerId: 1 });
      fireEvent.pointerUp(btn, { pointerId: 1 });
      await act(async () => {
        await new Promise((r) => setTimeout(r, 1600)); // مهلة التفكير 1200
      });
    };
    const conv = () => (document.querySelector('.mds-ask-panel-conversation') as HTMLElement)?.textContent ?? '';

    await send('كم في الصناديق الآن؟');
    expect(conv()).toContain(moneyText(total));
    await send('كم رصيدي الآن؟');
    expect(conv()).toContain(moneyText(total));
    await send('كم مبيعات اليوم؟');
    expect(conv()).toContain(moneyText(sales));
    await send('مين عليه دين لي؟');
    expect(conv()).toContain(moneyText(summary.forYou));
    await send('كم ديوني؟');
    expect(conv()).toContain(moneyText(summary.againstYou));
    await send('شو المتأخر؟');
    expect(conv()).toContain(moneyText(overdueOf(DEBTS).reduce((t, d) => t + d.remaining, 0)));
    await send('شو عندي اليوم؟');
    // MICRO-R8 (شكل مواعيد): عدد طلبات اليوم في قناة العدّ ثم الكلمة
    const todayCount = todayScheduledOf(ORDERS).length;
    // صيغ العدد من دالة العدد (فحص المنسق 31/12): «13 طلباً» لا «13 طلبات»
    expect(conv()).toContain(todayCount === 1 ? 'طلب واحد' : todayCount === 2 ? 'طلبان' : `${todayCount} ${todayCount <= 10 ? 'طلبات' : 'طلباً'}`);
    },
    30_000,
  );
});

// ── الرحلة الكاملة من «اسأل»: بيع ثم تراجع — الجواب والشاشة معاً ────────

describe('صدق أرقام «اسأل» · بيع من المحادثة ثم تراجع', () => {
  let lastState: SimState | null = null;
  function StateProbe() {
    const s = useSim();
    useEffect(() => {
      lastState = s;
    });
    return null;
  }
  let dismissScreen = () => {};
  let reopenScreen = () => {};
  function renderJourney() {
    function Harness() {
      const dispatch = useSimDispatch();
      const [open, setOpen] = useState(true);
      useEffect(() => {
        dispatch({ type: 'role/change', role: 'owner' });
        dismissScreen = () => setOpen(false);
        reopenScreen = () => setOpen(true);
      }, []);
      return (
        <>
          <AskWatcher />
          <StateProbe />
          {/* الشاشة الحقيقية تحت المحادثة — رصيدها يُقاس مع كل خطوة (§6:
              الرقم القديم حتى اختفاء المحادثة ثم يتغير أمام المستخدم) */}
          <TodayScreen />
          {open ? <AskScreen onDismiss={dismissScreen} /> : null}
          <AskJourneyToast />
        </>
      );
    }
    render(
      <SimProvider>
        <Harness />
      </SimProvider>,
    );
  }

  /** قيمة «الرصيد المتاح» المعروضة على الشاشة الحقيقية تحت المحادثة. */
  function todayTileText(): string {
    const tiles = [...document.querySelectorAll('[data-sim-screen-body="today"] .mds-tile')];
    const tile = tiles.find((t) => t.textContent?.includes('الرصيد المتاح'));
    return tile?.textContent ?? '';
  }

  /** نص آخر دورة في المحادثة — الجواب الأحدث وحده. */
  function lastTurnText(): string {
    const turns = document.querySelectorAll('.sim-ask-turn');
    return turns[turns.length - 1]?.textContent ?? '';
  }

  test('س2 والشاشة يتغيران معاً في الحفظ والتراجع', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      renderJourney();
      const before = lastState!;
      const totalBefore = totalBalance(before.movements);
      expect(todayTileText()).toContain(moneyText(totalBefore));

      // اسأل عن الصناديق أولاً
      typeAndSend('كم في الصناديق الآن؟');
      await settle();
      expect(lastTurnText()).toContain(moneyText(totalBefore));

      // رحلة البيع: س7 — نية الملحق: بيع 25 دينار لرنا العبادي من الكاش
      typeAndSend('سجّل بيع 25 دينار لرنا العبادي');
      await settle();
      expect(screen.getByText('أين أضعها؟')).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: 'نقد' }));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1800);
      });
      fireEvent.click(screen.getByRole('button', { name: 'تأكيد' }));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2400);
      });

      // الحركة محفوظة برحلة واحدة — الشاشة الحقيقية تحتها تغيرت
      const saved = lastState!.movements[lastState!.movements.length - 1]!;
      expect(saved.amount).toBe(25_000); // من كلام سؤال س7 نفسه
      expect(saved.op).toBe('sale');
      expect(saved.fund).toBe('cash');
      const totalAfter = totalBalance(lastState!.movements);
      expect(totalAfter).toBe(totalBefore + 25_000);
      expect(todayTileText()).toContain(moneyText(totalAfter));
      expect(screen.getByText('سُجّل البيع')).toBeTruthy();

      // أعد السؤال: الجواب أعاد الحساب من الحالة الجديدة
      act(() => {
        reopenScreen();
      });
      typeAndSend('كم في الصناديق الآن؟');
      await settle();
      expect(lastTurnText()).toContain(moneyText(totalAfter));

      // «تراجع» (ك11: من Toast ومن الإيصال سواء): الشاشة والجواب يعودان معاً
      const undoBtn = document.querySelector('.sim-toast-undo') as HTMLButtonElement | null;
      expect(undoBtn).not.toBeNull();
      fireEvent.click(undoBtn!);
      await act(async () => {
        await vi.advanceTimersByTimeAsync(120);
      });
      expect(totalBalance(lastState!.movements)).toBe(totalBefore);
      expect(todayTileText()).toContain(moneyText(totalBefore));
      expect(screen.getByText('تراجعت عن البيع')).toBeTruthy();
      typeAndSend('كم في الصناديق الآن؟');
      await settle();
      expect(lastTurnText()).toContain(moneyText(totalBefore));
      expect(lastTurnText()).not.toContain(moneyText(totalAfter));
    } finally {
      vi.useRealTimers();
      cleanup();
      __resetAskSession();
      __resetAskJourney();
      window.localStorage.clear();
    }
  });

  function typeAndSend(q: string) {
    const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: q } });
    const sendBtn = screen.getByRole('button', { name: 'أرسل' });
    fireEvent.pointerDown(sendBtn, { pointerId: 1 });
    fireEvent.pointerUp(sendBtn, { pointerId: 1 });
  }

  async function settle() {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1600);
    });
  }
});

// ── لا رقم احتياطي، والمفقود «—»، والإخفاء يشمل القارئ و«انسخ» ──────────

describe('صدق أرقام «اسأل» · لا احتياط ولا تسريب مع الإخفاء', () => {
  test('answers.ts بلا رقم احتياطي مخترع (لا ?? 0 ولا || 0 ولا ?? 2 ولا || 2)', () => {
    // الكود وحده: التعليقات تشرح القاعدة نفسها فتُنزع قبل الفحص
    const codeOnly = answersSource
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/[^\n]*/g, '');
    expect(codeOnly).not.toMatch(/\?\?\s*(?:0|2)\b/);
    expect(codeOnly).not.toMatch(/\|\|\s*(?:0|2)\b/);
  });

  test('المفقود «—»: عمر الدين دائماً («منذ …») وساعة بلا وقت — لا رقم مخترع مكانها', () => {
    const state = S();
    const r = askOwner(state, 'كم ديوني؟');
    const table = r.parts.find((p) => p.kind === 'table')!;
    // بند 3 (أمر المالك 30/12/2026): جدول الديون يعرض عمر الدين لا
    // تاريخ استحقاقه — والعمر موجود لكل دين (بلا خونة «—») من د BCE
    const ageCells = table.rows.filter((row) => row[2] && 'text' in row[2]! && /^منذ /.test(row[2].text ?? '')).length;
    expect(ageCells).toBe(openAgainstOf(state.debts).length);
    // وقت مفقود في طلب اليوم: خانته «—» لا صفر ولا رقم
    const syntheticOrder = {
      id: 'طلب-بلا-وقت',
      project: 'yasmine',
      customer: 'زبون بلا ساعة',
      content: 'طلب بلا ساعة — عبوة كونكريت × 1',
      price: 2_250,
      dueDate: SIM_TODAY,
      time: null,
      status: 'scheduled',
    };
    const synthetic = { ...state, orders: [...state.orders, syntheticOrder] } as SimState;
    const s4 = askOwner(synthetic, 'شو عندي اليوم؟');
    const table4 = s4.parts.find((p) => p.kind === 'table')!;
    expect(table4.rows.some((row) => row[0] && 'text' in row[0]! && row[0].text === '—')).toBe(true);
  });

  test('إخفاء المبالغ: لا مبلغ في الجواب ولا لقارئ الشاشة ولا في «انسخ» — والعدد يبقى', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const HIDDEN_QUESTIONS = [
        'كم دخل هذا الأسبوع؟',
        'كم في الصناديق الآن؟',
        'مين عليه دين لي؟',
        'كم مبيعات اليوم؟',
        'كم رصيدي الآن؟',
        'كم ديوني؟',
        'شو المتأخر؟',
      ] as const;
      // كل السلاسل التي يجب ألا تظهر: من نواتج المحرك نفسها (المبالغ)
      const state = S();
      const forbidden = new Set<string>();
      for (const q of HIDDEN_QUESTIONS) {
        for (const n of amountsOf(askOwner(state, q).parts)) forbidden.add(moneyText(n));
      }
      expect(forbidden.size).toBeGreaterThan(0);

      function Harness() {
        const dispatch = useSimDispatch();
        useEffect(() => {
          dispatch({ type: 'role/change', role: 'owner' });
          dispatch({ type: 'amountsHidden/set', hidden: true });
        }, []);
        return (
          <>
            <AskWatcher />
            <AskScreen onDismiss={() => {}} />
            <AskJourneyToast />
          </>
        );
      }
      render(
        <SimProvider>
          {/* كما في App: المزوّد يخفي كل Money في الجداول (23.22) */}
          <AmountVisibilityProvider hidden>
            <Harness />
          </AmountVisibilityProvider>
        </SimProvider>,
      );
      for (const q of HIDDEN_QUESTIONS) {
        const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
        fireEvent.change(field, { target: { value: q } });
        const btn = screen.getByRole('button', { name: 'أرسل' });
        fireEvent.pointerDown(btn, { pointerId: 1 });
        fireEvent.pointerUp(btn, { pointerId: 1 });
        await act(async () => {
          await vi.advanceTimersByTimeAsync(1600);
        });
      }
      // الجواب المعروض: لا مبلغ منه إطلاقاً
      const conv = (document.querySelector('.mds-ask-panel-conversation') as HTMLElement).textContent ?? '';
      for (const f of forbidden) expect(conv, `${f} ظهر في الجواب المخفي`).not.toContain(f);
      // النسبة سقطت من مبيعات اليوم كما تسقط من البطل (لا يُعرف هامش الربح)
      expect(conv).toContain('مبيعات اليوم');
      // B8: علاقة اليوم بأمس من الدالة الواحدة نفسها التي يقولها البطل
      const todayIsUp = figuresDaySalesOf(state.movements, SIM_TODAY) >= figuresDaySalesOf(state.movements, yesterdayIsoOf(SIM_TODAY));
      expect(conv).toContain(todayIsUp ? 'أعلى من أمس' : 'أدنى من أمس');
      expect(conv).not.toContain('%');
      // ولا في أي aria/عنوان على الصفحة (قارئ الشاشة)
      for (const el of document.querySelectorAll('[aria-label], [title]')) {
        const label = `${el.getAttribute('aria-label') ?? ''}${el.getAttribute('title') ?? ''}`;
        for (const f of forbidden) expect(label, `${f} ظهر لقارئ الشاشة`).not.toContain(f);
      }
      // «انسخ» تحت آخر جواب: النص المنسوخ بلا مبلغ وبشرطة المفقود
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
      const copyBtn = screen.getByRole('button', { name: 'انسخ' });
      fireEvent.pointerDown(copyBtn, { pointerId: 1 });
      fireEvent.pointerUp(copyBtn, { pointerId: 1 });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(60);
      });
      const copied = writeText.mock.calls[0]?.[0] as string | undefined;
      expect(copied).toBeTruthy();
      for (const f of forbidden) expect(copied, `${f} ظهر في المنسوخ`).not.toContain(f);
      expect(copied).toContain('—');
      // العدد ليس مبلغاً فيبقى: طلبات اليوم ظاهرة مع الإخفاء (DIAGNOSIS 219)
      const field = screen.getByLabelText('اكتب سؤالك لمايكرو') as HTMLTextAreaElement;
      fireEvent.change(field, { target: { value: 'شو عندي اليوم؟' } });
      const btn = screen.getByRole('button', { name: 'أرسل' });
      fireEvent.pointerDown(btn, { pointerId: 1 });
      fireEvent.pointerUp(btn, { pointerId: 1 });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1600);
      });
      const convAfter = (document.querySelector('.mds-ask-panel-conversation') as HTMLElement).textContent ?? '';
      expect(convAfter).toContain(String(todayScheduledOf(state.orders).length));
    } finally {
      vi.useRealTimers();
      cleanup();
      __resetAskSession();
      __resetAskJourney();
      window.localStorage.clear();
    }
  });
});

// ── الأدوار: السائق والمورد والزائر لا يرون أرقام المالك ────────────────

describe('صدق أرقام «اسأل» · الأدوار', () => {
  const OWNER_QUESTIONS = [
    'كم دخل هذا الأسبوع؟',
    'كم في الصناديق الآن؟',
    'مين عليه دين لي؟',
    'شو عندي اليوم؟',
    'وين طلب 1175؟',
    'سجّل مصروف 7 دنانير طباعة من الدرج',
    'سجّل بيع 25 دينار لرنا العبادي',
    'مين أكثر زبون دفع هالشهر؟',
    'كم رصيدي الآن؟',
    'كم مبيعات اليوم؟',
    'كم خرج هذا الأسبوع؟',
    'كم ديوني؟',
    'شو المتأخر؟',
  ];
  const DRIVER_LIMIT_QUESTIONS = [
    'كم دخل هذا الأسبوع؟',
    'كم في الصناديق الآن؟',
    'مين عليه دين لي؟',
    'سجّل مصروف 7 دنانير طباعة من الدرج',
    'سجّل بيع 25 دينار لرنا العبادي',
    'كم ربحت هالشهر؟',
    'كم رصيدي الآن؟',
    'كم مبيعات اليوم؟',
    'كم خرج هذا الأسبوع؟',
    'كم ديوني؟',
    'شو المتأخر؟',
  ];

  test('السائق: المالية خارج صلاحياته، ولا مبلغ في أي جواب يصله', () => {
    const driver = { ...S(), role: 'driver' } as SimState;
    for (const q of OWNER_QUESTIONS) {
      const r = answerQuestion(driver, q, NOON);
      if (r.status === 'answer') {
        expect(amountsOf(r.parts), `السائق رأى مبلغاً في «${q}»`).toEqual([]);
      }
      if (DRIVER_LIMIT_QUESTIONS.includes(q)) {
        expect(r, q).toMatchObject({ status: 'limit', text: 'هذا خارج صلاحياتك في هذا المشروع.' });
      }
    }
    // مهامه تبقى له (عدد بلا مبالغ)
    const missions = answerQuestion(driver, 'شو مهامي اليوم؟', NOON);
    expect(missions.status).toBe('answer');
    expect(amountsOf((missions as { parts: AskPart[] }).parts)).toEqual([]);
  });

  test.each(['supplier', 'reviewer', 'guest'] as const)('%s: س9 فقط ولا مبلغ إطلاقاً', (role) => {
    const as = { ...S(), role } as SimState;
    for (const q of OWNER_QUESTIONS) {
      const r = answerQuestion(as, q, NOON);
      expect(r.status, `${role} «${q}»`).not.toBe('answer');
      if (r.status === 'unknown') {
        expect(r.available).toEqual([{ question: 'كم ربحت هالشهر؟' }]);
      }
    }
    const s9 = answerQuestion(as, 'كم ربحت هالشهر؟', NOON);
    expect(s9).toMatchObject({ status: 'limit', text: 'لا تتوفر بيانات كافية للإجابة عن هذا السؤال.' });
  });

  test('الزائر لا يعرف إلا س9 (P15/35: شاشته بلا «اسأل» أصلاً، والمحرك §5.3)', () => {
    expect(availableQuestions('guest').map((q) => ({ question: q.question }))).toEqual([{ question: 'كم ربحت هالشهر؟' }]);
  });
});
