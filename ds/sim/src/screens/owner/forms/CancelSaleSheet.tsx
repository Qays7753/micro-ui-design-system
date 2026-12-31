/**
 * CancelSaleSheet.tsx — نافذة إلغاء الطلب P-73 (OP-CANCEL-SALE، Q15).
 * المرجع: micro-final/manage/ux-final.md P-73، وspec-final OP-CANCEL-SALE
 * (بلا دفعات: «ملغى» بلا قيد؛ ومعها: المحتفَظ به m والباقي رد الآن
 * أو لاحقًا)، وconcept §13.4 Q15. الشكل: ورقة نموذج (MANAGE 4.1/4.3)
 * بحقول: سؤال الاحتفاظ f.keep_amount معبّأ بكامل الدفعات (الافتراضي)،
 * ثم خيارا الرد f.refund_now / f.refund_later والصندوق، وتاريخ
 * الإلغاء اليوم (C-04). الأخطاء: E-CANCEL-DELIVERED (لا يصل إليها
 * المجدول أصلًا — الحالة تتأكد قبل الفتح)، وE-OVERPAY إذا جاوز
 * المحتفَظ به الدفعات.
 */
import { ActionBar, AmountField, ConfirmSheet, DateLine, FundPicker, SaveState, SegmentedControl, Sheet } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../../state/store';
import { FUNDS, SIM_TODAY, fundBalance, orderPaid } from '../../../data';
import { dinarText, moneyText as fmt } from '../../parts';
import type { FundId } from '../../../data/types';

/** فلس من إدخال المستخدم: أرقام فقط، بلا كسور (المبلغ بالفلس مباشرة
 * من AmountField — القيمة نص بالدينار فتُضرب في 1000 عند الحفظ). */
function fils(text: string): number {
  const n = Number.parseFloat(text.replace(/,/g, ''));
  return Number.isFinite(n) ? Math.round(n * 1000) : NaN;
}

export function CancelSaleSheet({ orderId, onDone }: { orderId: string; onDone: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const order = state.orders.find((o) => o.id === orderId);
  const prepaid = order ? orderPaid(order, state.movements) : 0;
  const hasPrepaid = prepaid > 0;
  // الافتراضي: كامل الدفعات (ux-final P-73).
  const [keepText, setKeepText] = useState(() => fmt(prepaid));
  const [refundMode, setRefundMode] = useState<'now' | 'later'>('now');
  const [fund, setFund] = useState<FundId>('cash');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  /* 12-sheet-or-page (الجولة 4 البند 5): من يكتب — شاشة كتابة كاملة
   *  size="full" و✕ فوق كتابة غير محفوظة يسأل أولاً (W07)؛ وبعد
   *  التأكيد لا يسأل (done — الورقة تغلق نفسها). */
  const [exitAsk, setExitAsk] = useState(false);
  const [initial] = useState({ keepText, refundMode, fund });
  const dirty =
    keepText !== initial.keepText || refundMode !== initial.refundMode || fund !== initial.fund;
  const askClose = () => (!done && dirty ? setExitAsk(true) : onDone());

  const keep = fils(keepText);
  const remaining = Math.max(0, prepaid - (Number.isFinite(keep) ? Math.min(keep, prepaid) : 0));
  const boxes = FUNDS.length;
  const complete =
    !hasPrepaid || (Number.isFinite(keep) && keep >= 0 && keep <= prepaid);

  if (!order || order.status === 'cancelled' || done) return null;

  return (
    <Sheet label="إلغاء الطلب" size="full" onDismiss={askClose}>
      <p className="sim-form-help">سيُلغى الطلب.</p>
          {hasPrepaid ? (
            <>
              <AmountField
                label="كم المبلغ الذي ستحتفظ به؟"
                value={keepText}
                onChange={(v) => {
                  setKeepText(v);
                  setError(null);
                }}
                caption={`الدفعات ${dinarText(fmt(prepaid))}`}
              />
              {boxes > 1 && remaining > 0 && refundMode === 'now' ? (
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
              {hasPrepaid ? (
                <SegmentedControl
                  label="رد الباقي"
                  value={refundMode}
                  onChange={(v) => setRefundMode(v as 'now' | 'later')}
                  leading={[
                    { value: 'now', label: 'تم الرد الآن' },
                    { value: 'later', label: 'لاحقاً' },
                  ]}
                />
              ) : null}
              {error ? <p className="sim-form-help sim-form-help--error">{error}</p> : null}
            </>
          ) : (
            <p className="sim-form-help">لا دفعات على الطلب — يُلغى بلا أثر مالي.</p>
          )}
          <DateLine value={SIM_TODAY} today={SIM_TODAY} />
          <SaveState saveState="draft" />
        <ActionBar
          label="تأكيد"
          disabled={!complete}
          onPress={() => {
            if (!complete) return;
            if (hasPrepaid && (!Number.isFinite(keep) || keep < 0 || keep > prepaid)) {
              setError('المبلغ أكبر من المتبقي'); // E-OVERPAY
              return;
            }
            dispatch({
              type: 'order/cancelSale',
              id: orderId,
              kept: hasPrepaid ? Math.min(keep, prepaid) : 0,
              refund:
                hasPrepaid && remaining > 0 && refundMode === 'now'
                  ? { mode: 'now', fund }
                  : { mode: 'later' },
            });
            setDone(true);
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

