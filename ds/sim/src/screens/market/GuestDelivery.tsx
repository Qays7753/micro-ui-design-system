/**
 * GuestDelivery — شاشات الزائر للتوصيل (المجموعة 4، مواصفة 3.3 الجزء 7):
 *
 * - **V-01 الدليل للزائر:** O-01 نفسها بهذه الفروق — شريط InlineBanner
 *   معلومة لا يُغلق أعلاه («التوصيل لأصحاب المشاريع…» ورابط «سجّل
 *   الدخول»)، ولا نجمة مفضلين ولا رقاقة «المفضلون» ولا «حجوزاتي»،
 *   وبطاقة «هل أنت سائق؟ سجّل الدخول وقدّم» بدل «قدّم كسائق». الهيكل
 *   GuestShell الموجود.
 * - **V-02 ملف السائق للزائر:** O-04 بجسمها المشترك بوضع الزائر —
 *   الهاتف رابط «سجّل الدخول لترى الرقم» (الرقم لا يُرسل أصلًا)، ولا
 *   نجمة، وزر «احجز توصيلاً» يفتح بوابة الدخول (V-03). الفتح من رابط
 *   مشارَك: زر «اعرض سائقين آخرين» آخر الملف.
 * - **V-03 بوابة الدخول:** ورقة auto — العنوان، وGoogleSignInSlot (بلا
 *   سكربت Google في المحاكاة فتبقى هيئتها)، وزر «سجّل بالبريد»، ورابط
 *   «ليس لديك حساب؟ أنشئ حسابًا»، وزر الدخول التجريبي من المحاكاة.
 */
import {
  Button,
  DriverCard,
  GoogleSignInSlot,
  InlineBanner,
  Sheet,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { directoryDrivers } from '../../data/bookings';
import type { BookingDriver } from '../../data/bookings';
import { DirectoryFilters, driverPhoto, liveDriver } from '../../delivery/parts';
import { driverMatchesFilters } from '../owner/DeliveryScreen';
import { DriverFileBody } from '../owner/DriverFileScreen';

/* ── V-01: الدليل للزائر ────────────────────────────────────────────── */

export function GuestDelivery() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const openId = state.delivery.openDriverId;
  const openDriver = openId ? liveDriver(state.bookingDrivers, openId) : null;

  // V-02: ملف السائق المفتوح من الدليل أو الرابط المشارَك.
  if (openDriver) {
    return (
      <>
        <DriverFileBody driver={openDriver} guest />
        {state.delivery.guestFromShare ? (
          <Button
            variant="secondary"
            onPress={() => {
              dispatch({ type: 'delivery/openDriver', id: null });
              dispatch({ type: 'delivery/guestShare', fromShare: false });
            }}
          >
            اعرض سائقين آخرين
          </Button>
        ) : null}
      </>
    );
  }

  const drivers = directoryDrivers([...state.bookingDrivers]);
  /* فلاتر الدليل للزائر (V-01: «O-01 نفسها بهذه الفروق» — والفروق
     * المذكورة بلا نجمة مفضلين ورقاقة «المفضلون» وبلا «حجوزاتي»):
     * الخلايا الأربع وسطر النتيجة بالشكل المشترك نفسه (S07–S11)،
     * والمطابقة بفلترة مباشرة هنا — عدّ النتيجة حياً كدليل المالك. */
  const filters = state.delivery.filters;
  const matched = drivers.filter((d) => driverMatchesFilters(d, filters));
  return (
    <>
      {/* أعلى الدليل: شريط معلومة لا يُغلق (V-01). */}
      <InlineBanner
        tone="info"
        label="التوصيل لأصحاب المشاريع. يمكنك تصفح السائقين، والحجز بعد تسجيل الدخول."
        placement="inline"
      />
      <DirectoryFilters
        filters={filters}
        onPatch={(patch) => dispatch({ type: 'delivery/filters', patch })}
        onClear={() => dispatch({ type: 'delivery/filtersClear' })}
        count={matched.length}
        favorites={false}
      />
      {/* عيب جولة التصليح 5 (V-01: لا نجمة مفضلين للزائر): القلب يظهر
          لأن المكوّن يرسمه دومًا حتى بلا onFavorite — عيب مكتبة مسجّل
          بالدليل للوكيل الأول في DIAGNOSIS-PHONE #39 ويبقى ظاهرًا حتى
          يصلحه (إخفاء عيب المكتبة من المحاكاة ممنوع). */}
      <div className="sim-delivery-grid">
        {matched.map((d) => (
          <GuestDriverCardOf key={d.id} d={d} />
        ))}
      </div>
      {/* بدل بطاقة «قدّم كسائق»: هل أنت سائق؟ */}
      <div className="sim-delivery-cta">
        <p>هل أنت سائق؟</p>
        <Button variant="text" size="sm" onPress={() => dispatch({ type: 'ui/openSheet', id: 'guestLogin' })}>
          سجّل الدخول وقدّم
        </Button>
      </div>
    </>
  );
}

/** بطاقة الزائر: بلا قلب مفضلين (V-01). */
function GuestDriverCardOf({ d }: { d: BookingDriver }) {
  const dispatch = useSimDispatch();
  return (
    <DriverCard
      name={d.name}
      photo={driverPhoto(d)}
      initial={d.name.charAt(0)}
      rating={
        'isNew' in d.rating
          ? { isNew: true }
          : { value: String(d.rating.value.toFixed(1)), count: d.rating.count }
      }
      /* S07: «بكب · 47 توصيلة» — الصنف والعدد فقط. */
      meta={`${d.vehicle.kind} · ${'isNew' in d.rating ? 'سائق جديد' : `${d.rating.deliveries} توصيلة`}`}
      onPress={() => dispatch({ type: 'delivery/openDriver', id: d.id })}
    />
  );
}

/* ── V-03: بوابة الدخول ─────────────────────────────────────────────── */

export function GuestLoginSheet({ intent, onDismiss }: { intent: 'book' | 'seeNumber'; onDismiss: () => void }) {
  const dispatch = useSimDispatch();
  return (
    <Sheet label={intent === 'book' ? 'سجّل الدخول لتحجز' : 'سجّل الدخول لترى الرقم'} onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          الحجز لأصحاب المشاريع. بعد الدخول تعود إلى السائق نفسه.
        </p>
        {/* GoogleSignInSlot الحقيقي — بلا سكربت Google في المحاكاة
            فتبقى هيئته؛ زر الدخول التجريبي يركب تحته. */}
        <GoogleSignInSlot />
        <Button variant="secondary" onPress={onDismiss}>
          سجّل بالبريد
        </Button>
        <Button
          variant="text"
          onPress={() => {
            dispatch({ type: 'role/guestLogin' });
            onDismiss();
          }}
        >
          دخول تجريبي
        </Button>
        {/* S-مراجع (خطة 1.4 — G-01): إنشاء الحساب يفتح «كيف تريد استعمال
            Micro؟» قبل أي شيء. */}
        <Button
          variant="text"
          onPress={() => {
            dispatch({ type: 'ui/navigate', screen: 'usageChoice', kind: 'forward' });
            onDismiss();
          }}
        >
          ليس لديك حساب؟ أنشئ حسابًا
        </Button>
      </div>
    </Sheet>
  );
}
