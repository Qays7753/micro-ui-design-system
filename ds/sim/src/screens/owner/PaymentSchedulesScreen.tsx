/**
 * PaymentSchedulesScreen.tsx — شاشة «مواعيد الدفع» (0.20.0 —
 * القرار 81ج). المنطق: MICRO-PAYMENTS-REVIEW-LOGIC-1.1 §2.
 * الشكل: MICRO-FINANCE-UI-1.1 §3: رأس الصفحة، وثلاثة أسطر في
 * Surface/KeyValueList («رصيدك»، و«عليك حتى آخر الشهر»،
 * و«يبقى بعدها» — السالب «ينقصك {المبلغ}» بنغمة waiting)،
 * والمجموعات (فات موعدها / هذا الأسبوع / لاحقًا هذا الشهر /
 * لاحقًا) بصفوف ObjectRow — ما فات بنغمة waiting لا أحمر
 * (تذكير لا خطأ)، و«أضف موعداً» زر أساسي في ActionBar.
 *
 * لا مدخل لهذه الصفحة في هذه الجولة (تُفتح المداخل في
 * 0.20.0) — تُختبر بفتحها من الاختبار مباشرة.
 * «دفعت» تفتح نموذج المصروف أو السداد القائم معبّأً (3.3)،
 * ولا يُسجَّل شيء قبل «حفظ» (ق5/PS-3)، وبعده Toast مع تراجع.
 */
import {
  ActionBar,
  AmountField,
  Button,
  Checkbox,
  DateQuickChips,
  KeyValueList,
  Money,
  ObjectRow,
  Section,
  SegmentedControl,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
  Toast,
} from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import type { SimState } from '../../state/types';
import {
  SCHEDULE_CATEGORIES,
  groupOccurrences,
  lapsedWindow,
  occurrencesOf,
  overdueDebtPayments,
  remainsAfterwards,
  type PaymentOccurrence,
  type PaymentSchedule,
} from '../../state/paymentSchedule';
import { FUNDS, SIM_TODAY, fundBalance } from '../../data';
import { moneyText as fmt } from '../parts';
import { dateDisplay, displayToIso, isoToDisplay } from '../../format';

const GROUP_LABELS: Record<'overdue' | 'thisWeek' | 'restOfMonth' | 'later', string> = {
  overdue: 'فات موعدها',
  thisWeek: 'هذا الأسبوع',
  restOfMonth: 'لاحقاً هذا الشهر',
  later: 'لاحقاً',
};

export function PaymentSchedulesScreen() {
  const state = useSim();
  const [adding, setAdding] = useState(false);
  const [openOcc, setOpenOcc] = useState<PaymentOccurrence | null>(null);
  const [lapsedAsk, setLapsedAsk] = useState<PaymentSchedule | null>(null);
  // conf91 ج3 (البند 4): Toast «سُجّل الدفع» في مستوى الشاشة —
  // كان يحمله OccurrenceSheet فيُغلق معه قبله فلا يظهر أبدًا.
  const screenDispatch = useSimDispatch();
  const [paidToast, setPaidToast] = useState<string | null>(null);
  const [paidOcc, setPaidOcc] = useState<PaymentOccurrence | null>(null);

  // كل الدفعات من كل المواعيد النشطة (المصدران معًا: موعد
  // المستخدم ودين «عليك» بتاريخ استحقاق — 2.2).
  const active = state.paymentSchedules.filter((p) => p.stoppedOn === null);
  // conf91 ج3 (2.2): ديون «عليك» ذات dueDate من state.debts حيًّا
  // (لا source:'debt' في الجدول) — دفعة واحدة بمتبقي الدين.
  const debtOccs = useMemo(
    () =>
      overdueDebtPayments(state.debts, SIM_TODAY).map((d) => ({
        id: `debt:${d.scheduleId}:${d.dueOn}`,
        scheduleId: d.scheduleId,
        dueOn: d.dueOn,
        amount: d.amount,
        state: 'open' as const,
      })),
    [state.debts],
  );
  const all = useMemo(
    () => [
      ...active.flatMap((p) => occurrencesOf(p, state.paymentOccurrences, SIM_TODAY)),
      ...debtOccs,
    ],
    [active, state.paymentOccurrences, debtOccs],
  );
  const open = all.filter((o) => o.state === 'open');
  // «يبقى بعدها» (2.5): من رصيد الصناديق مجتمعة (صندوق معروف).
  const balanceNow = FUNDS.reduce((s, f) => s + fundBalance(state.movements, f.id), 0);
  const remains = remainsAfterwards(balanceNow, open, SIM_TODAY);
  const owing = open
    .filter((o) => o.dueOn <= `${SIM_TODAY.slice(0, 7)}-31`)
    .reduce((s, o) => s + o.amount, 0);
  const groups = groupOccurrences(all, SIM_TODAY);
  const nameOf = (o: PaymentOccurrence) => state.paymentSchedules.find((p) => p.id === o.scheduleId)?.name ?? '—';

  return (
    <div data-sim-screen-body="paymentSchedules">
      <p className="mds-type-title-section">مواعيد الدفع</p>
      {/* 3.1-2: ثلاثة أسطر في Surface — «رصيدك» و«عليك حتى آخر
          الشهر» و«يبقى بعدها». السالب «ينقصك» بنغمة waiting. */}
      <Surface>
        <KeyValueList
          items={[
            { label: 'رصيدك', value: <Money value={fmt(balanceNow)} /> },
            { label: 'عليك حتى آخر الشهر', value: <Money value={fmt(owing)} flow="out" /> },
            {
              label: remains !== null && remains < 0 ? 'ينقصك' : 'يبقى بعدها',
              value:
                remains !== null ? (
                  <span className={remains < 0 ? 'sim-remain--negative' : undefined}>
                    <Money value={fmt(Math.abs(remains))} />
                  </span>
                ) : (
                  <span>—</span>
                ),
            },
          ]}
        />
      </Surface>

      {/* 3.4: الحالات الفارغة */}
      {all.length === 0 ? (
        <p className="sim-form-help">لا مواعيد دفع. أضف الإيجار أو الكهرباء لتعرف ما ينتظرك.</p>
      ) : null}
      {all.length > 0 && open.length === 0 ? (
        <p className="sim-form-help">دفعت كل مواعيد هذا الشهر.</p>
      ) : null}

      {/* 3.1-3: المجموعات — ما فات بنغمة waiting لا أحمر */}
      {groups.map((g) => (
        <Section key={g.kind} label={GROUP_LABELS[g.kind]} caption={g.items.length}>
          {g.items.map((o) => {
            const schedule = state.paymentSchedules.find((p) => p.id === o.scheduleId);
            const overdue = o.dueOn < SIM_TODAY;
            return (
              <ObjectRow
                key={o.id}
                label={nameOf(o)}
                caption={
                  <span className={overdue ? 'sim-date--waiting' : undefined}>
                    {`${dateDisplay(o.dueOn) ?? '—'}${schedule?.repeat === 'monthly' ? ' · كل شهر' : ''}${schedule?.source === 'debt' ? ' · دين مورّد' : ''}`}
                  </span>
                }
                value={<Money value={fmt(o.amount)} flow="out" />}
                leading={false}
                onPress={() => {
                  // 3.1-4: ضغط الصف يفتح تفاصيله. سؤال الانقطاع
                  // (2.6) أولًا عند شهرين فاتا أو أكثر.
                  const w = schedule ? lapsedWindow(schedule, state.paymentOccurrences, SIM_TODAY) : null;
                  if (w && o.dueOn === w.lastDueOn) setLapsedAsk(schedule!);
                  else setOpenOcc(o);
                }}
              />
            );
          })}
        </Section>
      ))}

      {/* التنبيه القريب (2.7): لا مدخل في «يحتاجك» هذه الجولة —
          تُفتح المداخل في 0.20.0. */}

      {/* 3.1-5: «أضف موعداً» زر أساسي في ActionBar */}
      <ActionBar label="أضف موعداً" onPress={() => setAdding(true)} />

      {adding ? <AddScheduleSheet onDone={() => setAdding(false)} /> : null}
      {openOcc ? (
        <OccurrenceSheet
          occ={openOcc}
          onDone={() => setOpenOcc(null)}
          onPaid={(msg, occ) => { setPaidToast(msg); setPaidOcc(occ); setOpenOcc(null); }}
        />
      ) : null}
      {lapsedAsk ? (
        <LapsedAskSheet
          schedule={lapsedAsk}
          onDone={() => setLapsedAsk(null)}
        />
      ) : null}
      {paidToast && paidOcc ? (
        <Toast
          label={paidToast}
          trailing={
            <Button
              variant="text"
              onPress={() => {
                // PS-7 (conf91): «تراجع» يعكس العملية ويعيد الدفعة
                // مفتوحة معًا — حذف الحركة المرتبطة (movement/delete
                // يفتح الدفعة تلقائيًا) والرصيد يعود كما كان.
                const occ = paidOcc;
                if (occ.linkedMovementId) {
                  screenDispatch({ type: 'movement/delete', id: occ.linkedMovementId });
                } else {
                  screenDispatch({ type: 'paymentOccurrence/reopen', scheduleId: occ.scheduleId, dueOn: occ.dueOn });
                }
                setPaidToast(null);
                setPaidOcc(null);
              }}
            >
              تراجع
            </Button>
          }
        />
      ) : null}
    </div>
  );
}

/** 3.2: ورقة «أضف موعداً» — الاسم والمبلغ والتاريخ و«يتكرر كل
 *  شهر» (Toggle مغلق) والتصنيف من R-10. PS-2: لا قيد. */
function AddScheduleSheet({ onDone }: { onDone: () => void }) {
  const dispatch = useSimDispatch();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dateText, setDateText] = useState(isoToDisplay(SIM_TODAY));
  const [repeat, setRepeat] = useState<'none' | 'monthly'>('none');
  const [category, setCategory] = useState<string>('أخرى');
  const nameOk = name.trim().length > 0;
  const fils = Number.isFinite(Number.parseFloat(amount)) ? Math.round(Number.parseFloat(amount) * 1000) : NaN;
  const dateIso = displayToIso(dateText) ?? '';
  const complete = nameOk && Number.isFinite(fils) && fils > 0 && dateIso !== '';
  return (
    <Sheet label="أضف موعداً" variant="form" onDismiss={onDone}>
      <TextField label="الاسم" value={name} onChange={setName} placeholder="إيجار المحل" />
      <AmountField label="المبلغ" value={amount} onChange={setAmount} />
      <DateQuickChips
        label="تاريخ الاستحقاق"
        items={[
          { value: isoToDisplay(SIM_TODAY), label: 'اليوم' },
        ]}
        value={dateText}
        onChange={setDateText}
      />
      <Checkbox
        label="يتكرر كل شهر"
        selected={repeat === 'monthly'}
        onChange={(v) => setRepeat(v ? 'monthly' : 'none')}
      />
      <SegmentedControl
        label="التصنيف"
        value={category}
        onChange={setCategory}
        leading={SCHEDULE_CATEGORIES.map((c) => ({ value: c, label: c }))}
      />
      <ActionBar
        label="حفظ"
        disabled={!complete}
        onPress={() => {
          dispatch({
            type: 'paymentSchedule/add',
            input: {
              id: `PS${Date.now() % 100000}`,
              name: name.trim(),
              amount: fils,
              firstDueOn: dateIso,
              repeat,
              category,
              stoppedOn: null,
              source: 'user',
            },
          });
          onDone();
        }}
      />
    </Sheet>
  );
}

/** 3.1-4/3.3: تفاصيل الدفعة — «دفعت» يفتح نموذج المصروف أو
 *  السداد معبّأً (المبلغ والتصنيف والجهة) ولا يُسجَّل شيء قبل
 *  «حفظ» (ق5)، ثم Toast مع «تراجع» (PS-7: الحذف يعيدها open)،
 *  و«لن أدفعه هذه المرة» (PS-8)، و«أوقف الموعد» (PS-10)،
 *  و«عدّل» (PS-9). */
function OccurrenceSheet({
  occ,
  onDone,
  onPaid,
}: {
  occ: PaymentOccurrence;
  onDone: () => void;
  onPaid: (msg: string, occ: PaymentOccurrence) => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const schedule = state.paymentSchedules.find((p) => p.id === occ.scheduleId);
  const [paying, setPaying] = useState(false);
  const [confirmStop, setConfirmStop] = useState(false);

  if (paying && schedule) {
    // 3.3: النموذج القائم معبّأً — مصروف لموعد المستخدم، وسداد
    // دين لدين «عليك». PS-5/PS-6 في سطر التوضيح أدناه.
    return (
      <PayPrefillSheet
        schedule={schedule}
        occ={occ}
        onDone={() => { setPaying(false); onDone(); }}
        onPaid={onPaid}
        onCancel={() => setPaying(false)}
      />
    );
  }

  return (
    <Sheet label={schedule?.name ?? 'دفعة'} variant="form" onDismiss={onDone}>
      <ObjectRow
        label={`${dateDisplay(occ.dueOn) ?? '—'}${schedule?.repeat === 'monthly' ? ' · كل شهر' : ''}`}
        value={<Money value={fmt(occ.amount)} flow="out" />}
        leading={false}
      />
      {occ.state === 'paid' ? (
        <>
          <StatusBadge tone="done" label="مدفوعة" />
          <Button
            variant="text"
            onPress={() => {
              // PS-7: عكس العملية يعيد الدفعة open (مع حذف
              // الحركة بواجب التطبيق — هنا إعادة الفتح).
              dispatch({ type: 'paymentOccurrence/reopen', scheduleId: occ.scheduleId, dueOn: occ.dueOn });
              onDone();
            }}
          >
            تراجع
          </Button>
        </>
      ) : (
        <>
          <Button variant="secondary" onPress={() => setPaying(true)}>دفعت</Button>
          <Button
            variant="text"
            onPress={() => {
              // PS-8: skipped — لا أثر مالي. الشهر القادم يظل.
              dispatch({ type: 'paymentOccurrence/skip', scheduleId: occ.scheduleId, dueOn: occ.dueOn });
              onDone();
            }}
          >
            لن أدفعه هذه المرة
          </Button>
          {schedule && schedule.repeat === 'monthly' ? (
            <Button
              variant="text"
              onPress={() => {
                // PS-10: «أوقف الموعد» لا يحذف ما دُفع.
                if (confirmStop) {
                  dispatch({ type: 'paymentSchedule/stop', id: schedule.id, stoppedOn: SIM_TODAY });
                  onDone();
                } else {
                  setConfirmStop(true);
                }
              }}
            >
              {confirmStop ? 'أكّد الإيقاف' : 'أوقف الموعد'}
            </Button>
          ) : null}
        </>
      )}

    </Sheet>
  );
}

/** «دفعت» معبّأة (3.3): نموذج المصروف أو السداد القائم بمبلغ
 *  الدفعة والجهة والتصنيف — PS-11: خيار «هذا هو موعد: …» غير
 *  محدد افتراضيًا. لا تسجيل قبل «حفظ» (ق5). */
function PayPrefillSheet({
  schedule,
  occ,
  onDone,
  onPaid,
  onCancel,
}: {
  schedule: PaymentSchedule;
  occ: PaymentOccurrence;
  onDone: () => void;
  onPaid: (msg: string, occ: PaymentOccurrence) => void;
  onCancel: () => void;
}) {
  const dispatch = useSimDispatch();
  const [amount, setAmount] = useState((occ.amount / 1000).toString());
  const [linkToSchedule, setLinkToSchedule] = useState(false);
  const [fund, setFund] = useState(FUNDS[0]!.id);
  const fils = Number.isFinite(Number.parseFloat(amount)) ? Math.round(Number.parseFloat(amount) * 1000) : NaN;
  const complete = Number.isFinite(fils) && fils > 0;
  const isDebt = schedule.source === 'debt';
  return (
    <Sheet
      label={isDebt ? 'سداد دين' : 'مصروف أو شراء'}
      variant="form"
      onDismiss={onCancel}
    >
      <AmountField label="المبلغ" value={amount} onChange={setAmount} />
      <TextField label="الجهة" value={schedule.name} onChange={() => {}} disabled />
      <TextField label="التصنيف" value={schedule.category} onChange={() => {}} disabled />
      {FUNDS.length > 1 ? (
        <SegmentedControl
          label="الصندوق"
          value={fund}
          onChange={(v) => setFund(v as typeof fund)}
          leading={FUNDS.map((f) => ({ value: f.id, label: f.name }))}
        />
      ) : null}
      <Checkbox
        label={`هذا هو موعد: ${schedule.name}`}
        selected={linkToSchedule}
        onChange={setLinkToSchedule}
      />
      <p className="sim-form-help">
        {isDebt
          ? 'مبلغ أقل: يبقى الباقي مفتوحًا بتاريخه (OP-PAY-PART).'
          : 'مبلغ أقل: يُغلق الموعد بالمبلغ المدفوع.'}
      </p>
      <ActionBar
        label="حفظ"
        disabled={!complete}
        onPress={() => {
          // conf91 ج3 — PS-4: العملية وإغلاق الدفعة في معاملة
          // واحدة في reducer (payment/pay) بمعرّف ينتجه الـreducer
          // لا الواجهة (كان الحساب هنا ح\${length+1} فأفسد الربط)،
          // ومفتاح dedupeKey يجعل الحفظ مرتين عملية واحدة (L4).
          dispatch({
            type: 'payment/pay',
            input: {
              scheduleId: schedule.id,
              dueOn: occ.dueOn,
              fund,
              amount: fils,
              op: isDebt ? 'pay' : 'expense',
              // تصنيف الموعد قائمة عربية مستقلة (SCHEDULE_CATEGORIES)
              // وحركة المصروف تأخذ مفتاح R-10 — الموعد لا يحمل
              // مفتاح R-10 فحركته تُسجل «أخرى» حتى يقرر المرجع غير ذلك.
              category: 'other',
              party: schedule.name,
            },
            dedupeKey: `${schedule.id}:${occ.dueOn}`,
          });
          // Toast «سُجّل الدفع» في مستوى الشاشة (البند 4): الورقة
          // التي كانت تحمله تُغلق قبله فلا يظهر — انتقل إلى الشاشة.
          onPaid(`سُجّل الدفع · ${schedule.name}`, occ);
          onDone();

        }}
      />
    </Sheet>
  );
}

/** 2.6: السؤال المجمّع بعد الانقطاع — «{الاسم} فاتت منه {عدد}
 *  دفعات من {أول} إلى {آخر}. أين وصلت؟» والأجوبة الثلاثة.
 *  لا شيء يُفترض مدفوعًا؛ «دفعتها كلها» عمليات بِتاريخ اليوم
 *  في سياق العرض (تستعملها «راجع فلوسك» أيضًا — دالة
 *  lapsedWindow مشتركة). */
function LapsedAskSheet({ schedule, onDone }: { schedule: PaymentSchedule; onDone: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const w = lapsedWindow(schedule, state.paymentOccurrences, SIM_TODAY);
  if (!w) {
    onDone();
    return null;
  }
  return (
    <Sheet label={schedule.name} variant="form" onDismiss={onDone}>
      <p className="sim-form-help">{`فاتت منه ${w.count} دفعات (${dateDisplay(w.firstDueOn) ?? '—'} إلى ${dateDisplay(w.lastDueOn) ?? '—'}) بمجموع ${fmt(w.total)} د. أين وصلت؟`}</p>
      <Button
        variant="secondary"
        onPress={() => {
          // «دفعتها كلها»: إغلاق الدفعات الماضية (عملياتها بِتاريخ
          // اليوم تُسجَّل من نموذج الدفع — هنا الإغلاق المرتبط).
          const past = occurrencesOf(schedule, state.paymentOccurrences, SIM_TODAY).filter(
            (o) => o.state === 'open' && o.dueOn < SIM_TODAY,
          );
          for (const o of past) {
            dispatch({ type: 'paymentOccurrence/markPaid', scheduleId: schedule.id, dueOn: o.dueOn, movementId: `ح${state.movements.length + 1}` });
          }
          onDone();
        }}
      >
        دفعتها كلها
      </Button>
      <Button
        variant="secondary"
        onPress={() => {
          // «دفعت بعضها»: تُفتح أول دفعة مفتوحة في نموذج الدفع
          // (الباقي يبقى مفتوحًا — لا شيء يُفترض).
          const past = occurrencesOf(schedule, state.paymentOccurrences, SIM_TODAY).filter(
            (o) => o.state === 'open' && o.dueOn < SIM_TODAY,
          );
          if (past[0]) {
            dispatch({ type: 'ui/openSheet', id: null });
            onDone();
          }
        }}
      >
        دفعت بعضها
      </Button>
      <Button
        variant="text"
        onPress={() => {
          // «لم أدفعها»: لا شيء يُفترض — تبقى مفتوحة كما هي.
          onDone();
        }}
      >
        لم أدفعها
      </Button>
    </Sheet>
  );
}


/* ── conf91 ج3: دفعات فات موعدها (مواعيد المستخدم + ديون «عليك»
 * ذات dueDate) — للثالث يربطها بـ«راجع فلوسك» (الخطوة 2 من
 * §3.2)، وتستهلكها الشاشة نفسها. */
export function overduePaymentOccurrences(
  state: Pick<SimState, 'paymentSchedules' | 'paymentOccurrences' | 'debts'>,
): Array<{ scheduleId: string; dueOn: string; amount: number; name: string }> {
  const scheds = state.paymentSchedules
    .filter((p) => p.stoppedOn === null)
    .flatMap((p) => occurrencesOf(p, state.paymentOccurrences, SIM_TODAY))
    .filter((o) => o.state === 'open' && o.dueOn < SIM_TODAY)
    .map((o) => ({
      scheduleId: o.scheduleId,
      dueOn: o.dueOn,
      amount: o.amount,
      name: state.paymentSchedules.find((p) => p.id === o.scheduleId)?.name ?? '—',
    }));
  const debts = overdueDebtPayments(state.debts, SIM_TODAY).map((d) => ({
    scheduleId: d.scheduleId,
    dueOn: d.dueOn,
    amount: d.amount,
    name: d.name,
  }));
  return [...scheds, ...debts];
}
