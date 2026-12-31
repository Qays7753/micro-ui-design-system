/**
 * EditMovementSheets — تعديل الحركة وإلغاؤها و«كيف كانت» (MICRO-EDIT-
 * MOVEMENT-1.0، خلف MONEY_NEXT_READY): أربع أوراق من نموذج
 * design-kit/8-edit-movement — التعديل (V02-V04) بأثره «بعد الحفظ»
 * (BeforeAfter: لا يُحفظ شيء قبل أن ترى أثره)، والإلغاء (V05) بجدوله
 * و«تراجع» يعيد كل شيء، والنسخ (V07/V08: كل نسخة تعرض ما اختلف فيها
 * وحده)، والمنع (V09: «عدّل هذه أولاً»).
 */
import {
  AmountField,
  BeforeAfter,
  Button,
  ConfirmSheet,
  Money,
  MovementRow,
  Sheet,
  Surface,
  TextField,
  type BeforeAfterRow,
} from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyText } from '../../screens/parts';
import { FUNDS, SIM_TODAY, MOVEMENT_OP_WORDS, fundBalance, namelessReopenedBy } from '../../data';
import { fundOpeningKnown } from '../../state/projectStage';
import { dateDisplay, time12 } from '../../format';
import { periodFigures } from '../../indicators/figures';
import { monthStartOf } from '../../indicators/periods';
import type { Debt, Fund, FundId, Movement, Order } from '../../data/types';

const fmt = moneyText;

/** قيمة صفوف الأثر (BeforeAfter): دنانير بسلسلة ASCII — المكوّن يقرأ
 *  إشارتها رقمياً (anyBelow) وMoney ينسقها بفواصله. */
const money = (fils: number): string => (fils / 1000).toFixed(3);

/** الأنواع التي لا تُعدَّل (V01: التسليم والمراجعة والدمج) — بلا الزرين. */
const NON_EDITABLE_OPS: ReadonlySet<string> = new Set(['deliver', 'reconcile', 'merge']);

export function isEditableMovement(m: Movement): boolean {
  return m.saved && !m.cancelled && !NON_EDITABLE_OPS.has(m.op);
}

/** أسماء الأشهر الأردنية (V03: «ربح تشرين الأول» لحركة شهر مضى). */
const MONTHS_AR = [
  'كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
  'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول',
];

function monthLabel(iso: string): string {
  return MONTHS_AR[Number(iso.slice(5, 7)) - 1] ?? '';
}

/** ربح شهر الحركة (فلساً) — قبل التعديل وبعده. */
type FinInput = Parameters<typeof periodFigures>[0];
function monthProfit(input: Omit<FinInput, 'today' | 'movements'> & { movements: readonly Movement[] }, monthOf: string): number {
  const { movements, debts, orders, funds } = input;
  const start = monthStartOf(monthOf);
  const [y, m] = start.split('-');
  const nextY = m === '12' ? String(Number(y) + 1) : y;
  const nextM = m === '12' ? '01' : String(Number(m) + 1).padStart(2, '0');
  const figures = periodFigures(
    { movements, debts, orders, funds, today: SIM_TODAY } as FinInput,
    { start, end: `${nextY}-${nextM}-01` },
    { unknownOpening: false },
  );
  return figures.netProfit;
}

/** «بعد الحفظ»: صفوف الأثر — الصناديق المتأثرة وحدها ثم ربح الشهر
 *  (V02-V04). القيم فلساً، والرقم بعد الحفظ هو الرصيد بعد الحفظ فعلاً. */
export function editEffectRows(
  movements: readonly Movement[],
  debts: readonly Debt[],
  orders: readonly Order[],
  funds: readonly Fund[],
  edited: Movement,
  /* المصدر الواحد (fundOpeningKnown): صندوق رصيده غير معروف لا يُرقَّم
   * له «قبل/بعد» — صفه يُترك وصف الربح يبقى. */
  unknownFunds: readonly FundId[] = [],
): BeforeAfterRow[] {
  const after = movements.map((m) => (m.id === edited.id ? edited : m));
  const rows: BeforeAfterRow[] = [];
  const touched: FundId[] = [];
  const addFund = (f: FundId | undefined) => {
    if (f && !touched.includes(f)) touched.push(f);
  };
  if (edited.type === 'transfer') {
    addFund(edited.from);
    addFund(edited.to);
  } else {
    addFund(edited.fund);
  }
  /* V03: عند تغيير الصندوق يتأثر القديم والجديد معاً — يظهر الاثنان. */
  const orig = movements.find((m) => m.id === edited.id);
  if (orig && orig.type === 'transfer') {
    addFund(orig.from);
    addFund(orig.to);
  } else if (orig) {
    addFund(orig.fund);
  }
  for (const f of touched) {
    if (unknownFunds.includes(f)) continue;
    const now = fundBalance(movements, f);
    const next = fundBalance(after, f);
    if (now !== next) {
      rows.push({
        label: FUND_CARD_NAME[f],
        now: money(now),
        after: money(next),
      });
    }
  }
  const profitNow = monthProfit({ movements, debts, orders, funds }, edited.date);
  const profitAfter = monthProfit({ movements: after, debts, orders, funds }, edited.date);
  if (profitNow !== profitAfter) {
    const sameMonth = edited.date.slice(0, 7) === SIM_TODAY.slice(0, 7);
    rows.push({
      label: sameMonth ? 'ربح الشهر' : `ربح ${monthLabel(edited.date)}`,
      now: money(profitNow),
      after: money(profitAfter),
    });
  }
  return rows;
}

/** «27/11» — اليوم/الشهر بلا سنة كما في النموذج (V08). */
function dayMonth(iso: string): string {
  return `${Number(iso.slice(8))}/${Number(iso.slice(5, 7))}`;
}

/** كلمة التعديل بعنوان الورقة (V02: «عدّل المصروف»). */
const EDIT_WORD: Record<string, string> = {
  expense: 'المصروف',
  sale: 'البيع',
  collect: 'التحصيل',
  prepayment: 'الدفعة',
  withdraw: 'السحب',
  deposit: 'الإيداع',
  transfer: 'التحويل',
  return: 'المرتجع',
  pay: 'السداد',
};

/** ── V02-V04: ورقة التعديل ─────────────────────────────────────────── */
export function EditMovementSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const movement = state.movements.find((m) => m.id === id);
  const [amount, setAmount] = useState(() => moneyText(movement?.amount ?? 0));
  const [fund, setFund] = useState<FundId>(() => movement?.fund ?? 'cash');
  const [note] = useState(movement?.note ?? '');
  /* أمر المالك 29/12/2026 (البند 4 — الدين لازم له اسم): تعديل القبض
   *  إلى أقل يعيد الفرق ديناً — فإن عاد على خط بلا اسم ظهر حقل الاسم
   *  هنا و«أدخل الاسم» عند الحقل، وبلا اسم لا يُحفظ شيء. */
  const [customerName, setCustomerName] = useState('');
  const debts = state.debts;
  const orders = state.orders;
  const movements = state.movements;

  const amountFils = movement ? Math.round(Number.parseFloat(amount) * 1000) : 0;
  const amountValid = amountFils > 0;
  /* البند 4: هل يعيد هذا المبلغ فتح خط بلا اسم؟ (المبلغ الأقل من
   *  الحالي وحده يسأل — الزيادة تسدّد أكثر لا أقل.) */
  const needsName =
    movement !== undefined &&
    amountFils > 0 &&
    amountFils < movement.amount &&
    namelessReopenedBy(state.orders, state.debts, state.movements, id, amountFils).length > 0;
  const [nameAttempted, setNameAttempted] = useState(false);
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً (W07).
   *  الحالتان فوق كل return مبكر (قاعدة الـhooks). */
  const [exitAsk, setExitAsk] = useState(false);
  const edited: Movement | null = movement
    ? {
        ...movement,
        amount: amountValid ? amountFils : movement.amount,
        ...(movement.type === 'transfer' ? {} : { fund }),
        note,
      }
    : null;
  const rows = useMemo(
    () =>
      edited
        ? editEffectRows(movements, debts, orders, FUNDS, edited, FUNDS.map((f) => f.id).filter((f) => !fundOpeningKnown(state, f)))
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [amount, fund, note, movements, debts, orders, state],
  );

  if (!movement || !edited) return null;
  const wrote =
    amount !== moneyText(movement.amount) || (movement.type !== 'transfer' && fund !== movement.fund);
  const askClose = () => (wrote ? setExitAsk(true) : onDismiss());
  const unchanged =
    rows.length === 0 &&
    amountValid &&
    note === movement.note &&
    (movement.type === 'transfer' || fund === movement.fund);

  return (
    <Sheet label={`عدّل ${EDIT_WORD[movement.op] ?? 'الحركة'}`} size="full" onDismiss={askClose}>
      {/* V02 (شكل النموذج data-ed): المبلغ، ثم «من أين؟» مفتاح المكتبة،
          ثم «متى؟» صندوق بحد — والحقول بإيقاع النموذج (فرق حقل 12). */}
      <div className="sim-edit-fields">
        <AmountField label="المبلغ" value={amount} onChange={setAmount} state={amountValid ? 'idle' : 'error'} caption={amountValid ? undefined : 'أدخل مبلغاً أكبر من صفر'} />
        {movement.type !== 'transfer' ? (
          /* V02 (.sg في النموذج): المفتاح نصفان متساويان — track أرضية
             بشعية 4 وحشيّة، والجزء المختار أبيض بوزن 600، وارتفاع
             الجزء 44. (خ8 في المكتبة تجعل الخانات بعرض محتواها — عقد
             المكتبة المفتوح لا يغطي هذا المفتاح، فهو تركيب الشاشة.) */
          <div className="sim-edit-field">
            <small>جهة الانطلاق</small>
            <div className="sim-edit-seg" role="radiogroup" aria-label="جهة الانطلاق">
              {(['cash', 'account'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={fund === f ? 'sim-edit-seg__btn sim-edit-seg__btn--on' : 'sim-edit-seg__btn'}
                  aria-checked={fund === f}
                  role="radio"
                  onClick={() => setFund(f)}
                >
                  {FUND_CARD_NAME[f]}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <div className="sim-edit-field">
          <small>متى؟</small>
          <div className="sim-edit-when-box">{dateDisplay(movement.date)}، {time12(movement.time)}</div>
        </div>
      </div>

      {/* §1: لا يُحفظ شيء قبل أن ترى أثره — يتبدل مع كل رقم تكتبه؛
          الصفوف داخل بطاقة بيضاء كما في النموذج (.sf.cg) والعنوان
          فوقها خارجها (.ct). */}
      <div className="sim-edit-after">
        <BeforeAfter
          heading="بعد الحفظ"
          items={unchanged ? [] : rows}
          balancesHidden={state.amountsHidden}
          belowZeroHint="الرصيد سالب، وقد توجد عملية غير مسجّلة."
        />
      </div>
      {/* البند 4: حقل الاسم حين يعود الفرق ديناً على خط بلا اسم —
          «أدخل الاسم» عند الحقل بعد محاولة الحفظ، وبلا اسم لا يُحفظ
          شيء (كل ما كُتب باقٍ). */}
      {needsName ? (
        <div className="sim-edit-field">
          <p className="sim-form-help">بقي على البيع مبلغ يعود ديناً — الاسم مطلوب.</p>
          <TextField
            label="الاسم"
            value={customerName}
            onChange={(v) => setCustomerName(v)}
            {...(nameAttempted && customerName.trim().length === 0 ? { error: true } : {})}
          />
          {nameAttempted && customerName.trim().length === 0 ? (
            <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
          ) : null}
        </div>
      ) : null}
      {/* V02 (.act): زر الحفظ في الشريط السفلي الأبيض */}
      <div className="sim-edit-act">
        <Button
          variant="primary"
          disabled={!amountValid || unchanged}
          onPress={() => {
            if (needsName && customerName.trim().length === 0) {
              setNameAttempted(true);
              return;
            }
            dispatch({
              type: 'movement/edit',
              id,
              values: { amount: amountFils, fund, note },
              ...(needsName ? { customerName: customerName.trim() } : {}),
            });
            onDismiss();
          }}
        >
          احفظ التعديل
        </Button>
      </div>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}

/** ── V05: ورقة تأكيد الإلغاء ───────────────────────────────────────── */
export function CancelMovementSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const movement = state.movements.find((m) => m.id === id);
  /* البند 4 (الدَّين لازم له اسم): إلغاء القبض أو الشطب أو المرتجع
   *  يعيد مبلغه ديناً — فإن عاد على خط بلا اسم ظهر حقل الاسم هنا
   *  و«أدخل الاسم» عند الحقل بعد محاولة الإلغاء، وبلا اسم لا يتغير
   *  شيء (والحرز نفسه في الreducer). */
  const [customerName, setCustomerName] = useState('');
  const [nameAttempted, setNameAttempted] = useState(false);
  const needsName = movement !== undefined && namelessReopenedBy(state.orders, state.debts, state.movements, id).length > 0;
  if (!movement) return null;
  const after = state.movements.map((m) => (m.id === id ? { ...m, saved: false } : m));
  const rows: BeforeAfterRow[] = [];
  const touched = movement.type === 'transfer' ? [movement.from!, movement.to!] : [movement.fund!];
  for (const f of touched) {
    if (!fundOpeningKnown(state, f)) continue;
    const now = fundBalance(state.movements, f);
    const next = fundBalance(after, f);
    if (now !== next) {
      rows.push({ label: FUND_CARD_NAME[f], now: money(now), after: money(next) });
    }
  }
  const sameMonth = movement.date.slice(0, 7) === SIM_TODAY.slice(0, 7);
  const profitNow = monthProfit({ movements: state.movements, debts: state.debts, orders: state.orders, funds: FUNDS }, movement.date);
  const profitAfter = monthProfit({ movements: after, debts: state.debts, orders: state.orders, funds: FUNDS }, movement.date);
  if (profitNow !== profitAfter) {
    rows.push({ label: sameMonth ? 'ربح الشهر' : `ربح ${monthLabel(movement.date)}`, now: money(profitNow), after: money(profitAfter) });
  }
  return (
    /* 12-sheet-or-page (البند 10): يؤكد — variant="choice". */
    <Sheet label="تلغي هذه الحركة؟" variant="choice" onDismiss={onDismiss}>
      {/* صفها كما في القائمة */}
      <Surface density="list">
        <MovementRow
          label={movement.note || MOVEMENT_OP_WORDS[movement.op]}
          caption={`${movement.type === 'in' ? 'وارد' : movement.type === 'out' ? 'صادر' : 'تحويل'} · ${FUND_CARD_NAME[(movement.fund ?? movement.from) as FundId] ?? ''}`}
          value={fmt(movement.amount)}
          direction={movement.type === 'out' ? 'out' : 'in'}
        />
      </Surface>
      <div className="sim-sheet__gap" />
      <BeforeAfter heading="بعد الإلغاء" items={rows} balancesHidden={state.amountsHidden} />
      <p className="sim-edit-hint">
        تبقى ظاهرة في الحركات، وعليها «ملغاة».
        <br />
        لا يمكن إرجاعها. إن احتجتها، سجّلها من جديد.
      </p>
      {needsName ? (
        <div className="sim-edit-field">
          <p className="sim-form-help">مبلغها يعود ديناً على بيع بلا اسم — الاسم مطلوب.</p>
          <TextField
            label="الاسم"
            value={customerName}
            onChange={(v) => setCustomerName(v)}
            {...(nameAttempted && customerName.trim().length === 0 ? { error: true } : {})}
          />
          {nameAttempted && customerName.trim().length === 0 ? (
            <p className="sim-form-help sim-form-help--error">أدخل الاسم</p>
          ) : null}
        </div>
      ) : null}
      {/* V05 (.act): الزران بعرضين متساويين في الشريط السفلي الأبيض —
          «رجوع» الثانوي على الأرضية البيضاء يأخذ حده تلقائياً (ت3). */}
      <div className="sim-edit-act sim-edit-act--confirm">
        <Button variant="secondary" mode="canvas" onPress={onDismiss}>رجوع</Button>
        <Button
          variant="danger"
          onPress={() => {
            if (needsName && customerName.trim().length === 0) {
              setNameAttempted(true);
              return;
            }
            dispatch({ type: 'movement/cancel', id, ...(needsName ? { customerName: customerName.trim() } : {}) });
            onDismiss();
          }}
        >
          ألغِ الحركة
        </Button>
      </div>
    </Sheet>
  );
}

/** ── V07/V08: «كيف كانت» — خط الزمن ────────────────────────────────── */
export function HowItWasSheet({ id, onDismiss }: { id: string; onDismiss: () => void }) {
  const state = useSim();
  const movement = state.movements.find((m) => m.id === id);
  if (!movement) return null;
  const edits = [...(movement.edits ?? [])].reverse(); // أحدثها أولاً
  const fundNameOf = (f: FundId | undefined) => (f ? FUND_CARD_NAME[f] : '—');
  return (
    <Sheet label="كيف كانت" onDismiss={onDismiss}>
      {/* V08 (.tl في النموذج): نقطة على سكة بداية كل نسخة (نقطة «الآن»
          بلون الإرساء)، والوقت بولد فوق سطح أسطره — نفس أسطر V01
          (‎.sf بأسطر .ln)، وكل نسخة بما اختلف فيها وحده. */}
      <ol className="sim-edit-timeline">
        <li className="sim-edit-timeline__now">
          <b>الآن</b>
          <div className="sim-edit-lines">
            <div className="sim-edit-ln">
              <small>المبلغ</small>
              <b><Money value={fmt(movement.amount)} direction={movement.type === 'out' ? 'out' : 'in'} /></b>
            </div>
            <div className="sim-edit-ln">
              <small>من</small>
              <b>{fundNameOf(movement.type === 'transfer' ? movement.from : movement.fund)}</b>
            </div>
          </div>
        </li>
        {edits.map((e, i) => (
          <li key={i}>
            <b>قبل {dayMonth(e.date)}، {time12(e.time)}</b>
            <div className="sim-edit-lines">
              {e.before.amount !== undefined ? (
                <div className="sim-edit-ln">
                  <small>المبلغ</small>
                  <b><Money value={fmt(e.before.amount)} direction={movement.type === 'out' ? 'out' : 'in'} /></b>
                </div>
              ) : null}
              {e.before.fund !== undefined ? (
                <div className="sim-edit-ln">
                  <small>من</small>
                  <b>{fundNameOf(e.before.fund)}</b>
                </div>
              ) : null}
              {e.before.note !== undefined ? (
                <div className="sim-edit-ln">
                  <small>ملاحظة</small>
                  <b>{e.before.note}</b>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <p className="sim-edit-hint">سُجّلت أول مرة {dayMonth(movement.date)}، {time12(movement.time)}</p>
    </Sheet>
  );
}


/** ── V09: «عدّل هذه أولاً» ──────────────────────────────────────────── */
export function EditBlockedSheet({ id, blockedId, onDismiss }: { id: string; blockedId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const blocker = state.movements.find((m) => m.id === blockedId);
  if (!blocker) return null;
  return (
    <Sheet label="عدّل هذه أولاً" onDismiss={onDismiss}>
      <p className="sim-edit-reason">سُدّد من هذا الدين بعدها، فلا يمكن تغييره الآن.</p>
      <Surface density="list">
        <MovementRow
          label={blocker.note || MOVEMENT_OP_WORDS[blocker.op]}
          caption={`${MOVEMENT_OP_WORDS[blocker.op]} · ${FUND_CARD_NAME[(blocker.fund ?? blocker.from) as FundId] ?? ''}`}
          value={fmt(blocker.amount)}
          direction={blocker.type === 'out' ? 'out' : 'in'}
          onPress={() => dispatch({ type: 'ui/openSheet', id: `object:${blockedId}` })}
        />
      </Surface>
      {/* V09 (.act + .bt.s): «رجوع» أبيض بحد في الشريط السفلي الأبيض —
          يرجع المستخدم إلى نموذجه وما كتبه باقياً. */}
      <div className="sim-install-act--white">
        <Button variant="secondary" mode="canvas" onPress={onDismiss}>رجوع</Button>
      </div>
      <span className="sim-visually-hidden">{id}</span>
    </Sheet>
  );
}

/** V09: هل التعديل ممنوع؟ دفعة دين بعدها دفعات أحدث على الدين نفسه —
 *  تغييرها يكسر حساب الدين المدفوع. تعيد معرف الحاجة إلى تعديلها
 *  أولاً، أو null. */
export function editBlockerOf(
  state: { movements: readonly Movement[] },
  m: Movement,
): string | null {
  if (!m.linkedDebtId) return null;
  const laterPays = state.movements.filter(
    (x) =>
      x.id !== m.id &&
      x.saved &&
      !x.cancelled &&
      x.linkedDebtId === m.linkedDebtId &&
      (x.op === 'collect' || x.op === 'pay' || x.op === 'prepayment') &&
      `${x.date}T${x.time}` > `${m.date}T${m.time}`,
  );
  return laterPays[0]?.id ?? null;
}

/** أسماء البطاقات (النموذج V02: «الكاش» و«الحساب» — أسماء بطاقات
 *  «فلوسك» نفسها، لا أسماء الجرد «الكاش»). */
export const FUND_CARD_NAME: Record<FundId, string> = { cash: 'نقد', account: 'حساب' };


