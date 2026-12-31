/**
 * AdminScreens.tsx — S-مراجع (خطة 1.5، جدول 1.5): شاشات الإدارة الفرعية
 * للمراجع — بناء كل شاشة في الجدول لم تكن في المحاكاة:
 *
 * - **A-02 طلبات السائقين:** قائمة المتقدمين من ثلاثة مصادر حية (تقديم
 *   السائق الحي D-02، والمتقدم المزروع مهند D-1061، وطابور السوق يزن)
 *   والبحث في الاسم والهاتف واللوحة.
 * - **A-03/A-04 مراجعة تقديم وتعديل:** بترتيب ر-أ1/ر-أ2 — تنبيه التكرار
 *   أولًا (حقيقي: هاتف يزن مسجّل لسائد)، ثم المعلومات P13، ثم الصورة،
 *   ثم الوثائق P10 (لكل وثيقة «مقبولة»/«مرفوضة» وتاريخ انتهائها)، ثم
 *   «اتصل»، ثم القرار: ActionBar «اقبل السائق» (لا يعمل حتى تُقبل كل
 *   الوثائق — تأكيد ثم إشعار) والرفض ثانوي بسببه الحرفي. وللتعديل:
 *   الحالي والجديد متجاورين لكل حقل تغيّر.
 * - **A-06 سجل السائق:** رأس كيان بصورته (64)، وأفعاله (نبّه A-16،
 *   أوقف A-07/أعده، تجاهل إشاراته)، وتبويبا SegmentedControl:
 *   الحجوزات P1 والتقييمات P12.
 * - **A-07 إيقاف سائق:** فحص قبل التأكيد (الأغراض التي معه، والمبالغ
 *   التي لم يسلّمها، والحجوزات التي ستُلغى)، وسبب يصل السائق حرفياً،
 *   وتأكيد على خطوتين (ConfirmSheet danger).
 * - **A-08 لدى الإدارة:** حجوزات withAdmin واعتراضاتها بفلتر رقائق.
 * - **A-09 حجز لدى الإدارة:** ما حدث (السبب والسجل كاملاً)، والطرفان
 *   ولكل منهما اتصال، والمبالغ، و«أغلق» بورقة الإغلاق بترتيبها (ر-أ3).
 * - **A-10 قرار اعتراض:** ورقة — على «لم يحضر» (ثبّت/ألغِ بملاحظة) وعلى
 *   تقييم (أزل من المعدل/أبقِ بملاحظة).
 * - **A-15 المشروع:** معلوماته P13 وحجوزاته P1 و«أوقف حجز التوصيل».
 *
 * كل الشاشات شريط فرعي برجوع (L4)، ولا PageHeader يكرر الشريط (قرار 28)،
 * والقرار داخل الكائن لا من القائمة (P11)، والفراغ EmptyState (W5).
 */
import {
  ActionBar,
  BackIcon,
  Button,
  ConfirmSheet,
  ContactBar,
  ContextBar,
  DriverIcon,
  ProfileIcon,
  TasksIcon,
  EmptyState,
  EntityMark,
  FilterChips,
  IconButton,
  InlineBanner,
  KeyValueList,
  ObjectRow,
  Radio,
  Section,
  SegmentedControl,
  Sheet,
  StatusBadge,
  Surface,
  TextArea,
  Well,
} from '@micro/ds';
import { dinarText } from '../parts';
import type { SegmentOption } from '@micro/ds';
import { useMemo, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { BarLogo } from '../../shell/BarLogo';
import { SIM_NOW, bookingNumber, dayDisplay, driverNumber, moneyD } from '../../data/bookings';
import type { Booking, BookingDriver } from '../../data/bookings';
import { ADMIN_SIGNALS, docsOfDriver } from '../../data/admin';
import { PROJECTS } from '../../data/workspace';
import { driverPhoto, liveDriver, projectNameOf } from '../../delivery/parts';
import { ActivityLogOf, MoneyBlock, RouteLineOf, RatingDisplay } from '../../delivery/parts';
import { SIM_DRIVER_ID } from '../../delivery/reducer';
import { OWNER_CONTACT_PHONE } from '../../data/contact';
// R4-25: أشرطة فعل الشاشات الكاملة تمر عبر SimActionBar (P6.2) ليُقاس
// ارتفاعها ويُحجز — آخر المحتوى (خانات السبب والملاحظات) لا يجلس
// تحت الشريط الثابت بعد الآن.
import { SimActionBar } from '../../shell/SimActionBar';
import { arabicCount } from '../../lib/arabicCount';

/* ── مساعدات مشتركة ─────────────────────────────────────────────────── */

/** شريط فرعي برجوع و«اسأل» — نمط الشاشات الفرعية (L4) وتشريح K1.1
 *  لكل الأدوار (21.1: الفرعي = رجوع، والمربع، و«اسأل» — القرار 2).
 *  بلا more†: قرارات الإدارة في الكائن نفسه (P11/21.2) فلا أفعال
 *  ثانوية في الزاوية. */
function SubBar({ name }: { name: string }) {
  const dispatch = useSimDispatch();
  return (
    <ContextBar
      label={name}
      leading={
        <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
          <BackIcon size={20} />
        </IconButton>
      }
      trailing={
        /* أمر الجولة 3 البند 6: شاشات المراجع — الشعار الساكن. */
        <BarLogo />
      }
    />
  );
}

/** متقدم قيد المراجعة — من مصادره الحية الثلاثة. */
interface Applicant {
  id: string;
  name: string;
  phone: string;
  vehicleKind: string;
  plate: string;
  region: string;
  since: string;
  source: 'simApply' | 'booking' | 'market';
}

/** كل المتقدمين الآن (A-02) — بترتيب الأقدم أولًا. */
function currentApplicants(
  driverApply: { status: string; name: string; phone: string; vehicleKind: string; plate: string; governorate: string; district: string; step: number },
  bookingDrivers: readonly BookingDriver[],
  driversQueue: readonly { ref: string; since: string }[],
  marketDrivers: readonly { id: string; name: string; phone: string; vehicle: string; plate: string; areas: readonly string[] }[],
): Applicant[] {
  const out: Applicant[] = [];
  if (driverApply.status === 'review') {
    out.push({
      id: 'apply:sim',
      name: driverApply.name,
      phone: driverApply.phone,
      vehicleKind: driverApply.vehicleKind,
      plate: driverApply.plate,
      region: `${driverApply.district}، ${driverApply.governorate}`,
      since: 'اليوم',
      source: 'simApply',
    });
  }
  for (const d of bookingDrivers) {
    if (d.status === 'pendingReview') {
      out.push({
        id: d.id,
        name: d.name,
        phone: d.phone,
        vehicleKind: d.vehicle.kind,
        plate: d.plate,
        region: `${d.home.area}، ${d.home.governorate}`,
        since: d.submittedAt ? dayDisplay(d.submittedAt) : '—',
        source: 'booking',
      });
    }
  }
  for (const q of driversQueue) {
    const d = marketDrivers.find((x) => x.id === q.ref);
    if (d) {
      out.push({
        id: d.id,
        name: d.name,
        phone: d.phone.replace(/\s/g, ''),
        vehicleKind: d.vehicle,
        plate: d.plate,
        region: d.areas.join('، '),
        since: q.since,
        source: 'market',
      });
    }
  }
  return out;
}

/** تنبيه التكرار (ر-أ1/ر-أ2): الهاتف أو اللوحة على سائق آخر معتمد.
 * قرار المالك (رقم التواصل): رقم المالك المشترك لا يميّز شخصاً من
 * آخر — الأشخاص يتميزون بالمعرّف — فمقارنة الهاتف للرقم الذي كتبه
 * المستخدم بنفسه وحده، والبذرة تُميّز باللوحة (لوحة يزن لسائد). */
function duplicateOf(phone: string, plate: string, state: ReturnType<typeof useSim>, exceptId: string): string | null {
  const identifies = phone && phone.replace(/\s/g, '') !== OWNER_CONTACT_PHONE;
  for (const d of state.bookingDrivers) {
    if (d.id === exceptId || d.status === 'pendingReview' || d.status === 'rejected') continue;
    if (identifies && d.phone === phone) return `رقم الهاتف مسجّل لسائق آخر: ${d.name} (السائق ${driverNumber(d.id)})`;
    if (plate && d.plate === plate) return `رقم اللوحة مسجّل لسائق آخر: ${d.name} (السائق ${driverNumber(d.id)})`;
  }
  for (const d of state.drivers) {
    if (d.id === exceptId || d.status !== 'approved') continue;
    const p = d.phone.replace(/\s/g, '');
    if (identifies && p === phone) return `رقم الهاتف مسجّل لسائق آخر: ${d.name}`;
    if (plate && d.plate === plate) return `رقم اللوحة مسجّل لسائق آخر: ${d.name}`;
  }
  return null;
}

/* ── A-02: طلبات السائقين ───────────────────────────────────────────── */

export function AdminDriverRequestsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // الملحق ب (الطوابير): رقائق الحالة بأعدادها صارت خلية «الحالة ▾» في
  // سطر النتيجة — الأعداد شرحاً تحت كل خيار.
  const [statusFilter, setStatusFilter] = useState('جديدة');
  const applicants = currentApplicants(state.driverApply, state.bookingDrivers, state.driversQueue, state.drivers);
  const hasEdit = state.driverProfileEdit !== null;
  // رقائق A-02 (مواصفة 3.3): الجديدة، ومعاد تقديمها، وتعديلات الملفات —
  // «معاد تقديمها» لا بيانات له في المحاكاة (لا يُتتبع عدد الإعادات) فعدده
  // صادق صفراً، و«تعديلات الملفات» شريحتها الحية تعديل D-16 المعلّق.
  const resubmitted = 0;
  const rows: Array<Applicant | { id: string; name: string; line: string }> = statusFilter === 'تعديلات الملفات'
    ? hasEdit
      ? [{ id: 'edit', name: state.driverProfileEdit!.name, line: 'تعديل معلومات بانتظار المراجعة' }]
      : []
    : applicants;
  const filtered = rows;

  return (
    <div className="sim-screen" data-sim-screen-body="adminDriverRequests">
      <SubBar name="طلبات السائقين" />
      <div className="sim-screen__body">
        <div className="sim-result-line" role="status" aria-live="polite">
          <p className="sim-result-line__count">
            {filtered.length === 0 ? 'لا طلبات' : filtered.length === 1 ? 'طلب واحد' : filtered.length === 2 ? 'طلبان' : `${filtered.length} طلبات`}
          </p>
          <FilterChips
            leading={[]}
            layout="cells"
            cells={[
              {
                value: statusFilter !== 'الكل' ? `status:${statusFilter}` : 'status',
                label: 'الحالة',
                selectedLabel: statusFilter !== 'الكل' ? statusFilter : undefined,
                menu: {
                  clearLabel: 'الكل',
                  options: [
                    { value: 'status:جديدة', label: 'جديدة', caption: `${applicants.length} طلباً` },
                    { value: 'status:معاد تقديمها', label: 'معاد تقديمها', caption: `${resubmitted} طلباً`, disabled: resubmitted === 0 },
                    { value: 'status:تعديلات الملفات', label: 'تعديلات الملفات', caption: `${hasEdit ? 1 : 0} تعديلاً` },
                  ],
                },
              },
            ]}
            value={statusFilter !== 'الكل' ? [`status:${statusFilter}`] : []}
            onChange={(next) => {
              const hit = next.find((x) => x.startsWith('status:'));
              setStatusFilter(hit ? hit.slice('status:'.length) : 'الكل');
            }}
            label="فلتر حالة الطلبات"
            allLabel="الكل"
          />
        </div>
        {filtered.length ? (
          <Section
            label={statusFilter === 'تعديلات الملفات' ? 'تعديلات الملفات' : 'قيد المراجعة'}
            caption={filtered.length}
            data-section-kind="needs-you"
          >
            <Surface>
              <div className="sim-rows">
                {filtered.map((a) =>
                  'source' in a ? (
                    <ObjectRow
                      key={a.id}
                      label={a.name}
                      caption={`مقدّم ${a.since}\u00A0·\u00A0${a.vehicleKind}\u00A0·\u00A0${a.region.replace(/، /g, '،\u00A0')}`}
                      trailing={
                        duplicateOf(a.phone, a.plate, state, a.id) ? (
                          <StatusBadge tone="problem" label="تكرار" />
                        ) : (
                          <StatusBadge tone="waiting" label="بانتظار المراجعة" />
                        )
                      }
                      onPress={() => {
                        dispatch({ type: 'admin/openDriver', id: a.id, mode: 'apply' });
                        dispatch({ type: 'ui/navigate', screen: 'adminDriverReview', kind: 'forward' });
                      }}
                    />
                  ) : (
                    <ObjectRow
                      key={a.id}
                      label={a.name}
                      caption={a.line}
                      trailing={<StatusBadge tone="waiting" label="تعديل" />}
                      onPress={() => {
                        dispatch({ type: 'admin/openDriver', id: SIM_DRIVER_ID, mode: 'edit' });
                        dispatch({ type: 'ui/navigate', screen: 'adminDriverReview', kind: 'forward' });
                      }}
                    />
                  ),
                )}
              </div>
            </Surface>
          </Section>
        ) : (
          <EmptyState icon={<DriverIcon size={24} />} label="لا توجد طلبات." trailing={<p className="sim-delivery-empty__line">طلبات الانضمام كسائق تظهر هنا للمراجعة.</p>} />
        )}
      </div>
    </div>
  );
}

/* ── A-03/A-04: مراجعة تقديم وتعديل ─────────────────────────────────── */

/** أسباب رفض التقديم الجاهزة (التطبيق يملؤها — ر-أ1). */
const APPLY_REJECT_REASONS = ['الوثائق غير واضحة', 'المعلومات غير مكتملة', 'رقم مكرر لسائق آخر', 'سبب آخر'] as const;

export function AdminDriverReviewScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const id = state.delivery.adminDriverId;
  const mode = state.delivery.adminReviewMode;
  const [rejecting, setRejecting] = useState(false);
  const [reasons, setReasons] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [confirmAccept, setConfirmAccept] = useState(false);

  const applicant = id ? currentApplicants(state.driverApply, state.bookingDrivers, state.driversQueue, state.drivers).find((a) => a.id === id) ?? null : null;

  /* A-04: تعديل الملف — الحالي والجديد متجاوران (ر-أ2). */
  if (mode === 'edit') {
    const edit = state.driverProfileEdit;
    const driver = state.bookingDrivers.find((d) => d.id === SIM_DRIVER_ID);
    if (!edit || !driver) {
      return (
        <div className="sim-screen" data-sim-screen-body="adminDriverReview">
          <SubBar name="مراجعة السائق" />
          <div className="sim-screen__body">
            <EmptyState label="لا تعديل بانتظار المراجعة." />
          </div>
        </div>
      );
    }
    const dup = duplicateOf(edit.phone, edit.plate, state, SIM_DRIVER_ID);
    const fields: Array<[string, string, string]> = [
      ['الاسم', driver.name, edit.name],
      ['الهاتف', driver.phone, edit.phone],
      ['نوع السيارة', driver.vehicle.kind, edit.vehicleKind],
      ['رقم اللوحة', driver.plate, edit.plate],
    ].filter(([, now, next]) => now !== next) as Array<[string, string, string]>;
    return (
      <div className="sim-screen" data-sim-screen-body="adminDriverReview">
        <SubBar name="مراجعة السائق" />
        <div className="sim-screen__body">
          <div className="sim-entity-header">
            <EntityMark size="lg" src={driverPhoto(driver)} value={driver.name} />
            <div className="sim-entity-header__col">
              <p className="sim-entity-header__name">{driver.name}</p>
              <p className="sim-delivery-empty__line">تعديل معلومات بانتظار المراجعة</p>
            </div>
          </div>
          {dup ? <InlineBanner tone="problem" label={dup} /> : null}
          <Section label="ما تغيّر">
            <Surface>
              <div className="sim-rows">
                {fields.map(([field, now, next]) => (
                  <ObjectRow key={field} label={field} value={now} caption={`الجديد: ${next}`} />
                ))}
              </div>
            </Surface>
          </Section>
          {rejecting ? (
            <Well>
              <Radio
                label="سبب الرفض"
                items={APPLY_REJECT_REASONS.map((r) => ({ value: r, label: r }))}
                value={reasons[0]}
                onChange={(v) => setReasons([v])}
              />
              <TextArea
                label="ملاحظة"
                value={note}
                onChange={setNote}
                caption={reasons[0] === 'سبب آخر' ? 'الملاحظة إلزامية مع «سبب آخر».' : 'تصل السائق حرفياً.'}
              />
              <div className="sim-sheet__actions">
                <Button
                  variant="primary"
                  disabled={reasons.length === 0 || (reasons[0] === 'سبب آخر' && note.trim().length < 2)}
                  onPress={() => {
                    const reason = reasons[0] === 'سبب آخر' ? note.trim() : reasons.join('، ');
                    dispatch({ type: 'driver/editDecision', decision: 'rejected', reason });
                    dispatch({ type: 'ui/back' });
                  }}
                >
                  أرسل الرفض
                </Button>
              </div>
            </Well>
          ) : (
            <SimActionBar>
              <ActionBar
                label="اقبل التعديل"
                onPress={() => {
                  dispatch({ type: 'driver/editDecision', decision: 'accepted' });
                  dispatch({ type: 'ui/back' });
                }}
                caption="ارفض"
                onRetry={() => setRejecting(true)}
              />
            </SimActionBar>
          )}
        </div>
      </div>
    );
  }

  /* A-03: مراجعة التقديم بترتيب ر-أ1. */
  if (!applicant) {
    return (
      <div className="sim-screen" data-sim-screen-body="adminDriverReview">
        <SubBar name="مراجعة السائق" />
        <div className="sim-screen__body">
          <EmptyState label="لم نجد هذا المتقدم." />
        </div>
      </div>
    );
  }
  const dup = duplicateOf(applicant.phone, applicant.plate, state, applicant.id);
  // الوثائق: المتقدم الحي وثائقه مرفوعة في D-02.3؛ والباقي بذور الانتهاء.
  const docs =
    applicant.source === 'simApply'
      ? (['الهوية', 'رخصة القيادة', 'إثبات المركبة'] as const).map((kind) => ({ kind, expiresOn: '', uploaded: true }))
      : docsOfDriver(applicant.id).map((d) => ({ kind: d.kind, expiresOn: d.expiresOn, uploaded: false }));
  const decisions = docs.map((d) => state.admin.docDecisions[`${applicant.id}:${d.kind}`]);
  const allAccepted = docs.length > 0 && decisions.every((v) => v === 'accepted');

  const accept = () => {
    if (applicant.source === 'simApply') dispatch({ type: 'driver/applyOutcome', outcome: 'accepted' });
    else if (applicant.source === 'booking') dispatch({ type: 'admin/driverAdmit', driverId: applicant.id, admit: true });
    else dispatch({ type: 'driver/approve', driverId: applicant.id });
    dispatch({ type: 'ui/back' });
  };
  const reject = () => {
    const reason = reasons[0] === 'سبب آخر' ? note.trim() : reasons.join('، ');
    if (applicant.source === 'simApply') dispatch({ type: 'driver/applyOutcome', outcome: 'rejected', reason });
    else if (applicant.source === 'booking') dispatch({ type: 'admin/driverAdmit', driverId: applicant.id, admit: false, reason });
    else dispatch({ type: 'driver/reject', driverId: applicant.id, reason });
    dispatch({ type: 'ui/back' });
  };

  const photoDriver = applicant.source === 'booking' ? state.bookingDrivers.find((d) => d.id === applicant.id) : null;
  // هل للمقدّم صورة فعلًا؟ (رفع المحاكاة لمقدّم D-02، أو ملف صورة حقيقي
  // لسائق بيانات التوصيل — DELIVERY-PHOTOS-R4).
  const hasDriverPhoto = photoDriver ? driverPhoto(photoDriver) != null : state.driverApply.photo;

  return (
    <div className="sim-screen" data-sim-screen-body="adminDriverReview">
      <SubBar name="مراجعة السائق" />
      <div className="sim-screen__body">
        {/* رأس الكيان (C5): العلامة 64 والاسم والمنطقة. */}
        <div className="sim-entity-header">
          <EntityMark size="lg" src={photoDriver ? driverPhoto(photoDriver) : undefined} value={applicant.name} />
          <div className="sim-entity-header__col">
            <p className="sim-entity-header__name">{applicant.name}</p>
            <p className="sim-delivery-empty__line">{applicant.region}</p>
          </div>
        </div>

        {/* ر-أ1 البند 1: تنبيه التكرار أولًا (إن وُجد). */}
        {dup ? <InlineBanner tone="problem" label={dup} /> : null}

        {/* البند 2: المعلومات (P13). */}
        <Section label="المعلومات">
          <Well>
            <KeyValueList
              items={[
                { label: 'الهاتف', value: applicant.phone },
                { label: 'السيارة', value: applicant.vehicleKind },
                { label: 'رقم اللوحة', value: applicant.plate },
                { label: 'المنطقة', value: applicant.region },
              ]}
            />
          </Well>
        </Section>

        {/* البند 3: الصورة. R2-C7: العلامة دائمة — الصورة إن وُجدت،
            وحرف الاسم (EntityMark) إن لم توجد، مع كابتشن الحالة الصادق —
            فصندوق الصورة لا يبقى صامتًا بلا مضمون لأي متقدم.
            DELIVERY-PHOTOS-R4: «بلا صورة بعد» تنطبق على كل مقدم بلا
            صورة فعلاً — رافع المحاكاة بلا رفع، وسائق بيانات التوصيل
            الذي لم تُرفع صورته بعد (السائق الجديد)، لا على رافع
            المحاكاة وحده. */}
        <Section label="الصورة">
          <Surface>
            <div className="sim-rows">
              <ObjectRow
                /* القرار 33 (الفحص 10): الصورة إن وُجدت وحدها في الصف
                    التشغيلي — مقدم بلا صورة فعلاً (كمهند) على أيقونة
                    الشخص مثل رافع المحاكاة بلا رفع، لا حرفاً. */
                leading={
                  photoDriver && driverPhoto(photoDriver) ? (
                    <EntityMark src={driverPhoto(photoDriver)} value={applicant.name} />
                  ) : (
                    <span className="mds-empty-state-mark mds-mark-circle" aria-hidden="true"><ProfileIcon size={24} /></span>
                  )
                }
                label={hasDriverPhoto ? 'صورة شخصية مرفوعة' : 'بلا صورة بعد'}
                caption={!hasDriverPhoto ? 'يمكن قبوله وإكمالها لاحقاً.' : undefined}
              />
            </div>
          </Surface>
        </Section>

        {/* البند 4: الوثائق (P10) — لكل وثيقة قرار وتاريخ انتهاء. */}
        <Section label="الوثائق">
          <Well>
            {docs.map((d, i) => (
              <Radio
                key={d.kind}
                label={`${d.kind} — ${d.uploaded ? 'مرفوعة في التقديم' : `تنتهي ${dayDisplay(d.expiresOn)}`}`}
                items={[
                  { value: 'accepted', label: 'مقبولة' },
                  { value: 'rejected', label: 'مرفوضة' },
                ]}
                value={decisions[i]}
                onChange={(v) =>
                  dispatch({ type: 'admin/docDecision', driverId: applicant.id, doc: d.kind, decision: v as 'accepted' | 'rejected' })
                }
              />
            ))}
            <p className="sim-form-help" id="admin-docs-note">
              {allAccepted ? 'كل الوثائق مقبولة.' : 'افحص كل وثائقه وقبلها قبل قبول السائق.'}
            </p>
          </Well>
        </Section>

        {/* البند 5: زر «اتصل». */}
        <ContactBar value={applicant.phone} label={applicant.name} pair="links" />

        {/* البند 6: القرار (P11) — الأساسي لا يعمل حتى تُقبل كل الوثائق. */}
        {rejecting ? (
          <Well>
            <Radio
              label="سبب الرفض"
              items={APPLY_REJECT_REASONS.map((r) => ({ value: r, label: r }))}
              value={reasons[0]}
              onChange={(v) => setReasons([v])}
            />
            <TextArea
              label="ملاحظة"
              value={note}
              onChange={setNote}
              caption={reasons[0] === 'سبب آخر' ? 'الملاحظة إلزامية مع «سبب آخر».' : 'يصل السائق حرفياً.'}
            />
            <div className="sim-sheet__actions">
              <Button
                variant="primary"
                disabled={reasons.length === 0 || (reasons[0] === 'سبب آخر' && note.trim().length < 2)}
                onPress={reject}
              >
                أرسل الرفض
              </Button>
            </div>
          </Well>
        ) : (
          <>
            <SimActionBar>
              <ActionBar
                label="اقبل السائق"
                onPress={() => setConfirmAccept(true)}
                disabled={!allAccepted}
                describedBy="admin-docs-note"
                caption="ارفض"
                onRetry={() => setRejecting(true)}
              />
            </SimActionBar>
            {confirmAccept ? (
              <ConfirmSheet
                destructive={false}
                label={`اقبل ${applicant.name}؟`}
                caption={`يدخل دليل السائقين ويستقبل الطلبات، ويصله إشعار بالقبول.`}
                value="اقبل السائق"
                onPress={accept}
                onDismiss={() => setConfirmAccept(false)}
              />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

/* ── A-06: سجل السائق ───────────────────────────────────────────────── */

export function AdminDriverRecordScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const id = state.delivery.adminDriverId;
  const driver = id ? liveDriver(state.bookingDrivers, id) : null;
  const [part, setPart] = useState<'bookings' | 'reviews'>('bookings');
  const [confirmRestore, setConfirmRestore] = useState(false);
  // التقييمات الحية من الحجوزات (قبل أي return — قاعدة الـhooks).
  const liveReviews = useMemo(
    () =>
      state.bookings
        .filter((b) => b.driverId === id && b.events.rating)
        .map((b) => ({
          reviewer: PROJECTS.find((p) => p.id === b.project)?.name ?? b.project,
          stars: b.events.rating!.stars,
          text: b.events.rating!.note ?? '',
          date: dayDisplay(b.events.ratingOpenedAt ?? b.events.deliveredAt ?? SIM_NOW),
        })),
    [state.bookings, id],
  );

  if (!driver) {
    return (
      <div className="sim-screen" data-sim-screen-body="adminDriverRecord">
        <SubBar name="سجل السائق" />
        <div className="sim-screen__body">
          <EmptyState label="لم نجد هذا السائق." />
        </div>
      </div>
    );
  }

  const bookings = state.bookings.filter((b) => b.driverId === driver.id);
  const reviews = liveReviews;

  const signal = ADMIN_SIGNALS.find((s) => s.ref === driver.id && s.kind === 'driver');
  const ignored = signal ? state.admin.ignoredSignals.includes(signal.ref) : true;
  const statusBadge =
    driver.status === 'receiving' ? (
      <StatusBadge tone="done" label="يستقبل الطلبات" />
    ) : driver.status === 'paused' ? (
      <StatusBadge tone="waiting" label="أوقف مؤقتاً" />
    ) : driver.status === 'suspended' ? (
      <StatusBadge tone="problem" label="موقوف" />
    ) : driver.status === 'pendingReview' ? (
      <StatusBadge tone="waiting" label="بانتظار المراجعة" />
    ) : (
      <StatusBadge tone="neutral" label="مرفوض" />
    );

  const parts: readonly SegmentOption[] = [
    { value: 'bookings', label: `الحجوزات (${bookings.length})` },
    { value: 'reviews', label: `التقييمات (${reviews.length})` },
  ];

  return (
    <div className="sim-screen" data-sim-screen-body="adminDriverRecord">
      <SubBar name="سجل السائق" />
      <div className="sim-screen__body">
        {/* رأس الكيان (ر-أ5/مواصفة سطر 477): العلامة 64 بصورته. */}
        <div className="sim-entity-header">
          <EntityMark size="lg" src={driverPhoto(driver)} value={driver.name} />
          <div className="sim-entity-header__col">
            {/* البند 104/الفحص 9 (سابقة O-10): بلا فاصل — سطر الاسم كبير
                (يُضاعف عند f200) وأي زوج ملحم «الزعبي · السائق» (~250px) يفيض
                العمود (~250px) فيظهر 13.1، وبدونه يلتفت عند «·» فيظهر 13.9؛
                بالمسافة يلتف نظيفاً «عمر الزعبي / السائق 1042». */}
            <p className="sim-entity-header__name">
              {driver.name} السائق {driverNumber(driver.id)}
            </p>
            <p className="sim-delivery-empty__line">
              {/* البند 104: الفاصلة ملحومة بما يليها (C2.4) والفاصل «·» قبل
                  التقييم صار مسافة — سلسلة اللحم «طبربور، عمّان · 4.5» كاملة
                  (~230px على f200) كانت ترفع min-content العمود فيفيض 13px
                  (13.1، قياسان)، وبالمسافة تلتف نظيفة. */}
              {driver.home.area}{"،\u00A0"}
              {driver.home.governorate}{" "}
              {driver.status === 'receiving'
                ? driver.rating && !('isNew' in driver.rating)
                  ? `${driver.rating.value.toFixed(1)} (${driver.rating.count} تقييماً)`
                  : 'سائق جديد'
                : 'لا يستقبل'}
            </p>
            <p className="sim-account-notif">{statusBadge}</p>
          </div>
        </div>

        {/* أفعال السجل (ر-أ5): نبّه، وأوقف/أعد، وتجاهل إشاراته إن عُلِّم. */}
        <div className="sim-admin-links" role="group" aria-label="إجراءات السجل">
          <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: `adminAlert:${driver.id}` })}>
            نبّه
          </Button>
          {driver.status === 'suspended' ? (
            <Button variant="secondary" onPress={() => setConfirmRestore(true)}>
              أعد السائق
            </Button>
          ) : driver.status === 'receiving' || driver.status === 'paused' ? (
            <Button
              variant="secondary"
              onPress={() => {
                dispatch({ type: 'ui/navigate', screen: 'adminSuspend', kind: 'forward' });
              }}
            >
              أوقف السائق
            </Button>
          ) : null}
          {signal && !ignored ? (
            <Button variant="text" onPress={() => dispatch({ type: 'admin/signalIgnore', party: signal.ref })}>
              تجاهل إشاراته
            </Button>
          ) : null}
        </div>

        <SegmentedControl leading={parts} value={part} onChange={(v) => setPart(v as typeof part)} label="أجزاء السجل" />

        {part === 'bookings' ? (
          bookings.length === 0 ? (
            <EmptyState label="لا حجوزات لهذا السائق." />
          ) : (
            <Surface>
            {/* R2-C5 (جهة الشاشة): الشرح يعلن أي الصفوف يفتح — «لدى
                الإدارة» وحدها تفتح تفاصيلها، والبقية صفوف قراءة. */}
            <p className="sim-form-section__caption">يُفتح ما لدى الإدارة فقط.</p>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
            <div className="sim-rows">
              {/* C6 + الفحص 1 عند 200%: كلمة الحالة شارة (chip) في الخاتمة
                  لا نصًا في خانة القيمة — خانة amount-row لا تلتف تحت
                  الضغط فكلمة فيها تفيض 16px عند 200% (رصد الجولة). */}
              {bookings.map((b) => (
                <ObjectRow
                  key={b.id}
                  label={`الحجز ${bookingNumber(b.id)}`}
                  caption={`${projectNameOf(b)} ${dayDisplay(b.events.requestedAt)}`}
                  trailing={<StatusBadge tone={b.state === 'withAdmin' ? 'waiting' : 'neutral'} label={b.state === 'withAdmin' ? 'لدى الإدارة' : bookingStateWord(b)} />}
                  onPress={
                    b.state === 'withAdmin'
                      ? () => {
                          dispatch({ type: 'admin/openBooking', id: b.id });
                          dispatch({ type: 'ui/navigate', screen: 'adminBooking', kind: 'forward' });
                        }
                      : undefined
                  }
                />
              ))}
            </div>
            </Surface>
          )
        ) : reviews.length === 0 ? (
          <EmptyState label="لا تقييمات بعد." />
        ) : (
          <Surface>
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {reviews.map((r, i) => (
              <ObjectRow
                key={i}
                label={r.reviewer}
                caption={r.text || 'بلا ملاحظة'}
                trailing={<RatingDisplay value={r.stars} />}
              />
            ))}
          </div>
          </Surface>
        )}
      </div>
      {confirmRestore ? (
        <ConfirmSheet
          destructive={false}
          label={`أعد ${driver.name}؟`}
          caption="يعود إلى دليل السائقين ويستقبل الطلبات، ويصله إشعار."
          value="أعد السائق"
          onPress={() => {
            dispatch({ type: 'admin/restoreDriver', driverId: driver.id });
            setConfirmRestore(false);
          }}
          onDismiss={() => setConfirmRestore(false)}
        />
      ) : null}
    </div>
  );
}

/** كلمة حالة الحجز للسجل (بلا مكوّن شارة — السطر قيمة). */
function bookingStateWord(b: Booking): string {
  const words: Record<string, string> = {
    awaitingDriver: 'بانتظار السائق',
    awaitingPriceApproval: 'بانتظار الموافقة على السعر',
    confirmed: 'مؤكد',
    withDriver: 'مع السائق',
    failed: 'تعذّر',
    delivered: 'وصل',
    done: 'مكتمل',
    notDone: 'لم يكتمل',
    cancelled: 'ملغى',
    declined: 'اعتذر',
    expired: 'انتهى',
  };
  return words[b.state] ?? b.state;
}

/* ── A-07: إيقاف سائق ───────────────────────────────────────────────── */

export function AdminSuspendScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const id = state.delivery.adminDriverId;
  const driver = id ? liveDriver(state.bookingDrivers, id) : null;
  const [reason, setReason] = useState('');
  const [confirm, setConfirm] = useState(false);

  if (!driver || driver.status === 'suspended') {
    return (
      <div className="sim-screen" data-sim-screen-body="adminSuspend">
        <SubBar name="إيقاف السائق" />
        <div className="sim-screen__body">
          <EmptyState label="لا إيقاف منتظرًا لهذا السائق." />
        </div>
      </div>
    );
  }

  // فحص قبل التأكيد (ر-أ6): الأغراض، والمبالغ، والطلبات التي ستُلغى —
  // والمؤكدة تستمر (نمط A-15: سائقها يلغيها بنفسه بلا أن يُحتسب عليه،
  // والمخفّض admin/suspendDriver يلغي المنتظرة وحدها فالصفحة صادقة معه).
  const withGoods = state.bookings.filter((b) => b.driverId === driver.id && b.state === 'withDriver');
  const codPending = state.bookings.filter(
    (b) => b.driverId === driver.id && (b.state === 'delivered' || b.state === 'withDriver') && b.cod && !b.cod.collectedByDriver,
  );
  const toCancel = state.bookings.filter(
    (b) => b.driverId === driver.id && (b.state === 'awaitingDriver' || b.state === 'awaitingPriceApproval'),
  );
  const confirmed = state.bookings.filter((b) => b.driverId === driver.id && b.state === 'confirmed');

  return (
    <div className="sim-screen" data-sim-screen-body="adminSuspend">
      <SubBar name="إيقاف السائق" />
      <div className="sim-screen__body">
        <p className="sim-entity-title">إيقاف {driver.name}</p>
        <Section label="افحص قبل التأكيد">
          <Surface>
            <div className="sim-rows">
              <ObjectRow
                label="أغراض معه الآن"
                caption={withGoods.length ? withGoods.map((b) => `الحجز ${bookingNumber(b.id)}`).join(' ') : 'لا شيء معه.'}
                value={String(withGoods.length)}
              />
              <ObjectRow
                label="مبالغ لم يسلّمها"
                caption={
                  codPending.length
                    ? codPending.map((b) => `الحجز ${bookingNumber(b.id)}: ${dinarText(moneyD(b.cod?.amount ?? 0))}`).join(' ')
                    : 'لا مبالغ معلّقة.'
                }
                value={String(codPending.length)}
              />
              <ObjectRow
                label="حجوزات ستُلغى"
                caption={toCancel.length ? toCancel.map((b) => `الحجز ${bookingNumber(b.id)}`).join(' · ') : 'لا حجوزات ستُلغى.'}
                value={String(toCancel.length)}
              />
              <ObjectRow
                label="حجوزات تستمر"
                caption={
                  confirmed.length
                    ? confirmed.map((b) => `الحجز ${bookingNumber(b.id)}`).join(' · ') + ' — مؤكدة،\u00A0يلغيها سائقها بنفسه'
                    : 'لا حجوزات مؤكدة.'
                }
                value={String(confirmed.length)}
              />
            </div>
          </Surface>
        </Section>
        <TextArea
          label="سبب الإيقاف"
          value={reason}
          onChange={setReason}
          caption="إلزامي — يصل السائق حرفياً."
        />
        <SimActionBar>
          <ActionBar label="أوقف السائق" onPress={() => setConfirm(true)} disabled={reason.trim().length < 2} />
        </SimActionBar>
        {confirm ? (
          <ConfirmSheet
            label={`أوقف ${driver.name}؟`}
            caption={`يختفي من الدليل، وتُلغى ${toCancel.length} من طلباته المنتظرة، ويصله السبب إشعاراً. لا يمكن التراجع من هنا — إعادته من سجله.`}
            value="أوقف السائق"
            onPress={() => {
              dispatch({ type: 'admin/suspendDriver', driverId: driver.id, reason: reason.trim() });
              dispatch({ type: 'ui/back' });
            }}
            onDismiss={() => setConfirm(false)}
          />
        ) : null}
      </div>
    </div>
  );
}

/* ── A-08: لدى الإدارة (والاعتراضات) ────────────────────────────────── */

export function AdminHoldingsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // المرشح المفتوح من A-01 (مواصفة A-01: كل صف يفتح A-08 مفلترة).
  const preset = state.delivery.adminHoldingsFilter;
  const initial = preset === 'holdings' ? 'حجوزات' : preset === 'objections' ? 'اعتراضات' : preset === 'reports' ? 'بلاغات' : 'الكل';
  // الملحق ب (P4): فلتر الحالة خلية في سطر النتيجة — لا صف رقائق يتمرر.
  const [statusFilter, setStatusFilter] = useState(initial);
  const [openReport, setOpenReport] = useState<number | null>(null);

  const holdings = state.bookings.filter((b) => b.state === 'withAdmin');
  const noShowObjections = state.bookings.filter((b) => b.state === 'notDone' && b.events.driverObjectionAt);
  const ratingObjections = state.bookings.filter((b) => b.events.rating?.objection === 'pending');
  const reports = state.admin.reports;
  const showHoldings = statusFilter === 'الكل' || statusFilter === 'حجوزات';
  const showObjections = statusFilter === 'الكل' || statusFilter === 'اعتراضات';
  const showReports = statusFilter === 'الكل' || statusFilter === 'بلاغات';
  const total = holdings.length + noShowObjections.length + ratingObjections.length + reports.length;

  return (
    <div className="sim-screen" data-sim-screen-body="adminHoldings">
      <SubBar name="لدى الإدارة" />
      <div className="sim-screen__body">
        <div className="sim-result-line" role="status" aria-live="polite">
          <p className="sim-result-line__count">{total === 0 ? 'لا مهام' : total === 1 ? 'مهمة واحدة' : total === 2 ? 'مهمتان' : `${total} مهام`}</p>
          <FilterChips
            leading={[]}
            layout="cells"
            cells={[
              {
                value: statusFilter !== 'الكل' ? `status:${statusFilter}` : 'status',
                // R2-C6: القيم أنواع مهام (حجوزات/اعتراضات/بلاغات) لا
                // حالات — التسمية صارت «النوع» كما تسمي القيم.
                label: 'النوع',
                selectedLabel: statusFilter !== 'الكل' ? statusFilter : undefined,
                menu: {
                  clearLabel: 'الكل',
                  options: [
                    { value: 'status:حجوزات', label: 'حجوزات', caption: `${holdings.length} حجزاً` },
                    { value: 'status:اعتراضات', label: 'اعتراضات', caption: arabicCount(noShowObjections.length + ratingObjections.length, { one: 'اعتراض', two: 'اعتراضان', few: 'اعتراضات', many: 'اعتراضاً' }) },
                    { value: 'status:بلاغات', label: 'بلاغات', caption: `${reports.length} بلاغاً` },
                  ],
                },
              },
            ]}
            value={statusFilter !== 'الكل' ? [`status:${statusFilter}`] : []}
            onChange={(next) => {
              const hit = next.find((x) => x.startsWith('status:'));
              setStatusFilter(hit ? hit.slice('status:'.length) : 'الكل');
            }}
            label="فلتر نوع المهام"
            allLabel="الكل"
          />
        </div>
        {total === 0 ? (
          <EmptyState icon={<TasksIcon size={24} />} label="لا شيء لدى الإدارة الآن." trailing={<p className="sim-delivery-empty__line">حجوزات تعذّر تسليمها واعتراضات الطرفين تجتمع هنا.</p>} />
        ) : (
          <Surface>
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {showHoldings
              ? holdings.map((b) => (
                  <ObjectRow
                    key={b.id}
                    label={`الحجز ${bookingNumber(b.id)}`}
                    caption={`${projectNameOf(b)} ${dayDisplay(b.events.adminAt ?? b.events.requestedAt)}`}
                    trailing={<StatusBadge tone="waiting" label="بانتظار الإدارة" />}
                    onPress={() => {
                      dispatch({ type: 'admin/openBooking', id: b.id });
                      dispatch({ type: 'ui/navigate', screen: 'adminBooking', kind: 'forward' });
                    }}
                  />
                ))
              : null}
            {showObjections
              ? noShowObjections.map((b) => (
                  <ObjectRow
                    key={b.id}
                    label={`اعتراض الحجز ${bookingNumber(b.id)}`}
                    caption={`${projectNameOf(b)} ${'اعترض السائق على «لم يحضر»'}`}
                    trailing={<StatusBadge tone="problem" label="اعتراض" />}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `adminObjection:${b.id}` })}
                  />
                ))
              : null}
            {showObjections
              ? ratingObjections.map((b) => (
                  <ObjectRow
                    key={b.id}
                    label={`اعتراض على تقييم الحجز ${bookingNumber(b.id)}`}
                    caption={`${liveDriver(state.bookingDrivers, b.driverId)?.name ?? 'السائق'} · ${b.events.rating!.stars} من 5`}
                    trailing={<StatusBadge tone="problem" label="اعتراض تقييم" />}
                    onPress={() => dispatch({ type: 'ui/openSheet', id: `adminObjection:${b.id}` })}
                  />
                ))
              : null}
            {showReports
              ? reports.map((r, i) => (
                  <ObjectRow
                    key={`${r.at}-${i}`}
                    label={`بلاغ من ${r.from === 'owner' ? 'صاحب مشروع' : 'سائق'}`}
                    caption={`${r.reason}${r.bookingId ? ` · الحجز ${bookingNumber(r.bookingId)}` : ''}`}
                    trailing={<StatusBadge tone="waiting" label="بلاغ" />}
                    onPress={() => setOpenReport(i)}
                  />
                ))
              : null}
          </div>
          </Surface>
        )}
      </div>
      {openReport !== null && reports[openReport] ? (
        <Sheet label="البلاغ" onDismiss={() => setOpenReport(null)}>
          <div className="sim-sheet__body">
            <Well>
              <KeyValueList
                items={[
                  { label: 'من', value: reports[openReport]!.from === 'owner' ? 'صاحب مشروع' : 'سائق' },
                  { label: 'السبب', value: reports[openReport]!.reason },
                  ...(reports[openReport]!.bookingId
                    ? [{ label: 'الحجز', value: bookingNumber(reports[openReport]!.bookingId!) }]
                    : []),
                  { label: 'التفاصيل', value: reports[openReport]!.details || '—' },
                ]}
              />
            </Well>
            <ActionBar
              label="عولج"
              onPress={() => {
                dispatch({ type: 'admin/reportHandled', index: openReport });
                setOpenReport(null);
              }}
            />
          </div>
        </Sheet>
      ) : null}
    </div>
  );
}

/* ── A-09: حجز لدى الإدارة وورقة إغلاقه ─────────────────────────────── */

export function AdminBookingScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const id = state.delivery.adminBookingId;
  const b = state.bookings.find((x) => x.id === id) ?? null;
  const [closing, setClosing] = useState(false);

  if (!b || (b.state !== 'withAdmin' && !(b.state === 'notDone' && b.events.driverObjectionAt))) {
    return (
      <div className="sim-screen" data-sim-screen-body="adminBooking">
        <SubBar name="الحجز لدى الإدارة" />
        <div className="sim-screen__body">
          <EmptyState label="لم نجد هذا الحجز." />
        </div>
      </div>
    );
  }
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const driverName = driver?.name ?? `السائق ${driverNumber(b.driverId)}`;

  return (
    <div className="sim-screen" data-sim-screen-body="adminBooking">
      <SubBar name="الحجز لدى الإدارة" />
      <div className="sim-screen__body">
        <p className="sim-entity-title">الحجز {bookingNumber(b.id)}</p>

        {/* ما حدث: السبب ثم السجل كاملاً (ر-أ3). */}
        <Section label="ما حدث">
          <Well>
            <KeyValueList
              items={[
                { label: 'الحالة', value: b.state === 'withAdmin' ? 'بانتظار الإدارة' : 'لم يكتمل — اعتراض قيد القرار' },
                { label: 'المشروع', value: projectNameOf(b) },
                { label: 'السائق', value: `${driverName} · السائق ${driverNumber(b.driverId)}` },
              ]}
            />
          </Well>
          <RouteLineOf b={b} variant="full" />
        </Section>
        <Section label="السجل">
          <ActivityLogOf b={b} viewer="owner" />
        </Section>

        {/* الطرفان — ولكل منهما اتصال (ر-أ3). R4-26: الاتصالان معًا —
            السائق ثم صاحب المشروع (الهاتف من بيانات المحاكاة نفسها
            التي تفتحه شاشة السائق)؛ القسم باسم «الطرفان» يفي به. */}
        <Section label="الطرفان">
          <ContactBar value={driver?.phone ?? ''} label={driverName} pair="links" />
          <ContactBar value={OWNER_CONTACT_PHONE} label={projectNameOf(b)} pair="links" />
        </Section>

        {/* المبالغ. */}
        <Section label="المبالغ">
          <MoneyBlock b={b} viewer="owner" />
        </Section>

        <SimActionBar>
          <ActionBar label="أغلق" onPress={() => setClosing(true)} />
        </SimActionBar>
        {closing ? (
          <AdminCloseSheet
            bookingId={b.id}
            onDone={() => {
              setClosing(false);
              dispatch({ type: 'ui/back' });
            }}
            onDismiss={() => setClosing(false)}
          />
        ) : null}
      </div>
    </div>
  );
}

/** ورقة الإغلاق بترتيب ر-أ3: النتيجة، ثم على من يُحتسب، ثم ملاحظة
 *  إلزامية تصل الطرفين، ثم «أغلق الحجز» — ورقة عادية بشرط إغلاقها
 *  (ConfirmSheet بلا حقول — عقد المكوّن يمنعها فيه). */
function AdminCloseSheet({ bookingId, onDone, onDismiss }: { bookingId: string; onDone: () => void; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  const [outcome, setOutcome] = useState<string | undefined>(undefined);
  const [charge, setCharge] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  const ready = outcome !== undefined && charge !== undefined && note.trim().length >= 2;
  /* 12-sheet-or-page (أمر الجولة 3 البند 5): ملاحظة إلزامية تكتب — شاشة
     كتابة كاملة و✕ يسأل أولاً فوق ما لم يُرسل (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = outcome !== undefined || charge !== undefined || note !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  return (
    <Sheet label="أغلق الحجز" onDismiss={askClose} size="full">
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">اختر النتيجة ثم على من يُحتسب، وملاحظة تصل الطرفين.</p>
        <Radio
          label="النتيجة"
          items={[
            { value: 'done', label: 'مكتمل' },
            { value: 'notDone', label: 'لم يكتمل' },
          ]}
          value={outcome}
          onChange={setOutcome}
        />
        <Radio
          label="على من يُحتسب؟"
          items={[
            { value: 'driver', label: 'السائق' },
            { value: 'project', label: 'المشروع' },
            { value: 'none', label: 'لا أحد' },
          ]}
          value={charge}
          onChange={setCharge}
        />
        <TextArea label="ملاحظة للطرفين" value={note} onChange={setNote} caption="إلزامية — تصل صاحب المشروع والسائق." />
        <ActionBar
          label="أغلق الحجز"
          disabled={!ready}
          onPress={() => {
            dispatch({
              type: 'admin/closeBooking',
              bookingId,
              decision: {
                outcome: outcome === 'done' ? 'done' : 'notDone',
                charge: charge === 'driver' ? 'driver' : charge === 'project' ? 'project' : 'none',
                note: note.trim(),
              },
            });
            onDone();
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

/* ── A-10: قرار اعتراض (ورقة) ───────────────────────────────────────── */

export function ObjectionDecisionSheet({ bookingId, onDismiss }: { bookingId: string; onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === bookingId);
  const [decision, setDecision] = useState<string | undefined>(undefined);
  const [note, setNote] = useState('');
  /* 12-sheet-or-page (أمر الجولة 3 البند 5): ملاحظة إلزامية تكتب — شاشة
     كتابة كاملة و✕ يسأل أولاً فوق ما لم يُرسل (W07). */
  const [exitAsk, setExitAsk] = useState(false);
  const dirty = decision !== undefined || note !== '';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());
  if (!b) return null;

  // اعتراض على تقييم (ر-أ4): أزل من المعدل أو أبقِ — يبقى في السجل.
  if (b.events.rating?.objection === 'pending') {
    const driverName = liveDriver(state.bookingDrivers, b.driverId)?.name ?? 'السائق';
    return (
      <Sheet label={`اعتراض ${driverName} على التقييم`} onDismiss={askClose} size="full">
        <div className="sim-sheet__body">
          <p className="sim-form-section__caption">{`قيّمه المشروع ${b.events.rating.stars} من 5. التقييم يبقى في السجل في كل حال.`}</p>
          <Radio
            label="القرار"
            items={[
              { value: 'removed', label: 'أزل التقييم من المعدل' },
              { value: 'kept', label: 'أبقِ التقييم' },
            ]}
            value={decision}
            onChange={setDecision}
          />
          <TextArea label="ملاحظة" value={note} onChange={setNote} caption="إلزامية — تصل السائق." />
          <ActionBar
            label="أرسل القرار"
            disabled={!decision || note.trim().length < 2}
            onPress={() => {
              if (!decision) return;
              dispatch({ type: 'driver/ratingObjectionDecision', bookingId: b.id, decision: decision === 'removed' ? 'removed' : 'kept' });
              dispatch({
                type: 'notification/push',
                key: 'admin_no_show_decision',
                role: 'driver',
                object: `${decision === 'removed' ? 'أزالت الإدارة التقييم من معدلك' : 'أبقت الإدارة التقييم'} — ${note.trim()}`,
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

  // اعتراض على «لم يحضر» (ر-أ4): ثبّته أو ألغِه — بملاحظة.
  return (
    <Sheet label="اعتراض على «لم يحضر»" onDismiss={askClose} size="full">
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">{`سجّل ${projectNameOf(b)} أن السائق لم يحضر، واعترض السائق. بالإلغاء لا يُحتسب عليه ويبقى الحجز «لم يكتمل» بلا إشارة.`}</p>
        <Radio
          label="القرار"
          items={
            [
              { value: 'uphold', label: 'ثبّت «لم يحضر»' },
              { value: 'cancel', label: 'ألغِ «لم يحضر»' },
            ] as const
          }
          value={decision}
          onChange={setDecision}
        />
        <TextArea label="ملاحظة" value={note} onChange={setNote} caption="إلزامية — تصل الطرفين." />
        <ActionBar
          label="أرسل القرار"
          disabled={!decision || note.trim().length < 2}
          onPress={() => {
            if (!decision) return;
            dispatch({ type: 'admin/noShowDecision', bookingId: b.id, uphold: decision === 'uphold', note: note.trim() });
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

/* ── A-15: المشروع ──────────────────────────────────────────────────── */

export function AdminProjectScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const id = state.delivery.adminProjectId;
  const project = PROJECTS.find((p) => p.id === id);
  const [part, setPart] = useState<'bookings' | 'signals' | 'log'>('bookings');
  const [stopping, setStopping] = useState(false);
  const [reason, setReason] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [confirmRestore, setConfirmRestore] = useState(false);

  if (!project) {
    return (
      <div className="sim-screen" data-sim-screen-body="adminProject">
        <SubBar name="المشروع" />
        <div className="sim-screen__body">
          <EmptyState label="لم نجد هذا المشروع." />
        </div>
      </div>
    );
  }
  const bookings = state.bookings.filter((b) => b.project === project.id);
  const location = state.delivery.projectLocations[project.id];
  const signal = ADMIN_SIGNALS.find((s) => s.ref === project.id && s.kind === 'project');
  const ignored = signal ? state.admin.ignoredSignals.includes(signal.ref) : true;
  const suspended = state.admin.suspendedProjects.includes(project.id);
  // صفحة الفحص (بمنطق A-07): ما يُلغى وما يستمر.
  const toCancel = bookings.filter((b) => b.state === 'awaitingDriver' || b.state === 'awaitingPriceApproval');
  const confirmed = bookings.filter((b) => b.state === 'confirmed' || b.state === 'withDriver');
  // السجل: أفعال الإدارة على هذا المشروع (تنبيهات وقرارات إغلاق).
  const log = [
    ...state.admin.alerts.filter((a) => a.to === 'owner').map((a) => `تنبيه أُرسل: ${a.text}`),
    ...bookings
      .filter((b) => state.admin.closed[b.id])
      .map(
        (b) =>
          `أُغلق الحجز ${bookingNumber(b.id)}: ${state.admin.closed[b.id]!.outcome === 'done' ? 'مكتمل' : 'لم يكتمل'} — ${state.admin.closed[b.id]!.note}`,
      ),
  ];

  const parts: readonly SegmentOption[] = [
    { value: 'bookings', label: `الحجوزات (${bookings.length})` },
    { value: 'signals', label: `الإشارات (${signal && !ignored ? signal.signals : 0})` },
    { value: 'log', label: `السجل (${log.length})` },
  ];

  return (
    <div className="sim-screen" data-sim-screen-body="adminProject">
      <SubBar name="المشروع" />
      <div className="sim-screen__body">
        {/* الرأس: المشروع وصاحبه وحالته (مواصفة A-15) — بلا أرقام مانج (0.6). */}
        <div className="sim-entity-header">
          <EntityMark size="lg" value={project.name} />
          <div className="sim-entity-header__col">
            <p className="sim-entity-header__name">{project.name}</p>
            <p className="sim-delivery-empty__line">
              {`${project.role} · ${location ? `${location.governorate} · ${location.area}` : 'بلا موقع محفوظ'}`}
            </p>
            <p className="sim-account-notif">
              {suspended ? <StatusBadge tone="problem" label="موقوف عن الحجز" /> : <StatusBadge tone="done" label="يعمل" />}
            </p>
          </div>
        </div>

        <div className="sim-admin-links" role="group" aria-label="إجراءات المشروع">
          <Button variant="secondary" onPress={() => dispatch({ type: 'ui/openSheet', id: `adminAlertProject:${project.id}` })}>
            نبّه
          </Button>
          {suspended ? (
            <Button variant="secondary" onPress={() => setConfirmRestore(true)}>
              أعد حجز التوصيل
            </Button>
          ) : (
            <Button variant="secondary" onPress={() => setStopping(true)}>
              أوقف حجز التوصيل
            </Button>
          )}
          {signal && !ignored ? (
            <Button variant="text" onPress={() => dispatch({ type: 'admin/signalIgnore', party: signal.ref })}>
              تجاهل إشاراته
            </Button>
          ) : null}
        </div>

        <SegmentedControl leading={parts} value={part} onChange={(v) => setPart(v as typeof part)} label="أجزاء المشروع" />

        {part === 'bookings' ? (
          bookings.length === 0 ? (
            <EmptyState label="لا حجوزات لهذا المشروع." />
          ) : (
            <Surface>
            {/* R2-C5 (جهة الشاشة): الشرح يعلن أي الصفوف يفتح — «لدى
                الإدارة» وحدها تفتح تفاصيلها، والبقية صفوف قراءة. */}
            <p className="sim-form-section__caption">يُفتح ما لدى الإدارة فقط.</p>
            {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
            <div className="sim-rows">
              {bookings.map((b) => (
                <ObjectRow
                  key={b.id}
                  label={`الحجز ${bookingNumber(b.id)}`}
                  caption={`${dayDisplay(b.events.requestedAt)} · ${bookingStateWord(b)}`}
                  onPress={
                    b.state === 'withAdmin'
                      ? () => {
                          dispatch({ type: 'admin/openBooking', id: b.id });
                          dispatch({ type: 'ui/navigate', screen: 'adminBooking', kind: 'forward' });
                        }
                      : undefined
                  }
                />
              ))}
            </div>
            </Surface>
          )
        ) : part === 'signals' ? (
          signal && !ignored ? (
            <Well>
              <KeyValueList
                items={[
                  { label: 'إشارات خلال 30 يوماً', value: String(signal.signals) },
                  { label: 'حجوزات في الفترة نفسها', value: String(signal.bookings) },
                ]}
              />
            </Well>
          ) : (
            <EmptyState label="لا إشارات معلّمة الآن." />
          )
        ) : log.length === 0 ? (
          <EmptyState label="لا سجل إدارة بعد." />
        ) : (
          <Surface>
          {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
          <div className="sim-rows">
            {log.map((line, i) => (
              <ObjectRow key={i} label={line} />
            ))}
          </div>
          </Surface>
        )}

        {/* صفحة فحص الإيقاف (بمنطق A-07 — مواصفة A-15). */}
        {stopping ? (
          <>
            <Section label="افحص قبل التأكيد">
              <Surface>
                <div className="sim-rows">
                  <ObjectRow label="طلبات ستُلغى" caption="لم يُرد عليها سائقون بعد." value={String(toCancel.length)} />
                  <ObjectRow
                    label="حجوزات تستمر"
                    caption="مؤكدة — يمكن لسائقها إلغاؤها دون أن يُحتسب عليها."
                    value={String(confirmed.length)}
                  />
                </div>
              </Surface>
            </Section>
            <TextArea label="السبب" value={reason} onChange={setReason} caption="إلزامي — يصل صاحب المشروع." />
            <SimActionBar>
              <ActionBar label="أوقف حجز التوصيل" onPress={() => setConfirm(true)} disabled={reason.trim().length < 2} />
            </SimActionBar>
            {confirm ? (
              <ConfirmSheet
                label={`أوقف حجز التوصيل لـ${project.name}؟`}
                caption={`تُلغى ${arabicCount(toCancel.length, { one: 'طلب', two: 'طلبان', few: 'طلبات', many: 'طلبًا' })} لم يُرد عليها، ولا يستطيع صاحبه حجز توصيل جديد حتى تُعيد التفعيل. يصله السبب إشعاراً.`}
                value="أوقف حجز التوصيل"
                onPress={() => {
                  dispatch({ type: 'admin/stopProjectDelivery', projectId: project.id, reason: reason.trim() });
                  setStopping(false);
                  setConfirm(false);
                }}
                onDismiss={() => setConfirm(false)}
              />
            ) : null}
          </>
        ) : null}
      </div>
      {confirmRestore ? (
        <ConfirmSheet
          destructive={false}
          label={`أعد حجز التوصيل لـ${project.name}؟`}
          caption="يعود صاحبه إلى حجز التوصيل، ويصله إشعار."
          value="أعد حجز التوصيل"
          onPress={() => {
            dispatch({ type: 'admin/restoreProjectDelivery', projectId: project.id });
            setConfirmRestore(false);
          }}
          onDismiss={() => setConfirmRestore(false)}
        />
      ) : null}
    </div>
  );
}
