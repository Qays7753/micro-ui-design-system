/**
 * OwnerDecisionSheets — أوراق قرارات صاحب المشروع (المجموعة 4، مواصفة
 * 3.3): O-11.1 ارفض السعر، وO-11.2 لم يحضر السائق، وO-11.3 وصل الغرض
 * (مع كم دفع العميل)، وO-11.4 الغرض لم يصل (أسباب 11.7 ثم تأكيد)،
 * وO-11.5 هناك مشكلة (أسباب 11.6 ثم تأكيد)، وO-11.6 استلمت المبلغ،
 * وO-12 التقييم (نجوم + أسباب 11.9 للنجمة والنجمتين)، وO-02 ورقة
 * الفلتر (قيمة واحدة لفلتر واحد)، وO-03 أريد سائقاً لهذا الطريق،
 * والبلاغ (G-06 بأسباب 11.8) والإلغاء (G-09 بأسباب 11.2 على خطوتين).
 *
 * ورقة الأسباب (2.2.5): Sheet auto بعنوان سؤال وRadio صفوف، آخرها «سبب
 * آخر»، والزر معطل حتى يُختار، والقرارات الخطيرة بتأكيد على خطوتين
 * (2.2.7) بلا سحب ولا ضغط مطول.
 */
import {
  AmountField,
  Button,
  ConfirmSheet,
  ContactBar,
  InlineBanner,
  ObjectRow,
  Radio,
  RatingStars,
  SaveState,
  SelectedIcon,
  Sheet,
  TextArea,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { driverNumber, moneyD } from '../../data/bookings';
import { liveDriver } from '../../delivery/parts';
import { moneyText } from '../parts';
import { GOVERNORATES, WEEK_DAYS } from '../../delivery/types';

/** أسباب 11.2 — إلغاء صاحب المشروع (قبل الجلب). */
const OWNER_CANCEL_REASONS = [
  'ألغى الزبون الطلب',
  'الغرض غير جاهز',
  'تغيّر الموعد لديّ',
  'طلب السائق الإلغاء',
  'السائق لا يرد على الهاتف',
  'سبب آخر',
];
/** أسباب 11.6 — هناك مشكلة. */
const PROBLEM_REASONS = [
  'وصل الغرض متضرراً',
  'توجد قطع ناقصة',
  'وصل متأخراً كثيراً',
  'المبلغ المستلم غير صحيح',
  'جاء شخص آخر، أو سيارة أخرى',
  'سبب آخر',
];
/** أسباب 11.7 — الغرض لم يصل. */
const NOT_ARRIVED_REASONS = [
  'قال الزبون إنه لم يستلم',
  'السائق لا يرد',
  'قال السائق إن الغرض ضاع أو تضرر',
  'سبب آخر',
];
/** أسباب 11.8 — بلّغ الإدارة (من صاحب المشروع). */
const REPORT_REASONS = [
  'جاء شخص آخر، أو سيارة أخرى',
  'تعامل غير لائق',
  'طلب أجرة أكثر من المتفق عليها',
  'لم يسلّمني المبلغ المستلم',
  'سبب آخر',
];
/** أسباب 11.9 — التقييم المنخفض (نجمة أو نجمتان). */
const LOW_RATING_REASONS = [
  'تأخر',
  'لم يكن يرد على الهاتف',
  'تعامل غير لائق',
  'تضرر الغرض أو نقص',
  'لم يلتزم بالمبلغ عند التسليم',
  'جاء شخص آخر، أو سيارة أخرى',
  'سبب آخر',
];

function useBooking(id: string) {
  const state = useSim();
  const b = state.bookings.find((x) => x.id === id);
  const driver = b ? liveDriver(state.bookingDrivers, b.driverId) : null;
  const driverName = driver?.name ?? (b ? driverNumber(b.driverId) : '');
  return { b, driver, driverName };
}

/* ── قرار 34: وافق على السعر الجديد (ص2/ص3 — U3 «يُلزم طرفاً آخر») ────── */

/** ورقة تأكيد تسمي المبلغ (قرار 34). المكوّن ConfirmSheet في المكتبة
 * هدمي فقط (أيقونة خطر وزر أحمر ممتلئ — BRIEF 9.3)، و«وافق» ليس هدمياً
 * (P11: قرار primary لا بلون حالة) فيحتاج صيغة غير هدمية من المكتبة —
 * DIAGNOSIS-PHONE يسجّلها للوكيل الأول؛ التركيب هنا بSheet الأساسية
 * وزرّيها حتى تصل. */
export function ApprovePriceSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  if (!b) return null;
  const price = b.offeredPrice ?? 0;
  return (
    <Sheet label={`هل توافق على ${moneyD(price)} د؟`} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          يصير الحجز مؤكدًا، ويلتزم {driverName} بالتنفيذ بهذا السعر
          {b.expectedPrice != null ? ` بدل ${moneyD(b.expectedPrice)} د المتوقعة` : ''}.
        </p>
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/approvePrice', bookingId: b.id });
              onDismiss();
            }}
          >
            وافق بـ {moneyD(price)} د
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── O-11.1: ارفض السعر ─────────────────────────────────────────────── */

export function RejectPriceSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  if (!b) return null;
  return (
    <Sheet label="هل ترفض السعر؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          سيُلغى الطلب، ويصل {driverName} إشعار. يمكنك إرسال الطلب نفسه لسائق آخر.
        </p>
        <div className="sim-sheet__actions">
          <Button
            variant="danger"
            onPress={() => {
              dispatch({ type: 'booking/rejectPrice', bookingId: b.id });
              onDismiss();
            }}
          >
            ارفض وألغِ الطلب
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── O-11.2: لم يحضر السائق ──────────────────────────────────────────── */

export function NoShowSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driver, driverName } = useBooking(bookingId);
  if (!b) return null;
  return (
    <Sheet label="ألم يحضر السائق؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          إن أخذ الغرض ونسي التسجيل، فلا تسجّل أنه لم يحضر. اتصل به أولًا.
        </p>
        <p className="sim-form-section__caption">
          سيصير الحجز «لم يكتمل»، ويصل {driverName} إشعار ويمكنه الاعتراض.
        </p>
        {/* الاتصال أولًا — الرسالة 13.4.1. */}
        <ContactBar value={driver?.phone ?? ''} label={driverName} showNumber pair="links" />
        <div className="sim-sheet__actions">
          <Button
            variant="danger"
            onPress={() => {
              dispatch({ type: 'booking/ownerNoShow', bookingId: b.id });
              onDismiss();
            }}
          >
            نعم، لم يحضر
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── O-11.3: وصل الغرض (مع كم دفع العميل) ───────────────────────────── */

export function ArrivedSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  const [paid, setPaid] = useState(b?.cod ? moneyText(b.cod.amount) : '');
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const initialPaid = b?.cod ? moneyText(b.cod.amount) : '';
  const dirty = paid !== initialPaid;
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;
  return (
    <Sheet label="هل وصل الغرض؟" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">سجّل هذا إن أكّد لك الزبون أنه استلم.</p>
        {b.cod ? (
          <>
            <AmountField label="كم دفع الزبون؟" value={paid} onChange={setPaid} caption="إن لم يدفع شيئاً، اكتب 0." />
            <p className="sim-form-section__caption">
              يصل {driverName} إشعارًا بالمبلغ، ويمكنه الاعتراض عبر الإدارة.
            </p>
          </>
        ) : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({
                type: 'booking/ownerConfirmArrival',
                bookingId: b.id,
                paidAmount: b.cod ? Number.parseFloat(paid || '0') * 1000 : undefined,
              });
              onDismiss();
              // النتيجة «مكتمل» ثم تفتح ورقة التقييم (O-12).
              dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` });
            }}
          >
            نعم، وصل
          </Button>
          <Button variant="text" onPress={onDismiss}>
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

/* ── O-11.4/O-11.5: ورقة أسباب ثم تأكيد الإدارة ─────────────────────── */

export function ReasonThenAdminSheet({
  bookingId,
  title,
  reasons,
  confirmLine,
  action,
  onDismiss,
}: {
  bookingId: string;
  title: string;
  reasons: readonly string[];
  confirmLine: string;
  action: (bookingId: string, reason: string) => void;
  onDismiss: () => void;
}) {
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  return (
    <Sheet label={title} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <Radio label="السبب" items={reasons.map((r) => ({ value: r, label: r }))} value={reason} onChange={setReason} />
        {reason === 'سبب آخر' ? (
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="تصل إلى الإدارة." />
        ) : null}
        {reason ? (
          <>
            <p className="sim-form-section__caption">{confirmLine}</p>
            <div className="sim-sheet__actions">
              <Button
                variant="primary"
                onPress={() => {
                  action(bookingId, reason === 'سبب آخر' && note.trim() ? note.trim() : reason);
                  onDismiss();
                }}
              >
                أرسل للإدارة
              </Button>
              <Button variant="text" onPress={onDismiss}>
                رجوع
              </Button>
            </div>
          </>
        ) : null}
      </div>
    </Sheet>
  );
}

export function NotArrivedSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <ReasonThenAdminSheet
      bookingId={bookingId}
      title="ماذا حدث؟"
      reasons={NOT_ARRIVED_REASONS}
      confirmLine="سينتقل الحجز إلى الإدارة، وتتواصل الإدارة معكما."
      action={(id, reason) => dispatch({ type: 'booking/ownerNotArrived', bookingId: id, reason })}
      onDismiss={onDismiss}
    />
  );
}

export function ProblemSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <ReasonThenAdminSheet
      bookingId={bookingId}
      title="ما المشكلة؟"
      reasons={PROBLEM_REASONS}
      confirmLine="سينتقل الحجز إلى الإدارة، وتتواصل الإدارة معكما."
      action={(id, reason) => dispatch({ type: 'booking/ownerProblem', bookingId: id, reason })}
      onDismiss={onDismiss}
    />
  );
}

/* ── O-11.6: استلمت المبلغ (حجز واحد — النسخة المتعددة في O-15) ─────── */

export function ReceivedMoneySheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  if (!b || !b.cod) return null;
  return (
    <Sheet label={`هل استلمت ${moneyD(b.cod.amount)} د من ${driverName}؟`} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            onPress={() => {
              dispatch({ type: 'booking/ownerReceivedMoney', bookingIds: [b.id] });
              onDismiss();
            }}
          >
            نعم، استلمت {moneyD(b.cod.amount)} د
          </Button>
          <Button variant="text" onPress={onDismiss}>
            رجوع
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── O-12: التقييم ───────────────────────────────────────────────────── */

export function RateSheet({ bookingId, onDismiss, presetStars }: { bookingId: string; onDismiss: () => void; presetStars?: number }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  const [stars, setStars] = useState(presetStars ?? 0);
  const [reason, setReason] = useState<string | undefined>(undefined);
  if (!b) return null;
  const low = stars === 1 || stars === 2;
  const ready = stars >= 1 && (!low || reason !== undefined);
  return (
    <Sheet label={`كيف كان ${driverName}؟`} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">التقييم مرة واحدة، ولا يتغير.</p>
        <RatingStars mode="input" value={stars} onChange={setStars} />
        {low ? (
          <Radio
            label="ماذا حدث؟"
            items={LOW_RATING_REASONS.map((r) => ({ value: r, label: r }))}
            value={reason}
            onChange={setReason}
          />
        ) : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={!ready}
            onPress={() => {
              dispatch({ type: 'booking/rate', bookingId: b.id, stars, ...(reason ? { reason } : {}) });
              onDismiss();
            }}
          >
            أرسل التقييم
          </Button>
          <Button variant="text" onPress={onDismiss}>
            لاحقًا
          </Button>
        </div>
      </div>
    </Sheet>
  );
}

/* ── G-09: الإلغاء على خطوتين ───────────────────────────────────────── */

export function CancelBookingSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const { b, driverName } = useBooking(bookingId);
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  const [step, setStep] = useState<'reasons' | 'confirm'>('reasons');
  if (!b) return null;
  const afterDriver = b.state !== 'awaitingDriver';
  const finalReason = reason === 'سبب آخر' && note.trim() ? note.trim() : reason ?? '';

  // قبل رد السائق (قرار 11): تأكيد بخطوة واحدة بلا سبب.
  if (!afterDriver) {
    return (
      <Sheet label="هل تلغي الطلب؟" variant="choice" onDismiss={onDismiss}>
        <div className="sim-sheet__body">
          <p className="sim-form-section__caption">سيُلغى الطلب، ويصل {driverName} إشعار.</p>
          <div className="sim-sheet__actions">
            <Button
              variant="danger"
              onPress={() => {
                dispatch({ type: 'booking/cancel', bookingId: b.id, by: 'owner', reason: '' });
                onDismiss();
              }}
            >
              نعم، ألغِ الطلب
            </Button>
            <Button variant="text" onPress={onDismiss}>
              رجوع
            </Button>
          </div>
        </div>
      </Sheet>
    );
  }

  // بعد رد السائق: خطوتان — الأسباب ثم التأكيد (2.2.7).
  return (
    <Sheet label={step === 'reasons' ? 'لماذا تريد الإلغاء؟' : 'هل تريد الإلغاء فعلًا؟'} variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        {step === 'reasons' ? (
          <>
            <Radio label="السبب" items={OWNER_CANCEL_REASONS.map((r) => ({ value: r, label: r }))} value={reason} onChange={setReason} />
            {reason === 'سبب آخر' ? <TextArea label="ملاحظة" value={note} onChange={setNote} /> : null}
            <div className="sim-sheet__actions">
              <Button variant="primary" disabled={reason === undefined} onPress={() => setStep('confirm')}>
                متابعة
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="sim-form-section__caption">
              سيُلغى الحجز {bookingNumberOf(b.id)}، ويصل {driverName} إشعار بالسبب. لا يمكن التراجع.
            </p>
            <div className="sim-sheet__actions">
              <Button
                variant="danger"
                onPress={() => {
                  dispatch({ type: 'booking/cancel', bookingId: b.id, by: 'owner', reason: finalReason });
                  onDismiss();
                }}
              >
                نعم، ألغِ الحجز
              </Button>
              <Button variant="text" onPress={() => setStep('reasons')}>
                رجوع
              </Button>
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}

/** رقم الحجز للجملة (بلا البادئة). */
function bookingNumberOf(id: string): string {
  return id.replace(/^B-/, '');
}

/* ── G-06: بلّغ الإدارة (من داخل حجز) ────────────────────────────────── */

export function ReportBookingSheet({ bookingId, onDismiss }: { bookingId?: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [reason, setReason] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  /* S-مراجع (خطة 1.4 — G-06/G-07): دورة الحفظ الحقيقية (U10) — متفائل
   *  ثم يُؤكد أو يفشل؛ والفشل لا يخفي شيئاً: النموذج يبقى و«أعد
   *  المحاولة» يعيد إرسال البلاغ نفسه. */
  const [saveState, setSaveState] = useState<'idle' | 'sending' | 'saved' | 'failed'>('idle');

  const send = () => {
    if (reason === undefined || (reason === 'سبب آخر' && note.trim().length < 2)) return;
    setSaveState('sending');
    window.setTimeout(() => {
      if (state.toggles.offline || state.toggles.saveError) {
        // G-07: فشل الإرسال — البلاغ لا يختفي (W6) وإعادة المحاولة بيده.
        setSaveState('failed');
      } else {
        dispatch({
          type: 'report/toAdmin',
          from: state.role === 'driver' ? 'driver' : 'owner',
          reason: reason === 'سبب آخر' ? note.trim() : reason,
          details: reason === 'سبب آخر' ? '' : note.trim(),
          bookingId,
        });
        setSaveState('saved');
        window.setTimeout(onDismiss, 900); /* ✓ في الزر ثم تُغلق (P14). */
      }
    }, 600);
  };

  return (
    <Sheet label="بلّغ الإدارة" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        {bookingId ? <p className="sim-form-section__caption">{`الحجز ${bookingId.replace(/^B-/, '')}`}</p> : null}
        {state.toggles.offline ? <InlineBanner tone="waiting" label="لا يوجد إنترنت. تعرض آخر نسخة محفوظة." /> : null}
        <Radio label="السبب" items={REPORT_REASONS.map((r) => ({ value: r, label: r }))} value={reason} onChange={setReason} />
        {reason === 'سبب آخر' ? (
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="الملاحظة إلزامية مع «سبب آخر»." />
        ) : reason ? (
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="اختيارية." />
        ) : null}
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={reason === undefined || (reason === 'سبب آخر' && note.trim().length < 2)}
            onPress={send}
          >
            {saveState === 'failed' ? 'أعد المحاولة' : 'أرسل البلاغ'}
          </Button>
          {saveState === 'failed' ? <SaveState saveState="failed" /> : saveState === 'sending' ? <SaveState saveState="sending" /> : null}
        </div>
      </div>
    </Sheet>
  );
}

/* ── O-02: ورقة الفلتر ──────────────────────────────────────────────── */

/* ── O-03: أريد سائقاً لهذا الطريق ──────────────────────────────────── */

export function RoadRequestSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [from, setFrom] = useState(state.delivery.filters.from || 'عمّان');
  const [to, setTo] = useState(state.delivery.filters.to || 'الزرقاء');
  const [day, setDay] = useState(state.delivery.filters.day || '');
  const [sent, setSent] = useState(false);
  const [picking, setPicking] = useState<'from' | 'to' | 'day' | null>(null);

  if (sent) {
    return (
      <Sheet label="هل تحتاج سائقاً لهذا الطريق؟" variant="choice" onDismiss={onDismiss}>
        <div className="sim-sheet__body">
          <InlineBanner tone="info" label="أُرسل طلبك إلى الإدارة لتبحث عن سائقين لهذا الطريق." />
        </div>
      </Sheet>
    );
  }

  // اختيار قيمة حقل واحد (نمط O-02 نفسه — قيمة واحدة لفلتر واحد).
  if (picking) {
    const options =
      picking === 'day'
        ? ['أي يوم', ...WEEK_DAYS]
        : ['أي محافظة', ...GOVERNORATES];
    const current = picking === 'from' ? from : picking === 'to' ? to : day;
    return (
      <Sheet label={picking === 'from' ? 'جهة الانطلاق' : picking === 'to' ? 'الوجهة' : 'أي يوم؟'} variant="choice" onDismiss={() => setPicking(null)}>
        <div className="sim-sheet__body">
          <div className="sim-rows">
            {options.map((o) => {
              const value = o.startsWith('أي') ? '' : o;
              return (
                <ObjectRow
                  key={o}
                  label={o}
                  trailing={current === value ? <SelectedIcon size={20} /> : undefined}
                  onPress={() => {
                    if (picking === 'from') setFrom(value);
                    else if (picking === 'to') setTo(value);
                    else setDay(value);
                    setPicking(null);
                  }}
                />
              );
            })}
          </div>
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet label="هل تحتاج سائقاً لهذا الطريق؟" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">نرسل طلبك إلى الإدارة لتبحث عن سائقين لهذا الطريق.</p>
        <div className="sim-rows">
          <ObjectRow label={`من: ${from}`} onPress={() => setPicking('from')} />
          <ObjectRow label={`إلى: ${to}`} onPress={() => setPicking('to')} />
          <ObjectRow label={`اليوم: ${day || 'أي يوم'}`} onPress={() => setPicking('day')} />
        </div>
        <div className="sim-sheet__actions">
          <Button
            variant="primary"
            disabled={!from || !to}
            onPress={() => {
              // S-مراجع (خطة 1.5): الطلب يسجل لدى الإدارة (A-13 تجمعه بالطريق).
              dispatch({ type: 'admin/roadRequest', from, to, day });
              setSent(true);
            }}
          >
            أرسل الطلب
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
