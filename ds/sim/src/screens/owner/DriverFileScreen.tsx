/**
 * DriverFileScreen — O-04 ملف السائق (المجموعة 4، مواصفة 3.3 الجزء 8):
 * يقرر صاحب المشروع إن كان يثق بهذا السائق — الصورة كبيرة (الوجه هو
 * الثقة)، والاسم والرقم الثابت، وكتلة السمعة (2.2.9)، وContactBar بالرقم
 * بلا رسالة جاهزة (لا حجز بعد)، وخطوطه الثابتة بيومها ومسارها ووقت جلبها،
 * والمحافظات التي يوصّل إليها، وأسعاره للاتجاهين — ثم ActionBar «احجز
 * توصيلاً» يفتح نموذج الحجز (O-05) معبّأ السائق.
 *
 * الحالات: «أوقف الطلبات» شريط معلومة وزر معطّل «لا يستقبل طلبات»،
 * والموقوف وغير المقبول حالة «غير متاح» (V-02). القلب مفضّلة حقيقية عبر
 * المخفّض (في PageHeader trailing — ContextBar المكتبة بلا خانة نهاية
 * حرة، ولا يُبنى مكوّن داخل المحاكاة).
 */
import {
  ActionBar,
  Button,
  ContextBar,
  ContactBar,
  IconButton,
  InlineBanner,
  KeyValueList,
  Money,
  PageHeader,
  Section,
  StatusBadge,
  Surface,
  Well,
  MetricSmall,
  BackIcon,
  FavoriteIcon,
  RatingIcon,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { driverNumber } from '../../data/bookings';
import { moneyText } from '../parts';
import type { BookingDriver } from '../../data/bookings';
import { driverPhoto } from '../../delivery/parts';
import type { BookingDraft } from '../../delivery/types';
import { SCREEN_NAMES } from '../../texts';
import { SimActionBar } from '../../shell/SimActionBar';

/** موقع المشروع من بيانات المحاكاة (نفس قيم طبقة الحجوزات). */
export const PROJECT_LOCATION: Record<'yasmine' | 'reef', { governorate: string; area: string; address: string }> = {
  yasmine: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الورشة خلف المخابز' },
  reef: { governorate: 'عمّان', area: 'تلاع العلي', address: 'مجمع الصالون، المدخل الخلفي' },
};

/** مسودة ابتدائية لسائق ومشروع (O-05 يفتح معبّأ السائق وموقع المشروع). */
export function initialDraftFor(driverId: string, project: 'yasmine' | 'reef'): BookingDraft {
  const loc = PROJECT_LOCATION[project];
  return {
    driverId,
    kind: 'toCustomer',
    from: { ...loc, contactName: '', contactPhone: '', isProjectLocation: true },
    to: { governorate: '', area: '', address: '', recipientName: '', recipientPhone: '' },
    readyDate: '2026-11-27',
    readyTime: '16:00',
    deliveryDate: '2026-11-27',
    arrival: null,
    load: { category: 'أقمشة', weight: '', pieces: 1, description: '' },
    cod: null,
    notes: '',
  };
}

export function DriverFileScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const driver = state.bookingDrivers.find((d) => d.id === state.delivery.openDriverId);
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'delivery'] ?? 'التوصيل';

  if (!driver) {
    return (
      <div className="sim-screen" data-sim-screen-body="driverFile">
        <ContextBar
          label="شريط السياق"
          leading={
            <IconButton label={`رجوع إلى ${prevName}`} onPress={() => dispatch({ type: 'ui/back' })}>
              <BackIcon size={20} />
            </IconButton>
          }
        />
        <div className="sim-screen__body">
          <p className="sim-delivery-empty__line">لم نجد هذا السائق.</p>
        </div>
      </div>
    );
  }

  const unavailable = driver.status === 'suspended' || driver.status === 'rejected' || driver.status === 'pendingReview';

  return (
    <div className="sim-screen" data-sim-screen-body="driverFile">
      {/* O-04 البند 1: رجوع، والقلب في النهاية (يعيش في PageHeader
          trailing — تركيب من خانات المكتبة الحقيقية). */}
      <ContextBar
        label="شريط السياق"
        leading={
          <IconButton label={`رجوع إلى ${prevName}`} onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          <IconButton
            label={driver.favorite ? `أزل ${driver.name} من المفضلين` : `أضف ${driver.name} إلى المفضلين`}
            onPress={() => dispatch({ type: 'driver/favorite', driverId: driver.id })}
          >
            <FavoriteIcon size={24} weight={driver.favorite ? 'fill' : 'regular'} />
          </IconButton>
        }
      />
      <div className="sim-screen__body">
        <PageHeader label={driver.name} />
        {unavailable ? (
          // «غير متاح» (قرار 14): الصورة والاسم فقط، بلا سبب.
          <div className="sim-delivery-empty">
            <img className="sim-driverfile-photo" src={driverPhoto(driver)} alt="" />
            <p>هذا السائق غير متاح الآن.</p>
            <Button variant="secondary" onPress={() => dispatch({ type: 'ui/back' })}>
              اعرض سائقين آخرين
            </Button>
          </div>
        ) : (
          <DriverFileBody driver={driver} />
        )}
      </div>
    </div>
  );
}

/** جسم الملف (V-02 يعيد استعماله بحالة الزائر — بلا أرقام هواتف). */
export function DriverFileBody({ driver, guest = false }: { driver: BookingDriver; guest?: boolean }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const paused = driver.status === 'paused';
  const rating = 'isNew' in driver.rating ? null : driver.rating;

  // «يوصّل إلى»: اتحاد محافظات خطوطه ومحافظته (من نموذج البيانات — لا
  // قائمة مستقلة في الملف).
  const deliversTo = [...new Set([driver.home.governorate, ...driver.routes.flatMap((r) => [r.fromGovernorate, ...r.toGovernorates.split('،')])])];

  return (
    <>
      {/* البند 2: الصورة 1:1 بعرض المحتوى وأقصاه size.profile-photo-max. */}
      <img className="sim-driverfile-photo" src={driverPhoto(driver)} alt="" />
      {/* البند 3: الاسم والرقم الثابت. */}
      <p className="sim-driverfile-name">
        {driver.name} <span className="sim-driverfile-number">{`السائق ${driverNumber(driver.id)}`}</span>
      </p>
      {/* البند 4: نوع السيارة والمنزل — رقم اللوحة لا يظهر. */}
      <p className="sim-driverfile-meta">
        {driver.vehicle.kind} · من {driver.home.area}، {driver.home.governorate}
      </p>

      {/* البند 5: كتلة السمعة (2.2.9). */}
      <div className="sim-driverfile-reputation">
        {rating ? (
          <>
            <p className="sim-driverfile-rating">
              <RatingIcon size={24} weight="fill" /> <span className="sim-driverfile-ratingvalue">{rating.value.toFixed(1)}</span>
            </p>
            <p className="sim-driverfile-ratingcount">{rating.count} تقييماً</p>
            <div className="sim-driverfile-metrics">
              <MetricSmall size="sm" label="التوصيلات" value={String(rating.deliveries)} />
              <MetricSmall size="sm" label="أكمل" value={`${rating.deliveries}`} />
              <MetricSmall size="sm" label="سائق منذ" value="11/2026" />
            </div>
          </>
        ) : (
          <>
            <StatusBadge tone="info" label="سائق جديد" />
            <p className="sim-driverfile-ratingcount">لا تقييمات كافية بعد.</p>
            <div className="sim-driverfile-metrics">
              <MetricSmall size="sm" label="التوصيلات" value="0" />
              <MetricSmall size="sm" label="أكمل" value="—" />
              <MetricSmall size="sm" label="سائق منذ" value="11/2026" />
            </div>
          </>
        )}
      </div>

      {/* البند 6: التواصل (2.2.11) — بلا رسالة جاهزة (لا حجز بعد).
          الزائر: الرقم لا يُرسل أصلاً — رابط «سجّل الدخول لترى الرقم». */}
      {guest ? (
        <Well>
          <KeyValueList
            items={[
              { label: 'الهاتف', value: 'سجّل الدخول لترى الرقم' },
            ]}
          />
        </Well>
      ) : (
        <ContactBar value={driver.phone} label={driver.name} showNumber />
      )}

      {/* البند 7: خطوطه الثابتة. */}
      <Section label="خطوطه الثابتة">
        {driver.routes.length ? (
          driver.routes.map((r, i) => (
            <Surface key={i}>
              <KeyValueList
                items={[
                  { label: 'الأيام', value: r.days },
                  { label: 'المسار', value: `${r.fromGovernorate} ← ${r.toGovernorates}` },
                  { label: 'الجلب', value: r.pickupTime },
                ]}
              />
            </Surface>
          ))
        ) : (
          <p className="sim-delivery-empty__line">لا خطوط ثابتة لديه. يوصّل حسب الطلب.</p>
        )}
      </Section>

      {/* البند 8: يوصّل إلى — شارات محايدة غير قابلة للضغط. */}
      <Section label="يوصّل إلى">
        <div className="sim-driverfile-badges">
          {deliversTo.map((g) => (
            <StatusBadge key={g} tone="neutral" label={g} />
          ))}
        </div>
      </Section>

      {/* البند 9: أسعاره — مسار ثم سعر الاتجاهين، وأسعار محافظة المشروع أولًا. */}
      <Section label="أسعاره">
        <Well>
          <KeyValueList
            items={[
              ...driver.routes
                .filter((r) => r.price != null)
                .sort((a, b) =>
                  Number(b.fromGovernorate === PROJECT_LOCATION[state.project].governorate) -
                  Number(a.fromGovernorate === PROJECT_LOCATION[state.project].governorate),
                )
                .map((r) => ({
                  label: `${r.fromGovernorate} ← ${r.toGovernorates}`,
                  value: <Money value={moneyText(r.price!)} mode="compact" />,
                })),
            ]}
          />
          <p className="sim-delivery-empty__line">السعر للاتجاهين. لطريق غير موجود هنا، يحدد السائق السعر.</p>
        </Well>
      </Section>

      {/* البند 10: يوم كامل — لا يعلنه أحد في نموذج البيانات (D-02.7
          ليس في المحاكاة) فلا يُبتدع قسم بلا بيانات. */}

      {/* الحالة: أوقف الطلبات [قرار 14]. */}
      {paused ? (
        <InlineBanner tone="info" label={`لا يستقبل ${driver.name} طلبات الآن.`} />
      ) : null}

      {/* البند 11: زر الحجز — الزائر يفتح بوابة الدخول (V-03). SimActionBar
          يقيس ارتفاع الشريط فيحجز نهاية الجسم مساحته (P6.2). */}
      {guest ? (
        <SimActionBar>
          <ActionBar
            label="احجز توصيلاً"
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'guestLogin' })}
          />
        </SimActionBar>
      ) : paused ? (
        <SimActionBar>
          <ActionBar label="لا يستقبل طلبات" disabled onPress={() => {}} />
        </SimActionBar>
      ) : (
        <SimActionBar>
          <ActionBar
            label="احجز توصيلاً"
            onPress={() => {
              dispatch({ type: 'delivery/draft', draft: initialDraftFor(driver.id, state.project) });
              dispatch({ type: 'ui/openSheet', id: 'bookingForm' });
            }}
          />
        </SimActionBar>
      )}
    </>
  );
}
