/**
 * TransferForm.tsx — P-66 «تحويل» (ux-final P-66 وconcept §6): من وإلى
 * مع زر التبديل ورصيد كل صندوق تحت اختياره، والمبلغ، والتاريخ. لا مفتاح
 * داخل أو خارج (Q14: BOX[k1] −= a وBOX[k2] += a — لا أثر على الإجمالي
 * ولا على الربح). الافتراضي من نقد إلى حساب. فحص المنسق 0.19.0 البند 3:
 * الأرصدة مع الصناديق نفسها («تحت كل صندوق رصيده الحالي» — FundPicker
 * يعرض رصيد المختار) لا Well منفصل بعد المبلغ، ولا سطر اتجاه مكرر فوق
 * المختارين؛ وزر الحفظ «حفظ» a.save في شريط إجراءات الورقة (§4.1-3).
 */
import { useMemo, useState } from 'react';
import {
  AmountField,
  ConfirmSheet,
  DateLine,
  FundPicker,
  IconButton,
  SaveState,
  Sheet,
  SwapFundsIcon,
  InlineBanner,
} from '@micro/ds';
import { FUNDS, SIM_TODAY, fundBalance } from '../../../data';
import type { FundId } from '../../../data/types';
import { moneyText } from '../../parts';
import { useSim, useSimDispatch } from '../../../state/store';
import { transfer } from '../../../state/ownerForms';
import { fundFilsOrUnknown } from '../firstProject';
import { fieldToFils, FORM_ERRORS, FormBody } from './shared';
import { SaveButton } from '../../../motion/saveButton';

export function TransferForm({ onDismiss }: { onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const [from, setFrom] = useState<FundId>('cash');
  const [to, setTo] = useState<FundId>('account');
  const [amount, setAmount] = useState('');
  const [day, setDay] = useState(SIM_TODAY);
  const amountFils = fieldToFils(amount);

  // الرصيد الحالي تحت كل صندوق (P-66-2): خيار كل مختار يحمل رصيد صندوقه
  // من الحركات نفسها، فيُعرض في صف المختار لحظة اختياره.
  /* المصدر الواحد (fundFilsOrUnknown ← fundOpeningKnown): رصيد صندوق غير
   * معروف لا يُرقَّم تحت الخيار. */
  const fundOptions = FUNDS.map((f) => ({
    value: f.id,
    label: f.name,
    balance: fundFilsOrUnknown(state, state.movements, f.id) === null ? undefined : moneyText(fundBalance(state.movements, f.id)),
  }));

  const input = useMemo(() => ({ from, to, amount: amountFils, date: day, note: '' }), [from, to, amountFils, day]);
  const preview = useMemo(() => transfer(input, SIM_TODAY), [input]);
  const complete = amountFils > 0 && from !== to && preview.ok;
  const logicError = preview.ok ? null : FORM_ERRORS[preview.error ?? 'E-AMOUNT'];

  /* 12-sheet-or-page (أمر المالك 29/12/2026 البند 10): من يكتب — شاشة
   *  كتابة كاملة size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً
   *  (W07). التحويل بلا اسم — ترتيب حقوله كما هو (P-66). */
  const [exitAsk, setExitAsk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [initial] = useState({ from, to, amount, day });
  const dirty = from !== initial.from || to !== initial.to || amount !== initial.amount || day !== initial.day;
  const askClose = () => (!saved && dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="تحويل" size="full" onDismiss={askClose} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
      <FormBody>
        {/* 2. الاتجاه: المختاران + زر التبديل بينهما يقلب فورًا (P-66).
            القرار 85 §4: زر التبديل arrows-down-up (swap-funds) — يبدّل
            المكان ولا يحوّل (سهم التحويل كان يقول ما لا يفعله). */}
        <FundPicker label="من" direction="transfer" items={fundOptions} value={from} onChange={(v) => setFrom(v as FundId)} />
        <IconButton
          label="تبديل الصندوقين"
          onPress={() => {
            const f = from;
            setFrom(to);
            setTo(f);
          }}
        >
          <SwapFundsIcon size={24} />
        </IconButton>
        <FundPicker
          label="إلى"
          direction="transfer"
          items={fundOptions}
          value={to}
          state={from === to ? 'error' : 'idle'}
          onChange={(v) => setTo(v as FundId)}
        />
        {from === to ? <p className="sim-form-help sim-form-help--error">{FORM_ERRORS['E-SAME-BOX']}</p> : null}
        {/* 3. المبلغ. */}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        {/* 4. التاريخ (الافتراضي اليوم). */}
        <DateLine value={day} today={SIM_TODAY} onChange={setDay} />
        {logicError && amountFils > 0 && from !== to ? <InlineBanner tone="problem" label={logicError} /> : null}
        <SaveState saveState="draft" />
        {/* §4.1-3 (فحص المنسق البند 2): «حفظ» a.save في شريط الإجراءات —
            مثبّت أسفل الورقة فوق لوحة المفاتيح، لا زر داخل الجسم. */}
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            if (!complete) return;
            setSaved(true);
            dispatch({ type: 'form/transfer', input });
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