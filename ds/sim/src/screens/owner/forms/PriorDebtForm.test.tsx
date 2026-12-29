/**
 * PriorDebtForm.test.tsx — «دين سابق مفتوح» (أمر المالك 29/12/2026،
 * البند 9): شاشة كتابة لدين من قبل استعمال مايكرو لم يُدفع — الاسم
 * إجباري («أدخل الاسم» عند الحقل)، والمبلغ، وتاريخ النشوء (لا مستقبل)،
 * وسطر «لا يؤثر على ربح الفترة». لا يحرّك أي صندوق ولا يغيّر الربح.
 * ومدخله في قسمَي «مين عليه لك» و«لمين عليك» يظهر حين يكون القسم
 * فارغاً. والتصحيح من صفحة الدين يُرفض مع عرض العمليات المانعة بعد
 * تحصيل أو سداد.
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { SimProvider, useSim } from '../../../state/store';
import { initialState } from '../../../state/initial';
import { reducer } from '../../../state/reducer';
import { DATA_VERSION } from '../../../state/storage';
import { fundBalance, priorDebtBlockers, SIM_TODAY } from '../../../data';
import { App } from '../../../App';
import { PriorDebtForm } from './PriorDebtForm';
import type { SimState } from '../../../state/types';

beforeEach(() => window.localStorage.clear());
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

function seed(patch: Partial<SimState>) {
  window.localStorage.setItem(
    `micro-sim:v${DATA_VERSION}`,
    JSON.stringify({ version: DATA_VERSION, state: patch }),
  );
}

async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    await new Promise((r) => setTimeout(r, 40));
  });
}

describe('البند 9 — شاشة «دين قديم لك»', () => {
  it('الاسم إجباري: «أدخل الاسم» عند الحقل بعد المحاولة، وبلا اسم لا يُحفظ شيء', async () => {
    let probe: SimState | null = null;
    function StateProbe() {
      probe = useSim();
      return null;
    }
    render(
      <SimProvider>
        <StateProbe />
        <PriorDebtForm direction="collect" onDismiss={() => {}} />
      </SimProvider>,
    );
    /* الحفظ بلا اسم ولا مبلغ معطل، والمحاولة تكشف «أدخل الاسم». */
    const save = screen.getByRole('button', { name: 'احفظ الدين' });
    expect((save as HTMLButtonElement).disabled).toBe(true);
    const amount = screen.getByLabelText('المبلغ') as HTMLInputElement;
    fireEvent.change(amount, { target: { value: '80.000' } });
    await press(save);
    expect(screen.getByText('أدخل الاسم')).toBeTruthy();
    expect(probe!.debts.length).toBe(initialState().debts.length);
    /* بالاسم: الحفظ يسري — خط مفتوح وحده بلا أي حركة. */
    const name = screen.getByLabelText('الاسم') as HTMLInputElement;
    fireEvent.change(name, { target: { value: 'أبو محمود' } });
    await press(save);
    const line = probe!.debts[probe!.debts.length - 1]!;
    expect(line).toMatchObject({ kind: 'priorReceivable', side: 'forYou', party: 'أبو محمود', total: 80_000, paid: 0, remaining: 80_000, settled: false });
    expect(probe!.movements.length).toBe(initialState().movements.length);
    /* لا صندوق تحرك ولا ربح تغيّر: الأرصدة كما كانت بالفلس. */
    expect(fundBalance(probe!.movements, 'cash')).toBe(fundBalance(initialState().movements, 'cash'));
    /* سطر العقد ظاهر في الشاشة. */
    expect(screen.getByText('لا يؤثر على ربح الفترة.')).toBeTruthy();
  });

  it('✕ فوق كتابة غير محفوظة يسأل أولاً (W07) — والقسم الفارغ في المالية يعرض المدخل', async () => {
    /* قسم «لك» فارغ: البذرة بخطوط forYou مفتوحة كلها تُسقَط. الجولة
     * الرابعة: خط «متبقٍ على طلب» لطلب مسلَّم غير مسدَّد يُشتق من العمليات
     * ولو حُذف سطره (1172) — فالقسم الفارغ يحتاج طلباته المسلَّمة غير
     * المسدَّدة خارج الحالة أيضاً. */
    const base = initialState();
    seed({
      debts: base.debts.filter((d) => d.side !== 'forYou'),
      orders: base.orders.filter((o) => o.status !== 'deliveredUnpaid'),
    });
    render(
      <SimProvider>
        <App />
      </SimProvider>,
    );
    await press(screen.getByText('Zman Greens'));
    await press(screen.getAllByRole('tab').find((b) => b.textContent === 'المالية')!);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 300));
    });
    /* القسم الفارغ يعرض مدخله. */
    const entry = screen.getByText('دين قديم لك');
    await press(entry);
    expect(screen.getByRole('dialog', { name: 'دين قديم لك' })).toBeTruthy();
    /* ✕ فوق كتابة غير محفوظة يسأل أولاً. */
    const name = screen.getByLabelText('الاسم') as HTMLInputElement;
    fireEvent.change(name, { target: { value: 'س' } });
    const close = screen.getByRole('button', { name: 'أغلق' });
    await press(close);
    expect(screen.getByText('تترك ما كتبته؟')).toBeTruthy();
    expect(screen.getByText('لم يُحفظ بعد.')).toBeTruthy();
    /* «أكمل الكتابة» يرجع للنموذج وما كُتب باقٍ. */
    await press(screen.getByRole('button', { name: 'أكمل الكتابة' }));
    expect((screen.getByLabelText('الاسم') as HTMLInputElement).value).toBe('س');
  });
});

describe('البند 9 — reducer: خط سابق مفتوح وتصحيحه', () => {
  it('form/priorDebt: خط مفتوح وحده — لا حركة ولا صندوق ولا ربح، والتراجع يرفعه', () => {
    const before = initialState();
    const saved = reducer(before, {
      type: 'form/priorDebt',
      input: { direction: 'collect', party: 'أبو محمود', amount: 80_000, since: '2026-10-02' },
    });
    const line = saved.debts[saved.debts.length - 1]!;
    expect(line).toMatchObject({ kind: 'priorReceivable', side: 'forYou', total: 80_000, paid: 0, remaining: 80_000, settled: false, since: '2026-10-02' });
    expect(saved.movements).toBe(before.movements); // لا حركة أصلاً
    expect(saved.ui.savedNotice?.label).toBe('تم الحفظ');
    /* التراجع يرفع الخط كأنه لم يكن. */
    const undone = reducer(saved, { type: 'savedNotice/undo' });
    expect(undone.debts).toEqual(before.debts);
    /* الجهة الأخرى: «دين قديم عليك». */
    const pay = reducer(before, {
      type: 'form/priorDebt',
      input: { direction: 'pay', party: 'مخبز الأمانة', amount: 30_000, since: '2026-11-01' },
    });
    expect(pay.debts[pay.debts.length - 1]!).toMatchObject({ kind: 'priorPayable', side: 'againstYou', remaining: 30_000 });
  });

  it('الاسم الفارغ والمستقبل مرفوضان (لا يتغير شيء)', () => {
    const before = initialState();
    const a = reducer(before, { type: 'form/priorDebt', input: { direction: 'collect', party: '  ', amount: 10_000, since: '2026-12-01' } });
    expect(a).toBe(before);
    const b = reducer(before, { type: 'form/priorDebt', input: { direction: 'collect', party: 'سليم', amount: 10_000, since: '2027-01-01' } });
    expect(b).toBe(before);
  });

  it('debt/fixPrior: التصحيح يسري بلا عمليات، ويُرفض بعد تحصيل (والعمليات المانعة تُعرض)', () => {
    const saved = reducer(initialState(), {
      type: 'form/priorDebt',
      input: { direction: 'collect', party: 'أبو محمود', amount: 80_000, since: '2026-10-02' },
    });
    const line = saved.debts[saved.debts.length - 1]!;
    const fixed = reducer(saved, { type: 'debt/fixPrior', debtId: line.id, patch: { party: 'أبو محمود الحوراني', amount: 90_000, since: '2026-09-15' } });
    expect(fixed.debts.find((d) => d.id === line.id)).toMatchObject({ party: 'أبو محمود الحوراني', total: 90_000, remaining: 90_000, since: '2026-09-15' });
    /* تحصيل عليه: الخط يسدَّد جزئياً، ثم التصحيح يُرفض. */
    const collected = reducer(fixed, {
      type: 'form/collectPay',
      input: { direction: 'collect', party: 'أبو محمود الحوراني', prior: false, amount: 20_000, fund: 'cash', date: SIM_TODAY, note: 'تحصيل', lockedDebtId: line.id },
    });
    expect(collected.debts.find((d) => d.id === line.id)!.paid).toBe(20_000);
    const refused = reducer(collected, { type: 'debt/fixPrior', debtId: line.id, patch: { amount: 70_000 } });
    expect(refused).toBe(collected);
    /* العمليات المانعة: تحصيل واحد فعّال على الخط. */
    expect(priorDebtBlockers(collected.movements, line.id)).toHaveLength(1);
  });
});
