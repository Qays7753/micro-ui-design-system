/**
 * SA4 — Ask Micro بلا ذكاء اصطناعي (§5.3): the matching, the ten answers,
 * the limits, the unknown question, and — the plan's own test — EVERY NUMBER
 * in the answers is computed from the SA2 trial data (and recomputed after
 * the data changes).
 */
import { describe, expect, it } from 'vitest';
import { reducer } from '../state/reducer';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import {
  MOVEMENTS,
  ORDERS,
  PREV_WEEK_END,
  PREV_WEEK_START,
  SIM_TODAY,
  WEEK_END,
  WEEK_START,
  incomeBetween,
  orderStatusOf,
} from '../data';
import { answerQuestion, askRoleOf, availableQuestions, followUpPeriod, nearestQuestions } from './ask';
import { monthLabel } from './q84/shared';
import type { AskInlinePart, AskPart, AskResult } from './types';

const S = () => initialState();

function askOwner(state: SimState, question: string, nowMinutes = 12 * 60): AskResult {
  const withRole = state.role === 'owner' ? state : { ...state, role: 'owner' } as SimState;
  return answerQuestion(withRole, question, nowMinutes);
}

function askDriver(state: SimState, question: string): AskResult {
  return answerQuestion({ ...state, role: 'driver' } as SimState, question, 12 * 60);
}

function askRoleAs(state: SimState, role: 'supplier' | 'reviewer' | 'guest', question: string): AskResult {
  return answerQuestion({ ...state, role } as SimState, question, 12 * 60);
}

/** Collect every inline 'word' part from an answer (to assert NO digits ride words). */
function wordParts(parts: readonly AskPart[]): string[] {
  const words: string[] = [];
  for (const part of parts) {
    if (part.kind === 'answer') {
      for (const p of part.inline) if (p.t === 'word') words.push(p.text);
    }
    if (part.kind === 'limit') words.push(part.text);
  }
  return words;
}

/** Deep-collect every dinar amount in an answer (inline + computed + table + draft). */
function amountsOf(parts: readonly AskPart[]): number[] {
  const out: number[] = [];
  for (const part of parts) {
    if (part.kind === 'answer') {
      for (const p of part.inline) if (p.t === 'amount') out.push(p.fils);
    }
    if (part.kind === 'computed') out.push(part.fils);
    if (part.kind === 'table') {
      for (const row of part.rows) for (const c of row) if ('amount' in c) out.push(c.amount);
    }
    if (part.kind === 'draft') out.push(part.amount);
  }
  return out;
}

describe('SA4 · the matching normalizes then contains', () => {
  it('the shadda and hamza disappear: «سجّل» carries the key «سجل»', () => {
    const r = askOwner(S(), 'سجّل مصروف 7 دنانير طباعة من الدرج');
    expect(r.status).toBe('answer');
  });
  it('«الصناديق» contains «صناديق»; «ربحت» contains «ربح»', () => {
    expect(askOwner(S(), 'كم في الصناديق الآن؟').status).toBe('answer');
    // بند 3 (أمر المالك 30/12/2026): الربح يُجاب من حساب المؤشرات
    expect(askOwner(S(), 'كم ربحت هالشهر؟').status).toBe('answer');
  });
  it('ة/ه and ى/ي unify: «مهامي» stays findable, «الصناديق» matches via الهاء', () => {
    expect(askDriver(S(), 'شو مهامي اليوم؟').status).toBe('answer');
  });
});

describe('SA4 · س1: كم دخل هذا الأسبوع؟', () => {
  it('answers from incomeBetween on the screens week window (WEEK_START..WEEK_END), daily table of the same days', () => {
    const r = askOwner(S(), 'كم دخل هذا الأسبوع؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    // من محدد الشاشة نفسها لا رقم بيد: نافذة الأسبوع كما في المالية
    const week = incomeBetween(MOVEMENTS, WEEK_START, WEEK_END);
    const prev = incomeBetween(MOVEMENTS, PREV_WEEK_START, PREV_WEEK_END);
    const pct = Math.round(((week.total - prev.total) / prev.total) * 100);
    const days = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const d = new Date(`${WEEK_START}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + i);
      const iso = d.toISOString().slice(0, 10);
      return MOVEMENTS.filter((m) => m.saved && m.type === 'in' && m.date === iso).reduce((t, m) => t + m.amount, 0);
    });
    expect(amountsOf(r.parts)).toEqual([week.total, week.total, ...days]);
    const computed = r.parts.find((p) => p.kind === 'computed')!;
    const dmy = (iso: string) => `${Number(iso.slice(8, 10))}/${Number(iso.slice(5, 7))}`;
    expect(computed).toMatchObject({
      kind: 'computed',
      fils: week.total,
      source: `${week.count} حركات «داخل» من ${dmy(WEEK_START)} إلى ${dmy(WEEK_END)}`,
    });
    const answer = r.parts.find((p) => p.kind === 'answer') as { inline: readonly AskInlinePart[] };
    expect(answer.inline).toContainEqual({ t: 'pct', signed: pct });
    const table = r.parts.find((p) => p.kind === 'table')!;
    expect(table.headers).toEqual(['اليوم', 'الداخل']);
    expect(table.rows).toHaveLength(7);
  });
});

describe('SA4 · س2: كم في الصناديق الآن؟', () => {
  it('answers 2.271.750 with the two funds الكاش والحساب (قرار المالك 24/12/2026: صندوقان فقط)', () => {
    const r = askOwner(S(), 'كم في الصناديق الآن؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(amountsOf(r.parts)).toEqual([2_271_750, 2_271_750, 892_750, 1_379_000]);
    const words = wordParts(r.parts).join(' ');
    expect(words).toContain('في الصناديق');
    // صندوقان فقط فلا تسمية صندوق سالب في البذرة (كلاهما موجب) —
    // والجملة السالبة تُحرَس بحالة اصطناعية أدناه.
    expect(words).not.toContain('رصيده سالب');
  });

  it('صندوق سالب يُسمّي جوابه (قرار المالك: اختبارات سالب ببيانات اختبار فيها صندوق سالب)', () => {
    // بيانات اختبار: الكاش داخل 10 وخارج 30 — رصيده −20.000 د سالب
    // فجواب «كم في الصناديق؟» يسمّيه كما كانت المحفظة تفعل.
    const synthetic = {
      ...S(),
      movements: [
        ...S().movements.filter((m) => m.type !== 'in' && m.type !== 'out'),
        { ...S().movements[0]!, id: 'اسأل-سالب-1', op: 'sale' as const, type: 'in' as const, fund: 'cash' as const, amount: 10_000, date: '2026-11-27', time: '09:00', party: null, note: '', saved: true },
        { ...S().movements[0]!, id: 'اسأل-سالب-2', op: 'expense' as const, type: 'out' as const, fund: 'cash' as const, amount: 30_000, date: '2026-11-27', time: '10:00', party: null, note: '', saved: true },
      ],
    };
    const r = askOwner(synthetic, 'كم في الصناديق الآن؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    const words = wordParts(r.parts).join(' ');
    expect(words).toContain('الكاش رصيده سالب');
  });
});

describe('SA4 · س3: مين عليه دين لي؟', () => {
  it('answers 257.500 من 3 عملاء، أبو محمد متأخر، والجواب يتجول إلى د2', () => {
    const r = askOwner(S(), 'مين عليه دين لي؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(amountsOf(r.parts)).toEqual([257_500, 187_500, 45_000, 25_000]);
    expect(wordParts(r.parts).join(' ')).toContain('مستحق أبو محمد (محل النور للهدايا) متأخر');
    expect(r.parts.find((p) => p.kind === 'nav')).toMatchObject({ kind: 'nav', target: 'د2' });
  });
});

describe('SA4 · س4: شو عندي اليوم؟', () => {
  it('answers «عندك 13 طلبًا اليوم» — كلمات شاشة الطلبات نفسها (كثافة اليوم 27/11)', () => {
    const r = askOwner(S(), 'شو عندي اليوم؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    /* العدّ من قسم «اليوم» نفسه: المجدولة المستحقة اليوم (orderStatusOf)
     * — لا كل الطلبات. والكلمة «طلبًا» كما تعدّها شاشة الطلبات
     * (arabicCount/ORDERS_NOUN) لا «موعدًا» — والعدد في قناة العدّ
     * المستقلة (DIAGNOSIS 219) لا رقم فوق كلمة. */
    const todayCount = ORDERS.filter(
      (o) => orderStatusOf(o) === 'scheduled' && o.dueDate === SIM_TODAY,
    ).length;
    const answer = r.parts.find((p) => p.kind === 'answer') as { inline: readonly AskInlinePart[] };
    expect(answer.inline).toEqual([
      { t: 'word', text: 'عندك ' },
      { t: 'count', n: todayCount },
      { t: 'word', text: ' طلبًا اليوم.' },
    ]);
    const table = r.parts.find((p) => p.kind === 'table')!;
    // كثافة اليوم (أمر المالك 26/12/2026): 13 طلباً مجدولاً اليوم —
    // الأصلان + 11 جديداً بكميات 150/200/300 وواحد 600.
    expect(table.rows).toHaveLength(13);
    expect(table.rows[0]).toEqual([{ text: '9:00 ص' }, { text: 'رنا العبادي' }, { text: 'توزيعة عصارية — عبوة كونكريت × 150' }]);
    expect(table.rows[1]).toEqual([{ text: '9:30 ص' }, { text: 'سلمى الحوراني' }, { text: 'شمعة معطرة — قارورة كونكريت × 200' }]);
    expect(table.rows[12]).toEqual([{ text: '4:00 م' }, { text: 'سلمى الحوراني' }, { text: 'شمعة معطرة — قارورة كونكريت × 18' }]);
  });
  it('the nav follows the device clock: after noon it is 1230, at 9 it is 1226 (كثافة اليوم)', () => {
    const after = askOwner(S(), 'شو عندي اليوم؟', 12 * 60);
    expect(after.status).toBe('answer');
    expect((after as { parts: AskPart[] }).parts.find((p) => p.kind === 'nav')).toMatchObject({ target: '1230' });
    const before = askOwner(S(), 'شو عندي اليوم؟', 9 * 60);
    expect((before as { parts: AskPart[] }).parts.find((p) => p.kind === 'nav')).toMatchObject({ target: '1226' });
  });
});

describe('SA4 · س5: وين طلب 1175؟', () => {
  it('answers with the live status and the delivery time, and navigates', () => {
    const r = askOwner(S(), 'وين طلب 1175؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(wordParts(r.parts).join(' ')).toContain('طلب 1175 قادم، وتسليمه اليوم 4:00 م');
    expect(r.parts.find((p) => p.kind === 'nav')).toMatchObject({ target: '1175' });
  });
  it('after delivering, the answer recomputes to مُسلّم – بانتظار الدفع', () => {
    const delivered = reducer(S(), { type: 'order/deliver', id: '1175' });
    const r = askOwner(delivered, 'وين طلب 1175؟');
    expect((r as { parts: AskPart[] }).parts && wordParts((r as { parts: AskPart[] }).parts).join(' ')).toContain('بانتظار الدفع');
  });
});

describe('SA4 · س6 / س7: the Ask drafts', () => {
  it('س6 returns the existing draft: خارج، 7، الكاش، «طباعة»', () => {
    const r = askOwner(S(), 'سجّل مصروف 7 دنانير طباعة من الدرج');
    if (r.status !== 'answer') throw new Error('not an answer');
    expect(r.parts.find((p) => p.kind === 'draft')).toMatchObject({
      kind: 'draft',
      type: 'out',
      amount: 7_000,
      fund: 'نقد',
      note: 'طباعة ملصق أسعار',
    });
    expect(wordParts(r.parts).join(' ')).toContain('هذه مسودة. راجعها واحفظها');
  });
  it('س7 returns a draft with an EMPTY fund: داخل، 25، رنا العبادي', () => {
    const r = askOwner(S(), 'سجّل بيع 25 دينار لرنا العبادي');
    if (r.status !== 'answer') throw new Error('not an answer');
    expect(r.parts.find((p) => p.kind === 'draft')).toMatchObject({
      kind: 'draft',
      type: 'in',
      amount: 25_000,
      fund: null,
      party: 'رنا العبادي',
    });
    expect(wordParts(r.parts).join(' ')).toContain('هذه مسودة. اختر الصندوق ثم احفظ');
  });
});

describe('SA4 · س8: مين أكثر زبون دفع هالشهر؟', () => {
  it('answers رنا 630 from ح1 ح7 ح10 ح16, with the top three', () => {
    const r = askOwner(S(), 'مين أكثر زبون دفع هالشهر؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(amountsOf(r.parts)).toEqual([630_000, 630_000, 630_000, 295_750, 242_500]);
    expect(r.parts.find((p) => p.kind === 'computed')).toMatchObject({
      source: 'ح1، ح7، ح10، ح16',
    });
    expect(wordParts(r.parts).join(' ')).toContain('رنا العبادي: ');
    /* DIAGNOSIS 219: عدّ الحركات في قناته المستقلة — لا رقم فوق كلمة. */
    const s8Answer = (r as { parts: AskPart[] }).parts.find((p) => p.kind === 'answer') as { inline: readonly AskInlinePart[] };
    expect(s8Answer.inline).toEqual([
      { t: 'word', text: 'رنا العبادي: ' },
      { t: 'amount', fils: 630_000 },
      { t: 'word', text: ' د من ' },
      { t: 'count', n: 4 },
      { t: 'word', text: ' حركات.' },
    ]);
  });
});

describe('SA4 · س9: كم ربحت هالشهر؟', () => {
  it('answers from the indicators profit (بند 3)', () => {
    const r = askOwner(S(), 'كم ربحت هالشهر؟');
    expect(r.status).toBe('answer');
    if (r.status === 'answer') {
      expect(r.parts.length).toBeGreaterThanOrEqual(2);
      expect(r.parts[0]!.kind).toBe('answer');
      // الجملة تقول معنى الرقم: صافي المبيعات ناقص المصاريف
      expect(JSON.stringify(r.parts)).toContain('صافي المبيعات');
    }
  });
});

describe('SA4 · س10 (السائق): شو مهامي اليوم؟', () => {
  it('answers «عندك مهمة جارية» and navigates to ت3', () => {
    const r = askDriver(S(), 'شو مهامي اليوم؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer') return;
    expect(wordParts(r.parts).join(' ')).toContain('عندك مهمة جارية');
    expect(r.parts.find((p) => p.kind === 'nav')).toMatchObject({ target: 'ت3' });
  });
  it('after completing ت3 the answer recomputes to لا مهام جارية', () => {
    const done = reducer(
      reducer(S(), { type: 'quote/accept', deliveryId: 'ت3' }),
      { type: 'delivery/complete', deliveryId: 'ت3', evidence: 'photo' },
    );
    const r = askDriver(done, 'شو مهامي اليوم؟');
    expect(wordParts((r as { parts: AskPart[] }).parts).join(' ')).toContain('لا مهام جارية');
  });
});

describe('SA4 · the driver asking about finances', () => {
  it.each([
    'كم دخل هذا الأسبوع؟',
    'كم في الصناديق الآن؟',
    'مين عليه دين لي؟',
    'كم ربحت هالشهر؟',
    'سجّل مصروف 7 دنانير',
    'سجّل بيع 25 دينار',
    'كم رصيدي الآن؟',
    'كم مبيعات اليوم؟',
    'كم خرج هذا الأسبوع؟',
    'كم ديوني؟',
    'شو المتأخر؟',
  ])(
    '«%s» is outside the driver scope',
    (question) => {
      expect(askDriver(S(), question)).toMatchObject({
        status: 'limit',
        text: 'هذا خارج صلاحياتك في هذا المشروع.',
      });
    },
  );
});

describe('SA4 · المورد والمراجع والمشتري: س9 فقط', () => {
  it.each(['supplier', 'reviewer', 'guest'])('%s asks س9 → the data limit', (role) => {
    expect(askRoleAs(S(), role as 'supplier', 'كم ربحت هالشهر؟')).toMatchObject({
      status: 'limit',
      text: 'لا تتوفر بيانات كافية للإجابة عن هذا السؤال.',
    });
  });
  it.each(['supplier', 'reviewer', 'guest'])('%s asks anything else → unknown with س9 available', (role) => {
    const r = askRoleAs(S(), role as 'supplier', 'شو مهامي اليوم؟');
    expect(r.status).toBe('unknown');
    if (r.status !== 'unknown') return;
    expect(r.available).toEqual([{ question: 'كم ربحت هالشهر؟' }]);
  });
});

describe('SA4 · سؤال غير موجود', () => {
  it('the owner sees the polite limit and the nine available questions', () => {
    const r = askOwner(S(), 'شو أكلت على الغدا؟');
    expect(r.status).toBe('unknown');
    if (r.status !== 'unknown') return;
    expect(r.text).toBe('لم أفهم سؤالك.');
    // الأسئلة العشرة + الخمسة الجديدة (رصيد/مبيعات/خرج/ديوني/متأخر)
    // + ثمانية أشكال البند 5 (نص/رقم/رقم وتفصيل/قائمة/زمن/مواعيد/ملخص/تجربة)
    // والمقارنة «ليش ربحي نزل أو زاد؟» قبل س9 — عشرون معها
    expect(r.available).toHaveLength(23);
    expect(r.available[0]).toEqual({ question: 'كم دخل هذا الأسبوع؟' });
    expect(r.available.map((a) => a.question)).toContain('كم رصيدي الآن؟');
    expect(r.available.map((a) => a.question)).toContain('شو المتأخر؟');
  });
  it('the driver sees only س10 available', () => {
    const r = askDriver(S(), 'شو أكلت على الغدا؟');
    if (r.status !== 'unknown') throw new Error('expected unknown');
    expect(r.available).toEqual([{ question: 'شو مهامي اليوم؟' }]);
  });
  it('pressing an available row only fills the field (the engine is never auto-asked)', () => {
    // The engine exposes pure building; the fill-only behavior is the panel's.
    const q = availableQuestions('owner')[0]!.question;
    expect(q).toBe('كم دخل هذا الأسبوع؟');
    expect(askOwner(S(), q).status).toBe('answer');
  });
});

describe('SA4 · every later answer computes from the NEW data', () => {
  it('after saving the س7 draft, س2 and س8 recount from the new state', () => {
    const changed = reducer(S(), {
      type: 'movement/save',
      input: { type: 'in', fund: 'cash', amount: 25_000, party: 'رنا العبادي', note: 'بيع' },
    });
    const s2 = askOwner(changed, 'كم في الصناديق الآن؟');
    expect(amountsOf((s2 as { parts: AskPart[] }).parts)).toEqual([2_296_750, 2_296_750, 917_750, 1_379_000]);
    const s8 = askOwner(changed, 'مين أكثر زبون دفع هالشهر؟');
    expect(amountsOf((s8 as { parts: AskPart[] }).parts)).toEqual([655_000, 655_000, 655_000, 295_750, 242_500]);
    expect((s8 as { parts: AskPart[] }).parts.find((p) => p.kind === 'computed')).toMatchObject({
      source: 'ح1، ح7، ح10، ح16، ح65' // بعد تاريخ اللوحة صار المفتاح التالي ح65,
    });
  });
  it('after paying 35 of د1, س3 recomputes to 222.500 من 3 عملاء', () => {
    const changed = reducer(S(), { type: 'debt/pay', debtId: 'د1', amount: 35_000, fund: 'cash' });
    const r = askOwner(changed, 'مين عليه دين لي؟');
    expect(amountsOf((r as { parts: AskPart[] }).parts)).toEqual([222_500, 152_500, 45_000, 25_000]);
    expect((r as { parts: AskPart[] }).parts.find((p) => p.kind === 'nav')).toMatchObject({ target: 'د2' });
  });
});

describe('SA4 · المبالغ المخفية تسري على كل الأجوبة (23.22)', () => {
  it('no DINAR rides a word part — amounts live only in amount/computed/table cells', () => {
    const questions = [
      'كم دخل هذا الأسبوع؟',
      'كم في الصناديق الآن؟',
      'مين عليه دين لي؟',
      'شو عندي اليوم؟',
      'سجّل مصروف 7 دنانير طباعة من الدرج',
      'سجّل بيع 25 دينار لرنا العبادي',
    ];
    for (const q of questions) {
      const r = askOwner(S(), q);
      expect(r.status, q).toBe('answer');
      for (const word of wordParts((r as { parts: AskPart[] }).parts)) {
        /* DIAGNOSIS 219 (حُسم): لا استثناء بعد اليوم — عدّ المواعيد
         * (س4) والأطراف (س3) والحركات (س8) والمهام (س10) في قناة
         * عدّ مستقلة (t:'count')، فلا رقم فوق كلمة في أي جزء نصي. */
        expect(word, `a word part carries digits: ${word}`).not.toMatch(/[0-9٠-٩]/);
      }
    }
    // س5's sentence carries only identifiers and a time — never an amount.
    const s5 = askOwner(S(), 'وين طلب 1175؟');
    expect(amountsOf((s5 as { parts: AskPart[] }).parts)).toEqual([]);
  });
  it('in س8 the movement count rides its OWN part (DIAGNOSIS 219) — no digit on any word', () => {
    const r = askOwner(S(), 'مين أكثر زبون دفع هالشهر؟');
    const digitWords = wordParts((r as { parts: AskPart[] }).parts).filter((x) => /[0-9٠-٩]/.test(x));
    expect(digitWords).toEqual([]);
    const s8Answer = (r as { parts: AskPart[] }).parts.find((p) => p.kind === 'answer') as { inline: readonly AskInlinePart[] };
    expect(s8Answer.inline).toContainEqual({ t: 'count', n: 4 });
  });
  it('the ask delay is sim.ask-delay = 1200ms', async () => {
    const { ASK_DELAY_MS } = await import('./types');
    expect(ASK_DELAY_MS).toBe(1200);
  });
});

describe('SA4 · the served role', () => {
  it('the guest stays the guest whether or not they logged in', () => {
    expect(askRoleOf(S())).toBe('guest');
    expect(askRoleOf({ ...S(), role: 'guest', buyer: true } as SimState)).toBe('guest');
    expect(askRoleOf({ ...S(), role: 'owner' } as SimState)).toBe('owner');
  });
});

describe('بند 4 · لا يجيب سؤال غير سؤاله — واضح ومحتمل وغير مفهوم (أمر المالك 30/12/2026)', () => {
  it('اليوم مع «مبيعات» يكفي لجواب اليوم (لا يسأل)', () => {
    const r = askOwner(S(), 'شو مبيعات اليوم؟');
    expect(r.status).toBe('answer');
    if (r.status === 'answer') {
      // الجواب يذكر فترته (س12 — مبيعات اليوم نفسها)
      expect(JSON.stringify(r.parts)).toContain('مبيعات اليوم');
    }
  });

  it('فترة مجهولة (مبيعات الشهر الماضي؟) → محتمل يسأل الفترة وحدها، وكل خيار يجيب فترته (MICRO-R8)', () => {
    const r = askOwner(S(), 'مبيعات الشهر الماضي؟');
    expect(r.status).toBe('plausible');
    if (r.status !== 'plausible') return;
    // القطعة الناقصة وحدها: شهر تشرين الأول أم آخر 30 يوماً؟
    expect(r.text).toBe('تشرين الأول، أم آخر 30 يوماً؟');
    expect([...r.options]).toEqual(['مبيعات تشرين الأول؟', 'مبيعات آخر 30 يوماً؟']);
    // أزرار المحتمل لا تجيب وحدها — الضغط يرسلها (K2.4 في اللوحة)، وكل
    // واحدة تجيب فترتها لا فترة الأخرى
    const oct = askOwner(S(), 'مبيعات تشرين الأول؟');
    const last30 = askOwner(S(), 'مبيعات آخر 30 يوماً؟');
    expect(oct.status).toBe('answer');
    expect(last30.status).toBe('answer');
    expect(JSON.stringify(oct)).not.toBe(JSON.stringify(last30));
  });

  it('اسم معلوم بكلمة موضوع واحدة → محتمل يقترح سؤاله (شو اللي عندي؟ → شو عندي اليوم؟)', () => {
    const r = askOwner(S(), 'شو اللي عندي؟');
    expect(r.status).toBe('plausible');
    if (r.status !== 'plausible') return;
    expect(r.options).toContain('شو عندي اليوم؟');
  });

  it('غير مفهوم (كيف الطقس اليوم؟) → «لم أفهم سؤالك.» مع أقرب أسئلة الدور', () => {
    const r = askOwner(S(), 'كيف الطقس اليوم؟');
    expect(r.status).toBe('unknown');
    if (r.status !== 'unknown') return;
    expect(r.text).toBe('لم أفهم سؤالك.');
    expect(r.available.length).toBeGreaterThan(0);
  });

  it('nearestQuestions: كلمة الموضوع ترتب أقربها أولاً وكلمات الصلة وحدها لا ترتب شيئاً', () => {
    expect(nearestQuestions('owner', 'دين')).toContain('مين عليه دين لي؟');
    expect(nearestQuestions('owner', 'صناديق')[0]).toBe('كم في الصناديق الآن؟');
    // اليوم/شو/كم وحدها: بلا كلمة موضوع فلا أقرب
    expect(nearestQuestions('owner', 'شو اليوم؟')).toEqual([]);
    expect(nearestQuestions('owner', 'كم كم؟')).toEqual([]);
  });
});

describe('البند 4 (أمر الوكيل الخامس) — سؤال المتابعة بالفترة «وبالشهر الماضي؟»', () => {
  const owner = (): SimState => ({ ...S(), role: 'owner' }) as SimState;
  const text84 = (r: AskResult): string => (r.status === 'answer' && r.answer84 !== undefined ? r.answer84.sentence.map((p) => ('text' in p ? p.text : '')).join('') : '');
  const prevMonthStart = (): string => { const x = new Date(`${SIM_TODAY.slice(0, 8)}01T00:00:00Z`); x.setUTCDate(0); return x.toISOString().slice(0, 10); };

  it('followUpPeriod: الفترة وحدها (بواو العطف أو بلاها، وبعلامة الاستفهام أو بلاها)؛ وسؤال كامل ليس متابعة', () => {
    expect(followUpPeriod('وبالشهر الماضي؟')).toBe('lastMonth');
    expect(followUpPeriod('بشهر الماضي')).toBe('lastMonth');
    expect(followUpPeriod('ومبارح؟')).toBe('yesterday');
    expect(followUpPeriod('وهالأسبوع؟')).toBe('thisWeek');
    expect(followUpPeriod('وبالأسبوع الماضي؟')).toBe('lastWeek');
    expect(followUpPeriod('والشهر هذا؟')).toBeUndefined();
    expect(followUpPeriod('كم ربحت الشهر الماضي؟')).toBeUndefined();
    expect(followUpPeriod('وبس؟')).toBeUndefined();
    expect(followUpPeriod('')).toBeUndefined();
  });

  it('بلا سؤال سابق: «عن أي شيء؟» بخيارات معروفة — لا بطاقة إذن', () => {
    const r = answerQuestion(owner(), 'وبالشهر الماضي؟', 0);
    expect(r.status).toBe('plausible');
    expect(r.status === 'plausible' ? r.text : '').toBe('عن أي شيء؟');
    expect(r.status === 'plausible' ? r.options.length : 0).toBeGreaterThan(0);
  });

  it('بعد جواب ربح: الربح على الشهر الماضي، ومصدره اسم الشهر', () => {
    const s = owner();
    const r = answerQuestion(s, 'وبالشهر الماضي؟', 0, 'كم ربحت هالشهر؟');
    expect(r.status).toBe('answer');
    if (r.status !== 'answer' || r.answer84 === undefined) throw new Error('لا جواب 84');
    expect(r.answer84.n).toBe(11);
    expect(r.answer84.source).toBe(monthLabel(prevMonthStart()));
    expect(text84(r)).toMatch(/^(ربحت|خسرت) الشهر الماضي\.$/);
    // قيمة الشهر الماضي من الحساب نفسه، ولا تساوي قيمة هذا الشهر (الشهر لم ينتهِ)
    const thisMonth = answerQuestion(s, 'كم ربحت هالشهر؟', 0);
    if (thisMonth.status !== 'answer' || thisMonth.answer84 === undefined) throw new Error('لا جواب 84');
    expect((r.answer84.value as { fils: number }).fils).not.toBe((thisMonth.answer84.value as { fils: number }).fils);
  });

  it('بعد جواب مبيعات الأسبوع: «ومبارح؟» بيع مبارح؛ وبعد سؤال بلا فترة «عن أي شيء؟»', () => {
    const s = owner();
    const sales = answerQuestion(s, 'ومبارح؟', 0, 'كم بعت هالأسبوع؟');
    expect(sales.status).toBe('answer');
    if (sales.status !== 'answer' || sales.answer84 === undefined) throw new Error('لا جواب 84');
    expect(sales.answer84.n).toBe(22);
    expect(sales.answer84.source).toContain('مبارح');
    const none = answerQuestion(s, 'وبالشهر الماضي؟', 0, 'مين أحصّل منه أول؟');
    expect(none.status).toBe('plausible');
    expect(none.status === 'plausible' ? none.text : '').toBe('عن أي شيء؟');
  });
});
