/**
 * debtName.test.ts — «الدَّين لازم له اسم» (أمر المالك 29/12/2026،
 * البند 4): إلغاء القبض أو تعديله إلى أقل، أو إلغاء الشطب أو المرتجع،
 * على بيع بلا اسم — يُطلب الاسم قبل التنفيذ إن عاد المبلغ ديناً:
 * بلا اسم لا يتغير شيء (والمنع في الreducer نفسه)، ومع الاسم يُعتمد
 * على الخط قبل عكس الحركة. والديون القديمة بلا اسم تُحصَّل (debt/pay
 * يقفل خطها بلا اسم) ويمكن إضافة اسم لها (debt/rename — الاسم وحده
 * يتغير بلا فرق فلس).
 */
import { afterEach, describe, expect, it } from 'vitest';
import { DEBTS, MOVEMENTS, ORDERS, namelessReopenedBy } from '../data';
import { SIM_TODAY } from '../data/types';
import { initialState } from './initial';
import { reducer } from './reducer';
import type { SimAction, SimState } from './types';
import type { Movement } from '../data/types';

const S = () => initialState();

function run(state: SimState, ...actions: SimAction[]): SimState {
  return actions.reduce((s, a) => reducer(s, a), state);
}

/** د1 (متبقٍ على طلب سلمى الحوراني، 337.500 عليه قبض ح13 بـ150.000)
 * بلا اسم — كدين قديم حُفظ قبل القرار. */
function namelessLine(base: SimState): SimState {
  return { ...base, debts: base.debts.map((d) => (d.id === 'د1' ? { ...d, party: '' } : d)) };
}

/** حركة قبض ح13 من البذرة — المسدِّدة لد1. */
const collect13 = (state: SimState): Movement => state.movements.find((m) => m.id === 'ح13')!;

afterEach(() => {
  window.localStorage.clear();
});

describe('البند 4 — الدَّين لازم له اسم: سؤال الاسم قبل التنفيذ', () => {
  it('namelessReopenedBy: الإلغاء والتعديل إلى أقل يعيدان فتح الخط البلا اسم، والزيادة لا', () => {
    const base = namelessLine(S());
    /* البذرة كما هي تحسب: د1 مدفوعها 150.000 من ح13. */
    expect(namelessReopenedBy(base.orders, base.debts, base.movements, 'ح13')).toHaveLength(1);
    expect(namelessReopenedBy(base.orders, base.debts, base.movements, 'ح13')[0]!.id).toBe('د1');
    /* التعديل إلى أقل (100 < 150) يعيد 50 ديناً؛ إلى أكثر لا يسأل. */
    expect(namelessReopenedBy(base.orders, base.debts, base.movements, 'ح13', 100_000)).toHaveLength(1);
    expect(namelessReopenedBy(base.orders, base.debts, base.movements, 'ح13', 200_000)).toHaveLength(0);
    /* الخط المسمّى (البذرة كما هي) لا يسأل شيئاً. */
    expect(namelessReopenedBy(S().orders, S().debts, S().movements, 'ح13')).toHaveLength(0);
    /* حركة لا تسدّد خطاً (مصروف) لا تسأل. */
    expect(namelessReopenedBy(S().orders, S().debts, S().movements, 'ح12')).toHaveLength(0);
  });

  it('إلغاء قبض على بيع بلا اسم بلا اسم الفعل: لا يتغير شيء (المنع في الreducer)', () => {
    const before = namelessLine(S());
    const cancelled = run(before, { type: 'movement/cancel', id: 'ح13' });
    expect(cancelled).toBe(before); // لا-عملية حقيقية: نفس الكائن
  });

  it('إلغاؤه مع الاسم: الحركة تُلغى والخط يحمل الاسم وأرقامه من العمليات (البند 2)', () => {
    const before = namelessLine(S());
    const cancelled = run(before, { type: 'movement/cancel', id: 'ح13', customerName: 'سلمى الحوراني' });
    expect(cancelled.movements.find((m) => m.id === 'ح13')?.cancelled).toBe(true);
    const line = cancelled.debts.find((d) => d.id === 'د1')!;
    expect(line.party).toBe('سلمى الحوراني');
    expect(line.paid).toBe(0); // القبض سقط فسقط تسديده
    expect(line.remaining).toBe(337_500);
  });

  it('تعديل القبض إلى أقل على بيع بلا اسم: بلا اسم لا يتغير شيء، ومعه يُعدَّل ويُسمّى الخط', () => {
    const before = namelessLine(S());
    const refused = run(before, { type: 'movement/edit', id: 'ح13', values: { amount: 100_000 } });
    expect(refused).toBe(before);
    const edited = run(before, { type: 'movement/edit', id: 'ح13', values: { amount: 100_000 }, customerName: 'زبون التوزيعات' });
    expect(edited.movements.find((m) => m.id === 'ح13')?.amount).toBe(100_000);
    const line = edited.debts.find((d) => d.id === 'د1')!;
    expect(line.party).toBe('زبون التوزيعات');
    expect(line.paid).toBe(100_000);
    expect(line.remaining).toBe(237_500);
    /* التعديل إلى أكثر لا يسأل اسماً (يسدد أكثر لا أقل). */
    const more = run(before, { type: 'movement/edit', id: 'ح13', values: { amount: 200_000 } });
    expect(more.movements.find((m) => m.id === 'ح13')?.amount).toBe(200_000);
    expect(more.debts.find((d) => d.id === 'د1')!.party).toBe('');
  });

  it('إلغاء شطب على بيع بلا اسم: بلا اسم مرفوض، ومع الاسم يُعتمد الخط ويُلغى الشطب', () => {
    const base = namelessLine(S());
    /* شطب متبقي د1 كله (187.500) بحركة تسدّد الخط. */
    const written = run(base, { type: 'debt/writeoff', debtId: 'د1', amount: 187_500 });
    expect(written.debts.find((d) => d.id === 'د1')!.settled).toBe(true);
    const woMove = written.movements[written.movements.length - 1]!;
    expect(woMove.op).toBe('writeoff');
    /* إلغاؤه يعيد 187.500 ديناً على خط بلا اسم — بلا اسم لا يتغير شيء. */
    const refused = run(written, { type: 'movement/cancel', id: woMove.id });
    expect(refused).toBe(written);
    const cancelled = run(written, { type: 'movement/cancel', id: woMove.id, customerName: 'سلمى' });
    const line = cancelled.debts.find((d) => d.id === 'د1')!;
    expect(line.party).toBe('سلمى');
    expect(line.settled).toBe(false);
    expect(line.remaining).toBe(187_500);
  });

  it('إلغاء مرتجع على بيع بلا اسم: كذلك — بلا اسم مرفوض ومعه يُعتمد الخط', () => {
    const base = namelessLine(S());
    /* مرتجع يسدّد جزءاً من د1 بخريطته (x من المتبقي — كما يصنعه
     * order/return على خط «متبقٍ على طلب»). */
    const retMove: Movement = {
      ...collect13(base),
      id: 'ح98',
      op: 'return',
      type: 'out',
      amount: 50_000,
      fund: undefined,
      party: '',
      note: 'مرتجع جزء من الطلب',
      linkedDebtId: undefined,
      debtCredits: { د1: 50_000 },
    };
    const withReturn: SimState = { ...base, movements: [...base.movements, retMove] };
    /* المرتجع يسدّد 50 من د1 حساباً من العمليات (computedDebts)، وإلغاؤه
     * يعيدها ديناً على خط بلا اسم — فالسؤال قائم. */
    expect(namelessReopenedBy(withReturn.orders, withReturn.debts, withReturn.movements, 'ح98')).toHaveLength(1);
    /* بلا اسم: الحركة لم تُلغَ والخط بقي بلا اسم (الرفض لا يمس شيئاً
     *  من الحركات — الحساب وحده يُحدَّث لما قامت به حركاته القائمة). */
    const refused = run(withReturn, { type: 'movement/cancel', id: 'ح98' });
    expect(refused.movements.find((m) => m.id === 'ح98')?.cancelled).not.toBe(true);
    expect(refused.debts.find((d) => d.id === 'د1')!.party).toBe('');
    const cancelled = run(withReturn, { type: 'movement/cancel', id: 'ح98', customerName: 'أم ليث' });
    const line = cancelled.debts.find((d) => d.id === 'د1')!;
    expect(line.party).toBe('أم ليث');
    expect(line.paid).toBe(150_000); // قبض ح13 وحده (المرتجع أُلغي)
    expect(line.remaining).toBe(187_500);
  });

  it('إلغاء قبض على خط مسمّى: بلا سؤال اسم إطلاقاً (كما كان)', () => {
    const before = S();
    const cancelled = run(before, { type: 'movement/cancel', id: 'ح13' });
    expect(cancelled.movements.find((m) => m.id === 'ح13')?.cancelled).toBe(true);
    expect(cancelled.debts.find((d) => d.id === 'د1')!.party).toBe('سلمى الحوراني');
  });
});

describe('البند 4 — الديون القديمة بلا اسم: تُحصَّل ويمكن إضافة اسم لها', () => {
  it('debt/rename: الاسم الفارغ مرفوض، والاسم يُعتمد وحده بلا فرق فلس في أي رقم', () => {
    const before = namelessLine(S());
    const refused = run(before, { type: 'debt/rename', debtId: 'د1', party: '   ' });
    expect(refused).toBe(before);
    const renamed = run(before, { type: 'debt/rename', debtId: 'د1', party: 'سلمى الحوراني' });
    const line = renamed.debts.find((d) => d.id === 'د1')!;
    expect(line.party).toBe('سلمى الحوراني');
    /* كل رقم كما كان بالفلس — الاسم وحده تغيّر. */
    expect(line.paid).toBe(before.debts.find((d) => d.id === 'د1')!.paid);
    expect(line.remaining).toBe(before.debts.find((d) => d.id === 'د1')!.remaining);
    expect(renamed.movements).toBe(before.movements);
  });

  it('التحصيل من خط بلا اسم (debt/pay يقفل خطه): يسري بلا اسم — تُحصَّل', () => {
    const before = namelessLine(S());
    const cashBefore = before.movements.filter((m) => m.saved && m.fund === 'cash').reduce((s, m) => s + (m.type === 'in' ? m.amount : -m.amount), 0);
    const paid = run(before, { type: 'debt/pay', debtId: 'د1', amount: 50_000, fund: 'cash' });
    const line = paid.debts.find((d) => d.id === 'د1')!;
    expect(line.paid).toBe(200_000);
    expect(line.party).toBe(''); // بلا اسم ما زال — يُحصَّل كما هو
    const cashAfter = paid.movements.filter((m) => m.saved && m.fund === 'cash').reduce((s, m) => s + (m.type === 'in' ? m.amount : -m.amount), 0);
    expect(cashAfter).toBe(cashBefore + 50_000);
  });

  it('البذرة بلا خطوط بلا اسم: الدالة النقية لا تفتح شيئاً عليها', () => {
    /* كل خطوط البذرة مسمّاة — لا سؤال اسم على أي حركة منها. */
    for (const m of MOVEMENTS.filter((x) => x.saved)) {
      expect(namelessReopenedBy(ORDERS, DEBTS, MOVEMENTS, m.id)).toHaveLength(0);
    }
    expect(SIM_TODAY).toBeTruthy();
  });
});
