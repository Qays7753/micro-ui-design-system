/**
 * ReturnSheet.tsx — نافذة المرتجع P-74 (OP-RETURN، Q16) على طلب مُسلَّم.
 * المرجع: micro-final/manage/ux-final.md P-74، وspec-final OP-RETURN
 * (r ≤ صافي إيراد الطلب E-RETURN-AMOUNT؛ والرد: الآن من صندوق أو
 * لاحقًا ← خط «رد لعميل»)، وconcept §13.4 Q16 (يخصم من الإيراد
 * بتاريخ المرتجع ثم من المتبقي، والزائد يُرد). الشكل: MANAGE 4.3
 * — حقول المبلغ وخيارا الرد وتاريخ المرتجع، ثم «تأكيد» و«رجوع».
 */
import { AmountField, Button, DateLine, FundPicker, SaveState, SegmentedControl } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { FUNDS, SIM_TODAY, fundBalance } from '../../../data';
import { moneyText as fmt } from '../../parts';
import type { FundId } from '../../../data/types';

function fils(text: string): number {
  const n = Number.parseFloat(text.replace(/,/g, ''));
  return Number.isFinite(n) ? Math.round(n * 1000) : NaN;
}

export function ReturnSheet({ orderId, onDone }: { orderId: string; onDone: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const order = state.orders.find((o) => o.id === orderId);
  // صافي إيراد الطلب = إيراد التسليم − مرتجعاته السابقة (spec-final).
  const delivered = state.movements
    .filter((m) => m.saved && m.linkedOrderId === orderId && m.op === 'deliver')
    .reduce((s, m) => s + m.amount, 0);
  const returned = state.movements
    .filter((m) => m.saved && m.linkedOrderId === orderId && m.op === 'return' && m.type === 'out')
    .reduce((s, m) => s + m.amount, 0);
  const netRevenue = delivered - returned;
  const debtLine = state.debts.find((d) => d.linkedOrderId === orderId && d.kind === 'saleRemainder' && !d.settled);
  const outstanding = debtLine ? debtLine.remaining : 0;

  const [amountText, setAmountText] = useState('');
  const [refundMode, setRefundMode] = useState<'now' | 'later'>('now');
  const [fund, setFund] = useState<FundId>('cash');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const amount = fils(amountText);
  // الزائد عن المتبقي يُرد (Q16.3): y = r − x.
  const refundable = Math.max(0, (Number.isFinite(amount) ? amount : 0) - outstanding);
  const hasOutstanding = outstanding > 0;
  const boxes = FUNDS.length;
  // E-RETURN-AMOUNT الحي: المرتجع لا يتجاوز صافي إيراد الطلب.
  const tooMuch = Number.isFinite(amount) && amount > netRevenue;
  const complete = Number.isFinite(amount) && amount > 0 && amount <= netRevenue;

  if (!order || done) return null;

  return (
    <div className="mds-sheet-stack mds-sheet-stack--top" role="dialog" aria-label="مرتجع">
      <div className="sim-form-sheet">
        <h2 className="mds-type-title-section sim-form-sheet__title">مرتجع</h2>
        <div className="sim-sheet__body">
          <AmountField
            label="المبلغ"
            value={amountText}
            onChange={(v) => {
              setAmountText(v);
              setError(null);
            }}
            caption={`صافي إيراد الطلب ${fmt(netRevenue)} د${outstanding > 0 ? ` · المتبقي على العميل ${fmt(outstanding)} د` : ''}`}
          />
          {hasOutstanding ? (
            <>
              <SegmentedControl
                label="رد الزيادة"
                value={refundMode}
                onChange={(v) => setRefundMode(v as 'now' | 'later')}
                leading={[
                  { value: 'now', label: 'رددته الآن' },
                  { value: 'later', label: 'لاحقاً' },
                ]}
              />
              {boxes > 1 && refundable > 0 && refundMode === 'now' ? (
                <FundPicker
                  label="الصندوق"
                  direction="out"
                  items={FUNDS.map((f) => ({
                    value: f.id,
                    label: f.name,
                    balance: fmt(fundBalance(state.movements, f.id)),
                  }))}
                  value={fund}
                  onChange={(v) => setFund(v as FundId)}
                />
              ) : null}
            </>
          ) : null}
          {tooMuch ? (
            <p className="sim-form-help sim-form-help--error">مبلغ المرتجع أكبر من قيمة الطلب</p>
          ) : null}
          {error ? <p className="sim-form-help sim-form-help--error">{error}</p> : null}
          <DateLine value={SIM_TODAY} today={SIM_TODAY} />
          <SaveState saveState="draft" />
          <div className="sim-form-sheet__actions">
            <Button variant="secondary" onPress={onDone}>رجوع</Button>
            <Button
              variant="primary"
              disabled={!complete}
              onPress={() => {
                if (!complete) return;
                if (amount > netRevenue) {
                  setError('مبلغ المرتجع أكبر من قيمة الطلب'); // E-RETURN-AMOUNT
                  return;
                }
                if (amount <= 0) {
                  setError('المبلغ يجب أن يكون أكبر من صفر'); // E-AMOUNT
                  return;
                }
                dispatch({
                  type: 'order/return',
                  id: orderId,
                  amount,
                  refund: refundable > 0 && refundMode === 'now' ? { mode: 'now', fund } : { mode: 'later' },
                });
                setDone(true);
                onDone();
              }}
            >
              تأكيد
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
