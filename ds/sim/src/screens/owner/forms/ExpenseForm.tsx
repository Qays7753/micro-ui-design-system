/**
 * ExpenseForm.tsx — P-64 «مصروف أو شراء» (ux-final P-64 وconcept §5.3):
 * المبلغ، والتصنيف (بلا افتراضي — الحفظ معطّل حتى يُختار G-08)، وتكلفة
 * التوصيل (ظاهرة دائمًا)، والدفع (كامل/آجل/جزئي)، ومصدر الدفع C-03،
 * واسم المورد بشرطه، والتاريخ. الآجل والجزئي ينشئان التزام مورد حقيقيًا
 * (Q9)، والإجمالي يدخل المصاريف مهما كانت طريقة الدفع (الربح يتأثر).
 * وضع المطابقة: مدفوع بالكامل من صندوق الفرق، والحقول 4 و5 و7 مخفية
 * (G-21)، والمبلغ معبّى بـ|Δ|.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AmountField,
  ChoiceGrid,
  ConfirmSheet,
  DateLine,
  InlineBanner,
  NameField,
  Radio,
  SaveState,
  Sheet,
  TextArea,
  Checkbox,
} from '@micro/ds';
import { SIM_TODAY } from '../../../data/types';
import { EXPENSE_CATEGORIES, SCHEDULE_TO_EXPENSE } from '../../../texts';
import { lastUsedFund } from '../../../data';
import { occurrencesOf } from '../../../state/paymentSchedule';
import { dateDisplay } from '../../../format';
import { useSim, useSimDispatch } from '../../../state/store';
import { expense } from '../../../state/ownerForms';
import type { ExpenseCategory } from '../../../data/types';
import { fieldToFils, filsToField, FORM_ERRORS, FormBody, PaySourceChoice, ShowMore } from './shared';
import type { ReconMode } from './shared';
import { SaveButton } from '../../../motion/saveButton';

type PayKind = 'full' | 'credit' | 'partial';

export interface ScheduleOcc {
  /** معرف الموعد (PS-x) أو «debt:{معرف الدين}» لدفعات الديون. */
  scheduleId: string;
  dueOn: string;
  amount: number; // فلس
  name: string;
  /** conf94 ب1-2 (PS-3): تصنيف الموعد المحفوظ — النموذج يفتح به
   *  إن كان له مقابل في تصنيفات المصروف (إيجار/كهرباء ومياه)،
   *  وبلا مقابل يفتح فارغًا فيختار المستخدم — لا تخمين من الاسم. */
  scheduleCategory?: string;
}
export function ExpenseForm({
  onDismiss,
  recon,
  scheduleOcc,
}: {
  onDismiss: () => void;
  recon: ReconMode | null;
  /** conf92 ج1-2: «دفعت» من مواعيد الدفع — تعبئة النموذج
   *  وoccurrence مع form/expense: الحفظ والإغلاق في معاملة واحدة. */
  scheduleOcc?: ScheduleOcc | null;
}) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [amount, setAmount] = useState(recon ? filsToField(recon.amount) : scheduleOcc ? filsToField(scheduleOcc.amount) : '');
  /* conf94 ب1-2 (PS-3): النموذج المفتوح من «دفعت» يستهل
   *  بتصنيف الموعد المحفوظ إذا كان له مقابل في تصنيفات المصروف —
   *  البند 8 (أمر المالك 29/12/2026): القائمة واحدة فكل تصنيف موعد
   *  له مفتاحه واحد لواحد (SCHEDULE_TO_EXPENSE) بلا تخمين. لا
   *  مقابل ⇒ فارغ فيختاره المستخدم — لا تخمين من الاسم أبدًا. */
  const [category, setCategory] = useState<string | null>(() =>
    scheduleOcc?.scheduleCategory ? (SCHEDULE_TO_EXPENSE[scheduleOcc.scheduleCategory] ?? null) : null,
  );
  const [deliveryCost, setDeliveryCost] = useState('');
  const [payKind, setPayKind] = useState<PayKind>(recon ? 'full' : 'full');
  const [paidAmount, setPaidAmount] = useState('');
  /** فحص المنسق البند 1 — C-03 مصدر الدفع: الافتراضي «آخر صندوق استُخدم»
   *  (الكونسبت §6). المطابقة تقفل على صندوق الفرق (لا يُرسم الاختيار).
   *  قرار المالك 24/12/2026: صندوقان فقط — لا محفظة. */
  const [source, setSource] = useState<'cash' | 'account' | 'personal' | undefined>(
    recon ? undefined : lastUsedFund(state.movements),
  );
  const [supplier, setSupplier] = useState(scheduleOcc?.name ?? '');
  const [day, setDay] = useState(SIM_TODAY);
  const [note, setNote] = useState('');

  /* ── conf92 ج1-4 (PS-11): منع التكرار — في نموذج المصروف من
   *  الأزرار السريعة وحدها (بلا تعبئة دفعة ولا مطابقة): إن
   *  وُجدت دفعة مفتوحة بالتصنيف نفسه (الإيجار↔إيجار) ضمن
   *  10 أيام، يظهر خيار غير محدد «هذا هو موعد: {الاسم}
   *  {التاريخ}». تحديده مع الحفظ يغلق الدفعة بoccurrence على الفعل نفسه
   *  — لا إغلاق تلقائي (L11). */
  /* البند 212ج (react-compiler): حذفت المذكرة اليدوية — المترجم عجز عن
     حفظها (الإخراج لا يذكرن القيمة) فرفض تجميع المكوّن؛ الحلقة على
     مواعيد قليلة في نموذج والمترجم يذكرن ما يشاء بعدها بنفسه. */
  const { paymentSchedules, paymentOccurrences } = state;
  const ps11Occ = (() => {
    if (recon || scheduleOcc) return null;
    const in10 = new Date(`${SIM_TODAY}T00:00:00Z`);
    in10.setUTCDate(in10.getUTCDate() + 10);
    const horizon = in10.toISOString().slice(0, 10);
    const past = new Date(`${SIM_TODAY}T00:00:00Z`);
    past.setUTCDate(past.getUTCDate() - 10);
    const floor = past.toISOString().slice(0, 10);
    for (const sched of paymentSchedules) {
      if (sched.stoppedOn !== null) continue;
      // التصنيف نفسه: rent ↔ «إيجار» فقط في هذه النسخة —
      // تصنيفات الموعد الأخرى لا مفاتيح R-10 تحملها.
      if (category !== 'rent' || sched.category !== 'إيجار') continue;
      const occ = occurrencesOf(sched, paymentOccurrences, SIM_TODAY).find(
        (o) => o.state === 'open' && o.dueOn >= floor && o.dueOn <= horizon,
      );
      if (occ) return { sched, occ };
    }
    return null;
  })();
  const [ps11Checked, setPs11Checked] = useState(false);

  const amountFils = fieldToFils(amount);
  const deliveryFils = fieldToFils(deliveryCost);
  const paidFils = fieldToFils(paidAmount);
  const totalFils = amountFils + Math.max(0, deliveryFils);
  const showPaySource = !recon && (payKind === 'full' || payKind === 'partial');
  const showSupplier = !recon && (payKind === 'credit' || payKind === 'partial');
  // مصدر الدفع إجباري إذا دُفع شيء: كامل دائمًا، وجزئي عند دفعة مدفوعة
  // (جدول حقول P-64: «نعم إذا في مدفوع» — آخر صندوق هو الافتراضي في
  // التطبيق الحقيقي، والمحاكاة تطلب الاختيار الصريح كورقة الحركة).
  const needsSource = showPaySource && (payKind === 'full' || paidFils > 0);

  // G-21: بالمطابقة الدفع «مدفوع بالكامل» من صندوق الفرق — المصدر
  // مقفول عليه ومخفي (لا يُرسم اختيار المصدر أصلًا في هذا الوضع).
  const effectiveSource = recon ? recon.fund : (source ?? 'cash');
  const input = useMemo(
    () => ({
      amount: amountFils,
      category: category as ExpenseCategory | null,
      deliveryCost: deliveryFils,
      payKind,
      paidAmount: paidFils,
      source: effectiveSource,
      supplier,
      date: day,
      note,
    }),
    [amountFils, category, deliveryFils, payKind, paidFils, effectiveSource, supplier, day, note],
  );
  const preview = useMemo(() => expense(input, SIM_TODAY), [input]);
  const complete =
    amountFils > 0 && category !== null && preview.ok && (!needsSource || source !== undefined);
  const logicError = preview.ok ? null : FORM_ERRORS[preview.error ?? 'E-AMOUNT'];

  // P-64-1: «التركيز على المبلغ تلقائياً» — أول حقل يستقبله المستخدم لحظة
  // فتح الورقة (بلا انتظار لمسة أولى).
  const amountRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    amountRef.current?.focus();
  }, []);

  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً
   *  (W07) — والمبلغ أولاً (كما كان ترتيبه). */
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initial] = useState({ amount, deliveryCost, category, payKind, paidAmount, source, supplier, day, note });
  const dirty =
    amount !== initial.amount || deliveryCost !== initial.deliveryCost || category !== initial.category ||
    payKind !== initial.payKind || paidAmount !== initial.paidAmount || source !== initial.source ||
    supplier !== initial.supplier || day !== initial.day || note !== initial.note;
  const askClose = () => (!saved && dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="مصروف أو شراء" size="full" onDismiss={askClose} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
      <FormBody>
        <AmountField
          ref={amountRef}
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        {/* التصنيف (R-10): 9 خيارات بلا «توصيل طلب» ولا افتراضي (G-08). */}
        <ChoiceGrid
          label="التصنيف"
          items={EXPENSE_CATEGORIES}
          value={category}
          onChange={setCategory}
        />
        {/* تكلفة التوصيل: ظاهرة دائمًا (قرار صاحب المنتج). */}
        <AmountField label="تكلفة التوصيل" value={deliveryCost} onChange={setDeliveryCost} allowZero />
        {/* الدفع — مخفي بالمطابقة (مدفوع بالكامل من صندوق الفرق G-21). */}
        {!recon ? (
          <Radio
            label="الدفع"
            items={[
              { value: 'full', label: 'مدفوع بالكامل' },
              { value: 'credit', label: 'آجل' },
              {
                value: 'partial',
                label: 'مدفوع جزئياً',
                reveal: (
                  <AmountField
                    label="المبلغ المدفوع"
                    value={paidAmount}
                    onChange={setPaidAmount}
                    caption={`الإجمالي ${filsToField(totalFils)}`}
                  />
                ),
              },
            ]}
            value={payKind}
            onChange={(v) => setPayKind(v as PayKind)}
          />
        ) : null}
        {showPaySource ? <PaySourceChoice value={source} onChange={setSource} /> : null}
        {showSupplier ? (
          <NameField
            label="اسم المورد"
            value={supplier}
            onChange={setSupplier}
            error={preview.error === 'E-NAME-REQUIRED' ? FORM_ERRORS['E-NAME-REQUIRED'] : undefined}
          />
        ) : null}
        {/* C-04 التاريخ — مخفي بالمطابقة (مقفول على تاريخها). */}
        {!recon ? <DateLine value={day} today={SIM_TODAY} onChange={setDay} /> : null}
        <ShowMore>
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="اختياري" />
        </ShowMore>
        {logicError && (amountFils > 0 || supplier.trim() !== '') ? <InlineBanner tone="problem" label={logicError} /> : null}
        <SaveState saveState="draft" />
        {/* §4.1-3 (فحص المنسق البند 2): «حفظ» a.save في شريط الإجراءات —
            مثبّت أسفل الورقة فوق لوحة المفاتيح، لا زر داخل الجسم. */}
        {ps11Occ ? (
          <div data-ds-check="ps11">
            {/* conf93 ج1-8: خيار PS-11 بمكوّن Checkbox الحقيقي
                (مربع وعلامة اختيار) لا button خام بنص بلا مربع. */}
            <Checkbox
              label={`هذا هو موعد: ${ps11Occ.sched.name} ${dateDisplay(ps11Occ.occ.dueOn) ?? ''}`}
              selected={ps11Checked}
              onChange={(v) => setPs11Checked(v)}
            />
          </div>
        ) : null}
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            if (!complete) return;
            /* conf93 ج1 — فعل واحد لكل حفظ: form/expense يحمل
             *  مرجع الدفعة (scheduleId وdueOn) وreducer يغلقها
             *  مع العملية في المعاملة نفسها. لا فعل ثانٍ من
             *  الواجهة. المبلغ والصندوق والتصنيف والتاريخ من
             *  النموذج كما حفظه المستخدم. الآجل ليس دفعًا:
             *  reducer لا يغلق بلا حركة دفع. */
            /* occurrence واحد: من «دفعت» (scheduleOcc) أو من
             *  تحديد PS-11 (الأزرار السريعة) — لا كلاهما معًا
             *  (scheduleOcc يعطّل PS-11 أصلًا). فعل واحد فقط. */
            const occ =
              scheduleOcc
                ? { scheduleId: scheduleOcc.scheduleId, dueOn: scheduleOcc.dueOn }
                : ps11Occ && ps11Checked
                  ? { scheduleId: ps11Occ.sched.id, dueOn: ps11Occ.occ.dueOn }
                  : undefined;
            setSaved(true);
            dispatch({
              type: 'form/expense',
              input: { ...input, category: category as ExpenseCategory },
              occurrence: occ,
              /* أمر المالك 29/12/2026: «دفعت» من شاشة المواعيد تبقى
               *  «سُجّل الدفع» وحدها؛ وخيار PS-11 من النموذج يظهر
               *  قطعة «تم الحفظ» (occ بلا fromSchedule). */
              ...(scheduleOcc ? { fromSchedule: true } : {}),
            });
          }}
          closeSheetOnShown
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