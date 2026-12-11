/**
 * BookingFormSheet — O-05 نموذج الحجز + O-07 راجع الطلب + O-13 للسائق
 * نفسه أم لسائق آخر (المجموعة 4، مواصفة 3.3 الجزء 8):
 *
 * - **O-05:** ورقة full بأقسامها الستة (نوع الطلب، المسار بجانب نقاط
 *   RouteLine، المواعيد DateQuickChips/TimePicker وفترات الوصول الرقائق،
 *   الحمولة، المبلغ عند التسليم لتوصيل لعميل وحده، الملاحظات)، وسطر
 *   السائق أعلاها، وشريط السياق إن كان تعديلًا، والسعر المتوقع في
 *   ActionBar («يحدد السائق السعر» حين لا خط بأسعار)، و«راجع الطلب»
 *   يتحقق فتنزل الشاشة إلى أول حقل خاطئ (الزر لا يُعطَّل قبل الضغط).
 * - **المسودة:** كل تغيير يحدّثها في المخفّض، والخروج بتغييرات ورقة
 *   تأكيد، وتُمسح عند الإرسال.
 * - **O-07:** ورقة 92% — سطر السائق وشارة النوع والمسار مع المستلم
 *   والمواعيد والحمولة سطرًا والمبلغ عند التسليم والملاحظات وكتلة
 *   السعر داخل Well، وزر «أرسل الطلب» (الحجز الجديد يفتح O-10). وضع
 *   التعديل: الفروق عليها «تغيّر».
 * - **O-13:** ورقة الاختيار بين السائق نفسه ولسائق آخر.
 */
import {
  ActionBar,
  AmountField,
  Checkbox,
  ConfirmSheet,
  DateQuickChips,
  EntityMark,
  FilterChips,
  InlineBanner,
  KeyValueList,
  Money,
  ObjectRow,
  QuantityStepper,
  Radio,
  SegmentedControl,
  Sheet,
  StatusBadge,
  TextArea,
  TextField,
  TimePicker,
  Well,
} from '@micro/ds';
import type { SegmentOption } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { driverNumber, moneyD } from '../../data/bookings';
import { moneyText } from '../parts';
import type { Booking } from '../../data/bookings';
import { liveDriver, driverPhoto, ScheduleBlock, loadSentence, RouteLineOf } from '../../delivery/parts';
import type { BookingDraft } from '../../delivery/types';
import { LOAD_CATEGORIES } from '../../delivery/types';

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

/* ── O-05 ───────────────────────────────────────────────────────────── */

export function BookingFormSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const draft = state.delivery.draft;
  const editing = state.bookings.find((b) => b.id === state.delivery.editOf) ?? null;
  const [review, setReview] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmExit, setConfirmExit] = useState(false);

  if (!draft) return null;
  const driver = liveDriver(state.bookingDrivers, draft.driverId);
  const driverName = driver?.name ?? driverNumber(draft.driverId);

  const patch = (p: Partial<BookingDraft>) => dispatch({ type: 'delivery/draftPatch', patch: p });

  // أقسام الرقائق.
  const kinds: readonly SegmentOption[] = [
    { value: 'toCustomer', label: 'توصيل لعميل' },
    { value: 'pickup', label: 'إحضار أغراض' },
    ...(driver?.routes.length || true ? [{ value: 'fullDay' as const, label: 'يوم كامل' }] : []),
  ];
  const kindCaption: Record<string, string> = {
    toCustomer: 'من مشروعك إلى عميل.',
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

  // التحقق (عند الضغط — الزر لا يُعطَّل قبل الضغط).
  const validate = (): string[] => {
    const errs: string[] = [];
    if (draft.kind !== 'fullDay') {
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
      if (!draft.arrival) errs.push('arrival');
    } else {
      if (!draft.arrival) errs.push('arrival');
    }
    if (!draft.readyTime) errs.push('readyTime');
    if (draft.cod?.enabled) {
      const v = Number.parseFloat(draft.cod.amount);
      if (!Number.isFinite(v) || v <= 0) errs.push('cod.amount');
    }
    return errs;
  };

  const onReview = () => {
    const errs = validate();
    setErrors(errs);
    if (errs.length) {
      // تنزل الشاشة إلى أول حقل خاطئ (الزر لا يُعطَّل قبل الضغط).
      const el = document.querySelector(`[data-form-error="${errs[0]}"]`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setReview(true);
  };

  const exit = () => {
    setConfirmExit(true);
  };

  // عيب جولة التصليح 6 (مواصفة 3.3 §«ActionBar في النموذج»): بداية
  // الشريط تحمل السعر — يتحدث كلما تغيرت المحافظات أو نوع الطلب. يوم
  // كامل: لا يعلن السائق سعر يوم في بيانات المحاكاة (D-02.7 ليس فيها)
  // فلا يُبتدع سعر — «يحدد السائق السعر» الصادقة.
  const priceCaption = (() => {
    if (draft.kind === 'fullDay') return 'يحدد السائق السعر';
    if (!draft.to?.governorate) return 'اختر المحافظتين لترى السعر';
    return expected != null ? `السعر المتوقع ${moneyD(expected)} د` : 'يحدد السائق السعر';
  })();

  return (
    <>
      <Sheet
        label={editing ? 'عدّل الطلب' : 'طلب توصيل'}
        variant="form"
        onDismiss={exit}
      >
        <div className="sim-sheet__body">
          {/* سطر السائق (غير قابل للتعديل). */}
          <ObjectRow
            leading={<EntityMark size="sm" src={driver ? driverPhoto(driver) : undefined} value={driverName} />}
            label={driverName}
            caption={
              driver && !('isNew' in driver.rating)
                ? `${driver.rating.value.toFixed(1)} (${driver.rating.count} تقييماً)`
                : 'سائق جديد'
            }
          />

          {/* شريط السياق — واحد فقط (وضع التعديل). */}
          {editing ? (
            <InlineBanner tone="info" label={`لم يرد ${driverName} بعد. سيصله إشعار بالتعديل.`} />
          ) : null}

          {/* القسم 1: نوع الطلب (مقفل في التعديل). */}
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

          {/* القسم 2: المسار. */}
          <div className="sim-form-section" data-form-error="route">
            <p className="sim-form-section__title">المسار</p>
            <RouteLineOf b={draftToBooking(draft)} variant="full" />
            {draft.from.isProjectLocation && draft.kind !== 'pickup' ? (
              <p className="sim-form-section__caption">
                موقع مشروعك: {draft.from.governorate}، {draft.from.area}. {draft.from.address}
              </p>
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

          {/* القسم 3: المواعيد. */}
          <div className="sim-form-section" data-form-error="dates">
            <p className="sim-form-section__title">المواعيد</p>
            <DateQuickChips
              label="جاهز للاستلام من"
              value={toDDMM(draft.readyDate)}
              items={[
                { label: 'اليوم', value: '27/11/2026' },
                { label: 'غداً', value: '28/11/2026' },
                { label: 'تاريخ آخر', value: '29/11/2026' },
              ]}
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
              items={[
                { label: 'اليوم', value: '27/11/2026' },
                { label: 'غداً', value: '28/11/2026' },
                { label: 'تاريخ آخر', value: '29/11/2026' },
              ]}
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

          {/* القسم 4: الحمولة (لا تظهر في اليوم الكامل). */}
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

          {/* القسم 5: المبلغ عند التسليم (توصيل لعميل فقط). */}
          {draft.kind === 'toCustomer' ? (
            <div className="sim-form-section" data-form-error="cod">
              <p className="sim-form-section__title">المبلغ عند التسليم</p>
              <Checkbox
                label="يستلم السائق مبلغًا من العميل"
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
                    caption={errors.includes('cod.amount') ? 'اكتب المبلغ.' : undefined}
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
                    لا يسلّم السائق الغرض إن لم يدفع العميل المبلغ كاملًا، إلا إن سمحت له بالهاتف.
                  </p>
                </>
              ) : null}
            </div>
          ) : null}

          {/* القسم 6: ملاحظات. */}
          <div className="sim-form-section">
            <p className="sim-form-section__title">ملاحظات</p>
            <TextArea
              label="ملاحظات"
              value={draft.notes}
              onChange={(v) => patch({ notes: v })}
              placeholder="ما يجب أن يعرفه السائق."
            />
          </div>
        </div>
        <ActionBar
          label={editing ? 'احفظ التعديل' : 'راجع الطلب'}
          caption={priceCaption}
          onPress={onReview}
        />
      </Sheet>
      {review ? (
        <ReviewSheet
          draft={draft}
          editing={editing}
          expected={expected}
          onDismiss={() => setReview(false)}
          onDismissAll={onDismiss}
        />
      ) : null}
      {confirmExit ? (
        <ConfirmSheet
          label="هل تريد الخروج؟"
          caption={`حُفظ الطلب مسودة، وتجده حين تعود إلى ${driverName}.`}
          value="اخرج"
          onPress={() => {
            setConfirmExit(false);
            onDismiss();
          }}
          onDismiss={() => setConfirmExit(false)}
        />
      ) : null}
    </>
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

/* ── O-07 ───────────────────────────────────────────────────────────── */

function ReviewSheet({
  draft,
  editing,
  expected,
  onDismiss,
  onDismissAll,
}: {
  draft: BookingDraft;
  editing: Booking | null;
  expected: number | null;
  onDismiss: () => void;
  onDismissAll: () => void;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = liveDriver(state.bookingDrivers, draft.driverId);
  const driverName = driver?.name ?? driverNumber(draft.driverId);
  const b = draftToBooking(draft);
  const kindLabel = draft.kind === 'toCustomer' ? 'توصيل لعميل' : draft.kind === 'pickup' ? 'إحضار أغراض' : 'يوم كامل';

  const send = () => {
    if (editing) {
      // وضع التعديل: الطلب الجديد يحل محل القديم (يُلغى القديم وحده).
      dispatch({ type: 'booking/cancel', bookingId: editing.id, by: 'owner', reason: 'عُدّل الطلب' });
    }
    dispatch({ type: 'booking/create', draft });
    onDismissAll();
    // الإرسال الناجح يغلق الورقة والنموذج ويفتح O-10 للحجز الجديد.
    dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
  };

  return (
    <Sheet label="راجع الطلب" variant="detail" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <ObjectRow
          leading={<EntityMark size="sm" src={driver ? driverPhoto(driver) : undefined} value={driverName} />}
          label={driverName}
          caption={driver && !('isNew' in driver.rating) ? `${driver.rating.value.toFixed(1)}` : 'سائق جديد'}
        />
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
                { label: 'السعر المتوقع', value: <Money value={moneyText(expected)} mode="compact" /> },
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
    </Sheet>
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
    <Sheet label="احجز الطلب نفسه" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-rows">
          <ObjectRow
            leading={<EntityMark src={driver ? driverPhoto(driver) : undefined} value={driverName} />}
            label={`للسائق نفسه: ${driverName}`}
            caption={unavailable ? `${driverName} غير متاح الآن.` : undefined}
            disabled={unavailable}
            onPress={() => {
              // معبأ من الحجز نفسه إلا التواريخ (O-13).
              dispatch({
                type: 'delivery/draft',
                draft: {
                  driverId: b.driverId,
                  kind: b.kind,
                  from: { governorate: b.from.governorate, area: b.from.area, address: b.from.address, contactName: b.from.contact?.name ?? '', contactPhone: b.from.contact?.phone ?? '', isProjectLocation: true },
                  to: b.to ? { governorate: b.to.governorate, area: b.to.area, address: b.to.address, recipientName: b.to.contact?.name ?? '', recipientPhone: b.to.contact?.phone ?? '' } : null,
                  readyDate: '',
                  readyTime: '',
                  deliveryDate: '',
                  arrival: b.arrival,
                  load: b.load ? { category: b.load.category, weight: b.load.weight ?? '', pieces: b.load.pieces, description: b.load.description ?? '' } : null,
                  // ج3: قيمة الحقل أرقام بلا تجميع ولا وحدة (العقد: خام أثناء
                  // التركيز، والحقل نفسه يجمعها عند المغادرة) — moneyD مجمّعة
                  // فتُنزع الفواصل كي لا تكسر parseFloat.
                  cod: b.cod ? { enabled: true, amount: moneyD(b.cod.amount).replace(/,/g, ''), feePayer: b.cod.feePayer } : null,
                  notes: b.notes ?? '',
                },
              });
              dispatch({ type: 'ui/openSheet', id: 'bookingForm' });
            }}
          />
          <ObjectRow
            label="لسائق آخر"
            caption="تختار من الدليل."
            onPress={() => {
              dispatch({ type: 'delivery/selection', forBooking: b.id });
              dispatch({ type: 'delivery/segment', segment: 'drivers' });
              onDismiss();
            }}
          />
        </div>
      </div>
    </Sheet>
  );
}
