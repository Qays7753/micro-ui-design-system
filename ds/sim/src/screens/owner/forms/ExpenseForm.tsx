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
  DateLine,
  InlineBanner,
  NameField,
  Radio,
  SaveState,
  Sheet,
  TextArea,
} from '@micro/ds';
import { SIM_TODAY } from '../../../data/types';
import { EXPENSE_CATEGORIES } from '../../../texts';
import { lastUsedFund } from '../../../data';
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
}
export function ExpenseForm({
  onDismiss,
  recon,
  scheduleOcc,
}: {
  onDismiss: () => void;
  recon: ReconMode | null;
  /** conf92 ج1-2: «دفعت» من مواعيد الدفع — تعبئة النموذج
   *  والحفظ يمر بـpayment/pay الذري فيغلق الدفعة مع العملية. */
  scheduleOcc?: ScheduleOcc | null;
}) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [amount, setAmount] = useState(recon ? filsToField(recon.amount) : scheduleOcc ? filsToField(scheduleOcc.amount) : '');
  const [category, setCategory] = useState<string | null>(null);
  const [deliveryCost, setDeliveryCost] = useState('');
  const [payKind, setPayKind] = useState<PayKind>(recon ? 'full' : 'full');
  const [paidAmount, setPaidAmount] = useState('');
  /** فحص المنسق البند 1 — C-03 مصدر الدفع: الافتراضي «آخر صندوق استُخدم»
   *  (الكونسبت §6). المطابقة تقفل على صندوق الفرق (لا يُرسم الاختيار). */
  const [source, setSource] = useState<'cash' | 'account' | 'wallet' | 'personal' | undefined>(
    recon ? undefined : lastUsedFund(state.movements),
  );
  const [supplier, setSupplier] = useState(scheduleOcc?.name ?? '');
  const [day, setDay] = useState(SIM_TODAY);
  const [note, setNote] = useState('');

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

  return (
    <Sheet label="مصروف أو شراء" variant="form" onDismiss={onDismiss} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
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
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            if (!complete) return;
            dispatch({ type: 'form/expense', input: { ...input, category: category as ExpenseCategory } });
            // conf92 ج1-2: الحفظ من «دفعت» يمر بـpayment/pay الذري —
            // العملية وإغلاق الدفعة في معاملة reducer واحدة بمعرّف
            // ينتجه الـreducer، وdedupeKey من معرف الدفعة (L4).
            if (scheduleOcc) {
              dispatch({
                type: 'payment/pay',
                input: {
                  scheduleId: scheduleOcc.scheduleId,
                  dueOn: scheduleOcc.dueOn,
                  fund: (input.source ?? 'cash') as never,
                  amount: scheduleOcc.amount,
                  op: 'expense',
                  party: scheduleOcc.name,
                },
                dedupeKey: `${scheduleOcc.scheduleId}:${scheduleOcc.dueOn}`,
              });
            }
          }}
          closeSheetOnShown
        />
      </FormBody>
    </Sheet>
  );
}
