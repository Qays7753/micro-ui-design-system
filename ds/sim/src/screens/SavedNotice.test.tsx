/**
 * SavedNotice.test.tsx — قطعة «تم الحفظ» المشتركة فوق Toast (أمر
 * المالك 29/12/2026): بعد الحفظ من النموذج قطعة واحدة فوق Toast
 * الموجود 5 ثوانٍ، تقبل «تراجع» وتقبل «عرض» بوجهة.
 *
 * العقد المثبت هنا:
 * - الإظهار: النص «تم الحفظ» يظهر، والقطعة role=status فوق الشاشات،
 *   والجديد يحل محل القديم (23.12 كما Toast).
 * - 5 ثوانٍ ثم تختفي وحدها (مؤقتات زائفة) — الخروج 120 ثم تنظيف الحالة.
 * - «تراجع» فعل منفصل عن «إلغاء العملية»: يعكس الحفظ كاملاً بصورة ما
 *   قبله (الحركات المنشأة تُرفع، والدين المحدث يعود لصورته والمنشأ
 *   يُرفع، ودفعة الموعد تعود) — ولا يطلب اسماً ولا يفتح شيئاً.
 * - «عرض» بوجهة: يفتح الشاشة ويخفي القطعة.
 * - بلا undo: زر التراجع لا يظهر (حفظ لا يُعكس).
 */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SavedNotice } from './SavedNotice';
import { SimProvider, useSim, useSimDispatch } from '../state/store';
import { reducer } from '../state/reducer';
import { initialState } from '../state/initial';
import { fundBalance } from '../data';
import type { SavedNoticeUndo, SavedNoticeView } from '../state/types';
import { SIM_TODAY } from '../data/types';
import { AskJourneyToast } from '../ask/AskScreen';
import { __resetAskJourney, journeyToastSet } from '../ask/journey';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.useRealTimers();
});

/** كبسة عبر أزرار المكتبة — النمط المعتمد (مع المؤقتات الزائفة:
 *  دفع زمن الضغطة 40 بدل انتظار حقيقي). */
async function press(el: Element) {
  const target = el.closest('button') ?? el;
  fireEvent.pointerDown(target, { pointerId: 1 });
  fireEvent.pointerUp(target, { pointerId: 1 });
  fireEvent.click(target);
  await act(async () => {
    vi.advanceTimersByTime(40);
    await Promise.resolve();
  });
}

/** مفتاح يدوي يظهر القطعة من الاختبار — كما يبنيها الحفظ في reducer. */
function ShowButton({ label, undo, view }: { label: string; undo?: SavedNoticeUndo; view?: SavedNoticeView }) {
  const dispatch = useSimDispatch();
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: 'savedNotice/show', label, undo, view })}
    >
      أظهر
    </button>
  );
}

/** قارئ الحالة للاختبار (آخر صورة). */
function StateProbe({ onState }: { onState: (s: SimState) => void }) {
  const state = useSim();
  onState(state);
  return null;
}

/** إظهار القطعة عبر مخزن حقيقي — يبقى للسلوك فقط. */
function mountNotice(opts: { undo?: SavedNoticeUndo; view?: SavedNoticeView } = {}) {
  let captured: SimState | undefined;
  render(
    <SimProvider>
      <SavedNotice />
      <ShowButton label="تم الحفظ" undo={opts.undo} view={opts.view} />
      <StateProbe onState={(s) => (captured = s)} />
    </SimProvider>,
  );
  return () => captured!;
}

type SimState = ReturnType<typeof useSim>;

describe('SavedNotice — قطعة «تم الحفظ» فوق Toast (أمر المالك 29/12/2026)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('تظهر بعد الحفظ بنصها فوق الشاشات (role=status)، والجديد يحل محل القديم', async () => {
    const getState = mountNotice();
    await press(screen.getByText('أظهر'));
    const node = document.querySelector('[data-ds-check="saved-notice"]')!;
    expect(node).not.toBeNull();
    expect(node.getAttribute('role')).toBe('status');
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
    // الجديد يحل محل القديم (23.12) — القطعة واحدة والمفتاح يتصاعد.
    await press(screen.getByText('أظهر'));
    expect(document.querySelectorAll('[data-ds-check="saved-notice"]').length).toBe(1);
    expect(getState().ui.savedNotice?.key).toBe(2);
  });

  it('بلا undo: لا زر تراجع — وبها: «تراجع» و«عرض» معاً', async () => {
    mountNotice({ undo: { movementIds: [] }, view: { screen: 'movements' } });
    await press(screen.getByText('أظهر'));
    expect(screen.getByText('تراجع')).toBeTruthy();
    expect(screen.getByText('عرض')).toBeTruthy();

    cleanup();
    mountNotice();
    await press(screen.getByText('أظهر'));
    expect(screen.queryByText('تراجع')).toBeNull();
    expect(screen.queryByText('عرض')).toBeNull();
  });

  it('5 ثوانٍ ثم تختفي وحدها (مؤقتات زائفة) — الخروج 120 ثم تنظيف الحالة', async () => {
    const getState = mountNotice();
    await press(screen.getByText('أظهر'));
    expect(document.querySelector('[data-ds-check="saved-notice"]')).not.toBeNull();
    // طور البقاء كامل (5000) ثم الخروج (120) ثم الإزالة وتنظيف الحالة.
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(document.querySelector('.sim-saved-notice--closing')).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(121);
    });
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();
    expect(getState().ui.savedNotice).toBeNull();
  });

  it('«تراجع» يعكس الحفظ كاملاً بلا اسم: الحركة تُرفع والدين يعود لصورته والمنشأ يُرفع ودفعة الموعد تعود', async () => {
    // صورة ما قبل الحفظ من البذرة نفسها — ثم «حفظ» اصطناعي عدّلها،
    // والتراجع يعيد كل شيء بالضبط (العقد: صورة ما قبله في القطعة).
    let state: SimState | undefined;
    render(
      <SimProvider>
        <StateProbe onState={(s) => (state = s)} />
      </SimProvider>,
    );
    const before = state!;
    const debtId = before.debts[0]!.id;
    const debtBefore = structuredClone(before.debts[0]!) as SimState['debts'][number];
    const occId = before.paymentOccurrences[0]?.id ?? 'ps-1:2026-11-27';
    const occBefore = before.paymentOccurrences[0]
      ? (structuredClone(before.paymentOccurrences[0]) as SimState['paymentOccurrences'][number])
      : null;
    cleanup();

    // «الحفظ» بمعرّفات اصطناعية (حركة جديدة رُفعت، ودين عدّله الحفظ
    // ثم يعود، ودين أنشأه الحفظ فيُرفع، ودفعة موعد عادت كما كانت).
    const undo: SavedNoticeUndo = {
      movementIds: ['undo-mv-1'],
      debts: [
        { id: debtId, before: debtBefore },
        { id: 'د-جديد-من-الحفظ', before: null },
      ],
      occurrences: [{ id: occId, before: occBefore }],
    };
    const getState = mountNotice({ undo });
    await press(screen.getByText('أظهر'));
    await press(screen.getByText('تراجع'));
    const after = getState();
    // لا قطعة بعد التراجع ولا طلب اسم ولا ورقة (فعل صامت معكوس).
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();
    expect(document.querySelector('.mds-sheet')).toBeNull();
    expect(after.ui.savedNotice).toBeNull();
    // الحركة المنشأة رُفعت، والدين المحدث عاد لصورته، والمنشأ رُفع،
    // ودفعة الموعد عادت لصورتها (null = السجل رُفع).
    expect(after.movements.some((m) => m.id === 'undo-mv-1')).toBe(false);
    const debtAfter = after.debts.find((d) => d.id === debtId)!;
    expect(debtAfter).toEqual(debtBefore);
    expect(after.debts.some((d) => d.id === 'د-جديد-من-الحفظ')).toBe(false);
    if (occBefore === null) {
      expect(after.paymentOccurrences.some((o) => o.id === occId)).toBe(false);
    } else {
      expect(after.paymentOccurrences.find((o) => o.id === occId)).toEqual(occBefore);
    }
  });

  it('«عرض» بوجهة: يفتح الشاشة ويخفي القطعة', async () => {
    const getState = mountNotice({ view: { screen: 'movements' } });
    await press(screen.getByText('أظهر'));
    await press(screen.getByText('عرض'));
    expect(getState().ui.screen).toBe('movements');
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();
  });

  it('«عرض» بورقة (الجولة 4 البند 4): تفتح الورقة وتخفي القطعة — والورقة المفتوحة أصلاً لا تُدفع فوق نفسها', async () => {
    // وجهة الورقة: صفحة الطلب المحفوظ للتو (object:‎<الرقم>).
    let captured: SimState | undefined;
    render(
      <SimProvider>
        <SavedNotice />
        <ShowButton label="تم الحفظ" view={{ sheet: 'object:1192' }} />
        <StateProbe onState={(s) => (captured = s)} />
      </SimProvider>,
    );
    const getState = () => captured!;
    await press(screen.getByText('أظهر'));
    expect(getState().ui.sheet).toBeNull();
    await press(screen.getByText('عرض'));
    expect(getState().ui.sheet).toBe('object:1192');
    expect(getState().ui.sheetStack).toEqual([]);
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();

    // مفتوحة أصلاً: لا نسخة فوقها — القطعة وحدها تختفي (تعديل فوق
    // صفحة الطلب نفسها: العرض يبقى كما هو بلا دفع مكرر).
    cleanup();
    let captured2: SimState | undefined;
    render(
      <SimProvider>
        <SavedNotice />
        <OpenSheetButton id="object:1192" />
        <ShowButton label="تم الحفظ" view={{ sheet: 'object:1192' }} />
        <StateProbe onState={(s) => (captured2 = s)} />
      </SimProvider>,
    );
    const getState2 = () => captured2!;
    await press(screen.getByText('افتح الورقة'));
    await press(screen.getByText('أظهر'));
    await press(screen.getByText('عرض'));
    expect(getState2().ui.sheet).toBe('object:1192');
    expect(getState2().ui.sheetStack).toEqual([]);
    expect(document.querySelector('[data-ds-check="saved-notice"]')).toBeNull();
  });
});

/** مفتاح يفتح ورقة من الاختبار — لفحص «عرض» فوق ورقة مفتوحة أصلاً. */
function OpenSheetButton({ id }: { id: string }) {
  const dispatch = useSimDispatch();
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: 'ui/openSheet', id })}
    >
      افتح الورقة
    </button>
  );
}

/** الفعل الستة من نماذج العمليات (مصروف وسحب وإيداع وتحويل وتحصيل
 *  وسداد — أمر المالك 29/12/2026): الحفظ يبني القطعة بتراجعها،
 *  والتراجع يعيد البيانات كلها بالفلس. مستوى الـreducer النقي. */
describe('SavedNotice — ربط نماذج العمليات الأربعة (الأفعال الستة)', () => {
  const S = () => initialState();

  it('تحويل: «تم الحفظ» مع «تراجع»، والتراجع يعيد الكاش والحساب بالفلس', () => {
    const before = S();
    const cashBefore = fundBalance(before.movements, 'cash');
    const accountBefore = fundBalance(before.movements, 'account');
    const saved = reducer(before, {
      type: 'form/transfer',
      input: { from: 'cash', to: 'account', amount: 25_000, date: SIM_TODAY, note: 'تحويل تجريبي' },
    });
    expect(saved.ui.savedNotice?.label).toBe('تم الحفظ');
    expect(fundBalance(saved.movements, 'cash')).toBe(cashBefore - 25_000);
    expect(fundBalance(saved.movements, 'account')).toBe(accountBefore + 25_000);
    const after = reducer(saved, { type: 'savedNotice/undo' });
    expect(after.ui.savedNotice).toBeNull();
    expect(after.movements).toEqual(before.movements);
    expect(fundBalance(after.movements, 'cash')).toBe(cashBefore);
    expect(fundBalance(after.movements, 'account')).toBe(accountBefore);
  });

  it('مصروف بالدين (آجل): التراجع يرفع خط المورد (لا حركة صندوق أصلاً)', () => {
    const before = S();
    const saved = reducer(before, {
      type: 'form/expense',
      input: {
        amount: 12_000,
        category: 'materials_packaging',
        deliveryCost: 0,
        payKind: 'credit',
        paidAmount: 0,
        source: 'cash',
        supplier: 'مؤسسة الغلاف',
        date: SIM_TODAY,
        note: 'فاتورة آجلة',
      },
    });
    expect(saved.ui.savedNotice?.label).toBe('تم الحفظ');
    /* الآجل (Q9): لا حركة صندوق — قيد الفاتورة بلا صندوق (البند 3:
     * الإجمالي في المصاريف) وخط المورد، والتراجع يرفعهما معاً. */
    expect(saved.movements.length).toBe(before.movements.length + 1);
    expect(saved.movements[saved.movements.length - 1]).toMatchObject({ op: 'expense', fund: undefined });
    expect(saved.debts.length).toBe(before.debts.length + 1);
    const after = reducer(saved, { type: 'savedNotice/undo' });
    expect(after.movements).toEqual(before.movements);
    expect(after.debts).toEqual(before.debts);
  });

  it('تحصيل من دين قائم: التراجع يعيد المدفوع والمتبقي كما كانا بالفلس', () => {
    const before = S();
    const debt = before.debts.find((d) => d.side === 'forYou' && !d.settled && d.remaining > 5_000)!;
    const saved = reducer(before, {
      type: 'form/collectPay',
      input: {
        direction: 'collect',
        party: debt.party,
        prior: false,
        amount: 5_000,
        fund: 'cash',
        date: SIM_TODAY,
        note: 'تحصيل تجريبي',
        lockedDebtId: debt.id,
      },
    });
    expect(saved.ui.savedNotice?.label).toBe('تم الحفظ');
    const savedDebt = saved.debts.find((d) => d.id === debt.id)!;
    expect(savedDebt.paid).toBe(debt.paid + 5_000);
    expect(savedDebt.remaining).toBe(debt.remaining - 5_000);
    const after = reducer(saved, { type: 'savedNotice/undo' });
    expect(after.debts).toEqual(before.debts);
    expect(after.movements).toEqual(before.movements);
  });

  it('مواعيد الدفع (fromSchedule): لا قطعة «تم الحفظ» — تبقى «سُجّل الدفع» وحدها', () => {
    const saved = reducer(S(), {
      type: 'form/expense',
      input: {
        amount: 3_000,
        category: 'rent',
        deliveryCost: 0,
        payKind: 'full',
        paidAmount: 3_000,
        source: 'cash',
        supplier: 'صاحب المخزن',
        date: SIM_TODAY,
        note: 'دفعت · إيجار',
      },
      occurrence: { scheduleId: 'PS-1', dueOn: SIM_TODAY },
      fromSchedule: true,
    });
    expect(saved.ui.savedNotice).toBeNull();
  });

  it('سداد دين قائم عادي (سداد من النموذج لا من المواعيد): القطعة تظهر وتراجعها يعيد الخط', () => {
    const before = S();
    const debt = before.debts.find((d) => d.side === 'againstYou' && !d.settled && d.remaining > 4_000)!;
    const saved = reducer(before, {
      type: 'form/collectPay',
      input: {
        direction: 'pay',
        party: debt.party,
        prior: false,
        amount: 4_000,
        fund: 'account',
        date: SIM_TODAY,
        note: 'سداد تجريبي',
        lockedDebtId: debt.id,
      },
    });
    expect(saved.ui.savedNotice?.label).toBe('تم الحفظ');
    const after = reducer(saved, { type: 'savedNotice/undo' });
    expect(after.debts).toEqual(before.debts);
    expect(after.movements).toEqual(before.movements);
  });
});

describe('SavedNotice — إشعار واحد بعد الحفظ من «اسأل» (MICRO-R8 البند 1)', () => {
  /** هبوط رحلة اسأل كما في AskScreen: فعل واحد في الموزّع (يُظهر القطعة
   *  «تم الحفظ») ثم Toast الهبوط الخاص بالرحلة بعده. */
  function AskLand({ label, action = true, kind = 'expense' }: { label: string; action?: boolean; kind?: 'expense' | 'movement' }) {
    const dispatch = useSimDispatch();
    return (
      <button
        type="button"
        onClick={() => {
          if (kind === 'expense') {
            dispatch({
              type: 'form/expense',
              input: { amount: 5000, category: 'other', deliveryCost: 0, payKind: 'full', paidAmount: 5000, source: 'personal', supplier: 'مخبز', date: SIM_TODAY, note: 'مصروف' },
            });
          } else {
            /* هبوط بحركة وحدها (بيع): الموزّع لا يرفع قطعة له. */
            dispatch({
              type: 'movement/save',
              input: { type: 'in', op: 'sale', fund: 'cash', amount: 25000, party: null, note: '', date: SIM_TODAY },
            });
          }
          journeyToastSet({ label, movementId: 'ح1', action, undoneLabel: 'تراجعت عن المصروف' });
        }}
      >
        اهبط
      </button>
    );
  }

  beforeEach(() => {
    vi.useFakeTimers();
    __resetAskJourney();
  });
  afterEach(() => {
    __resetAskJourney();
  });

  it('Toast الهبوط («سُجّل المصروف» وفيه «تراجع») يُمتصّ حين تظهر القطعة: يبقى «تم الحفظ» و«تراجع» وحدهما', async () => {
    render(
      <SimProvider>
        <SavedNotice />
        <AskJourneyToast />
        <AskLand label="سُجّل المصروف" />
      </SimProvider>,
    );
    await press(screen.getByText('اهبط'));
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تراجع' })).toBeTruthy();
    expect(screen.queryByText('سُجّل المصروف')).toBeNull();
    expect(document.querySelectorAll('.mds-toast')).toHaveLength(0);
    expect(document.querySelectorAll('[data-ds-check="saved-notice"]')).toHaveLength(1);
    /* التراجع يعكس الحفظ كما كان. */
    await press(screen.getByRole('button', { name: 'تراجع' }));
    expect(screen.queryByText('تم الحفظ')).toBeNull();
  });

  it('بيع من «اسأل» (حركة وحدها): القطعة تُرفع مكان Toast الرحلة، و«تراجعها» يرفع الحركة', async () => {
    let captured: SimState | undefined;
    render(
      <SimProvider>
        <SavedNotice />
        <AskJourneyToast />
        <AskLand label="سُجّل البيع" kind="movement" />
        <StateProbe onState={(s) => (captured = s)} />
      </SimProvider>,
    );
    await press(screen.getByText('اهبط'));
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'تراجع' })).toBeTruthy();
    expect(screen.queryByText('سُجّل البيع')).toBeNull();
    expect(document.querySelectorAll('.mds-toast')).toHaveLength(0);
    const savedCount = captured!.movements.length;
    await press(screen.getByRole('button', { name: 'تراجع' }));
    expect(captured!.movements.length).toBe(savedCount - 1);
    expect(screen.queryByText('تم الحفظ')).toBeNull();
  });

  it('Toast التراجع بعد التراجع («تراجعت عن المصروف»، بلا زر) ليس إشعار حفظ فيبقى', async () => {
    render(
      <SimProvider>
        <SavedNotice />
        <AskJourneyToast />
        <AskLand label="تراجعت عن المصروف" action={false} />
      </SimProvider>,
    );
    await press(screen.getByText('اهبط'));
    expect(screen.getByText('تراجعت عن المصروف')).toBeTruthy();
    expect(screen.getByText('تم الحفظ')).toBeTruthy();
  });
});
