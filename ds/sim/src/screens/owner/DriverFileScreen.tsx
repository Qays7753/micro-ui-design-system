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
  BackIcon,
  SaveIcon,
  AskButton,
  Sheet,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { BarLogo } from '../../shell/BarLogo';
import { DRIVER_REVIEWS, driverNumber } from '../../data/bookings';
import { moneyText } from '../parts';
import type { BookingDriver } from '../../data/bookings';
import { driverPhoto, driverVehiclePhotoUrls } from '../../delivery/parts';
import { initialDraftFor } from '../../delivery/drafts';
import { askVoiceLongPress } from '../../ask/voice';
import { SCREEN_NAMES } from '../../texts';
import { SimActionBar } from '../../shell/SimActionBar';
import { EntityApprovedIcon, RatingIcon } from '@micro/ds';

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
      {/* K1.1 الفرعي + القرار 35: رجوع، والمربع، وعلامة الحفظ (O-04 في النهاية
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
              label={driver.favorite ? `أزل ${driver.name} من المحفوظين` : `احفظ ${driver.name}`}
              onPress={() => dispatch({ type: 'driver/favorite', driverId: driver.id })}
            >
              <SaveIcon size={24} weight={driver.favorite ? 'fill' : 'regular'} />
            </IconButton>
            {/* أمر الجولة 3 البند 6: الشاشة مشتركة (المالك من الدليل
                والسائق من «اعرض ملفي») — المالك في كل صفحاته كما هو
                (زر اسأل التفاعلي)، والسائق والمراجع شعار ساكن. */}
            {state.role && state.role !== 'owner' ? (
              <BarLogo />
            ) : (
              <AskButton
                selected={state.ui.askUnread}
                onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
                onLongPress={() => askVoiceLongPress(dispatch)}
              />
            )}
          </>
        }
        onMore={() => setMoreOpen(true)}
      />
      {moreOpen ? (
        <Sheet label="أفعال الملف" variant="choice" onDismiss={() => setMoreOpen(false)}>
          <div className="sim-sheet__body">
            {/* ف6/79و: الرقم الداخلي إلى هنا — لا يقرر به أحد في
                الرأس. و«انسخ الرقم» بديل عرضه خاماً في الصفحة. */}
            <ObjectRow
              label={`رقم السائق ${driverNumber(driver.id)}`}
              caption="رقم داخلي للتتواصل مع الدعم"
              leading={false}
            />
            <ObjectRow
              label="انسخ الرقم"
              caption={driver.phone}
              leading={false}
              onPress={() => {
                setMoreOpen(false);
                void navigator.clipboard?.writeText(driver.phone);
              }}
            />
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

  /* §4: الأسعار مرتبة — خط المحافظة المحلية أولًا. الخطوط بلا سعر
   * لا صفوف (ف14: لا صندوق فارغ). */
  const pricedRoutes = driver.routes.filter((r) => r.price != null);
  const sortedRoutes = [...pricedRoutes].sort(
    (a, b) => Number(b.fromGovernorate === projectGov) - Number(a.fromGovernorate === projectGov),
  );

  return (
    <>
      {/* رأس الكيان (C5، وخطة 1.2): العلامة 64 بصورته، والاسم والرقم
          الثابت، والتقييم بجانبهما — لا صورة كاملة العرض بعد اليوم ولا
          PageHeader يكرر الاسم. */}
      {/* 79و/§4 (ف6): «السائق 1050» خرج من الرأس — رقم داخلي لا
          يقرر به أحد؛ انتقل إلى قائمة ⋯ («رقم السائق 1050»). */}
      <div className="sim-entity-header">
        <EntityMark size="lg" src={driverPhoto(driver)} value={driver.name} />
        <div className="sim-entity-header__col">
          <p className="sim-entity-header__name">{driver.name}</p>
          {rating ? (
            /* ف16: نجمة واحدة (Star Fill بلون text-primary) ثم الرقم
               label-strong ثم العدد caption — لا خمس نجوم مرسومة
               لتقييم 4.1 (تُقرأ «4 من 5» قبل الرقم نفسه). */
            <p className="sim-entity-header__rating">
              <span className="sim-driverfile-star" aria-hidden="true">
                <RatingIcon size={16} weight="fill" />
              </span>
              <span className="sim-entity-header__ratingnum">{rating.value.toFixed(1)}</span>
              <span className="sim-entity-header__ratingcount">{`(${rating.count} تقييمات)`}</span>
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

      {/* §4 «السيارة»: بعد المعرض صفا مفتاح وقيمة — النوع والحمولة
          (carries من البيانات). */}
      <Section label="السيارة">
        <Surface>
          <KeyValueList
            items={[
              { label: 'النوع', value: driver.vehicle.kind },
              { label: 'الحمولة', value: `حتى ${driver.vehicle.carries}` },
            ]}
          />
        </Surface>
      </Section>

      {/* §4 «الوثائق»: صف لكل وثيقة — علامة الموافقة بلون brand-text
          حين تُوثّق (تُقرأ «موثّقة») وساعة حين تنتظر («قيد المراجعة»).
          الوثائق هنا من حالة السائق المتاحة (المحاكاة تُوثّق الكل
          للسائقين المدرجين — D-02.3 عند السائق نفسه). */}
      <Section label="الوثائق">
        <Surface>
          <KeyValueList
            items={[
              {
                label: 'رخصة القيادة',
                value: (
                  <span className="sim-driverfile-doc">
                    <EntityApprovedIcon size={20} />
                    موثّقة
                  </span>
                ),
              },
              {
                label: 'ترخيص المركبة',
                value: (
                  <span className="sim-driverfile-doc">
                    <EntityApprovedIcon size={20} />
                    موثّق
                  </span>
                ),
              },
            ]}
          />
        </Surface>
      </Section>

      {/* كتلة السمعة (2.2.9) داخل سطح واحد (ب3 — الخطة 1.2). */}
      {/* §4 «الحقائق»: Surface واحد بثلاث خلايا متساوية بلا فواصل
          عمودية — القيمة body-strong (لا number-lg: هذه حقائق لا
          أرصدة) والاسم caption فوقها. ف3: «أكمل 12» حُذفت (الرقم
          نفسه مرتين لا يقول شيئًا) — «الإكمال» نسبة 100%. ف17:
          «يعمل منذ» بتاريخ باسم الشهر لا 11/2026 بخط الأرقام.
          بلا تقييمات بعد: الخلية تقول «جديد». */}
      <div className="sim-driverfile-reputation">
        <Surface>
          <div className="sim-driverfile-facts">
            <div className="sim-driverfile-fact">
              <span className="sim-driverfile-fact-label">التوصيلات</span>
              <span className="sim-driverfile-fact-value">{rating ? rating.deliveries : '—'}</span>
            </div>
            <div className="sim-driverfile-fact">
              <span className="sim-driverfile-fact-label">الإكمال</span>
              <span className="sim-driverfile-fact-value">{rating ? '100%' : '—'}</span>
            </div>
            <div className="sim-driverfile-fact">
              <span className="sim-driverfile-fact-label">يعمل منذ</span>
              <span className="sim-driverfile-fact-value">{rating ? 'تشرين 2' : 'جديد'}</span>
            </div>
          </div>
        </Surface>
      </div>

      {/* 79و: رقم الهاتف لا يظهر خاماً في الصفحة — الاتصال من زر
          «اتصال» في ActionBar (أدناه) و«انسخ الرقم» في قائمة ⋯.
          الزائر: لا أزرار اتصال أصلًا (V-03: بوابة الدخول في
          ActionBar). كتلة «متى وأين» (§4): صفا مفتاح وقيمة —
          الأيام نص والمناطق قائمة. */}
      <Section label="متى وأين">
        <Surface>
          <KeyValueList
            items={[
              { label: 'الأيام', value: driver.routes.length ? 'السبت – الخميس' : 'حسب الطلب' },
              {
                label: 'المناطق',
                value: driver.routes.length
                  ? driver.routes.map((r) => r.fromGovernorate).join('، ')
                  : `${driver.home.governorate} وحولها`,
              },
            ]}
          />
        </Surface>
      </Section>

      {/* §4 «الأسعار»: P1 — Surface density="list"، كل طريق صف
          size.row-plain 56: «من ← إلى» body والسعر في النهاية
          amount-row، وفاصل border.hairline بلون line-table بين
          الصفوف (78ج). الخط الثابت صف سعر هنا (ف14: قسم «خطوطه
          الثابتة» المنفصل حُذف). السطر الشارح caption تحت
          الصندوق — وبلا خطوط ثابتة يبقى القسم والسطر وحده. */}
      <Section label="الأسعار">
        <Surface density="list">
          <div className="sim-rows">
            {sortedRoutes.map((r) => (
              <ObjectRow
                key={`${r.fromGovernorate}←${r.toGovernorates}`}
                label={`${r.fromGovernorate} ← ${r.toGovernorates}`}
                trailing={<Money value={moneyText(r.price!)} />}
              />
            ))}
          </div>
        </Surface>
        <p className="sim-driverfile-prices-note">
          {driver.routes.length
            ? 'للاتجاهين. لطريق آخر يحدد السائق السعر عند الحجز.'
            : 'يوصّل حسب الطلب، والسعر يُتفق عليه عند الحجز.'}
        </p>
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

      {/* §4 + 79و: ActionBar ثابت — «احجز» primary بلا اسم (الاسم
          في أعلى الصفحة)، وبجواره «اتصال» و«واتساب» (ContactBar بلا
          showNumber — الهاتف لا يظهر خاماً في الصفحة). الحجز
          والتواصل قرار واحد. الزائر: بوابة الدخول (V-03). */}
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
          <ContactBar value={driver.phone} label={driver.name} pair="links" />
        </SimActionBar>
      ) : (
        <SimActionBar>
          <ActionBar
            label="احجز"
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
          <ContactBar value={driver.phone} label={driver.name} pair="links" />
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
