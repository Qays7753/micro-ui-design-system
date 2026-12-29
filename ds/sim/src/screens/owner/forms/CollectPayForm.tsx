/**
 * CollectPayForm.tsx — P-63 «تحصيل أو سداد» (ux-final P-63 وconcept §5.2):
 * مفتاح الاتجاه، والاسم مع «بقي {amount}»، ومستحق/التزام سابق، والمبلغ،
 * والصندوق، والتاريخ. التوزيع من الأقدم، والزيادة على طلب Q18 برسالة
 * «تم احتساب الزيادة {amount} لصالحك» (P-72)، والناقص على خط واحد يبقى
 * مستحقًا بلا سؤال (سؤال P-71 يبنيه الوكيل الثاني — إن وصل استُدعي من
 * هنا ولا يُبنى بديل). وضع المطابقة (G-21): الاتجاه مقفول حسب السؤال،
 * والصندوق مقفول على صندوق الفرق ومخفي، والتاريخ مقفول ومخفي، والمبلغ
 * معبّى بـ|Δ| — وخيار «مستحق سابق» باقٍ في التحصيل (P-52: «فيه مستحق
 * سابق») وفي السداد («سداد التزام سابق»: Q3 ثم Q7).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { AmountField, Button, Checkbox, ConfirmSheet, DateLine, InlineBanner, NameField, SaveState, SegmentedControl, Sheet, TextArea,  } from '@micro/ds';
import { SIM_TODAY } from '../../../data/types';
import type { FundId } from '../../../data/types';
/* البند 212ج: النوع بimport type بدل شرح import() الداخلي. */
import type { ScheduleOcc } from './ExpenseForm';
import { lastUsedFund } from '../../../data';
import { dinarText, moneyText } from '../../parts';
import { useSim, useSimDispatch } from '../../../state/store';
import { collectPay, openLinesFor } from '../../../state/ownerForms';
import { fieldToFils, filsToField, FORM_ERRORS, FormBody, FundChoice, ShowMore } from './shared';
import type { ReconMode } from './shared';
import { ShortfallChoice } from './ShortfallChoice';
import { SaveButton } from '../../../motion/saveButton';

export function CollectPayForm({
  onDismiss,
  recon,
  initialDirection,
  scheduleOcc,
  initialParty,
  initialAmountFils,
}: {
  onDismiss: () => void;
  recon: ReconMode | null;
  initialDirection?: 'collect' | 'pay';
  /** conf93 ج1: «دفعت» على دفعة دين «عليك» — تعبئة السداد
   *  والحفظ يمر بـform/collectPay بoccurrence: السداد وإغلاق
   *  الدفعة في معاملة reducer واحدة. */
  scheduleOcc?: ScheduleOcc | null;
  /** MICRO-R7 (05 §4): زر «سجّل التحصيل» من «يحتاجك» يفتح الشاشة
   *  والاسم والمبلغ مكتوبان — تعبئة أولية فوق الاتجاه المقفول. */
  initialParty?: string;
  /** المبلغ المعبأ فلساً (مع initialParty — 05 §4). */
  initialAmountFils?: number;
}) {
  const dispatch = useSimDispatch();
  const state = useSim();
  // وضع المطابقة: الاتجاه مقفول حسب السؤال (pay = سداد، والافتراضي تحصيل).
  // القرار 81ب: زر الدرج يقفل الاتجاه مباشرةً —
  // وبلا مطابقة لا يملأ شيئًا. السؤال يختفي
  // والاتجاه قفل الخيار المستلم.
  const lockedDirection = recon ? (recon.lock === 'pay' ? 'pay' : 'collect') : initialDirection ?? null;
  const [direction, setDirection] = useState<'collect' | 'pay'>(lockedDirection ?? 'collect');
  const [party, setParty] = useState(scheduleOcc?.name ?? initialParty ?? '');
  const [prior, setPrior] = useState(false);
  const [amount, setAmount] = useState(
    recon ? filsToField(recon.amount) : scheduleOcc ? filsToField(scheduleOcc.amount) : initialAmountFils !== undefined ? filsToField(initialAmountFils) : '',
  );
  /** فحص المنسق البند 1 — الافتراضي «آخر صندوق استُخدم» (الكونسبت §6)،
   *  وبالمطابقة صندوق الفرق مقفولًا. */
  const [fund, setFund] = useState<FundId | undefined>(recon ? recon.fund : lastUsedFund(state.movements));
  const [day, setDay] = useState(SIM_TODAY);
  const [note, setNote] = useState('');
  const [overpay, setOverpay] = useState<number | null>(null);
  // P-72 المخطط: تُضبط داخل الحفظ نفسه (لا قراءة مرجع في العرض — قاعدة
  // الـrefs): إن وُجدت زيادة محصّلة يبقى النموذج مفتوحًا ليعرض رسالتها.
  const [overpayPlanned, setOverpayPlanned] = useState(0);
  // P-71 (مكوّن الوكيل الثاني — يُستدعى ولا يُبنى بديل): تحصيل أقل من
  // المتبقي على خط «لك» واحد ← «يبقى مستحقاً» أو «لن يُحصَّل» (Q17).
  const [shortfall, setShortfall] = useState<{ debtId: string; remaining: number } | null>(null);

  // الاقتراحات أولًا من الأسماء ذات الخطوط المفتوحة بنفس الاتجاه (P-63-2)
  // وكل سطر منها يحمل «بقي {amount}» إن كان له متبقٍ مفتوح.
  const openSide = direction === 'collect' ? 'forYou' : 'againstYou';
  const suggestions = [
    ...new Set(
      state.debts.filter((d) => d.side === openSide && !d.settled && d.remaining > 0).map((d) => d.party),
    ),
    ...new Set(state.debts.filter((d) => d.side !== openSide).map((d) => d.party)),
  ].map((p) => {
    const remaining = openLinesFor(state.debts, p, openSide).reduce((s, d) => s + d.remaining, 0);
    return remaining > 0 ? { value: p, caption: `بقي ${dinarText(moneyText(remaining))}` } : { value: p };
  });
  const partyRemaining = openLinesFor(state.debts, party, openSide).reduce((s, d) => s + d.remaining, 0);
  const amountFils = fieldToFils(amount);

  // جدول حقول P-63 — القيمة الافتراضية للمبلغ: «اسم إله خطوط: كامل
  // المتبقي». تُطبّق ما دام المستخدم لم يكتب المبلغ بنفسه: اختيار اسم له
  // خطوط مفتوحة (بنفس الاتجاه) يعبّئ كامل متبقيه، وتغيّر الاسم/الاتجاه
  // أو «مستحق سابق» يعيد حساب الافتراضي (بلا خطوط أو سابق ← فارغ).
  // المطابقة تعبّى |Δ| ولا تُمسّ.
  const amountTouched = useRef(false);
  useEffect(() => {
    if (recon || amountTouched.current) return;
    const rem = prior
      ? 0
      : openLinesFor(state.debts, party, direction === 'collect' ? 'forYou' : 'againstYou').reduce((s, d) => s + d.remaining, 0);
    setAmount(rem > 0 ? filsToField(rem) : '');
    // الاتجاه والاسم والسابق وحدها تعيد الافتراضي — كتابة المستخدم لا تُداس.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [party, direction, prior, recon]);

  const onAmountChange = (v: string) => {
    amountTouched.current = true;
    setAmount(v);
  };

  // تحقق حي بالدالة النقيّة نفسها: الحفظ معطّل حتى يكتمل النموذج، وخطأ
  // المنطق يظهر تحت حقله لحظة كتابته (لا فشل حفظ مفاجئ).
  /* conf93 ج1-4: سداد دفعة دين «عليك» على خط الدين نفسه —
   *  lockedDebtId من معرّف الدفعة (debt:{id})، فالسداد الكامل
   *  يسدّد الخط والجزئي يترك الباقي مفتوحًا بتاريخه. */
  const lockedDebtId =
    scheduleOcc && direction === 'pay'
      ? scheduleOcc.scheduleId.replace(/^debt:/, '')
      : undefined;
  const input = useMemo(
    () => ({
      direction, party, prior, amount: amountFils, fund: fund as never, date: day, note,
      ...(lockedDebtId ? { lockedDebtId } : {}),
    }),
    [direction, party, prior, amountFils, fund, day, note, lockedDebtId],
  );
  const preview = useMemo(
    () => collectPay(input, state.debts, SIM_TODAY),
    [input, state.debts],
  );
  const complete = party.trim() !== '' && amountFils > 0 && fund !== undefined && preview.ok;
  const logicError = preview.ok ? null : FORM_ERRORS[preview.error ?? 'E-AMOUNT'];

  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕، والمبلغ أولاً ثم الاسم، و✕ فوق كتابة
   *  غير محفوظة يسأل أولاً (W07). الحالتان فوق كل return مبكر (قاعدة
   *  الـhooks). */
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initial] = useState({ party, amount, prior, day, note, fund });

  // P-71 — سؤال التحصيل الناقص (مكوّن الوكيل الثاني ShortfallChoice):
  // بعد الحفظ على خط واحد وبقي فيه متبقٍ.
  if (shortfall !== null) {
    return (
      <Sheet label="تحصيل أو سداد" variant="choice" onDismiss={onDismiss}>
        <FormBody>
          <ShortfallChoice
            remaining={shortfall.remaining}
            onChoose={(choice) => {
              if (choice === 'writeoff') {
                dispatch({ type: 'debt/writeoff', debtId: shortfall.debtId, amount: shortfall.remaining });
              }
              onDismiss();
            }}
          />
        </FormBody>
      </Sheet>
    );
  }

  // P-72 — الزيادة المحصَّلة على طلب: «تم احتساب الزيادة {amount} لصالحك».
  if (overpay !== null) {
    return (
      <Sheet label="تحصيل أو سداد" variant="choice" onDismiss={onDismiss}>
        <FormBody>
          <InlineBanner tone="info" label={`تم احتساب الزيادة ${moneyText(overpay)} لصالحك`} />
          <Button variant="primary" onPress={onDismiss}>
            حسناً
          </Button>
        </FormBody>
      </Sheet>
    );
  }

  /* 12-sheet-or-page (البند 10): ✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const dirty =
    party !== initial.party || amount !== initial.amount || prior !== initial.prior ||
    day !== initial.day || note !== initial.note || fund !== initial.fund;
  const askClose = () => (!saved && dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="تحصيل أو سداد" size="full" onDismiss={askClose} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
      <FormBody>
        {/* مفتاح الاتجاه — مخفي إذا النموذج مقفول (وضع المطابقة G-21). */}
        {!lockedDirection ? (
          <SegmentedControl
            label="العملية"
            leading={[
              { value: 'collect', label: 'تحصيل' },
              { value: 'pay', label: 'سداد' },
            ]}
            value={direction}
            onChange={(v) => setDirection(v as 'collect' | 'pay')}
          />
        ) : null}
        {/* البند 10: المبلغ أولاً ثم الاسم. */}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={onAmountChange}
          caption={partyRemaining > 0 && !prior ? `المتبقي ${dinarText(moneyText(partyRemaining))}` : undefined}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        <NameField
          label="الاسم"
          value={party}
          onChange={setParty}
          suggestions={suggestions}
          error={!party.trim() && amountFils > 0 ? FORM_ERRORS['E-NAME-REQUIRED'] : undefined}
        />
        {partyRemaining > 0 ? <p className="sim-form-help">بقي {moneyText(partyRemaining)} د</p> : null}
        <Checkbox
          label={direction === 'collect' ? 'دين قديم لك' : 'دين قديم عليك'}
          caption="لا يؤثر على ربح الفترة"
          selected={prior}
          onChange={setPrior}
        />
        {/* C-02 الصندوق — مقفول على صندوق الفرق ومخفي بالمطابقة. */}
        {!recon ? <FundChoice value={fund} onChange={setFund} /> : null}
        {/* C-04 التاريخ — مقفول على تاريخ المطابقة ومخفي بالمطابقة. */}
        {!recon ? <DateLine value={day} today={SIM_TODAY} onChange={setDay} /> : null}
        <ShowMore>
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="اختياري" />
        </ShowMore>
        {/* أخطاء المنطق (E-NO-OPEN-BALANCE وE-OVERPAY وE-FUTURE-DATE):
            بانر مشكلة أعلى المحتوى — النص §11 حرفيًا والمدخلات لا تُمسح. */}
        {complete || (!party.trim() && amountFils <= 0) ? null : logicError ? (
          <InlineBanner tone="problem" label={logicError} />
        ) : null}
        <SaveState saveState="draft" />
        {/* §4.1-3 (فحص المنسق البند 2): «حفظ» a.save في شريط الإجراءات —
            مثبّت أسفل الورقة فوق لوحة المفاتيح، لا زر داخل الجسم. */}
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            if (!complete || !fund) return;
            /* conf93 ج1 — فعل واحد: occurrence مع الفعل نفسه،
             *  والمبلغ والصندوق والاسم والتاريخ من النموذج كما
             *  حفظه المستخدم. لا فعل ثانٍ من الواجهة. */
            setSaved(true);
            dispatch({
              type: 'form/collectPay',
              input: { ...input, fund },
              ...(scheduleOcc && direction === 'pay'
                ? { occurrence: { scheduleId: scheduleOcc.scheduleId, dueOn: scheduleOcc.dueOn } }
                : {}),
              /* أمر المالك 29/12/2026: الحفظ من مواعيد الدفع يبقى
               *  «سُجّل الدفع» وحده — قطعة «تم الحفظ» للأفعال الستة
               *  من غير طريق المواعيد. */
              ...(scheduleOcc && direction === 'pay' ? { fromSchedule: true } : {}),
            });
            // conf93 ج1: فعل واحد — occurrence مع الفعل نفسه
            // والحارس في reducer (دفعة مدفوعة لا تُدفع ثانية).
            
            // P-72: الزيادة المحصّلة تُعرض بعد ✓ بلا إغلاق.
            setOverpayPlanned(preview.overpayKept);
            // P-71: الناقص على خط واحد يعرض سؤاله بعد ✓ (يبقى
            // مستحقاً / لن يُحصَّل) — المتبقي بعد هذا التحصيل.
            const lines = openLinesFor(state.debts, party, 'forYou');
            if (direction === 'collect' && !prior && lines.length === 1 && amountFils < lines[0]!.remaining) {
              setShortfall({ debtId: lines[0]!.id, remaining: lines[0]!.remaining - amountFils });
            }
          }}
          closeSheetOnShown={overpayPlanned === 0 && shortfall === null}
          onSaveShown={() => {
            if (overpayPlanned > 0) setOverpay(overpayPlanned);
          }}
        />
      </FormBody>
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
