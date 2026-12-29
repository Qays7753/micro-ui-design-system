/**
 * PriorDebtForm.tsx — «دين سابق مفتوح» (أمر المالك 29/12/2026،
 * البند 9): شاشة كتابة لدين من قبل استعمال مايكرو لم يُدفع — «دين قديم
 * لك» أو «دين قديم عليك»، الاسم إجباري، والمبلغ، وتاريخ النشوء (اليوم
 * افتراضياً، ولا مستقبل)، وسطر «لا يؤثر على ربح الفترة».
 *
 * لا يحرّك أي صندوق (بلا حركة أصلاً — قيد الخط وحده) ومدخله من قسمَي
 * «مين عليه لك» و«لمين عليك» في المالية حين يكون القسم فارغاً.
 *
 * 12-sheet-or-page (البند 10): شاشة كتابة — Sheet size="full" برأس ✕،
 * و✕ فوق كتابة غير محفوظة يسأل أولاً (W07: «تترك ما كتبته؟»).
 */
import {
  ActionBar,
  AmountField,
  Button,
  ConfirmSheet,
  DateLine,
  MovementRow,
  Sheet,
  Surface,
  TextField,
} from '@micro/ds';
import { useState } from 'react';
import { SIM_TODAY, priorDebtBlockers } from '../../../data';
import { useSim, useSimDispatch } from '../../../state/store';
import { moneyText } from '../../parts';
import { dateDisplay } from '../../../format';
import { fieldToFils, filsToField, FormBody } from './shared';

const WORDS = {
  collect: { title: 'دين قديم لك', caption: 'فلوس لك عند شخص قبل استعمال مايكرو.', save: 'احفظ الدين' },
  pay: { title: 'دين قديم عليك', caption: 'فلوس عليك لشخص قبل استعمال مايكرو.', save: 'احفظ الدين' },
} as const;

export function PriorDebtForm({
  direction,
  onDismiss,
}: {
  direction: 'collect' | 'pay';
  onDismiss: () => void;
}) {
  const dispatch = useSimDispatch();
  const words = WORDS[direction];
  const [party, setParty] = useState('');
  const [amount, setAmount] = useState('');
  const [since, setSince] = useState(SIM_TODAY);
  const [nameAttempted, setNameAttempted] = useState(false);
  const [exitAsk, setExitAsk] = useState(false);
  /* 12-sheet-or-page: ✕ فوق كتابة غير محفوظة يسأل أولاً. */
  const dirty = party.trim() !== '' || amount.trim() !== '' || since !== SIM_TODAY;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  const amountFils = fieldToFils(amount);
  const nameMissing = party.trim().length === 0;
  const futureDate = since > SIM_TODAY;
  /* الاسم يُطلب عند المحاولة (البند 4: «أدخل الاسم» عند الحقل وبلا
   *  اسم لا يتغير شيء) — الزر متاح ما دام المبلغ صالحاً، وضغطه بلا
   *  اسم يظهر الخطأ ولا يحفظ شيئاً. */
  const complete = amountFils > 0 && !futureDate;

  return (
    <Sheet label={words.title} size="full" onDismiss={askClose}>
      <FormBody>
        <p className="sim-form-section__caption">{words.caption}</p>
        {/* البند 4 (الدين لازم له اسم): «أدخل الاسم» عند الحقل بعد
            المحاولة، وكل ما كُتب يبقى. */}
        <TextField
          label="الاسم"
          value={party}
          onChange={setParty}
          {...(nameAttempted && nameMissing ? { error: true } : {})}
        />
        {nameAttempted && nameMissing ? <p className="sim-form-help sim-form-help--error">أدخل الاسم</p> : null}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        {/* تاريخ النشوء: اليوم افتراضياً ولا مستقبل. */}
        <DateLine value={since} today={SIM_TODAY} onChange={setSince} />
        {futureDate ? <p className="sim-form-help sim-form-help--error">تاريخ النشوء لا يكون في المستقبل.</p> : null}
        <p className="sim-form-help">لا يؤثر على ربح الفترة.</p>
        <ActionBar
          label={words.save}
          disabled={!complete}
          onPress={() => {
            if (nameMissing) {
              setNameAttempted(true);
              return;
            }
            if (!complete) return;
            dispatch({
              type: 'form/priorDebt',
              input: { direction, party: party.trim(), amount: amountFils, since },
            });
            onDismiss();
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

/** تصحيح دين سابق من صفحة الدين (البند 9): التصحيح مرفوض إن سُجّل عليه
 *  تحصيل أو سداد — تُعرض العمليات المانعة؛ وإلا فالاسم والمبلغ وتاريخ
 *  النشوء تُصحَّح كما في شاشة الإنشاء نفسها (شاشة كتابة size="full"
 *  و✕ يسأل فوق كتابة غير محفوظة). */
export function PriorDebtFixSheet({
  debtId,
  onDismiss,
}: {
  debtId: string;
  onDismiss: () => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const debt = state.debts.find((d) => d.id === debtId);
  const blockers = debt ? priorDebtBlockers(state.movements, debtId) : [];
  const [party, setParty] = useState(debt?.party ?? '');
  const [amount, setAmount] = useState(debt ? filsToField(debt.total) : '');
  const [since, setSince] = useState(debt?.since ?? SIM_TODAY);
  const [nameAttempted, setNameAttempted] = useState(false);
  const [exitAsk, setExitAsk] = useState(false);
  if (!debt) return null;

  /* الرفض الموثق: سُجّل عليه تحصيل أو سداد — العمليات المانعة تُعرض
   *  ولا يتغير شيء. */
  if (blockers.length > 0) {
    return (
      <Sheet label="تصحيح دين سابق" onDismiss={onDismiss}>
        <p className="sim-edit-reason">
          سُجّل على هذا الدين تحصيل أو سداد، فلا يمكن تصحيحه الآن.
        </p>
        <Surface density="list">
          {blockers.map((m) => (
            <MovementRow
              key={m.id}
              label={m.note || (m.op === 'collect' ? 'تحصيل' : 'سداد')}
              caption={`${dateDisplay(m.date)} · ${m.party ?? ''}`}
              value={moneyText(m.amount)}
              direction={m.op === 'collect' ? 'in' : 'out'}
            />
          ))}
        </Surface>
        <div className="sim-install-act--white">
          <Button variant="secondary" mode="canvas" onPress={onDismiss}>رجوع</Button>
        </div>
      </Sheet>
    );
  }

  const amountFils = fieldToFils(amount);
  const nameMissing = party.trim().length === 0;
  const futureDate = since > SIM_TODAY;
  const changed =
    party.trim() !== debt.party || amountFils !== debt.total || since !== debt.since;
  const complete = !nameMissing && amountFils > 0 && !futureDate && changed;
  const dirty = changed;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="تصحيح دين سابق" size="full" onDismiss={askClose}>
      <FormBody>
        <TextField
          label="الاسم"
          value={party}
          onChange={setParty}
          {...(nameAttempted && nameMissing ? { error: true } : {})}
        />
        {nameAttempted && nameMissing ? <p className="sim-form-help sim-form-help--error">أدخل الاسم</p> : null}
        <AmountField
          label="المبلغ"
          value={amount}
          onChange={setAmount}
          state={amountFils <= 0 && amount.trim() !== '' ? 'error' : 'idle'}
        />
        <DateLine value={since} today={SIM_TODAY} onChange={setSince} />
        {futureDate ? <p className="sim-form-help sim-form-help--error">تاريخ النشوء لا يكون في المستقبل.</p> : null}
        <p className="sim-form-help">لا يؤثر على ربح الفترة.</p>
        <ActionBar
          label="احفظ التصحيح"
          disabled={!complete}
          onPress={() => {
            if (nameMissing) {
              setNameAttempted(true);
              return;
            }
            if (!complete) return;
            dispatch({
              type: 'debt/fixPrior',
              debtId,
              patch: { party: party.trim(), amount: amountFils, since },
            });
            onDismiss();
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
