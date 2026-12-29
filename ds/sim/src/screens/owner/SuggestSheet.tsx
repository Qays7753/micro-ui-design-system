/**
 * SuggestSheet — G-08 اقترح تغيير السعر أو الموعد (المجموعة 4، مواصفة
 * 3.3 الجزء 6): من قائمة «⋯» في الحجز (مؤكد ومع السائق وتعذّر — معطّل
 * إن وُجد اقتراح مفتوح)، مربّعا «السعر» و«الموعد» يلزم أحدهما، والسعر
 * الحالي ثم الجديد، والموعد الحالي مختصرًا ثم الرقائق نفسها (وصاحب
 * المشروع بلا وقت جلب)، وسطرا القاعدة، و«أرسل الاقتراح» معطل حتى يتغير
 * شيء فعلًا — ونسخة أجرة الإرجاع (قرار 19) للسائق بعد «أرجعت الغرض».
 *
 * الرد داخل بطاقة الخطوة التالية (2.2.6): قسم Well بالجملة والصفين
 * («الحالي» و«المقترح») وزرّي وافق/ارفض للطرف الذي يجب أن يرد.
 */
import { ActionBar, AmountField, Button, Checkbox, ConfirmSheet, DateQuickChips, FilterChips, KeyValueList, Money, Sheet, Well,  } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { moneyD, resolveTimes } from '../../data/bookings';
import { dateDisplay, time12 } from '../../format';
import type { ArrivalChoice, Booking } from '../../data/bookings';
import { dinarText, moneyText } from '../parts';

/* ── G-08: الورقة ────────────────────────────────────────────────────── */

export function SuggestSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  const [wantPrice, setWantPrice] = useState(false);
  const [wantTime, setWantTime] = useState(false);
  const [price, setPrice] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(b?.deliveryDate.split('T')[0] ?? '2026-11-27');
  const [arrival, setArrival] = useState<ArrivalChoice | null>(b?.arrival ?? null);
  if (!b) return null;

  const currentFee = b.offeredPrice ?? b.expectedPrice;
  // G-08: الطرف الذي يفتح الورقة هو الذي يقترح — دور الجلسة يحدده
  // (الورقة نفسها تُفتح من قائمة ⋯ عند المالك وعند السائق). العيب كان
  // by ثابتة 'owner' فيُسجّل اقتراح السائق باسم صاحب المشروع.
  const by = state.role === 'driver' ? 'driver' : 'owner';
  const other = by === 'owner' ? 'السائق' : 'صاحب المشروع';

  const priceNum = Math.round(Number.parseFloat(price) * 1000);
  const priceChanged = wantPrice && Number.isFinite(priceNum) && priceNum > 0 && priceNum !== currentFee;
  const timeChanged =
    wantTime &&
    (deliveryDate !== b.deliveryDate.split('T')[0] || JSON.stringify(arrival) !== JSON.stringify(b.arrival));
  const ready = priceChanged || timeChanged;
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = wantPrice || wantTime || price !== '' || deliveryDate !== b.deliveryDate.split('T')[0];
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="اقترح تغييرًا" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <Checkbox label="السعر" selected={wantPrice} onChange={setWantPrice} />
        {wantPrice ? (
          <>
            <KeyValueList
              items={[{ label: 'السعر الحالي', value: currentFee != null ? <Money value={moneyText(currentFee)} /> : '—' }]}
            />
            <AmountField
              label="السعر الجديد"
              value={price}
              onChange={setPrice}
              caption={wantPrice && !priceChanged ? 'اكتب سعرًا غير الحالي.' : undefined}
            />
          </>
        ) : null}
        <Checkbox label="الموعد" selected={wantTime} onChange={setWantTime} />
        {wantTime ? (
          <>
            <DateQuickChips
              label="تاريخ التوصيل"
              value={deliveryDate.split('-').reverse().join('/')}
              items={[
                { label: 'اليوم', value: '27/11/2026' },
                { label: 'غداً', value: '28/11/2026' },
                { label: 'تاريخ آخر', value: '29/11/2026' },
              ]}
              onChange={(v) => setDeliveryDate(v.split('/').reverse().join('-'))}
            />
            <FilterChips
              leading={[
                { value: 'morning', label: 'الصباح' },
                { value: 'noon', label: 'الظهر' },
                { value: 'afternoon', label: 'العصر' },
                { value: 'evening', label: 'المساء' },
                { value: 'anyTime', label: 'أي وقت' },
              ]}
              value={
                arrival == null
                  ? []
                  : arrival.kind === 'slot'
                    ? [arrival.slot]
                    : [arrival.kind]
              }
              onChange={(v) => {
                const picked = v[v.length - 1];
                if (!picked) return setArrival(null);
                if (picked === 'anyTime') setArrival({ kind: 'anyTime' });
                else setArrival({ kind: 'slot', slot: picked as 'morning' | 'noon' | 'afternoon' | 'evening' });
              }}
              label="وقت الوصول"
            />
          </>
        ) : null}
        <p className="sim-form-section__caption">إن رفض {other}، يبقى الاتفاق الحالي.</p>
        {wantPrice ? (
          <p className="sim-form-section__caption">الخلاف على السعر لا يوقف التسليم ولا المبلغ عند التسليم.</p>
        ) : null}
        <ActionBar
          label="أرسل الاقتراح"
          disabled={!ready}
          onPress={() => {
            dispatch({
              type: 'booking/suggest',
              bookingId: b.id,
              by,
              suggestion: {
                ...(priceChanged ? { price: priceNum } : {}),
                ...(timeChanged ? { deliveryDate, ...(arrival ? { arrival } : {}) } : {}),
              },
            });
            onDismiss();
          }}
        />
      </div>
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

/** نسخة أجرة الإرجاع (قرار 19 — السائق بعد «أرجعت الغرض»). */
export function ReturnFeeSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  const [fee, setFee] = useState(b ? moneyText(b.expectedPrice ?? b.offeredPrice ?? 0) : '');
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialFee = b ? moneyText(b.expectedPrice ?? b.offeredPrice ?? 0) : '';
  const dirty = fee !== initialFee;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;
  const feeNum = Math.round(Number.parseFloat(fee) * 1000);
  return (
    <Sheet label="اقترح أجرة الإرجاع" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <AmountField label="الأجرة الكاملة مع الإرجاع" value={fee} onChange={setFee} />
        <p className="sim-form-section__caption">يوافق صاحب المشروع أو يرفض.</p>
        <ActionBar
          label="أرسل الاقتراح"
          disabled={!Number.isFinite(feeNum) || feeNum <= 0}
          onPress={() => {
            dispatch({
              type: 'booking/suggest',
              bookingId: b.id,
              by: 'driver',
              suggestion: { price: feeNum, returnFee: true },
            });
            onDismiss();
          }}
        />
      </div>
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

/* ── قسم الاقتراح داخل بطاقة الخطوة التالية (2.2.6) ─────────────────── */

export function SuggestionSection({ b, viewer }: { b: Booking; viewer: 'owner' | 'driver' }) {
  const dispatch = useSimDispatch();
  const [rejecting, setRejecting] = useState(false);
  // قرار 34 (U3 «يُلزم طرفاً آخر»: قبول عرض سعر أو موعد جديد): ورقة
  // تأكيد تسمي المبلغ/الموعد قبل الالتزام — لا تنفيذ مباشراً.
  const [approving, setApproving] = useState(false);
  const sug = b.suggestion;
  if (!sug) return null;
  const mustRespond = sug.by !== viewer;
  const t = resolveTimes(b);
  // عيب جولة التصليح 7ج: الجلب والوصول 12 ساعة بـ ص/م — لا 07:30/15:00 خام.
  const pickupRaw = sug.pickup ?? t.pickup ?? null;
  const currentLine = `الجلب ${pickupRaw ? time12(pickupRaw.split('T')[1]) : '—'} · الوصول ${time12(t.arrivalStart.split('T')[1])}`;
  return (
    <Well>
      <p className="sim-suggestion__sentence">
        {mustRespond
          ? `اقترح ${sug.by === 'owner' ? 'صاحب المشروع' : 'السائق'} تغيير ${sug.price !== undefined ? 'السعر' : 'الموعد'}.`
          : sug.price !== undefined
            ? `اقترحت ${moneyD(sug.price)} د بدل ${moneyD(b.offeredPrice ?? b.expectedPrice ?? 0)} د.`
            : 'اقترحت موعدًا جديدًا.'}
      </p>
      <KeyValueList
        items={[
          { label: 'الحالي', value: `${moneyD(b.offeredPrice ?? b.expectedPrice ?? 0)} د · ${currentLine}` },
          {
            label: 'المقترح',
            value: `${sug.price !== undefined ? moneyD(sug.price) : moneyD(b.offeredPrice ?? b.expectedPrice ?? 0)} د · ${dateDisplay(
              sug.deliveryDate ?? b.deliveryDate,
            )}`,
          },
        ]}
      />
      {mustRespond ? (
        <>
          <Button
            variant="secondary"
            size="sm"
            onPress={() => setApproving(true)}
          >
            وافق
          </Button>
          <Button variant="text" size="sm" onPress={() => setRejecting(true)}>
            ارفض
          </Button>
        </>
      ) : (
        <p className="sim-form-section__caption">بانتظار الرد.</p>
      )}
      {approving ? (
        <Sheet
          label={
            sug.price !== undefined
              ? `هل توافق على ${moneyD(sug.price)} د؟`
              : 'هل توافق على الموعد الجديد؟'
          }
          variant="choice"
          onDismiss={() => setApproving(false)}
        >
          <div className="sim-sheet__body">
            <p className="sim-form-section__caption">
              يصير هذا اتفاقكما{ sug.price !== undefined ? ` بـ ${dinarText(moneyD(sug.price))}` : '' }
              {` بدل ${dinarText(moneyD(b.offeredPrice ?? b.expectedPrice ?? 0))}`}
              {sug.deliveryDate ? ` — التوصيل ${dateDisplay(sug.deliveryDate)}` : ''}.
            </p>
            <div className="sim-sheet__actions">
              <Button
                variant="primary"
                onPress={() => {
                  dispatch({ type: 'booking/respondSuggestion', bookingId: b.id, accept: true });
                  setApproving(false);
                }}
              >
                {sug.price !== undefined ? `وافق على ${dinarText(moneyD(sug.price))}` : 'وافق على الموعد'}
              </Button>
              <Button variant="text" onPress={() => setApproving(false)}>
                رجوع
              </Button>
            </div>
          </div>
        </Sheet>
      ) : null}
      {rejecting ? (
        <ConfirmSheet
          label="يرفض الاقتراح؟"
          caption="يبقى الاتفاق الحالي."
          value="ارفض الاقتراح"
          onPress={() => {
            dispatch({ type: 'booking/respondSuggestion', bookingId: b.id, accept: false });
            setRejecting(false);
          }}
          onDismiss={() => setRejecting(false)}
        />
      ) : null}
    </Well>
  );
}
