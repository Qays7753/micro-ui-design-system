/**
 * DriverSheets — أوراق السائق (المجموعة 4، مواصفة 3.3 الجزء 9):
 * D-06 الورقة أ «وافق على الطلب» (السعر المتوقع/الرقائق والوقت المحيط
 * بوقت الجلب) والورقة ب «اعتذر» (أسباب 11.1)، وD-07 «وافق على الكل»
 * (وقت جلب واحد وتقاطع الحدود)، وD-10.1 «استلمت الغرض»، وD-10.2
 * «وصّلت» (المبلغ عند التسليم: استلمت المبلغ بAmountField أو لم
 * أستلمه بأسباب 11.5)، وD-10.3 «تعذّر التسليم» (أسباب 11.4)، وD-10.4
 * «أرجعت الغرض» (أجرة الإرجاع)، وD-10.5 «سلّمت المبلغ»، وD-10.6
 * «غير صحيح» (الاعتراض)، وإلغاء السائق (أسباب 11.3).
 *
 * كل الأوراق: أزرار كبيرة (density large)، وسطر يقول النتيجة، والزر
 * الرئيسي بح40 — وتعمل دون اتصال (G-07).
 */
import {
  AmountField,
  Button,
  Checkbox,
  ConfirmSheet,
  FilterChips,
  Radio,
  Sheet,
  TextArea,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { bookingNumber, moneyD, resolveTimes } from '../../data/bookings';
import { time12 } from '../../format';
import { moneyText } from '../parts';
import type { Booking } from '../../data/bookings';
import { liveDriver, RouteLineOf, weekdayDateDisplay } from '../../delivery/parts';

/** أسباب 11.1 — اعتذار السائق. */
const DECLINE_REASONS = [
  'لست متاحًا في هذا اليوم',
  'الطريق لا يناسبني',
  'الحمولة لا تناسب سيارتي',
  'الوقت لا يناسبني',
  'سبب آخر',
];
/** أسباب 11.3 — إلغاء السائق (قبل الجلب). */
const DRIVER_CANCEL_REASONS = [
  'طرأ لي ظرف',
  'تعطّلت السيارة',
  'الغرض لم يكن جاهزًا حين وصلت',
  'طلب صاحب المشروع الإلغاء',
  'صاحب المشروع لا يرد',
  'سبب آخر',
];
/** أسباب 11.4 — تعذّر التسليم. */
const FAIL_REASONS = [
  'الزبون لم يرد',
  'العنوان خاطئ أو ناقص',
  'رفض الزبون الاستلام',
  'لم يدفع الزبون المبلغ',
  'الطريق مغلق',
  'مشكلة في السيارة',
  'سبب آخر',
];
/** أسباب 11.5 — لم أستلم المبلغ. */
const NOT_RECEIVED_REASONS = [
  'سمح لي المشروع',
  'دفع الزبون للمشروع مباشرة',
  'سبب آخر',
];

function useBooking(id: string): Booking | null {
  const state = useSim();
  return state.bookings.find((x) => x.id === id) ?? null;
}

/* ── D-06 الورقة أ: وافق على الطلب ──────────────────────────────────── */

export function DriverAcceptSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { bookingDrivers } = useSim();
  const b = useBooking(bookingId);
  const [price, setPrice] = useState(b?.expectedPrice != null ? moneyText(b.expectedPrice) : '');
  const t = b ? resolveTimes(b) : null;
  const [pickup, setPickup] = useState<string>(t?.pickup?.split('T')[1] ?? '11:00');
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ فوق كتابة غير
     محفوظة يسأل أولاً (W07: «تترك ما كتبته؟»). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialPrice = b?.expectedPrice != null ? moneyText(b.expectedPrice) : '';
  const initialPickup = t?.pickup?.split('T')[1] ?? '11:00';
  const dirty = price !== initialPrice || pickup !== initialPickup;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;
  const priceNum = Math.round(Number.parseFloat(price) * 1000);
  const priceOk = Number.isFinite(priceNum) && priceNum > 0;
  const expected = b.expectedPrice;
  const fixedRoute = liveDriver(bookingDrivers, b.driverId)?.routes.find(
    (r) => r.fromGovernorate === b.from.governorate,
  );

  // رقائق وقت الجلب بخطوات ربع ساعة ضمن الحدود (من جاهز_من إلى نهاية الوصول).
  // عيب جولة التصليح 7ج: التسمية 12 ساعة بـ ص/م — القيمة تبقى HH:MM
  // (تبنى به ISO الجلب عند الإرسال).
  const bounds: Array<{ value: string; label: string }> = (() => {
    if (!t) return [];
    const start = b.readyFrom.split('T')[1]!;
    const end = t.arrivalEnd.split('T')[1]!;
    const toMin = (s: string) => Number.parseInt(s.split(':')[0]!, 10) * 60 + Number.parseInt(s.split(':')[1]!, 10);
    const out: Array<{ value: string; label: string }> = [];
    for (let m = toMin(start); m <= toMin(end); m += 15) {
      const v = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      out.push({ value: v, label: time12(v)! });
    }
    return out.slice(0, 16);
  })();

  return (
    <Sheet label="وافق على الطلب" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <RouteLineOf b={b} variant="full" />
        {expected != null && priceNum !== expected ? (
          <p className="sim-form-section__error">
            السعر غير المتوقع ({moneyD(expected)} د). يجب أن يوافق المشروع.
          </p>
        ) : null}
        {expected == null ? (
          <p className="sim-form-section__caption">يوافق المشروع على السعر قبل تأكيد الحجز.</p>
        ) : null}
        <AmountField label="سعرك" value={price} onChange={setPrice} caption="بالدينار." />
        <p className="sim-form-section__caption">وقت الجلب</p>
        {fixedRoute ? (
          <div className="sim-driver-fixed">
            <FilterChips
              leading={[{ value: fixedRoute.pickupTime, label: `وقت خطك: ${fixedRoute.pickupTime}` }]}
              value={[fixedRoute.pickupTime]}
              onChange={() => {}}
              label="وقت خطك"
            />
          </div>
        ) : (
          <FilterChips
            leading={bounds.map((m) => ({ value: m.value, label: m.label }))}
            value={[pickup]}
            onChange={(v) => setPickup(v[v.length - 1] ?? pickup)}
            label="وقت الجلب"
          />
        )}
      </div>
      <Button
        variant="primary"
        disabled={!priceOk || !pickup}
        onPress={() => {
          dispatch({
            type: 'booking/driverAccept',
            bookingId: b.id,
            price: priceNum,
            pickup: `${b.deliveryDate.split('T')[0]}T${pickup}`,
          });
          onDismiss();
        }}
      >
        {/* 79ز (قرار المالك): كل مبلغ بثلاث خانات — كان الزر يعرض نص الحقل خاماً («3.5 د»)؛ جولة المكوّنات البند 5. */}
        وافق بـ {priceOk ? moneyD(priceNum) : '—'} د
      </Button>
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

/* ── D-06 الورقة ب: اعتذر ───────────────────────────────────────────── */

export function DriverDeclineSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  if (!b) return null;
  const project = b.project === 'yasmine' ? 'Zman Greens' : 'حلويات بيت الريف';
  return (
    <Sheet label="لماذا تعتذر؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">يصل السبب إلى {project}.</p>
        <Radio label="السبب" items={DECLINE_REASONS.map((r) => ({ value: r, label: r }))} value={reason} onChange={setReason} />
        {reason === 'سبب آخر' ? <TextArea label="ملاحظة" value={note} onChange={setNote} /> : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={reason === undefined}
            onPress={() => {
              dispatch({
                type: 'booking/driverDecline',
                bookingId: b.id,
                reason: reason === 'سبب آخر' && note.trim() ? note.trim() : reason ?? '',
              });
              onDismiss();
            }}
          >
            اعتذر عن الطلب
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── D-07: وافق على الكل ────────────────────────────────────────────── */

export function DriverAcceptAllSheet({ day, project, onDismiss }: { day: string; project: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const state = useSim();
  const items = state.bookings.filter(
    (b) =>
      b.driverId === 'D-1042' &&
      b.state === 'awaitingDriver' &&
      b.deliveryDate.split('T')[0] === day &&
      b.project === project,
  );
  const [price, setPrice] = useState(items[0]?.expectedPrice != null ? moneyText(items[0].expectedPrice) : '');
  const [pickup, setPickup] = useState('11:00');
  const projectName = project === 'yasmine' ? 'Zman Greens' : 'حلويات بيت الريف';
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialPrice = items[0]?.expectedPrice != null ? moneyText(items[0].expectedPrice) : '';
  const dirty = price !== initialPrice || pickup !== '11:00';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  return (
    <Sheet label={`وافق على طلبات ${projectName}`} size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        {/* عيب جولة التصليح 7: يوم الأسبوع والتاريخ الكامل لا ISO الخام. */}
        <p className="sim-form-section__caption">{weekdayDateDisplay(day)} · {items.length} طلبات — وقت جلب واحد للكل.</p>
        <FilterChips
          leading={['10:00', '10:15', '10:30', '11:00', '11:30', '12:00'].map((m) => ({ value: m, label: time12(m)! }))}
          value={[pickup]}
          onChange={(v) => setPickup(v[v.length - 1] ?? pickup)}
          label="وقت الجلب"
        />
        {/* R4-21: حقل السعر واحد للكل (الحالة واحدة بالفعل) — صار معلنًا
            بسطره فوق القائمة، وأرقام الحجوزات قائمة قراءة بلا حقول
            توهم سعرًا مستقلًا لكل حجز. */}
        <AmountField label="سعر واحد لكل الطلبات" value={price} onChange={setPrice} />
        <div className="sim-rows">
          {items.map((b) => (
            <div key={b.id} className="sim-driver-acceptall">
              <span>{bookingNumber(b.id)}</span>
            </div>
          ))}
        </div>
      </div>
      <Button
        variant="primary"
        disabled={!Number.parseFloat(price)}
        onPress={() => {
          for (const b of items) {
            dispatch({
              type: 'booking/driverAccept',
              bookingId: b.id,
              price: Math.round(Number.parseFloat(price) * 1000),
              pickup: `${day}T${pickup}`,
            });
          }
          onDismiss();
        }}
      >
        وافق على {items.length}
      </Button>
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

/* ── D-10.1: استلمت الغرض ───────────────────────────────────────────── */

export function DriverPickupSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  if (!b) return null;
  const fullDay = b.kind === 'fullDay';
  return (
    <Sheet label={fullDay ? 'هل بدأت اليوم؟' : 'هل استلمت الغرض؟'} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">بعد تسجيل الاستلام، لا يمكنك إلغاء الحجز.</p>
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/pickup', bookingId: b.id });
              onDismiss();
            }}
          >
            نعم، {fullDay ? 'بدأت' : 'استلمت'}
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── D-10.2: وصّلت ──────────────────────────────────────────────────── */

export function DriverDeliverSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  const [collected, setCollected] = useState<boolean | null>(null);
  const [amount, setAmount] = useState(b?.cod ? moneyText(b.cod.amount) : '');
  const [reason, setReason] = useState<string | undefined>(undefined);
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialAmount = b?.cod ? moneyText(b.cod.amount) : '';
  const dirty = collected !== null || amount !== initialAmount || reason !== undefined;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;
  const fullDay = b.kind === 'fullDay';
  return (
    <Sheet label={fullDay ? 'هل أنهيت اليوم؟' : `هل سلّمت الغرض؟`} size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        {b.cod ? (
          <>
            <p className="sim-form-section__caption">هل استلمت المبلغ؟</p>
            <Radio
              label="المبلغ"
              items={[
                { value: 'yes', label: 'استلمت المبلغ' },
                { value: 'no', label: 'لم أستلم المبلغ' },
              ]}
              value={collected === true ? 'yes' : collected === false ? 'no' : undefined}
              onChange={(v) => {
                setCollected(v === 'yes');
                if (v === 'no') setReason(undefined);
              }}
            />
            {collected === true ? (
              <AmountField label="المبلغ المستلم" value={amount} onChange={setAmount} caption={`المطلوب ${moneyD(b.cod.amount)} د.`} />
            ) : null}
            {collected === false ? (
              <Radio
                label="السبب"
                items={NOT_RECEIVED_REASONS.map((r) => ({ value: r, label: r }))}
                value={reason}
                onChange={setReason}
              />
            ) : null}
          </>
        ) : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={b.cod ? collected === null || (collected === false && reason === undefined) : false}
            onPress={() => {
              dispatch({
                type: 'booking/deliver',
                bookingId: b.id,
                ...(b.cod && collected !== null
                  ? {
                      cod: {
                        collected,
                        ...(collected && amount ? { amount: Number.parseFloat(amount) } : {}),
                        ...(collected === false && reason ? { reason } : {}),
                      },
                    }
                  : {}),
              });
              onDismiss();
            }}
          >
            سجّل التسليم
          </Button>
          <Button variant="text" onPress={askClose}>
            رجوع
          </Button>
        </div>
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

/* ── D-10.3: تعذّر التسليم ──────────────────────────────────────────── */

export function DriverFailSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  if (!b) return null;
  const fullDay = b.kind === 'fullDay';
  const project = b.project === 'yasmine' ? 'Zman Greens' : 'حلويات بيت الريف';
  return (
    <Sheet label={fullDay ? 'لماذا تعذّر إكمال اليوم؟' : 'ماذا حدث؟'} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Radio
          label="السبب"
          items={(fullDay
            ? ['طرأ لي ظرف', 'مشكلة في السيارة', 'أنهى صاحب المشروع اليوم', 'سبب آخر']
            : FAIL_REASONS
          ).map((r) => ({ value: r, label: r }))}
          value={reason}
          onChange={setReason}
        />
        {reason === 'سبب آخر' ? <TextArea label="ملاحظة" value={note} onChange={setNote} /> : null}
        <p className="sim-form-section__caption">يصل {project} إشعار بالسبب. تفاهما بالهاتف.</p>
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={reason === undefined}
            onPress={() => {
              dispatch({
                type: 'booking/fail',
                bookingId: b.id,
                reason: reason === 'سبب آخر' && note.trim() ? note.trim() : reason ?? '',
              });
              onDismiss();
            }}
          >
            سجّل
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── D-10.4: أرجعت الغرض ────────────────────────────────────────────── */

export function DriverReturnSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  const [withFee, setWithFee] = useState(false);
  const [fee, setFee] = useState(b ? moneyText(b.expectedPrice ?? b.offeredPrice ?? 0) : '');
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialFee = b ? moneyText(b.expectedPrice ?? b.offeredPrice ?? 0) : '';
  const dirty = withFee || fee !== initialFee;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;
  return (
    <Sheet label={b.kind === 'fullDay' ? 'هل أنهيت اليوم دون إكماله؟' : 'هل أرجعت الغرض؟'} size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <Checkbox label="اتفقنا على أجرة للإرجاع" selected={withFee} onChange={setWithFee} />
        {withFee ? (
          <>
            <AmountField label="الأجرة الكاملة مع الإرجاع" value={fee} onChange={setFee} caption="يوافق المشروع أو يرفض." />
          </>
        ) : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/returnGoods', bookingId: b.id });
              onDismiss();
            }}
          >
            سجّل الإرجاع
          </Button>
          <Button variant="text" onPress={askClose}>
            رجوع
          </Button>
        </div>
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

/* ── D-10.5: سلّمت المبلغ (حجز واحد — المتعدد من D-11) ──────────────── */

export function DriverHandedMoneySheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  if (!b || !b.cod) return null;
  return (
    <Sheet label={`هل سلّمت ${moneyD(b.cod.amount)} د؟`} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/driverHandedMoney', bookingIds: [b.id] });
              onDismiss();
            }}
          >
            نعم، سلّمت {moneyD(b.cod.amount)} د
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── D-10.6: غير صحيح (اعتراض على «لم يحضر») ───────────────────────── */

export function DriverObjectionSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  if (!b) return null;
  return (
    <Sheet label="هل تعترض على أنك لم تحضر؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          يذهب اعتراضك إلى الإدارة، وتتواصل معكما. وإن كنت استلمت الغرض فعلًا، سجّل الاستلام بدلًا من ذلك.
        </p>
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/objection', bookingId: b.id });
              onDismiss();
            }}
          >
            اعترض
          </Button>
          <Button
            variant="secondary"
            onPress={() => {
              dispatch({ type: 'booking/pickup', bookingId: b.id });
              onDismiss();
            }}
          >
            استلمت الغرض
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── إلغاء السائق (11.3 — قبل الجلب) ────────────────────────────────── */

export function DriverCancelSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const b = useBooking(bookingId);
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  if (!b) return null;
  return (
    <Sheet label="ألغِ الحجز؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Radio label="السبب" items={DRIVER_CANCEL_REASONS.map((r) => ({ value: r, label: r }))} value={reason} onChange={setReason} />
        {reason === 'سبب آخر' ? <TextArea label="ملاحظة" value={note} onChange={setNote} /> : null}
        <div className="sim-sheet__actions">
          <Button
            variant="danger"
            disabled={reason === undefined}
            onPress={() => {
              dispatch({
                type: 'booking/cancel',
                bookingId: b.id,
                by: 'driver',
                reason: reason === 'سبب آخر' && note.trim() ? note.trim() : reason ?? '',
              });
              onDismiss();
            }}
          >
            نعم، ألغِ الحجز
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
