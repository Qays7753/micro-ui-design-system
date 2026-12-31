/**
 * BookingFormScreen — O-05 نموذج الحجز (المجموعة 4، مواصفة 3.3 الجزء 8،
 * وخطة التطبيق 1.2): **شاشة عمق بثلاث خطوات** (L1.1: «تدفق يحتاج الشاشة
 * كلها» — لا ورقة تُغلق بسحب عابر فيضيع ما كُتب؛ القاعدة 4):
 *
 * 1. «نوع الطلب والمسار» — النوع بشرحه، والمسار بجانب نقاط RouteLine.
 * 2. «المواعيد» — DateQuickChips («اليوم» و«غداً» وباقي الأيام تاريخاً
 *    رقماً — القرار 36) ثم TimePicker، وفترات الوصول رقائقها.
 * 3. «الحمولة والمبلغ والملاحظات» — الحمولة، والمبلغ عند التسليم
 *    (توصيل لعميل وحده)، والملاحظات.
 *
 * - **رأس الخطوة (P9.1):** «الخطوة {N} من 3» وشريط تقدم رفيع تحته،
 *   **وPageHeader لاسم الخطوة وحده (القرار 28 — يصير h2 حين تجاريه
 *   المكتبة؛ DIAGNOSIS-PHONE للوكيل الأول).**
 * - **ActionBar (P6.2):** «التالي» ثم «أرسل الطلب» — والسعر المتوقع
 *   في بداية الشريط يتحدث مع كل تغيير. آخر خطوة تفتح O-07 (راجع
 *   الطلب) ورقةً، وإرسالها يفتح O-10 للحجز الجديد.
 * - **المسودة:** كل تغيير يحدّثها في المخفّض، والرجوع بتغييرات ورقة
 *   تأكيد («اخرج» — المسودة تبقى)، وتُمسح عند الإرسال.
 * - **O-07:** ورقة 92% — سطر السائق وشارة النوع والمسار مع المستلم
 *   والمواعيد والحمولة سطرًا والمبلغ عند التسليم والملاحظات وكتلة
 *   السعر داخل Well، وزر «أرسل الطلب». وضع التعديل: الفروق عليها
 *   «تغيّر».
 * - **O-13:** ورقة الاختيار بين السائق نفسه ولسائق آخر.
 */
import { ActionBar, AmountField, BackIcon, Checkbox, ConfirmSheet, ContextBar, DateQuickChips, FilterChips, IconButton, InlineBanner, KeyValueList, Money, ObjectRow, PageHeader, QuantityStepper, Radio, SegmentedControl, SelectedIcon, Sheet, StatusBadge, Surface, TextArea, TextField, TimePicker, Well,  } from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { bookingNumber, driverNumber, moneyD } from '../../data/bookings';
import { dinarText, moneyText } from '../parts';
import type { Booking } from '../../data/bookings';
import { liveDriver, ScheduleBlock, loadSentence, RouteLineOf } from '../../delivery/parts';
import { draftSameAgain } from '../../delivery/drafts';
import { SimActionBar } from '../../shell/SimActionBar';
import type { BookingDraft } from '../../delivery/types';
import { GOVERNORATES, LOAD_CATEGORIES } from '../../delivery/types';
import { ResponsibilityNote } from '../common/CommonScreens';

/* ── تحويلات الوقت والتاريخ ─────────────────────────────────────────── */

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(':').map((x) => Number.parseInt(x, 10));
  return h * 60 + m;
};
const toHHMM = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const toDDMM = (iso: string): string => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};
const fromDDMM = (ddmm: string): string => {
  const [d, m, y] = ddmm.split('/');
  return `${y}-${m}-${d}`;
};

/* ── O-05: الشاشة بثلاث خطوات ───────────────────────────────────────── */

/** أسماء الخطوات (PageHeader لكل خطوة — القرار 28). */
const FORM_STEPS: readonly string[] = ['نوع الطلب والمسار', 'المواعيد', 'الحمولة والمبلغ والملاحظات'];

export function BookingFormScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const draft = state.delivery.draft;
  const editing = state.bookings.find((b) => b.id === state.delivery.editOf) ?? null;
  const [step, setStep] = useState(1);
  const [review, setReview] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmExit, setConfirmExit] = useState(false);
  // O-06: المعلومات الناقصة (موقع المشروع) — تُطلب قبل أول إرسال.
  const [missingInfo, setMissingInfo] = useState(false);

  // رأس الخطوة (P9.1): «الخطوة {N} من 3» وشريط تقدم رفيع تحته.
  const stepHead = (
    <div className="sim-steps" data-form-step="current">
      <p className="sim-steps__count">{`الخطوة ${step} من 3`}</p>
      <div
        className="sim-steps__track"
        role="progressbar"
        aria-label="تقدم النموذج"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={3}
      >
        <div className="sim-steps__fill" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
    </div>
  );

  if (!draft) {
    // بلا مسودة (دخول مباشر بلا بادئ): رجوع صادق — لا نموذج فارغ.
    return (
      <div className="sim-screen" data-sim-screen-body="bookingForm">
        <ContextBar
          label="احجز توصيلاً"
          leading={
            <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
              <BackIcon size={20} />
            </IconButton>
          }
        />
        <div className="sim-screen__body">
          <p className="sim-delivery-empty__line">لا يوجد طلب توصيل قيد الإعداد.</p>
        </div>
      </div>
    );
  }
  const driver = liveDriver(state.bookingDrivers, draft.driverId);
  const driverName = driver?.name ?? driverNumber(draft.driverId);

  const patch = (p: Partial<BookingDraft>) => dispatch({ type: 'delivery/draftPatch', patch: p });

  // أقسام الرقائق.
  const kinds: readonly SegmentOption[] = [
    { value: 'toCustomer', label: 'توصيل لزبون' },
    { value: 'pickup', label: 'إحضار أغراض' },
    ...(driver?.routes.length || true ? [{ value: 'fullDay' as const, label: 'يوم كامل' }] : []),
  ];
  const kindCaption: Record<string, string> = {
    toCustomer: 'من مشروعك إلى زبون.',
    pickup: 'من مكان آخر إلى مشروعك.',
    fullDay: `${driverName} لمشروعك وحده من وقت إلى وقت، بسعر ثابت.`,
  };

  // فترات الوصول (القسم 3) — الرقائق التي مضى وقتها معطلة (اليوم فقط).
  const arrivalChips = [
    { value: 'morning', label: 'الصباح (9:00 ص – 12:00 م)' },
    { value: 'noon', label: 'الظهر (12:00 – 3:00 م)' },
    { value: 'afternoon', label: 'العصر (3:00 – 6:00 م)' },
    { value: 'evening', label: 'المساء (6:00 – 8:00 م)' },
    { value: 'anyTime', label: 'أي وقت في اليوم' },
    { value: 'specific', label: 'وقت محدد' },
  ];
  const arrivalValue =
    draft.arrival == null
      ? []
      : draft.arrival.kind === 'slot'
        ? [draft.arrival.slot]
        : [draft.arrival.kind];

  // رقائق التاريخ (القرار 36): «اليوم» و«غداً» بكلمتيهما، وباقي الأيام
  // تاريخاً رقماً — لا «تاريخ آخر» بعد اليوم.
  const dateChips = [
    { label: 'اليوم', value: '27/11/2026' },
    { label: 'غداً', value: '28/11/2026' },
    { label: '29/11', value: '29/11/2026' },
  ];

  // السعر المتوقع: من أسعار خطوط السائق للطريق (بأي اتجاه)، وإلا
  // «يحدد السائق السعر».
  const expected = (() => {
    if (!driver || draft.kind === 'fullDay') return null;
    if (!draft.to) return null;
    const route = driver.routes.find(
      (r) =>
        (r.fromGovernorate === draft.from.governorate && r.toGovernorates.includes(draft.to!.governorate)) ||
        (r.fromGovernorate === draft.to!.governorate && r.toGovernorates.includes(draft.from.governorate)),
    );
    return route?.price ?? null;
  })();

  // التحقق خطوة خطوة (عند الضغط — الزر لا يُعطَّل قبل الضغط).
  const stepErrors = (n: number): string[] => {
    const errs: string[] = [];
    if (n === 1 && draft.kind !== 'fullDay') {
      if (!draft.to?.governorate) errs.push('to.governorate');
      if (!draft.to?.area || draft.to.area.trim().length < 2) errs.push('to.area');
      if (!draft.to?.address || draft.to.address.trim().length < 5) errs.push('to.address');
      if (draft.kind === 'toCustomer') {
        if (!draft.to?.recipientName || draft.to.recipientName.trim().length < 2) errs.push('to.recipientName');
        if (!/^07[789]\d{7}$/.test(draft.to?.recipientPhone ?? '')) errs.push('to.recipientPhone');
      } else {
        if (!draft.from.contactName || draft.from.contactName.trim().length < 2) errs.push('from.contactName');
        if (!/^07[789]\d{7}$/.test(draft.from.contactPhone)) errs.push('from.contactPhone');
      }
    }
    if (n === 2) {
      if (!draft.readyTime) errs.push('readyTime');
      if (!draft.arrival) errs.push('arrival');
    }
    if (n === 3 && draft.cod?.enabled) {
      const v = Number.parseFloat(draft.cod.amount);
      if (!Number.isFinite(v) || v <= 0) errs.push('cod.amount');
    }
    return errs;
  };

  const onStepAction = () => {
    const errs = stepErrors(step);
    setErrors(errs);
    if (errs.length) {
      // تنزل الشاشة إلى قسم الخطوة المعني (الزر لا يُعطَّل قبل الضغط).
      const el = document.querySelector('[data-form-step="current"]');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      setErrors([]);
      document.querySelector('[data-sim-screen-body="bookingForm"] .sim-screen__body')?.scrollTo({ top: 0 });
    } else if (draft.from.isProjectLocation && !draft.from.governorate) {
      // سلوك «أرسل الطلب» (3.3): نقصت معلومات المشروع → O-06 أولاً.
      setMissingInfo(true);
    } else {
      setReview(true);
    }
  };

  // عيب جولة التصليح 6 (مواصفة 3.3 §«ActionBar في النموذج»): بداية
  // الشريط تحمل السعر — يتحدث كلما تغيرت المحافظات أو نوع الطلب. يوم
  // كامل: لا يعلن السائق سعر يوم في بيانات المحاكاة (D-02.7 ليس فيها)
  // فلا يُبتدع سعر — «يحدد السائق السعر» الصادقة.
  const priceCaption = (() => {
    if (draft.kind === 'fullDay') return 'يحدد السائق السعر';
    if (!draft.to?.governorate) return 'اختر المحافظتين لترى السعر';
    return expected != null ? `السعر المتوقع ${dinarText(moneyD(expected))}` : 'يحدد السائق السعر';
  })();

  return (
    <div className="sim-screen" data-sim-screen-body="bookingForm">
      {/* الشريط الفرعي: رجوع واحد (خروجه بتأكيد حين ثمّة تغييرات — المسودة
          تبقى كما هي في المخفّض). */}
      <ContextBar
        /* 12-sheet-or-page (أمر الجولة 3): «راجع الطلب» صفحة لها رجوع —
           السهم في المراجعة يعود إلى الخطوات، وفي الخطوط يسأل قبل
           الخروج كما كان. */
        label={review ? 'راجع الطلب' : 'احجز توصيلاً'}
        leading={
          <IconButton label="رجوع" onPress={() => (review ? setReview(false) : setConfirmExit(true))}>
            <BackIcon size={20} />
          </IconButton>
        }
      />
      {review ? (
        <ReviewPage draft={draft} editing={editing} expected={expected} />
      ) : (
      <>
      <div className="sim-screen__body">
        {stepHead}
        {/* PageHeader لاسم الخطوة وحده (القرار 28) — لا اسم الشاشة معه
            ولا تكرار (ل7). */}
        <PageHeader label={FORM_STEPS[step - 1]!} />

        {/* سطر السائق (غير قابل للتعديل) — L4/P1 (الفحص 6): داخل سطح. */}
        <Surface>
          <ObjectRow
            label={driverName}
            caption={
              driver && !('isNew' in driver.rating)
                ? `${driver.rating.value.toFixed(1)} (${driver.rating.count} تقييماً)`
                : 'سائق جديد'
            }
          />
        </Surface>

        {/* شريط السياق — واحد فقط إن وُجد: تعديل، أو من طلب مانج (O-14)،
            أو من حجز قائم («أرسل لسائق آخر» و«احجز الطلب نفسه»). */}
        {editing ? (
          <InlineBanner tone="info" label={`لم يرد ${driverName} بعد. سيصله إشعار بالتعديل.`} />
        ) : draft.source?.kind === 'order' ? (
          <InlineBanner tone="info" label={`من الطلب ${draft.source.orderId}. معلومات الزبون معبّأة.`} />
        ) : draft.source?.kind === 'booking' ? (
          <InlineBanner
            tone="info"
            label={
              draft.readyDate
                ? `معبّأ من الحجز ${bookingNumber(draft.source.bookingId)} بسائق جديد — يُلغى القديم عند إرسال الجديد.`
                : `معبّأ من الحجز ${bookingNumber(draft.source.bookingId)}. اختر التواريخ.`
            }
          />
        ) : null}

        {/* ── الخطوة 1: نوع الطلب والمسار ── */}
        {step === 1 ? (
          <>
            <div className="sim-form-section" data-form-error="kind">
              <p className="sim-form-section__title">نوع الطلب</p>
              <SegmentedControl
                leading={kinds}
                value={draft.kind}
                onChange={(v) => {
                  if (editing) return;
                  // الحقول المشتركة تبقى (الحمولة والملاحظات)، والعناوين تتبدل.
                  patch({ kind: v as BookingDraft['kind'] });
                }}
                label="نوع الطلب"
              />
              <p className="sim-form-section__caption">{kindCaption[draft.kind]}</p>
            </div>
            <div className="sim-form-section" data-form-error="route">
              <p className="sim-form-section__title">المسار</p>
              <RouteLineOf b={draftToBooking(draft)} variant="full" />
              {draft.from.isProjectLocation && draft.kind !== 'pickup' ? (
                // R4-13: سطر المسار الكامل فوقه يعرض المحافظة والمنطقة
                //  والعنوان — فلا يكررها الشرح تحته (كان «موقع مشروعك: …»
                //  بنفس القيم حرفياً). يبقى شطر النقص وحده فهو معلومة
                //  لا يحمّلها السطر.
                draft.from.governorate ? null : (
                  // O-06: الموقع ناقص — يُطلب قبل الإرسال لا هنا.
                  <p className="sim-form-section__caption">
                    موقع مشروعك غير محفوظ بعد — سنطلبه منك قبل إرسال الطلب.
                  </p>
                )
              ) : (
                <>
                  <TextField
                    label="محافظة الجلب"
                    value={draft.from.governorate}
                    onChange={(v) => patch({ from: { ...draft.from, governorate: v } })}
                    state={errors.includes('from.governorate') ? 'error' : undefined}
                    caption={errors.includes('from.governorate') ? 'اختر المحافظة.' : undefined}
                  />
                  <TextField
                    label="المنطقة"
                    value={draft.from.area}
                    onChange={(v) => patch({ from: { ...draft.from, area: v } })}
                    state={errors.includes('from.area') ? 'error' : undefined}
                    caption={errors.includes('from.area') ? 'اكتب المنطقة.' : undefined}
                  />
                  <TextArea
                    label="وصف العنوان"
                    value={draft.from.address}
                    onChange={(v) => patch({ from: { ...draft.from, address: v } })}
                    state={errors.includes('from.address') ? 'error' : undefined}
                    caption={errors.includes('from.address') ? 'اكتب وصفًا يوصل السائق.' : 'الشارع، وعلامة قريبة، والطابق.'}
                  />
                  <TextField
                    label="اسأل عن"
                    value={draft.from.contactName}
                    onChange={(v) => patch({ from: { ...draft.from, contactName: v } })}
                    state={errors.includes('from.contactName') ? 'error' : undefined}
                    caption={errors.includes('from.contactName') ? 'اكتب الاسم.' : undefined}
                  />
                  <TextField
                    label="هاتف «اسأل عن»"
                    value={draft.from.contactPhone}
                    onChange={(v) => patch({ from: { ...draft.from, contactPhone: v } })}
                    state={errors.includes('from.contactPhone') ? 'error' : undefined}
                    caption={errors.includes('from.contactPhone') ? 'اكتب رقمًا أردنيًا صحيحًا، مثل 0791234567.' : undefined}
                  />
                </>
              )}
              {draft.kind !== 'fullDay' && draft.to ? (
                <>
                  <TextField
                    label="المحافظة (التسليم)"
                    value={draft.to.governorate}
                    onChange={(v) => patch({ to: { ...draft.to!, governorate: v } })}
                    state={errors.includes('to.governorate') ? 'error' : undefined}
                    caption={errors.includes('to.governorate') ? 'اختر المحافظة.' : undefined}
                  />
                  <TextField
                    label="المنطقة"
                    value={draft.to.area}
                    onChange={(v) => patch({ to: { ...draft.to!, area: v } })}
                    state={errors.includes('to.area') ? 'error' : undefined}
                    caption={errors.includes('to.area') ? 'اكتب المنطقة.' : undefined}
                  />
                  <TextArea
                    label="وصف العنوان"
                    value={draft.to.address}
                    onChange={(v) => patch({ to: { ...draft.to!, address: v } })}
                    state={errors.includes('to.address') ? 'error' : undefined}
                    caption={errors.includes('to.address') ? 'اكتب وصفًا يوصل السائق.' : 'الشارع، وعلامة قريبة، والطابق.'}
                  />
                  {draft.kind === 'toCustomer' ? (
                    <>
                      <TextField
                        label="اسم المستلم"
                        value={draft.to.recipientName}
                        onChange={(v) => patch({ to: { ...draft.to!, recipientName: v } })}
                        state={errors.includes('to.recipientName') ? 'error' : undefined}
                        caption={errors.includes('to.recipientName') ? 'اكتب الاسم.' : undefined}
                      />
                      <TextField
                        label="هاتف المستلم"
                        value={draft.to.recipientPhone}
                        onChange={(v) => patch({ to: { ...draft.to!, recipientPhone: v } })}
                        state={errors.includes('to.recipientPhone') ? 'error' : undefined}
                        caption={errors.includes('to.recipientPhone') ? 'اكتب رقمًا أردنيًا صحيحًا، مثل 0791234567.' : undefined}
                      />
                    </>
                  ) : null}
                </>
              ) : null}
            </div>
          </>
        ) : null}

        {/* ── الخطوة 2: المواعيد ── */}
        {step === 2 ? (
          <div className="sim-form-section" data-form-error="dates">
            {/* ج1: اسم الخطوة نفسه في PageHeader — لا يكرره عنوان القسم. */}
            <DateQuickChips
              label="جاهز للاستلام من"
              value={toDDMM(draft.readyDate)}
              items={dateChips}
              onChange={(v) => patch({ readyDate: fromDDMM(v), deliveryDate: fromDDMM(v) })}
            />
            <TimePicker
              label="وقت الجاهزية"
              value={draft.readyTime ? toMinutes(draft.readyTime) : undefined}
              onChange={(v) => patch({ readyTime: v === undefined ? '' : toHHMM(v) })}
              state={errors.includes('readyTime') ? 'error' : undefined}
            />
            <DateQuickChips
              label="تاريخ التوصيل"
              value={toDDMM(draft.deliveryDate)}
              items={dateChips}
              onChange={(v) => patch({ deliveryDate: fromDDMM(v) })}
            />
            {draft.kind === 'fullDay' ? (
              <p className="sim-form-section__caption">
                السعر ثابت ولو انتهى مبكرًا، و{driverName} لمشروعك وحده في هذا الوقت.
              </p>
            ) : (
              <>
                <p className="sim-form-section__caption">وقت الوصول</p>
                <FilterChips
                  leading={arrivalChips}
                  value={arrivalValue}
                  onChange={(v) => {
                    if (!v.length) {
                      patch({ arrival: null });
                      return;
                    }
                    const picked = v[v.length - 1]!;
                    if (picked === 'anyTime') patch({ arrival: { kind: 'anyTime' } });
                    else if (picked === 'specific') patch({ arrival: { kind: 'specific', start: '10:00', end: '12:00' } });
                    else patch({ arrival: { kind: 'slot', slot: picked as 'morning' | 'noon' | 'afternoon' | 'evening' } });
                  }}
                  label="وقت الوصول"
                />
                {errors.includes('arrival') ? (
                  <p className="sim-form-section__error">اختر وقت الوصول.</p>
                ) : null}
                {draft.arrival?.kind === 'anyTime' ? (
                  <p className="sim-form-section__caption">حتى 8:00 م</p>
                ) : null}
                {draft.arrival?.kind === 'specific' ? (
                  <div className="sim-form-section__pair">
                    <TimePicker
                      label="من"
                      value={toMinutes(draft.arrival.start)}
                      onChange={(v) =>
                        patch({ arrival: { kind: 'specific', start: v === undefined ? '10:00' : toHHMM(v), end: draft.arrival && draft.arrival.kind === 'specific' ? draft.arrival.end : '12:00' } })
                      }
                    />
                    <TimePicker
                      label="إلى"
                      value={toMinutes(draft.arrival.kind === 'specific' ? draft.arrival.end : '12:00')}
                      onChange={(v) =>
                        patch({ arrival: { kind: 'specific', start: draft.arrival && draft.arrival.kind === 'specific' ? draft.arrival.start : '10:00', end: v === undefined ? '12:00' : toHHMM(v) } })
                      }
                    />
                  </div>
                ) : null}
              </>
            )}
          </div>
        ) : null}

        {/* ── الخطوة 3: الحمولة والمبلغ والملاحظات ── */}
        {step === 3 ? (
          <>
            {/* الحمولة (لا تظهر في اليوم الكامل). */}
            {draft.kind !== 'fullDay' && draft.load ? (
              <div className="sim-form-section">
                <p className="sim-form-section__title">الحمولة</p>
                <FilterChips
                  leading={LOAD_CATEGORIES.map((c) => ({ value: c, label: c }))}
                  value={[draft.load.category]}
                  onChange={(v) => patch({ load: { ...draft.load!, category: v[v.length - 1] ?? 'أقمشة' } })}
                  label="الفئة"
                />
                <TextField
                  label="الوزن التقريبي"
                  value={draft.load.weight}
                  onChange={(v) => patch({ load: { ...draft.load!, weight: v } })}
                  placeholder="مثلاً نحو 10 كغ"
                />
                <QuantityStepper
                  label="عدد القطع"
                  value={draft.load.pieces}
                  min={1}
                  onChange={(v) => patch({ load: { ...draft.load!, pieces: v } })}
                />
                <TextArea
                  label="الوصف"
                  value={draft.load.description}
                  onChange={(v) => patch({ load: { ...draft.load!, description: v } })}
                />
              </div>
            ) : null}

            {/* المبلغ عند التسليم (توصيل لعميل وحده). */}
            {draft.kind === 'toCustomer' ? (
              <div className="sim-form-section" data-form-error="cod">
                <p className="sim-form-section__title">المبلغ عند التسليم</p>
                <Checkbox
                  label="يستلم السائق مبلغًا من الزبون"
                  selected={Boolean(draft.cod?.enabled)}
                  onChange={(sel) =>
                    patch({ cod: sel ? { enabled: true, amount: '', feePayer: 'ownerPays' } : null })
                  }
                />
                {draft.cod?.enabled ? (
                  <>
                    <AmountField
                      label="المبلغ"
                      value={draft.cod.amount}
                      onChange={(v) => patch({ cod: { ...draft.cod!, amount: v } })}
                      state={errors.includes('cod.amount') ? 'error' : undefined}
                      caption={errors.includes('cod.amount') ? 'أدخل المبلغ.' : undefined}
                    />
                    <Radio
                      label="الأجرة"
                      items={[
                        { value: 'ownerPays', label: 'أدفعها أنا للسائق' },
                        { value: 'driverDeducts', label: 'يخصمها السائق من المبلغ' },
                      ]}
                      value={draft.cod.feePayer}
                      onChange={(v) => patch({ cod: { ...draft.cod!, feePayer: v as 'ownerPays' | 'driverDeducts' } })}
                    />
                    <p className="sim-form-section__caption">
                      {draft.cod.feePayer === 'driverDeducts'
                        ? expected != null
                          ? `بعد التسليم، يكون لدى السائق لك ${moneyD(Math.max((Number.parseFloat(draft.cod.amount) || 0) * 1000 - expected, 0))} د.`
                          : 'بعد التسليم، يكون لدى السائق لك المبلغ مطروحًا منه الأجرة.'
                        : `بعد التسليم، يكون لدى السائق لك ${draft.cod.amount || '…'} د، وتدفع له الأجرة.`}
                    </p>
                    <p className="sim-form-section__caption">
                      لا يسلّم السائق الغرض إن لم يدفع الزبون المبلغ كاملًا، إلا إن سمحت له بالهاتف.
                    </p>
                  </>
                ) : null}
              </div>
            ) : null}

            {/* الملاحظات. */}
            <div className="sim-form-section">
              <p className="sim-form-section__title">ملاحظات</p>
              <TextArea
                label="ملاحظات"
                value={draft.notes}
                onChange={(v) => patch({ notes: v })}
                placeholder="ما يجب أن يعرفه السائق."
              />
            </div>
          </>
        ) : null}
      </div>
      {/* شريط الفعل (P6.2 — الشاشة بلا TabBar): «التالي» ثم «أرسل الطلب»،
          والسعر في بدايته. SimActionBar يحجز الجسم مساحة الشريط. */}
      <SimActionBar>
        <ActionBar
          label={step < 3 ? 'التالي' : editing ? 'راجع التعديل' : 'أرسل الطلب'}
          caption={priceCaption}
          onPress={onStepAction}
        />
      </SimActionBar>
      </>
      )}
      {missingInfo ? (
        <MissingInfoSheet
          onDismiss={() => setMissingInfo(false)}
          onSaved={() => {
            setMissingInfo(false);
            setReview(true);
          }}
        />
      ) : null}
      {confirmExit ? (
        <ConfirmSheet
          label="هل تريد الخروج؟"
          caption={`حُفظ الطلب مسودة، وتجده حين تعود إلى ${driverName}.`}
          value="اخرج"
          onPress={() => {
            setConfirmExit(false);
            dispatch({ type: 'ui/back' });
          }}
          onDismiss={() => setConfirmExit(false)}
        />
      ) : null}
    </div>
  );
}

/** مسودة → حجز للعرض فقط (RouteLine وكتلة المواعيد). */
function draftToBooking(d: BookingDraft): Booking {
  return {
    id: 'draft',
    project: 'yasmine',
    driverId: d.driverId,
    kind: d.kind,
    from: { governorate: d.from.governorate, area: d.from.area, address: d.from.address },
    to: d.to ? { governorate: d.to.governorate, area: d.to.area, address: d.to.address } : null,
    readyFrom: `${d.readyDate}T${d.readyTime || '00:00'}`,
    deliveryDate: `${d.deliveryDate}T00:00`,
    arrival: d.arrival ?? { kind: 'anyTime' },
    pickup: null,
    expectedPrice: null,
    offeredPrice: null,
    cod: null,
    load: d.load,
    notes: d.notes,
    state: 'awaitingDriver',
    events: { requestedAt: '2026-11-27T11:00' },
  };
}

/* ── O-06: المعلومات الناقصة ────────────────────────────────────────── */

/** O-06 (3.3): «نحتاج بعض المعلومات» — الناقص فقط من معلومات المشروع.
 *  بيانات اليوم: موقع «حلويات بيت الريف» (مشروع جديد بلا موقع محفوظ)؛
 *  يحفظه مرة واحدة فلا يُسأل ثانية، ويكمل وحده إلى O-07. */
function MissingInfoSheet({ onSaved, onDismiss }: { onSaved: () => void; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [gov, setGov] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [picking, setPicking] = useState(false);
  const [bad, setBad] = useState(false);
  /* 12-sheet-or-page (أمر الجولة 3): شاشة كتابة — ✕ يسأل أولاً فوق
     كتابة غير محفوظة (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = gov !== '' || area !== '' || address !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  // اختيار المحافظة: ورقة صغيرة بنمط O-02 (اختيار من 12).
  if (picking) {
    return (
      <Sheet label="المحافظة" variant="choice" onDismiss={() => setPicking(false)}>
        <div className="sim-sheet__body">
          <div className="sim-rows">
            {GOVERNORATES.map((g) => (
              <ObjectRow
                key={g}
                label={g}
                trailing={gov === g ? <SelectedIcon size={20} /> : undefined}
                onPress={() => {
                  setGov(g);
                  setPicking(false);
                }}
              />
            ))}
          </div>
        </div>
      </Sheet>
    );
  }

  const save = () => {
    if (!gov || area.trim().length < 2 || address.trim().length < 5) {
      setBad(true);
      return;
    }
    const location = { governorate: gov, area: area.trim(), address: address.trim() };
    // تُحفظ مرة واحدة في المشروع (لا يُسأل ثانية) وتُعبّأ المسودة بها.
    dispatch({ type: 'delivery/projectLocation', project: state.project, location });
    dispatch({
      type: 'delivery/draftPatch',
      patch: { from: { ...location, contactName: '', contactPhone: '', isProjectLocation: true } },
    });
    onSaved();
  };

  return (
    <Sheet label="نحتاج بعض المعلومات" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <p className="sim-driverpick-caption">نحتاجها مرة واحدة، وتصل إلى السائق مع الطلب.</p>
        <div className="sim-form-section">
          <div className="sim-rows">
            <ObjectRow
              label="المحافظة"
              value={gov || 'اختر'}
              onPress={() => setPicking(true)}
            />
          </div>
          <TextField
            label="المنطقة"
            value={area}
            onChange={setArea}
            state={bad && area.trim().length < 2 ? 'error' : undefined}
            caption={bad && area.trim().length < 2 ? 'اكتب المنطقة.' : undefined}
          />
          <TextArea
            label="وصف العنوان"
            value={address}
            onChange={setAddress}
            state={bad && address.trim().length < 5 ? 'error' : undefined}
            caption={bad && address.trim().length < 5 ? 'اكتب وصفًا يوصل السائق.' : 'الشارع، وعلامة قريبة، والطابق.'}
          />
        </div>
      </div>
      <ActionBar label="احفظ وتابع" onPress={save} />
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

/* ── O-07 ───────────────────────────────────────────────────────────── */

/* 12-sheet-or-page (أمر الجولة 3): «راجع الطلب» صفحة لها رجوع — ترسم
   مكان الخطوات داخل الشاشة نفسها (سهم الرجوع في شريطها يعود إلى
   الخطوات)، لا ورقة فوقها. */
function ReviewPage({
  draft,
  editing,
  expected,
}: {
  draft: BookingDraft;
  editing: Booking | null;
  expected: number | null;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, draft.driverId);
  const driverName = driver?.name ?? driverNumber(draft.driverId);
  const b = draftToBooking(draft);
  const kindLabel = draft.kind === 'toCustomer' ? 'توصيل لزبون' : draft.kind === 'pickup' ? 'إحضار أغراض' : 'يوم كامل';

  const send = () => {
    if (editing) {
      // وضع التعديل و«أرسل لسائق آخر» معاً: الطلب الجديد يحل محل القديم
      // (يُلغى القديم وحده) — وسببه الصادق لكل حال.
      dispatch({
        type: 'booking/cancel',
        bookingId: editing.id,
        by: 'owner',
        reason:
          draft.source?.kind === 'booking' && draft.source.bookingId === editing.id
            ? 'أُرسل لسائق آخر'
            : 'عُدّل الطلب',
      });
    }
    dispatch({ type: 'booking/create', draft });
    // الإرسال الناجح يفتح O-10 للحجز الجديد — من تبويب التوصيل: سلسلة
    // الرجوع أحادية المستوى (M5)، وعمقان متتاليان يصفّرانها، فالفتح من
    // التبويب يجعل «رجوع» O-10 يعود إلى حجوزاتي حيث الحجز الجديد ظاهر.
    dispatch({ type: 'ui/navigate', screen: 'delivery', kind: 'tab' });
    dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
  };

  return (
    <>
    {/* ل7: عنوان الصفحة في الشريط وحده («راجع الطلب») — لا PageHeader
        يكرره تحت الشريط. */}
    <div className="sim-screen__body">
        {/* S-مراجع (خطة 1.4 — G-02): نص مسؤولية Micro عند أول «راجع
            الطلب» (مواصفة G-02) — يُقرأ مرة في الجلسة ثم يختفي. */}
        {!state.ui.responsibilitySeen ? (
          <ResponsibilityNote onAgree={() => dispatch({ type: 'ui/responsibilitySeen' })} />
        ) : null}
        {/* L4/P1 (الفحص 6): الصف داخل سطح — حتى داخل ورقة المراجعة. */}
        <Surface>
          <ObjectRow
            label={driverName}
            caption={driver && !('isNew' in driver.rating) ? `${driver.rating.value.toFixed(1)}` : 'سائق جديد'}
          />
        </Surface>
        <StatusBadge tone="neutral" label={kindLabel} />
        <RouteLineOf b={b} variant="full" />
        <ScheduleBlock b={b} />
        {draft.load ? <p className="sim-form-section__caption">{loadSentence(b)}</p> : null}
        {draft.cod?.enabled ? (
          <p className="sim-form-section__caption">
            يستلم السائق {draft.cod.amount} د، و{draft.cod.feePayer === 'ownerPays' ? 'تدفع أنت الأجرة' : 'يخصم أجرته منها'}.
          </p>
        ) : null}
        {draft.notes ? <p className="sim-form-section__caption">{draft.notes}</p> : null}
        <Well>
          {expected != null ? (
            <KeyValueList
              items={[
                { label: 'السعر المتوقع', value: <Money value={moneyText(expected)} /> },
                { label: '', value: `يُثبَّت عند الإرسال. إن غيّره ${driverName}، يعود إليك للموافقة.` },
              ]}
            />
          ) : (
            <KeyValueList
              items={[
                { label: 'السعر', value: `يحدد ${driverName} السعر، ويعود إليك للموافقة قبل تأكيد الحجز.` },
              ]}
            />
          )}
        </Well>
        <p className="sim-form-section__caption">
          أُرسل الطلب باسم {draft.kind === 'toCustomer' ? 'مشروعك' : 'مشروعك'} إلى {driverName}.
        </p>
    </div>
    <ActionBar label="أرسل الطلب" onPress={send} />
    </>
  );
}

/* ── O-13: للسائق نفسه أم لسائق آخر؟ ─────────────────────────────────── */

export function SameDriverSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  if (!b) return null;
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const driverName = driver?.name ?? driverNumber(b.driverId);
  const unavailable = !driver || driver.status !== 'receiving';

  return (
    <Sheet label="احجز الطلب نفسه" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-rows">
          <ObjectRow
            label={`للسائق نفسه: ${driverName}`}
            caption={unavailable ? `${driverName} غير متاح الآن.` : undefined}
            disabled={unavailable}
            onPress={() => {
              // معبأ من الحجز نفسه إلا التواريخ (O-13) — مسودة مشتركة.
              // النموذج شاشة الآن (L1.1): الورقة تُغلق ثم تُفتح الوجهة.
              dispatch({ type: 'delivery/editOf', bookingId: null });
              dispatch({ type: 'delivery/draft', draft: draftSameAgain(b) });
              dispatch({ type: 'ui/openSheet', id: null });
              dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'bookingDetail' });
            }}
          />
          <ObjectRow
            label="لسائق آخر"
            caption="تختار من الدليل."
            onPress={() => {
              // الحجز القديم في حالة نهائية — لا يُلغى عند إرسال الجديد.
              // وضع الاختيار: الفلاتر تبدأ من طريق الطلب (ب2).
              dispatch({ type: 'delivery/editOf', bookingId: null });
              dispatch({ type: 'delivery/selection', selection: { kind: 'booking', id: b.id } });
              dispatch({
                type: 'delivery/filters',
                patch: { from: b.from.governorate, to: b.to?.governorate ?? '' },
              });
              dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' });
              onDismiss();
            }}
          />
        </div>
      </div>
    </Sheet>
  );
}
