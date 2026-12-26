/**
 * recon.test.ts — اختبارات منطق المطابقة بأرقام القسم 14 حرفيًا
 * (S7 وS8 وT4 وT28 وT34) وبقواعد §7.1/§7.3 من المواصفة.
 */
import { describe, expect, it } from 'vitest';
import type { Movement } from '../data/types';
import {
  computeDiffs,
  questionsFor,
  recordedBalance,
  transferProposal,
  unknownOpening,
  unexplainedMovement,
  unexplainedTotal,
} from './recon';

const TODAY = '2026-11-27';

function m(partial: Partial<Movement> & Pick<Movement, 'id' | 'type' | 'amount' | 'date'>): Movement {
  return {
    op: 'sale',
    time: '10:00',
    party: null,
    note: '',
    saved: true,
    ...partial,
  } as Movement;
}

/** حركات ورشة بسيطة: نقد فيه بيع 100 و60 ومصروف 20 → مسجَّل النقد 140، والحساب 40. */
const MOVES: Movement[] = [
  m({ id: 'ح1', type: 'in', fund: 'cash', amount: 100_000, date: '2026-11-14' }),
  m({ id: 'ح2', type: 'out', fund: 'cash', amount: 20_000, date: '2026-11-15' }),
  m({ id: 'ح3', type: 'in', fund: 'cash', amount: 60_000, date: '2026-11-16' }),
  m({ id: 'ح4', type: 'in', fund: 'account', amount: 40_000, date: '2026-11-17' }),
];

describe('الخطوة 1 (P-50) — الفروق', () => {
  it('«مطابق» → فرق صفر، و«غير مطابق: الموجود ___» → فرق الموجود ناقص المسجَّل', () => {
    const diffs = computeDiffs(MOVES, [
      { fund: 'cash', counted: null }, // مطابق
      { fund: 'account', counted: 150_000 },
    ]);
    expect(diffs[0]).toMatchObject({ fund: 'cash', recorded: 140_000, diff: 0 });
    expect(diffs[1]).toMatchObject({ fund: 'account', recorded: 40_000, counted: 150_000, diff: 110_000 });
  });

  it('المسجَّل = مجموع آثار الحركات وحدها (المسودة لا تُحسب أبدًا)', () => {
    const withDraft = [...MOVES, m({ id: 'd', type: 'out', fund: 'cash', amount: 99_000, date: TODAY, saved: false })];
    expect(recordedBalance(withDraft, 'cash')).toBe(140_000);
  });
});

describe('الخطوة 2 (P-51) — اقتراح التحويل', () => {
  it('S8/T34 — فرقان متعاكسان: اقتراح min(|Δ1|, |Δ2|) من السالب إلى الموجب', () => {
    // المسجَّل: نقد 200، حساب 100. الموجود: نقد 150، حساب 150.
    const s8Moves = [
      m({ id: 'س1', type: 'in', fund: 'cash', amount: 200_000, date: '2026-11-10' }),
      m({ id: 'س2', type: 'in', fund: 'account', amount: 100_000, date: '2026-11-11' }),
    ];
    const diffs = computeDiffs(s8Moves, [
      { fund: 'cash', counted: 150_000 },
      { fund: 'account', counted: 150_000 },
    ]);
    const p = transferProposal(diffs);
    expect(p).not.toBeNull();
    expect(p).toMatchObject({ amount: 50_000, from: 'cash', to: 'account' });
  });

  it('فرقان بنفس الإشارة أو فرق واحد: لا اقتراح', () => {
    const same = computeDiffs(MOVES, [
      { fund: 'cash', counted: 100_000 },
      { fund: 'account', counted: 20_000 },
    ]);
    expect(transferProposal(same)).toBeNull();
    const one = computeDiffs(MOVES, [{ fund: 'cash', counted: 100_000 }, { fund: 'account', counted: null }]);
    expect(transferProposal(one)).toBeNull();
  });
});

describe('الخطوة 3 (P-52) — أسئلة الفرق', () => {
  it('النقص → أسئلة «أقل» الأربعة، و«هل سددت التزاماً؟» فقط مع خطوط «عليك» مفتوحة', () => {
    expect(questionsFor(-5_000, true)).toEqual(['expense', 'withdraw', 'pay', 'lend']);
    expect(questionsFor(-5_000, false)).toEqual(['expense', 'withdraw', 'lend']);
  });

  it('الزيادة → أسئلة «أكثر» الأربعة دائمًا («هل حصّلت مبلغاً من أحد؟» فيها المستحق السابق)', () => {
    expect(questionsFor(5_000, false)).toEqual(['collect', 'sale', 'deposit', 'borrow']);
    expect(questionsFor(5_000, true)).toEqual(['collect', 'sale', 'deposit', 'borrow']);
  });
});

describe('«إنهاء» — Q19 الفرق غير المفسَّر', () => {
  it('S7 — الباقي 5 نقصًا: حركة خروج 5 موسومة unexplained، لا تدخل الربح أبدًا (I5)', () => {
    const mv = unexplainedMovement('cash', -5_000, TODAY, '12:00');
    expect(mv).toMatchObject({ op: 'reconcile', type: 'out', fund: 'cash', amount: 5_000, unexplained: true });
    expect(unexplainedMovement('cash', 5_000, TODAY, '12:00')).toMatchObject({ type: 'in', amount: 5_000, unexplained: true });
    expect(unexplainedMovement('cash', 0, TODAY, '12:00')).toBeNull();
  });

  it('unexplainedTotal — مجموع الفروق غير المفسَّرة بالإشارة (للعرض بجانب الربح §13.8)', () => {
    const withQ19 = [
      ...MOVES,
      m({ id: 'ق1', op: 'reconcile', type: 'out', fund: 'cash', amount: 5_000, date: TODAY, unexplained: true }) as Movement,
      m({ id: 'ق2', op: 'reconcile', type: 'in', fund: 'account', amount: 2_000, date: TODAY, unexplained: true }) as Movement,
    ];
    expect(unexplainedTotal(withQ19)).toBe(-3_000);
    expect(unexplainedTotal(MOVES)).toBe(0);
  });
});

describe('الرصيد الافتتاحي غير المعروف (§7.3)', () => {
  it('T4 — بيع 100 ومصروف 40 والموجود 260: الافتتاحي 200 ≥ 0 → Q1 بتاريخ البداية وبلا أسئلة ولا Q19', () => {
    // صافي حركات الصندوق +60، والموجود 260 → الافتتاحي 200.
    const t4Moves = [
      m({ id: 'ح1', type: 'in', fund: 'cash', amount: 100_000, date: '2026-11-10', op: 'sale' }),
      m({ id: 'ح2', type: 'out', fund: 'cash', amount: 40_000, date: '2026-11-12', op: 'expense' }),
    ];
    const r = unknownOpening(t4Moves, 'cash', 260_000, TODAY, '12:00');
    expect(r.remainingNegative).toBe(0);
    expect(r.opening).toMatchObject({ op: 'opening', type: 'in', fund: 'cash', amount: 200_000, date: '2026-11-10' });
  });

  it('T28 — بيع 500 ومصروف 60 والموجود 40: المحسوب −400 → Q1 صفر والفرق السالب لأسئلة «أقل»', () => {
    const t28Moves = [
      m({ id: 'ح1', type: 'in', fund: 'cash', amount: 500_000, date: '2026-11-10', op: 'sale' }),
      m({ id: 'ح2', type: 'out', fund: 'cash', amount: 60_000, date: '2026-11-12', op: 'expense' }),
    ];
    const r = unknownOpening(t28Moves, 'cash', 40_000, TODAY, '12:00');
    expect(r.remainingNegative).toBe(-400_000);
    expect(r.opening).toBeNull(); // Q1 بقيمة صفر — لا حركة صفرية في السجل
  });

  it('الافتتاحي صفر بالضبط: لا حركة ولا فرق (الصندوق يصير معروفًا بحالة الرصيد نفسها)', () => {
    const r = unknownOpening(MOVES, 'cash', 140_000, TODAY, '12:00');
    expect(r.remainingNegative).toBe(0);
    expect(r.opening).toBeNull();
  });
});
