/**
 * TransferForm.tsx — P-66 «تحويل» (ux-final P-66 وconcept §6): من وإلى
 * مع زر التبديل والرصيد تحت كل صندوق، والمبلغ، والتاريخ. لا مفتاح داخل
 * أو خارج (Q14: BOX[k1] −= a وBOX[k2] += a — لا أثر على الإجمالي ولا
 * على الربح). الافتراضي من النقد إلى الحساب.
 */
import { useMemo, useState } from 'react';
import {
  AmountField,
  DateLine,
  FundPicker,
  IconButton,
  KeyValueList,
  SaveState,
  Sheet,
  Well,
  TransferIcon,
  InlineBanner,
} from '@micro/ds';
import { FUNDS, SIM_TODAY, fundBalance } from '../../../data';
import type { FundId } from '../../../data/types';
import { moneyText } from '../../parts';
import { useSim, useSimDispatch } from '../../../state/store';
import { transfer } from '../../../state/ownerForms';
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

  const fundName = (id: FundId) => FUNDS.find((f) => f.id === id)!.name;
  const fundOptions = FUNDS.map((f) => ({
    value: f.id,
    label: f.name,
    balance: moneyText(fundBalance(state.movements, f.id)),
  }));

  const input = useMemo(() => ({ from, to, amount: amountFils, date: day, note: '' }), [from, to, amountFils, day]);
  const preview = useMemo(() => transfer(input, SIM_TODAY), [input]);
  const complete = amountFils > 0 && from !== to && preview.ok;
  const logicError = preview.ok ? null : FORM_ERRORS[preview.error ?? 'E-AMOUNT'];

  return (
    <Sheet label="تحويل" variant="form" onDismiss={onDismiss} onClosed={() => dispatch({ type: 'ui/land/activate' })}>
      <FormBody>
        {/* N-20 — سطر الاتجاه: «من {from} إلى {to}». */}
        <KeyValueList
          items={[
            { label: 'من', value: fundName(from) },
            { label: 'إلى', value: fundName(to) },
          ]}
        />
        {/* زر التبديل يقلب الاتجاه فورًا (P-66). */}
        <IconButton label="تبديل الصندوقين" onPress={() => {
          const f = from;
          setFrom(to);
          setTo(f);
        }}>
          <TransferIcon size={24} />
        </IconButton>
        <FundPicker label="من" direction="transfer" items={fundOptions} value={from} onChange={(v) => setFrom(v as FundId)} />
        <FundPicker label="إلى" direction="transfer" items={fundOptions} value={to} state={from === to ? 'error' : 'idle'} onChange={(v) => setTo(v as FundId)} />
        {from === to ? <p className="sim-form-help sim-form-help--error">{FORM_ERRORS['E-SAME-BOX']}</p> : null}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        {/* الرصيد الحالي تحت كل صندوق (P-66-2). */}
        <Well>
          <KeyValueList
            items={[
              { label: `رصيد ${fundName(from)}`, value: moneyText(fundBalance(state.movements, from)) },
              { label: `رصيد ${fundName(to)}`, value: moneyText(fundBalance(state.movements, to)) },
            ]}
          />
        </Well>
        <DateLine value={day} today={SIM_TODAY} onChange={setDay} />
        {logicError && amountFils > 0 && from !== to ? <InlineBanner tone="problem" label={logicError} /> : null}
        <SaveState saveState="draft" />
        <SaveButton
          label="تحويل"
          disabled={!complete}
          save={() => {
            if (!complete) return;
            dispatch({ type: 'form/transfer', input });
          }}
          closeSheetOnShown
        />
      </FormBody>
    </Sheet>
  );
}
