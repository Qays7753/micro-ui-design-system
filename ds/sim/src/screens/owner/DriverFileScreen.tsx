/**
 * DriverFileScreen — O-04 ملف السائق (التوصيل 3.3 الجزء 8، وخطة
 * التطبيق 1.2): يقرر صاحب المشروع إن كان يثق بهذا السائق.
 *
 * - **رأس الكيان (C5، وخطة 1.2):** `EntityMark` 64 بصورته، والاسم
 *   والرقم الثابت، والتقييم بجانبهما — **لا `PageHeader` يكرر الاسم
 *   (ل7، والقرار 28): الاسم هنا وحده.**
 * - **كتلة السمعة (2.2.9):** المقاييس الصغيرة داخل `Surface` واحد
 *   (ب3 — لا صفوف عائمة على الأرضية).
 * - **P13:** الخطوط والأسعار جداول قيم — و**P12 التقييمات** آخر
 *   الشاشة: صف نجومه وجملته وصاحبه وتاريخه.
 * - `ContactBar` بالرقم بلا رسالة جاهزة (لا حجز بعد)، و«أوقف
 *   الطلبات» شريط معلومة، والموقوف وغير المقبول «غير متاح» (V-02).
 *   القلب مفضّلة حقيقية عبر المخفّض (في نهاية الشريط).
 * - `more`† في الشريط لأفعال الملف الثانوية (القرار 35) **ينتظر
 *   المكتبة الجديدة** (K1/A4 — ds-v0.8.0) — غير مبنيّ هنا.
 */
import {
  ActionBar,
  Button,
  ContextBar,
  ContactBar,
  EntityMark,
  Gallery,
  IconButton,
  InlineBanner,
  KeyValueList,
  Money,
  ObjectRow,
  RatingStars,
  Section,
  Surface,
  Well,
  MetricSmall,
  BackIcon,
  FavoriteIcon,
  AskButton,
  Sheet,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { DRIVER_REVIEWS, driverNumber } from '../../data/bookings';
import { moneyText } from '../parts';
import type { BookingDriver } from '../../data/bookings';
import { driverPhoto, driverVehiclePhotoUrls } from '../../delivery/parts';
import { initialDraftFor } from '../../delivery/drafts';
import { SCREEN_NAMES } from '../../texts';
import { SimActionBar } from '../../shell/SimActionBar';

// المسودة وموقع المشروع انتقلا إلى delivery/drafts.ts (تشاركهما O-14
// و«أرسل لسائق آخر» و«احجز الطلب نفسه») — يُعاد تصديرهما لاستدعائهما القائم.
export { initialDraftFor } from '../../delivery/drafts';

/** موقع المشروع ومسودته يعيشان في delivery/drafts.ts الآن (فوق). */

export function DriverFileScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [moreOpen, setMoreOpen] = useState(false);
  const driver = state.bookingDrivers.find((d) => d.id === state.delivery.openDriverId);
  const prevName = SCREEN_NAMES[state.ui.prevScreen ?? 'delivery'] ?? 'التوصيل';

  if (!driver) {
    return (
      <div className="sim-screen" data-sim-screen-body="driverFile">
        <ContextBar
          label="ملف السائق"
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
      {/* K1.1 الفرعي + القرار 35: رجوع، والمربع، والقلب (O-04 في النهاية
          ما عدا الزاوية)، و«اسأل»، وmore† في الزاوية من المكتبة — يفتح
          ورقة أفعال الملف الثانوية (مشاركة الملف بنمط D-13). */}
      <ContextBar
        label="ملف السائق"
        leading={
          <IconButton label={`رجوع إلى ${prevName}`} onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          <>
            <IconButton
              label={driver.favorite ? `أزل ${driver.name} من المفضلين` : `أضف ${driver.name} إلى المفضلين`}
              onPress={() => dispatch({ type: 'driver/favorite', driverId: driver.id })}
            >
              <FavoriteIcon size={24} weight={driver.favorite ? 'fill' : 'regular'} />
            </IconButton>
            <AskButton
              selected={state.ui.askUnread}
              onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
            />
          </>
        }
        onMore={() => setMoreOpen(true)}
      />
      {moreOpen ? (
        <Sheet label="أفعال الملف" onDismiss={() => setMoreOpen(false)}>
          <div className="sim-sheet__body">
            <ObjectRow
              label="شارك ملف السائق"
              caption={driver.name}
              leading={false}
              onPress={() => {
                setMoreOpen(false);
                void (async () => {
                  const text = `ملف السائق ${driver.name} (${driverNumber(driver.id)}) على مايكرو.`;
                  try {
                    if (navigator.share) await navigator.share({ text });
                    else await navigator.clipboard.writeText(text);
                  } catch {
                    // المشاركة اختيارية — الإلغاء ليس خطأ.
                  }
                })();
              }}
            />
          </div>
        </Sheet>
      ) : null}
      <div className="sim-screen__body">
        {/* ل7/القرار 28: لا `PageHeader` — رأس الكيان يحمل الاسم وحده. */}
        {unavailable ? (
          // «غير متاح» (قرار 14): الصورة والاسم فقط، بلا سبب. DELIVERY-PHOTOS-R4:
          // الصندوق 1:1 محجوز دائماً والصورة إن وُجدت، والحرف بديل عند
          // الغياب أو الفشل (2.1.6 — الصورة الحقيقية، لا SVG بيانات).
          <div className="sim-delivery-empty">
            <UnavailableDriverPhoto driver={driver} />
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
  // القرار 76: صور المركبة (فارغة للسائق بلا صورة سيارة — لا معرض).
  const vehiclePhotos = driverVehiclePhotoUrls(driver).map((value) => ({
    value,
    caption: `سيارة ${driver.name}`,
  }));
  // محافظة المشروع لترتيب الأسعار — من موقعه المحفوظ (O-06).
  const projectGov = state.delivery.projectLocations[state.project]?.governorate ?? '';
  const rating = 'isNew' in driver.rating ? null : driver.rating;
  // التقييمات المكتوبة (P12) — تقييم المعدّل نفسه في رأس الكيان.
  const reviews = DRIVER_REVIEWS[driver.id] ?? [];

  return (
    <>
      {/* رأس الكيان (C5، وخطة 1.2): العلامة 64 بصورته، والاسم والرقم
          الثابت، والتقييم بجانبهما — لا صورة كاملة العرض بعد اليوم ولا
          PageHeader يكرر الاسم. */}
      <div className="sim-entity-header">
        <EntityMark size="lg" src={driverPhoto(driver)} value={driver.name} />
        <div className="sim-entity-header__col">
          <p className="sim-entity-header__name">
            {driver.name} <span className="sim-driverfile-number">{`السائق ${driverNumber(driver.id)}`}</span>
          </p>
          {rating ? (
            <p className="sim-entity-header__rating">
              <RatingStars mode="display" value={rating.value} />
              <span className="sim-entity-header__ratingnum">{rating.value.toFixed(1)}</span>
              <span className="sim-entity-header__ratingcount">{rating.count} تقييماً</span>
            </p>
          ) : (
            <p className="sim-entity-header__ratingcount">سائق جديد — لا تقييمات كافية بعد.</p>
          )}
          {/* نوع السيارة والمنزل — رقم اللوحة لا يظهر. C2.4/البند 104:
              الفاصل والفاصلة ملحومان nbsp بما حولهما فلا يبدأ أحدهما سطراً. */}
          <p className="sim-driverfile-meta">
            {`${driver.vehicle.kind}\u00A0·\u00A0من ${driver.home.area}،\u00A0${driver.home.governorate}`}
          </p>
        </div>
      </div>

      {/* القرار 76: صورة السيارة بعد هوية السائق — Gallery بنسبة 4:3
          فيها صورة السيارة أو صورتاه إن وُجدتا (نسبة المعرض محجوزة قبل
          وصول الصورة فلا يقفز التخطيط)، وبلا صورة سيارة لا معرض. */}
      {vehiclePhotos.length ? (
        <div className="sim-driverfile-vehicle">
          <Gallery items={vehiclePhotos} />
        </div>
      ) : null}

      {/* كتلة السمعة (2.2.9) داخل سطح واحد (ب3 — الخطة 1.2). */}
      <div className="sim-driverfile-reputation">
        <Surface>
          <div className="sim-driverfile-metrics">
            <MetricSmall size="sm" label="التوصيلات" value={String(rating ? rating.deliveries : 0)} />
            <MetricSmall size="sm" label="أكمل" value={rating ? String(rating.deliveries) : '—'} />
            <MetricSmall size="sm" label="سائق منذ" value="11/2026" />
          </div>
        </Surface>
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

      {/* البند 7: خطوطه الثابتة (P13 — جدول قيم لكل خط). */}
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

      {/* البند 9: أسعاره — مسار ثم سعر الاتجاهين، وأسعار محافظة المشروع أولًا (P13). */}
      <Section label="أسعاره">
        <Well>
          <KeyValueList
            items={[
              ...driver.routes
                .filter((r) => r.price != null)
                .sort(
                  (a, b) =>
                    Number(b.fromGovernorate === projectGov) - Number(a.fromGovernorate === projectGov),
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

      {/* الخطة 1.2: التقييمات (P12) — صف نجومه وجملته وصاحبه وتاريخه.
          معدّله نفسه في رأس الكيان أعلاه (ج1: لا مرتين). */}
      <Section label="التقييمات">
        {reviews.length ? (
          <Surface>
            <div className="sim-rows">
              {reviews.map((rev) => (
                <ObjectRow
                  key={`${rev.reviewer}-${rev.date}`}
                  label={rev.text}
                  caption={`${rev.reviewer} ${rev.date}`}
                  trailing={<RatingStars mode="display" value={rev.stars} />}
                />
              ))}
            </div>
          </Surface>
        ) : (
          <p className="sim-delivery-empty__line">لا تقييمات مكتوبة بعد.</p>
        )}
      </Section>

      {/* الحالة: أوقف الطلبات [قرار 14] — وO-16: إيقاف حجز التوصيل
          للمشروع كله (شريط problem مثبت). */}
      {paused ? (
        <InlineBanner tone="info" label={`لا يستقبل ${driver.name} طلبات الآن.`} />
      ) : null}
      {state.toggles.deliverySuspended ? (
        <InlineBanner tone="waiting" label="أُوقف حجز التوصيل لمشروعك: مراجعة بيانات المشروع." />
      ) : null}

      {/* البند 11: زر الحجز باسم السائق (الخطة 1.2: «احجز {الاسم}») —
          الزائر يفتح بوابة الدخول (V-03: «احجز توصيلاً»). SimActionBar
          يقيس ارتفاع الشريط فيحجز نهاية الجسم مساحته (P6.2). O-16:
          الحجز موقوف للمشروع — الزر معطل ونصه يتغير. */}
      {state.toggles.deliverySuspended && !guest ? (
        <SimActionBar>
          <ActionBar label="الحجز موقوف" disabled onPress={() => {}} />
        </SimActionBar>
      ) : guest ? (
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
            label={`احجز ${driver.name}`}
            onPress={() => {
              // مسودة جديدة: لا يلغي أي حجز قائم (editOf نظيف).
              dispatch({ type: 'delivery/editOf', bookingId: null });
              dispatch({
                type: 'delivery/draft',
                draft: initialDraftFor(driver.id, state.project, state.delivery.projectLocations[state.project] ?? null),
              });
              dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'driverFile' });
            }}
          />
        </SimActionBar>
      )}
    </>
  );
}

/** صورة «غير متاح الآن» (V-02/O-04، والجرد DELIVERY-PHOTOS-R4 الموضع 5):
 *  الصندوق 1:1 بعرض المحتوى وأقصاه 320 محجوز بالنسبة قبل وصول الصورة
 *  فلا يقفز التخطيط، وداخله الصورة الحقيقية إن وُجدت، وعند الغياب
 *  (الحالة المقصودة «بلا صورة») أو فشل تحميلها الحرف البديل بلون
 *  entity-fg على entity-bg وحجم type.entity-initial.size-by-mark.photo
 *  (2.1.6) — مثل مكوّني المكتبة تماماً (EntityMark/DriverCard). */
function UnavailableDriverPhoto({ driver }: { driver: BookingDriver }) {
  const src = driverPhoto(driver);
  const [failed, setFailed] = useState(false);
  return (
    <div className="sim-driverfile-photo">
      {src && !failed ? (
        <img
          className="sim-driverfile-photo__img"
          src={src}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="sim-driverfile-photo__initial" aria-hidden="true">
          {driver.name.trim().replace(/^ال/, '').charAt(0)}
        </span>
      )}
    </div>
  );
}
