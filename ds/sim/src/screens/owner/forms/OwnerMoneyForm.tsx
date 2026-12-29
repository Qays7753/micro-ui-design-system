/**
 * OwnerMoneyForm.tsx — P-65 «إيداع أو سحب شخصي» (ux-final P-65 وconcept
 * §5.4): مفتاح الاتجاه، والمبلغ، والصندوق، والمصدر أو النوع، والاسم
 * بشرطه. المستدان يصير التزامًا عليك (Q11) والسلفة مستحقًا لك (Q13) —
 * ولا تأثير على الربح أبدًا (I5). وضع المطابقة: المفتاح والنوع مقفولان
 * حسب السؤال (G-21) والصندوق والتاريخ مقفولان مخفيين والمبلغ معبّى بـ|Δ|.
 */
import { useMemo, useState } from 'react';
import {
  AmountField,
  ConfirmSheet,
  DateLine,
  InlineBanner,
  NameField,
  Radio,
  SaveState,
  SegmentedControl,
  Sheet,
  TextArea,
} from '@micro/ds';
import { SIM_TODAY } from '../../../data/types';
import type { FundId } from '../../../data/types';
import { lastUsedFund } from '../../../data';
import { useSim, useSimDispatch } from '../../../state/store';
import { ownerMoney } from '../../../state/ownerForms';
import { fieldToFils, filsToField, FORM_ERRORS, FormBody, FundChoice, ShowMore } from './shared';
import type { ReconMode } from './shared';
import { SaveButton } from '../../../motion/saveButton';

type Direction = 'deposit' | 'withdraw';
type Kind = 'personal' | 'borrowed' | 'loan';

export function OwnerMoneyForm({ onDismiss, recon, initialDirection }: { onDismiss: () => void; recon: ReconMode | null; initialDirection?: Direction }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  // وضع المطابقة: lock = "withdraw-personal" / "withdraw-loan" /
  // "deposit-personal" / "deposit-borrowed" (P-52 → القفل حسب السؤال).
  const locked = recon?.lock;
  // القرار 81ب: زر الدرج يقفل الاتجاه (النوع
  // شخصي/مستدان يبقى سؤالًا حراً داخل
  // النموذج) — وبلا مطابقة لا يملأ
  // شيئًا.
  const lockedDirection: Direction | null = locked
    ? locked.startsWith('withdraw')
      ? 'withdraw'
      : 'deposit'
    : initialDirection ?? null;
  const lockedKind: Kind | null = locked
    ? locked.endsWith('loan')
      ? 'loan'
      : locked.endsWith('borrowed')
        ? 'borrowed'
        : 'personal'
    : null;
  const [direction, setDirection] = useState<Direction>(lockedDirection ?? 'deposit');
  // الافتراضي «من مالي الشخصي» / «سحب شخصي» (جدول حقول P-65)؛ وبالمطابقة
  // النوع مقفول حسب السؤال (G-21).
  const [kind, setKind] = useState<Kind>(lockedKind ?? 'personal');
  const [amount, setAmount] = useState(recon ? filsToField(recon.amount) : '');
  /** فحص المنسق البند 1 — الافتراضي «آخر صندوق استُخدم» (الكونسبت §6)،
   *  وبالمطابقة صندوق الفرق مقفولًا. */
  const [fund, setFund] = useState<FundId | undefined>(recon ? recon.fund : lastUsedFund(state.movements));
  const [name, setName] = useState('');
  const [day, setDay] = useState(SIM_TODAY);
  const [note, setNote] = useState('');

  const amountFils = fieldToFils(amount);
  const needsName = kind === 'borrowed' || kind === 'loan';
  const nameOptions: { value: Kind; label: string; reveal?: React.ReactNode }[] =
    direction === 'deposit'
      ? [
          { value: 'personal', label: 'من مالي الشخصي' },
          {
            value: 'borrowed',
            label: 'مبلغ مستدان من شخص',
            reveal: (
              <NameField
                label="الاسم"
                value={name}
                onChange={setName}
                error={needsName && !name.trim() && amountFils > 0 ? FORM_ERRORS['E-NAME-REQUIRED'] : undefined}
              />
            ),
          },
        ]
      : [
          { value: 'personal', label: 'سحب شخصي' },
          {
            value: 'loan',
            label: 'سلفة لشخص',
            reveal: (
              <NameField
                label="الاسم"
                value={name}
                onChange={setName}
                error={needsName && !name.trim() && amountFils > 0 ? FORM_ERRORS['E-NAME-REQUIRED'] : undefined}
              />
            ),
          },
        ];
  // القفل: عند الإلغاء اليدوي للنوع في الوضع الحر تبقى القيمة من جنس
  // الاتجاه — نضبطها مع كل تبديل اتجاه.
  const effectiveKind: Kind = direction === 'deposit' ? (kind === 'loan' ? 'borrowed' : kind) : kind === 'borrowed' ? 'loan' : kind;

  const input = useMemo(
    () => ({ direction, amount: amountFils, fund: fund as never, kind: effectiveKind, name, date: day, note }),
    [direction, amountFils, fund, effectiveKind, name, day, note],
  );
  const preview = useMemo(() => ownerMoney(input, SIM_TODAY), [input]);
  const complete = amountFils > 0 && fund !== undefined && (!needsName || name.trim() !== '') && preview.ok;
  const logicError = preview.ok ? null : FORM_ERRORS[preview.error ?? 'E-AMOUNT'];

  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً
   *  (W07) — والمبلغ أولاً ثم الاسم (كما كان ترتيبه). */
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initial] = useState({ amount, name, day, note, kind });
  const dirty =
    amount !== initial.amount || name !== initial.name || day !== initial.day ||
    note !== initial.note || kind !== initial.kind;
  const askClose = () => (!saved && dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="إيداع أو سحب شخصي" size="full" onDismiss={askClose} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
      <FormBody>
        {/* مفتاح الاتجاه — مقفول حسب السؤال بالمطابقة (G-21). */}
        {!lockedDirection ? (
          <SegmentedControl
            label="العملية"
            leading={[
              { value: 'deposit', label: 'إيداع' },
              { value: 'withdraw', label: 'سحب' },
            ]}
            value={direction}
            onChange={(v) => setDirection(v as Direction)}
          />
        ) : null}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        {/* C-02 الصندوق — مقفول على صندوق الفرق ومخفي بالمطابقة. */}
        {!recon ? <FundChoice value={fund} onChange={setFund} /> : null}
        {/* المصدر/النوع — مقفول حسب السؤال بالمطابقة (G-21). */}
        {!lockedKind ? (
          <Radio
            label={direction === 'deposit' ? 'المصدر' : 'النوع'}
            items={nameOptions}
            value={effectiveKind}
            onChange={(v) => setKind(v as Kind)}
          />
        ) : null}
        {lockedKind && needsName ? (
          <NameField
            label="الاسم"
            value={name}
            onChange={setName}
            error={needsName && !name.trim() && amountFils > 0 ? FORM_ERRORS['E-NAME-REQUIRED'] : undefined}
          />
        ) : null}
        {/* C-04 التاريخ (R-26) — مقفول على تاريخ المطابقة ومخفي بها. */}
        {!recon ? <DateLine value={day} today={SIM_TODAY} onChange={setDay} /> : null}
        <ShowMore>
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="اختياري" />
        </ShowMore>
        {logicError && amountFils > 0 ? <InlineBanner tone="problem" label={logicError} /> : null}
        <SaveState saveState="draft" />
        {/* §4.1-3 (فحص المنسق البند 2): «حفظ» a.save في شريط الإجراءات —
            مثبّت أسفل الورقة فوق لوحة المفاتيح، لا زر داخل الجسم. */}
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            if (!complete || !fund) return;
            setSaved(true);
            dispatch({ type: 'form/ownerMoney', input: { ...input, fund } });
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
