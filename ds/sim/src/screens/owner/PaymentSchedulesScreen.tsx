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
  ConfirmSheet,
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
  ContextBar,
  IconButton,
  BackIcon,
} from '@micro/ds';
import { dinarText } from '../parts';
import { EXPENSE_CATEGORIES } from '../../texts';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import type { SimState } from '../../state/types';
import {
  groupOccurrences,
  lapsedWindow,
  occurrencesOf,
  overdueDebtPayments,
  remainsAfterwards,
  type PaymentOccurrence,
  type PaymentSchedule,
} from '../../state/paymentSchedule';
import { FUNDS, SIM_TODAY, fundBalance } from '../../data';
import { fundOpeningKnown } from '../../state/projectStage';
import { ExpenseForm } from './forms/ExpenseForm';
import { CollectPayForm } from './forms/CollectPayForm';
import { moneyText as fmt } from '../parts';
import { dateDisplay, displayToIso, isoToDisplay } from '../../format';

/* conf93 ج3-3: أربع مجموعات — ولا شيء بعد الشهر القادم. */
const GROUP_LABELS: Record<'overdue' | 'thisWeek' | 'restOfMonth' | 'nextMonth', string> = {
  overdue: 'فات موعدها',
  thisWeek: 'هذا الأسبوع',
  restOfMonth: 'لاحقاً هذا الشهر',
  nextMonth: 'الشهر القادم',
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
  /** ج1-2: دفعة يريد دفعها الآن — تفتح النموذج القائم معبّأً. */
  const [payingOcc, setPayingOcc] = useState<PaymentOccurrence | null>(null);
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
  // «يبقى بعدها» (2.5): من رصيد الصناديق مجتمعة. صندوق غير معروف
  // رصيده يجعل المجموع مجهولاً فتخفى «رصيدك» و«يبقى بعدها» ويبقى
  // «عليك حتى …» وحده (L10 — 2.5 «صندوق غير معروف الرصيد»).
  // MICRO-R8 (البند 4): المعرفة لكل صندوق (fundOpeningKnown) لا علم
  // عام — رصيد معروف في صندوق واحد فقط لا يجعل «رصيدك» رقمًا من
  // صندوقه وحده، وبلا «معك الآن» وبلا «يبقى معك».
  const balanceKnown = fundOpeningKnown(state, 'cash') && fundOpeningKnown(state, 'account');
  /* conf93 ج3-4: «عليك حتى {التاريخ}» — تاريخ آخر الشهر
   *  الفعلي بصيغة العرض نفسها (ي/ش/سنة)، لا كلمة «آخر الشهر». */
  const endOfMonthDisplay = (() => {
    const [y, m] = SIM_TODAY.split('-').map((x) => Number.parseInt(x, 10));
    const last = new Date(Date.UTC(y!, m!, 0));
    const dd = String(last.getUTCDate()).padStart(2, '0');
    const mm = String(m!).padStart(2, '0');
    return `${dd}/${mm}/${y}`;
  })();
  const balanceNow = balanceKnown
    ? FUNDS.reduce((s, f) => s + fundBalance(state.movements, f.id), 0)
    : null;
  const remains = remainsAfterwards(balanceNow, open, SIM_TODAY);
  const owing = open
    .filter((o) => o.dueOn <= `${SIM_TODAY.slice(0, 7)}-31`)
    .reduce((s, o) => s + o.amount, 0);
  const groups = groupOccurrences(all, SIM_TODAY);
  const nameOf = (o: PaymentOccurrence) => state.paymentSchedules.find((p) => p.id === o.scheduleId)?.name ?? '—';

  return (
    <div data-sim-screen-body="paymentSchedules">
      {/* conf94 ب2-1: الرأس الفرعي (ContextBar) هو العنوان
       *  الوحيد — عنوان section الكبير تحته كان مكررًا.
       *  ب2-2: الجسم بsim-screen__body — هامش باقي الشاشات
       *  الفرعية ومسافاتها، لا قيم جديدة. */}
      <ContextBar
        label="مواعيد الدفع"
        leading={
          <IconButton
            label="رجوع"
            /* conf96 ب1-3: زر الرجوع يعود إلى الشاشة التي
             *  فُتحت منها مواعيد الدفع (المالية أو «راجع
             *  فلوسك» أو الرئيسية) بـui/back كباقي الشاشات
             *  الفرعية (ContextBarShell نفسها) — لا قفزًا
             *  ثابتًا إلى الرئيسية. */
            onPress={() => screenDispatch({ type: 'ui/back' } as never)}
          >
            <BackIcon size={20} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
      {/* 3.1-2: ثلاثة أسطر في Surface — «رصيدك» و«عليك حتى آخر
          الشهر» و«يبقى بعدها». السالب «ينقصك» بنغمة waiting. */}
      <Surface>
<KeyValueList
          items={
            balanceKnown
              ? [
                  { label: 'رصيدك', value: <Money value={fmt(balanceNow!)} /> },
                  /* القرار 85 §2.3: «عليك حتى آخر الشهر» —
                      كله عليك فبترولي (direction="out"). */
                  { label: `عليك حتى ${endOfMonthDisplay}`, value: <Money value={fmt(owing)} direction="out" /> },
                  {
                    label: remains !== null && remains < 0 ? 'ينقصك' : 'يبقى بعدها',
                    value:
                      remains !== null ? (
                        /* القرار 85 §2.3: «ينقصك» أحمر بلا
                         * «−» (direction="loss") — كان
                         * span بصنف محاكاة بلا قاعدة. */
                        <Money
                          value={fmt(Math.abs(remains))}
                          direction={remains < 0 ? 'loss' : undefined}
                        />
                      ) : (
                        <span>—</span>
                      ),
                  },
                ]
              : [
                  /* L10 (conf92): صندوق غير معروف الرصيد — سطر
                     «عليك حتى …» وحده، لا «رصيدك» ولا «يبقى بعدها». */
                  { label: `عليك حتى ${endOfMonthDisplay}`, value: <Money value={fmt(owing)} direction="out" /> },
                ]
          }
        />
      </Surface>

      {/* 3.4: الحالات الفارغة */}
      {all.length === 0 ? (
        <p className="sim-form-help">لا مواعيد دفع. أضف الإيجار أو الكهرباء لتعرف كم يبقى معك بعدها.</p>
      ) : null}
      {all.length > 0 && open.length === 0 ? (
        <p className="sim-form-help">دفعت كل مواعيد هذا الشهر.</p>
      ) : null}

      {/* conf94 ب2-3: صفوف كل مجموعة داخل Surface واحدة
          بفواصل المكتبة (كباقي قوائم المالية — BalancesScreen)،
          وب2-4 مسافة المجموعات من gap الجسم القياسي
          (--mds-layout-section-to-section). ما فات بنغمة
          waiting لا أحمر (3.1-4). */}
      {groups.map((g) => (
        <Section key={g.kind} label={GROUP_LABELS[g.kind]} caption={g.items.length}>
          {/* conf96 ب1-4: هامش الصفوف كـ«المالية» و«الأرصدة» —
              density="list" (padding-inline: 0 والصف يحمل
              16 نفسه) فيبدأ النص على 16 من حافة البطاقة،
              والفاصل الشعري من المكتبة (.mds-surface--list)
              بدل غلاف بلا قاعدة. */}
          <Surface density="list">
            <div>
              {g.items.map((o) => {
                const schedule = state.paymentSchedules.find((p) => p.id === o.scheduleId);
                const overdue = o.dueOn < SIM_TODAY;
                return (
                  <ObjectRow
                    key={o.id}
                    label={nameOf(o)}
                    caption={
                      /* القرار 85 §2.3: شارة «فات موعده»
                       *  الكهرمانية على الصف الفائت (كان
                       *  التاريخ نفسه ملوّنًا بWaiting). */
                      <span>
                        {`${dateDisplay(o.dueOn) ?? '—'}${schedule?.repeat === 'monthly' ? ' · كل شهر' : ''}${schedule?.source === 'debt' ? ' · دين مورّد' : ''}`}
                      </span>
                    }
                    /* القرار 85 §2.3: كل صف دفع «عليك» —
                     *  دائرة بترولية ولونها عبر direction
                     *  وحده، والشاشة لا تختار لونًا. */
                    value={<Money value={fmt(o.amount)} direction="out" />}
                    leading={false}
                    trailing={
                      o.state === 'open' ? (
                        /* conf96 ب1-1 (عطل «دفعت» — المنسق 48953b60a):
                         *  مصفوفة trailing — الشارة والزر عنصران
                         *  مباشران لا span لافّ. كشف ObjectRow
                         *  (isReactElementWithPress على عناصر
                         *  المصفوفة) يرى زر «دفعت» فيصير الجذر div
                         *  ومنطقة الصف button وحدها، والزر شقيق —
                         *  لا زر داخل زر، ولمسة «دفعت» تفتح النموذج
                         *  وحده. الترتيب الظاهر كما كان: الشارة فوق
                         *  الزر (عمود md-object-row-end بgap
                         *  الصف). ج1-2/ج3-2: الزر يفتح نموذج
                         *  المصروف/السداد معبّأً. */
                        [
                          /* القرار 85 §2.3/§5: الشارة الكهرمانية
                           *  للفائت — على السطر الثاني آخر العمود،
                           *  لا تُقص (StatusBadge من المكتبة وحده). */
                          overdue ? (
                            /* conf97 ب1-2: مفتاح للشارة — مصفوفة
                             *  trailing تطلق تحذير React عن key
                             *  ناقص للعنصر الشرطي الأول. */
                            <StatusBadge key="overdue" tone="waiting" label="فات موعده" />
                          ) : null,
                          <Button
                            key="pay"
                            variant="secondary"
                            size="sm"
                            onPress={() => {
                              const w = schedule ? lapsedWindow(schedule, state.paymentOccurrences, SIM_TODAY) : null;
                              if (w && o.dueOn === w.lastDueOn) setLapsedAsk(schedule!);
                              else setPayingOcc(o);
                            }}
                          >
                            دفعت
                          </Button>,
                        ]
                      ) : undefined
                    }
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
            </div>
          </Surface>
        </Section>
      ))}

      {/* التنبيه القريب (2.7): لا مدخل في «يحتاجك» هذه الجولة —
          تُفتح المداخل في 0.20.0. */}

        {/* 3.1-5: «أضف موعداً» زر أساسي في ActionBar */}
        <ActionBar label="أضف موعداً" onPress={() => setAdding(true)} />
      </div>

      {adding ? <AddScheduleSheet onDone={() => setAdding(false)} /> : null}
      {payingOcc ? (
        (() => {
          /* ج1-2 (3.3): «دفعت» يفتح النموذج القائم معبّأً — مصروف
           * لموعد المستخدم (op: expense) وسدادًا لدين «عليك»
           * (op: pay). PayPrefillSheet حُذف. */
          const sched = state.paymentSchedules.find((p) => p.id === payingOcc.scheduleId);
          const isDebtRow = payingOcc.scheduleId.startsWith('debt:');
          const occ2 = {
            scheduleId: payingOcc.scheduleId,
            dueOn: payingOcc.dueOn,
            amount: payingOcc.amount,
            name: sched?.name ?? nameOf(payingOcc),
            /* conf94 ب1-2 (PS-3): تصنيف الموعد يفتح به النموذج. */
            scheduleCategory: sched?.category,
          };
          /* conf93 ج1: بعد إغلاق النموذج نقرأ الحالة — إن
           *  صارت الدفعة مدفوعة عرضنا Toast «سُجّل الدفع»
           *  بمعرّف حركتها و«تراجع» يعكس كل شيء (PS-7).
           *  إن بقيت مفتوحة (إلغاء أو آجل) لا Toast. */
          const afterPayDismiss = () => {
            const stored = state.paymentOccurrences.find(
              (o) => o.scheduleId === payingOcc.scheduleId && o.dueOn === payingOcc.dueOn,
            );
            if (stored?.state === 'paid') {
              setPaidOcc(stored);
              setPaidToast(`سُجّل الدفع · ${occ2.name}`);
            }
            setPayingOcc(null);
          };
          return isDebtRow ? (
            <CollectPayForm
              onDismiss={afterPayDismiss}
              recon={null}
              initialDirection="pay"
              scheduleOcc={occ2}
            />
          ) : (
            <ExpenseForm onDismiss={afterPayDismiss} recon={null} scheduleOcc={occ2} />
          );
        })()
      ) : null}
      {openOcc ? (
        <OccurrenceSheet
          occ={openOcc}
          onDone={() => setOpenOcc(null)}
          onPayRequest={(occ) => { setOpenOcc(null); setPayingOcc(occ); }}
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
function AddScheduleSheet({
  onDone,
  edit,
}: {
  onDone: () => void;
  /** conf93 ج3-2: تعديل موعد قائم من التفاصيل (PS-9) —
   *  معبّأ من الجدول والحفظ يمر بـpaymentSchedule/edit. */
  edit?: PaymentSchedule;
}) {
  const dispatch = useSimDispatch();
  const [name, setName] = useState(edit?.name ?? '');
  const [amount, setAmount] = useState(edit ? String(edit.amount / 1000) : '');
  const [dateText, setDateText] = useState(isoToDisplay(edit?.firstDueOn ?? SIM_TODAY));
  const [repeat, setRepeat] = useState<'none' | 'monthly'>(edit?.repeat === 'monthly' ? 'monthly' : 'none');
  const [category, setCategory] = useState<string>(edit?.category ?? 'أخرى');
  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const [exitAsk, setExitAsk] = useState(false);
  const [initial] = useState({ name, amount, dateText, repeat, category });
  const dirty =
    name !== initial.name || amount !== initial.amount || dateText !== initial.dateText ||
    repeat !== initial.repeat || category !== initial.category;
  const askClose = () => (dirty ? setExitAsk(true) : onDone());
  const nameOk = name.trim().length > 0;
  const fils = Number.isFinite(Number.parseFloat(amount)) ? Math.round(Number.parseFloat(amount) * 1000) : NaN;
  const dateIso = displayToIso(dateText) ?? '';
  const complete = nameOk && Number.isFinite(fils) && fils > 0 && dateIso !== '';
  return (
    <Sheet label={edit ? 'عدّل الموعد' : 'أضف موعداً'} size="full" onDismiss={askClose}>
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
        /* البند 8: القائمة الواحدة — تصنيف الموعد من EXPENSE_CATEGORIES
            نفسها (يُخزَّن بتسميته كما كان). */
        leading={EXPENSE_CATEGORIES.map((c) => ({ value: c.label, label: c.label }))}
      />
      <ActionBar
        label="حفظ"
        disabled={!complete}
        onPress={() => {
          if (edit) {
            dispatch({
              type: 'paymentSchedule/edit',
              id: edit.id,
              patch: {
                name: name.trim(),
                amount: fils,
                firstDueOn: dateIso,
                repeat,
                category,
              },
            } as never);
          } else {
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
          }
          onDone();
        }}
      />
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDone}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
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
  onPayRequest,
}: {
  occ: PaymentOccurrence;
  onDone: () => void;
  /** ج1-2: طلب الدفع من التفاصيل — الشاشة تفتح النموذج القائم. */
  onPayRequest: (occ: PaymentOccurrence) => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const schedule = state.paymentSchedules.find((p) => p.id === occ.scheduleId);
  const [confirmStop, setConfirmStop] = useState(false);
  /* conf93 ج3-2: «عدّل» في التفاصيل يفتح ورقة التعديل
   *  معبّأة من الموعد (PS-9). */
  const [editing, setEditing] = useState(false);
  if (editing && schedule) {
    return <AddScheduleSheet onDone={onDone} edit={schedule} />;
  }

  return (
    /* 12-sheet-or-page (البند 10): يؤكد — variant="choice". */
    <Sheet label={schedule?.name ?? 'دفعة'} variant="choice" onDismiss={onDone}>
      <ObjectRow
        label={`${dateDisplay(occ.dueOn) ?? '—'}${schedule?.repeat === 'monthly' ? ' · كل شهر' : ''}`}
        /* القرار 85 §2.3: الدين نفسه بلون واحد في
         *  الصف والورقة (ف5) — direction وحده. */
        value={<Money value={fmt(occ.amount)} direction="out" />}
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
          <Button variant="secondary" onPress={() => onPayRequest(occ)}>دفعت</Button>
          <Button variant="text" onPress={() => setEditing(true)}>عدّل</Button>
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

/** 2.6: السؤال المجمّع بعد الانقطاع — «{الاسم} فاتت منه {عدد}
 *  دفعات من {أول} إلى {آخر}. أين وصلت؟» والأجوبة الثلاثة.
 *  لا شيء يُفترض مدفوعًا؛ «دفعتها كلها» عمليات بِتاريخ اليوم
 *  في سياق العرض (تستعملها «راجع فلوسك» أيضًا — دالة
 *  lapsedWindow مشتركة). */

/** أمر 24/12 (ج1 — دالة مشتركة واحدة): دفع دفعة فائتة واحدة
 *  من موعد مستخدم — الفعل الواحد نفسه في كل مستعمل (هذه الورقة
 *  وخطوة «دفعات فات موعدها» في «راجع فلوسك»، أمر المنسق: لا حل
 *  ثانٍ): عملية واحدة لكل دفعة بِتاريخ اليوم (form/expense يحمل
 *  occurrence فيغلقها الـreducer مع العملية في المعاملة نفسها)
 *  — لا فعل ثانٍ من الواجهة (فعل markPaid ونوعه حُذفا: لم يبقَ
 *  لهما مستعمل). */
export function payLapsedOccurrence(
  dispatch: ReturnType<typeof useSimDispatch>,
  scheduleId: string,
  name: string,
  o: { dueOn: string; amount: number },
): void {
  dispatch({
    type: 'form/expense',
    input: {
      amount: o.amount,
      category: 'rent',
      deliveryCost: 0,
      payKind: 'full',
      paidAmount: o.amount,
      source: 'cash',
      supplier: name,
      date: SIM_TODAY,
      note: `دفعت · ${name} (${o.dueOn})`,
    },
    occurrence: { scheduleId, dueOn: o.dueOn },
    /* أمر المالك 29/12/2026: مواعيد الدفع تبقى «سُجّل الدفع» —
     *  لا قطعة «تم الحفظ» فوق Toast من هذا الطريق. */
    fromSchedule: true,
  });
}

function LapsedAskSheet({ schedule, onDone }: { schedule: PaymentSchedule; onDone: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const w = lapsedWindow(schedule, state.paymentOccurrences, SIM_TODAY);
  const [picking, setPicking] = useState(false);
  const [chosen, setChosen] = useState<Set<string>>(new Set());
  if (!w) {
    onDone();
    return null;
  }
  const past = occurrencesOf(schedule, state.paymentOccurrences, SIM_TODAY).filter(
    (o) => o.state === 'open' && o.dueOn < SIM_TODAY,
  );
  if (picking) {
    return (
      /* 12-sheet-or-page (البند 10): يختار — variant="choice". */
      <Sheet label="اختر ما دفعت" variant="choice" onDismiss={() => setPicking(false)}>
        {past.map((o) => (
          /* conf94 ب2-5: خيار الدفعة بمكوّن Checkbox الحقيقي —
             لا صنف .mds- على عنصر خام. */
          <Checkbox
            key={o.id}
            label={`${dateDisplay(o.dueOn) ?? '—'} · ${dinarText(String(o.amount / 1000))}`}
            selected={chosen.has(o.id)}
            onChange={(v) => {
              const next = new Set(chosen);
              if (v) next.add(o.id);
              else next.delete(o.id);
              setChosen(next);
            }}
          />
        ))}
        <ActionBar
          label="حفظ"
          onPress={() => {
            /* conf93 ج1-6 (أمر 24/12): عملية واحدة لكل دفعة مختارة —
             *  الدالة المشتركة نفسها (المبلغ من الدفعة والتاريخ اليوم).
             *  لا فعل ثانٍ من الواجهة. */
            for (const o of past) {
              if (!chosen.has(o.id)) continue;
              payLapsedOccurrence(dispatch, schedule.id, schedule.name, o);
            }
            onDone();
          }}
        />
      </Sheet>
    );
  }
  return (
    /* 12-sheet-or-page (البند 10): يختار — variant="choice". */
    <Sheet label={schedule.name} variant="choice" onDismiss={onDone}>
      <p className="sim-form-help">{`فاتت منه ${w.count} دفعات (${dateDisplay(w.firstDueOn) ?? '—'} إلى ${dateDisplay(w.lastDueOn) ?? '—'}) بمجموع ${fmt(w.total)} د. أين وصلت؟`}</p>
      <Button
        variant="secondary"
        onPress={() => {
          // «دفعتها كلها»: إغلاق الدفعات الماضية (عملياتها بِتاريخ
          // اليوم تُسجَّل من نموذج الدفع — هنا الإغلاق المرتبط).
          /* conf93 ج1-6 (2.6 — أمر 24/12): عملية واحدة لكل دفعة فائتة
           *  بتاريخ اليوم — الدالة المشتركة نفسها (form/expense
           *  بoccurrence) ولا فعل ثانٍ من الواجهة. */
          const past = occurrencesOf(schedule, state.paymentOccurrences, SIM_TODAY).filter(
            (o) => o.state === 'open' && o.dueOn < SIM_TODAY,
          );
          for (const o of past) {
            payLapsedOccurrence(dispatch, schedule.id, schedule.name, o);
          }
          onDone();
        }}
      >
        دفعتها كلها
      </Button>
      <Button
        variant="secondary"
        onPress={() => {
          // conf92 ج1-3: «دفعت بعضها» تفتح قائمة الدفعات الفائتة
          // بمربعات اختيار — ما اختير دُفع بعملية بتاريخ اليوم
          // (form/expense بoccurrence)، وما لم يُختر يبقى مفتوحًا.
          setPicking(true);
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
