/**
 * delivery/parts.tsx — المجموعة 4: الأجزاء المشتركة لكل شاشات التوصيل
 * (O وD وV) فوق طبقة بيانات 3.3: صف الحجز BookingRow (OrderRow بالخيارين —
 * د4)، وكتلتا المواعيد والمال (2.2.1/2.2.2) والحمولة والسجل (2.2.4)،
 * وبطاقة الخطوة التالية موصولة الأزرار من جدول 3.4، وقوائم «حجوزاتي»
 * (بانتظار قرارك/القادمة/المنتهية) وأيام الأجندة (2.2.8).
 *
 * القاعدة: لا مكوّن مكتبة يُبنى هنا — كل شيء تركيب من @micro/ds الحقيقي
 * (PLAN-DELIVERY §4 البند 4)، والمبالغ كلها عبر Money، والأرقام غربية
 * 0–9 حصرًا (الموجز §8، ر-24).
 */
import { ActivityLog, Button, ContactBar, ChevronDownIcon, FavoriteIcon, FilterBar, FilterChips, FilterGroup, FilterRow, IsolatedText, KeyValueList, Money, NextActionCard, ObjectRow, OrderRow, RatingStars, RouteLine, SelectedIcon, Sheet, StatusBadge, Toggle, Well, t } from '@micro/ds';
import type { ActivityItem } from '@micro/ds';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { ARRIVAL_SLOTS, bookingNumber, bookingStateLabel, clockOf, dateTimeDisplay, dayDisplay, driverNumber, moneyD, nextActionCard, resolveTimes, SIM_NOW, isPast,  } from '../data/bookings';
import { PROJECTS, SIM_TODAY } from '../data';
import type { Booking, BookingDriver, BookingTone, BookingViewer, BookingRouteStop } from '../data/bookings';
import type { RouteStop } from '@micro/ds';
import type { DeliveryFilters, NeedsDecision } from './types';
import { FINISHED_STATES, GOVERNORATES, UPCOMING_STATES, VEHICLE_TYPES, WEEK_DAYS } from './types';
import { dateDisplay, time12, weekdayAr } from '../format';
import { arabicCount } from '../lib/arabicCount';
import { dinarText, dinarWholeText, moneyText } from '../screens/parts';
import { SuggestionSection } from '../screens/owner/SuggestSheet';
import { useSim } from '../state/store';

/** قسم الاقتراح داخل البطاقة (2.2.6) — من ملف G-08. */
function SuggestionSectionInline({ b, viewer }: { b: Booking; viewer: 'owner' | 'driver' }) {
  return <SuggestionSection b={b} viewer={viewer} />;
}

/** ساعتان بالإضافة إلى اللحظة (نوافذ المهل 3.2 — ساعة «لم يحضر» و48 ساعة
 *  للتقييم والاعتراض) — نسخة محلية من داخل bookings.ts غير المصدّرة. */
function shiftIsoLike(iso: string, hours: number): string {
  const d = new Date(`${iso}:00`);
  d.setHours(d.getHours() + hours);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** عنوان اليوم للأجندة (قرار 36): «اليوم» و«غداً» و«أمس» في رؤوس
 *  المجموعات وحدها، وباقي الأيام تاريخ رقماً «28/11» — لا اسم يوم
 *  (كان legacy «اليوم · الجمعة 27/11» بأسماء أيام خارج رؤوس أعمدة
 *  التقويم وساعات العمل الأسبوعية وحدها). */
export function agendaDayLabel(isoDate: string): string {
  const prev = new Date(`${SIM_TODAY}T00:00:00Z`);
  prev.setUTCDate(prev.getUTCDate() - 1);
  const yesterday = prev.toISOString().slice(0, 10);
  if (isoDate === SIM_TODAY) return 'اليوم';
  if (isoDate === nextDayIso(SIM_TODAY)) return 'غداً';
  if (isoDate === yesterday) return 'أمس';
  return dateDisplay(isoDate)?.split('/').slice(0, 2).join('/') ?? isoDate;
}

/** «التسليم 28/11/2026» — التاريخ رقماً (قرار 36: أسماء الأيام في رؤوس
 *  أعمدة التقويم وساعات العمل الأسبوعية وحدها — كان يوم الأسبوع
 *  يسبق التاريخ في خطاب المستخدم). */
export function weekdayDateDisplay(isoDate: string): string {
  return dateDisplay(isoDate.split('T')[0]!) ?? isoDate;
}

export function nextDayIso(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** «اليوم 10:00 ص» و«غداً …» بدل التاريخ (كتلة المواعيد 2.2.1). */
function dayWord(iso: string): string {
  const day = iso.split('T')[0]!;
  if (day === SIM_TODAY) return `اليوم ${clockOf(iso)}`;
  if (day === nextDayIso(SIM_TODAY)) return `غداً ${clockOf(iso)}`;
  return dateTimeDisplay(iso);
}

/** اسم المشروع صاحب الحجز (من بيانات المحاكاة). */
export function projectNameOf(b: Booking): string {
  return PROJECTS.find((p) => p.id === b.project)?.name ?? b.project;
}

/** السائق من الأحياء (لا يرمي — null حين فقد). */
export function liveDriver(drivers: readonly BookingDriver[], id: string): BookingDriver | null {
  return drivers.find((d) => d.id === id) ?? null;
}

/* ── صور السائقين الحقيقية (DELIVERY-PHOTOS-R4) ──────────────────────
 * الملفات في ds/sim/public/delivery/{id}.webp (توليد مشهدي، أطول ضلع
 * 800 و≤80KB للصورة، والمصدر في CREDITS.md في المجلد نفسه). الرابط عبر
 * BASE_URL (النشر تحت مسار GitHub Pages الفرعي) فلا روابط خارجية وقت
 * التشغيل — نمط marketPhotoUrl في صور السوق (MARKET-POLISH-R4).
 * السائق الجديد D-1061 (قيد المراجعة، صورته لم تُرفع بعد) بلا صورة
 * عمداً: undefined → الحرف البديل (2.1.6/2.3.4) — حالة «بلا صورة
 * بعد» الحية بجانب الصور الحقيقية. */
const DRIVERS_WITHOUT_PHOTO: ReadonlySet<string> = new Set(['D-1061']);

/** رابط صورة السائق (نمط marketPhotoUrl — BASE_URL بلا روابط خارجية). */
export function deliveryPhotoUrl(id: string): string {
  return `${import.meta.env.BASE_URL}delivery/${id}.webp`;
}

/** صورة السائق في كل أماكنه (البطاقة والملف والصفوف والرؤوس): ملف
 *  المحاكاة الحقيقي، أو undefined للحالة المقصودة «بلا صورة» فيظهر
 *  الحرف البديل (2.1.6/2.3.4 — «إن فشل التحميل أو لم توجد صورة:
 *  الحرف، كما هو»). */
export function driverPhoto(d: BookingDriver): string | undefined {
  return DRIVERS_WITHOUT_PHOTO.has(d.id) ? undefined : deliveryPhotoUrl(d.id);
}

/* ── صور المركبات (القرار 76 — DELIVERY-PHOTOS-R4) ────────────────────
 * الملفات في ds/sim/public/delivery/vehicles/{id}.webp (والزاوية الثانية
 * {id}-2.webp): مركبة السائق مطابقة لنوعها في البيانات، مولّدة بلا لوحة
 * مقروءة ولا شعارات (المصدر في vehicles/CREDITS.md). تظهر في موضعين بلا
 * مكوّن جديد: معرض 4:3 بعد هوية السائق في O-04، وأول صف «سيارتي» في
 * D-13 بعلامة 44 بصورتها. السائق بلا صورة سيارة (D-1061 الجديد، وسامي
 * D-1058 — بصورته غير مربوطة عمداً أدناه) بلا معرض وصفه بأيقونة
 * المركبة. */
/* D-1058 سامي الرواشدة: صورته معلّقة بلا ربط — أُعيد توليدها بعد شارة
 * خلفية، وبقي فحصها البصري الأخير غير مكتمل (حدّ معدل الفحص 429 ثلاث
 * مرات في جولات منفصلة)، وحكم المالك في ب6: ما بلا فحص مكتمل لا
 * يُربط — يبقى السائق بلا صورة سيارة حتى يكتمل الفحص فتُربط. */
const DRIVER_VEHICLE_PHOTOS: Readonly<Record<string, number>> = {
  'D-1042': 2,
  'D-1047': 1,
  'D-1050': 1,
  'D-1053': 2,
  'D-1055': 2,
  'D-1064': 1,
  'D-1068': 1,
  'D-1072': 1,
};

/** روابط صور مركبة السائق (الأولى ثم الزوايا) — فارغة لمن بلا صورة. */
export function driverVehiclePhotoUrls(d: BookingDriver): string[] {
  const n = DRIVER_VEHICLE_PHOTOS[d.id] ?? 0;
  return Array.from(
    { length: n },
    (_, i) => `${import.meta.env.BASE_URL}delivery/vehicles/${d.id}${i === 0 ? '' : `-${i + 1}`}.webp`,
  );
}

/** شارة الحالة (2.2.3) بحسب من يرى. */
export function bookingBadge(b: Booking, viewer: BookingViewer): ReactNode {
  const label = bookingStateLabel(b.state, viewer, b.kind === 'fullDay');
  return <StatusBadge tone={label.tone} label={label.text} />;
}

/** نص الحالة ونغمتها (شارة الحجز 2.2.3). */
export function stateBadgeOf(b: Booking, viewer: BookingViewer): { label: string; tone: BookingTone } {
  const l = bookingStateLabel(b.state, viewer, b.kind === 'fullDay');
  return { label: l.text, tone: l.tone };
}

/** هل الحجز في «بانتظار قرارك» (نقطة الانتباه في القوائم)? */
export function needsAttention(b: Booking, viewer: BookingViewer): boolean {
  if (viewer === 'driver') {
    // السائق: الطلب الجديد بانتظار رده (س1) وما «مضى وقته» (س4) — نقطة
    // الانتباه في تبويباته تحدّد بأعداد الشارات نفسها.
    return b.state === 'awaitingDriver' || needsDriverUpdate(b);
  }
  return needsDecisionKind(b) !== null;
}

/** نوع القرار المطلوب من صاحب المشروع — null حين لا شيء ينتظره. */
export function needsDecisionKind(b: Booking): NeedsDecision['action'] | 'rating' | null {
  const t = resolveTimes(b);
  if (b.state === 'awaitingPriceApproval') return 'approve';
  if (b.state === 'delivered') return 'allFine';
  if (b.cod?.collectedByDriver && b.cod.driverHandedToOwner && !b.cod.ownerConfirmedHandover) return 'received';
  if (
    (b.state === 'done' || b.state === 'notDone') &&
    b.notDoneReason !== 'goodsReturned' &&
    b.events.ratingOpenedAt &&
    !b.events.rating &&
    !isPast(shiftIsoLike(b.events.ratingOpenedAt, 48))
  ) {
    return 'rating';
  }
  // ص5: مضى وقت الجلب + ساعة ولم يسجل الاستلام.
  if (
    b.state === 'confirmed' &&
    t.pickup &&
    isPast(shiftIsoLike(t.pickup, 1)) &&
    !isPast(t.arrivalStart)
  ) {
    return 'show';
  }
  // ص6/ص9: انتهى وقت الوصول بلا تسليم.
  if (
    (b.state === 'confirmed' || b.state === 'withDriver') &&
    isPast(t.arrivalEnd)
  ) {
    return 'show';
  }
  return null;
}

/** صفوف «بانتظار قرارك» (O-09 القسم 4) — الأقدم أولًا. كلمات MICRO-R7
 *  (14-delivery TEXTS): «استلمت 6 د من عمر الزعبي؟» سؤالاً والمبلغ
 *  بالشكل الصحيح (الفلس إن لم يكن صفراً)، و«سلّم …» زرها «تمام»، و«قيّم
 *  …» سطرها «حتى 28/11». hidden يبدّل جملة الاستلام إلى «استلمت
 *  المبلغ من …؟» بلا رقم. */
export function needsDecisionRows(bookings: readonly Booking[], drivers: readonly BookingDriver[], hidden = false): NeedsDecision[] {
  const out: NeedsDecision[] = [];
  const sorted = [...bookings].sort((a, b) => a.events.requestedAt.localeCompare(b.events.requestedAt));
  for (const b of sorted) {
    const driver = liveDriver(drivers, b.driverId);
    const name = driver?.name ?? driverNumber(b.driverId);
    const t = resolveTimes(b);
    const kind = needsDecisionKind(b);
    const push = (card: string, sentence: string, under: string | null, action: NeedsDecision['action']) =>
      out.push({ bookingId: b.id, card, sentence, under, action });
    switch (kind) {
      case 'approve':
        push(
          'ص2',
          `يطلب ${name} ${dinarText(moneyD(b.offeredPrice ?? 0))}`,
          b.expectedPrice != null ? `بدل ${dinarText(moneyD(b.expectedPrice ?? 0))}` : null,
          'approve',
        );
        break;
      case 'allFine': {
        const to = b.to?.contact?.name;
        // V01: «سلّم يوسف الخطيب الغرض إلى رنا» والسطر «اليوم 2:10 م»
        // (وقت التسليم المسجل — سطر يوم_الوقت المشترك).
        const when = b.events.deliveredAt ? `${agendaDayLabel(b.events.deliveredAt.split('T')[0]!)} ${clockOf(b.events.deliveredAt)}` : null;
        push('ص11', to ? `سلّم ${name} الغرض إلى ${to}` : `سلّم ${name} الغرض`, when, 'allFine');
        break;
      }
      case 'received':
        // ج3 + TEXTS: «استلمت 6 د من عمر الزعبي؟» — سؤال، والمبلغ
        // بالشكل الصحيح (whole: «6 د»، و«6.500 د» إن كانت له فلوس).
        push(
          'استلام',
          hidden ? `استلمت المبلغ من ${name}؟` : `استلمت ${dinarWholeText(b.cod?.amount ?? 0)} من ${name}؟`,
          hidden ? 'سجّل أنه سلّمك إياه' : 'سجّل أنه سلّمك إياها',
          'received',
        );
        break;
      case 'rating': {
        const closeAt = shiftIsoLike(b.events.ratingOpenedAt!, 48);
        // TEXTS: السطر «حتى 28/11» — نافذة التقييم رقماً بلا سنة.
        push('ص13', `قيّم ${name}`, `حتى ${dayDisplay(closeAt).split('/').slice(0, 2).join('/')}`, null);
        break;
      }
      case 'show':
        if (b.state === 'confirmed' && t.pickup && isPast(shiftIsoLike(t.pickup, 1)) && !isPast(t.arrivalStart)) {
          push('ص5', `لم يستلم ${name} الغرض`, 'مضى وقته بساعة', 'show');
        } else {
          push('ص9', 'انتهى وقت الوصول، ولم يسجّل السائق التسليم', null, 'show');
        }
        break;
      default:
        break;
    }
  }
  return out;
}

/** «مضى يومها» — الحجوزات المفتوحة التي مضى تاريخ توصيلها (O-09 البند 5). */
export function pastOpenBookings(bookings: readonly Booking[]): Booking[] {
  return bookings
    .filter((b) => UPCOMING_STATES.includes(b.state) && b.deliveryDate.split('T')[0]! < SIM_TODAY)
    .sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate));
}

/** الحجوزات القادمة مجمعة بأيام توصيلها (الأيام غير الفارغة فقط — ق1). */
export function upcomingDays(bookings: readonly Booking[]): Array<{ day: string; rows: Booking[] }> {
  const map = new Map<string, Booking[]>();
  for (const b of bookings) {
    if (!UPCOMING_STATES.includes(b.state)) continue;
    if (b.deliveryDate.split('T')[0]! < SIM_TODAY) continue; // مضى يومها
    const list = map.get(b.deliveryDate) ?? [];
    list.push(b);
    map.set(b.deliveryDate, list);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, rows]) => ({
      day: day.split('T')[0]!,
      rows: rows.sort((a, b) => (a.pickup ?? a.readyFrom).localeCompare(b.pickup ?? b.readyFrom)),
    }));
}

/** المنتهية الأحدث أولًا (O-09 البند 6). */
export function finishedBookings(bookings: readonly Booking[]): Booking[] {
  return bookings
    .filter((b) => FINISHED_STATES.includes(b.state))
    .sort((a, b) => {
      const at = (x: Booking) =>
        x.events.closedAt ?? x.events.cancelledAt ?? x.events.expiredAt ?? x.events.requestedAt;
      return at(b).localeCompare(at(a));
    });
}

/** الوقت الأهم للحالة (سطر صف الحجز الثالث — 2.2.12). عيب جولة التصليح 7:
 *  التاريخ الكامل DD/MM/YYYY يبدأ السطر فينجو من قصّ السطر الواحد حتى
 *  أضيق الصفوف، والفترة الجاهزة تعرض نافذتها «من … إلى …» لا اسمها
 *  وحده (كانت «الوصول 26/11/2026 فترة العصر» بالتاريخ في الوسط بلا
 *  أوقات). */
function whenLineOf(b: Booking): string {
  const t = resolveTimes(b);
  if (b.kind === 'fullDay') {
    return `${dayDisplay(t.arrivalStart)} يوم كامل ${clockOf(t.arrivalStart)} – ${clockOf(t.arrivalEnd)}`;
  }
  const pickupWord =
    !t.pickup
      ? null
      : t.pickup.split('T')[0] === t.arrivalStart.split('T')[0]
        ? clockOf(t.pickup)
        : dayWord(t.pickup);
  if (b.state === 'awaitingDriver' || b.state === 'awaitingPriceApproval' || !t.pickup) {
    return `${whenWordOf(b)} · الجلب يحدده السائق`;
  }
  return `${whenWordOf(b)} · الجلب ${pickupWord}`;
}

function whenWordOf(b: Booking): string {
  const t = resolveTimes(b);
  if (b.arrival.kind === 'anyTime') return `${dayDisplay(t.arrivalStart)} أي وقت حتى 8:00 م`;
  if (b.arrival.kind === 'specific') return `${dayDisplay(t.arrivalStart)} ${clockOf(t.arrivalStart)} – ${clockOf(t.arrivalEnd)}`;
  // عيب جولة التصليح 7: نافذة الفترة الجاهزة تُعرض «من … إلى …» بـ ص/م
  // (مواصفة 3.1: الصباح 9–12، الظهر 12–15، العصر 15–18، المساء 18–20).
  const slot = ARRIVAL_SLOTS[b.arrival.slot]!;
  return `${dayDisplay(t.arrivalStart)} فترة ${slot.name} من ${time12(slot.start)} إلى ${time12(slot.end)}`;
}

/** صف الحجز (BookingRow — د4: OrderRow بالخيارين route وattention). */
export function BookingRowView({
  b,
  viewer,
  drivers,
  attention = false,
  action,
  onPress,
}: {
  b: Booking;
  viewer: BookingViewer;
  drivers: readonly BookingDriver[];
  attention?: boolean;
  /** زر الإجراء في نهاية الصف (D-08: «استلمت»/«وصّلت»). */
  action?: { label: string; onPress: () => void };
  onPress?: () => void;
}) {
  const other =
    viewer === 'owner'
      ? liveDriver(drivers, b.driverId)?.name ?? driverNumber(b.driverId)
      : projectNameOf(b);
  const captionParts: Array<string | { money: string; label?: string }> = [
    whenLineOf(b),
    { money: moneyText(b.offeredPrice ?? b.expectedPrice ?? 0) },
  ];
  if (b.cod) captionParts.push(`+ عند التسليم ${dinarText(moneyD(b.cod.amount))}`);
  captionParts.push(bookingNumber(b.id));
  return (
    <OrderRow
      label={other}
      caption={captionParts}
      route={
        b.to
          ? { from: `${b.from.area}، ${b.from.governorate}`, to: `${b.to.area}، ${b.to.governorate}` }
          : { from: `${b.from.area}، ${b.from.governorate}`, to: 'يوم كامل' }
      }
      attention={attention}
      status={stateBadgeOf(b, viewer)}
      action={action ? { label: action.label, onPress: action.onPress } : undefined}
      onPress={onPress}
    />
  );
}

/** نقطة مسار من بيانات الحجز إلى نقطة المكوّن (2.1.2). */
export function routeStopOf(stop: BookingRouteStop, driver: boolean): RouteStop {
  // البند 104/الفحص 9: نقطة بلا محافظة ولا منطقة (مسودة نموذج الحجز قبل
  // اختيار الوجهة) كانت ترسم عنواناً «،» وحيداً على سطره — فالأجزاء
  // الفارغة تُسقط، والفاصلة تلحم بما بعدها nbsp (C2.4)، والانعدام كله
  // «—» (C3: قيمة مفقودة «—»).
  const place = [stop.governorate, stop.area].filter(Boolean).join('،\u00A0');
  return {
    title: place || '—',
    address: stop.address,
    contactLabel: stop.contact ? (stop.contact.label === 'askFor' ? `اسأل عن: ${stop.contact.name}` : `المستلم: ${stop.contact.name}`) : undefined,
    ...(driver && stop.contact
      ? {
          contact: {
            channels: stop.contact.label === 'askFor' ? ('call' as const) : ('both' as const),
            showNumber: true,
          },
          phone: stop.contact.phone,
          name: stop.contact.name,
        }
      : {}),
    mapQuery: stop.mapQuery,
    ...(stop.mapLocation ? { mapLocation: stop.mapLocation } : {}),
  };
}

/** RouteLine من الحجز — full/compact/provinces/fullDay بحسب الطلب. */
export function RouteLineOf({ b, variant = 'full', driver = false }: { b: Booking; variant?: 'full' | 'compact' | 'provinces' | 'fullDay'; driver?: boolean }) {
  if (b.kind === 'fullDay') {
    return <RouteLine variant="fullDay" from={routeStopOf(b.from, driver)} fullDayLabel="يوم كامل" />;
  }
  if (variant === 'provinces') {
    return (
      <RouteLine
        variant="provinces"
        from={`${b.from.governorate}`}
        to={b.to ? `${b.to.governorate}` : undefined}
      />
    );
  }
  return (
    <RouteLine
      variant={variant}
      from={routeStopOf(b.from, driver)}
      to={b.to ? routeStopOf(b.to, driver) : undefined}
      driver={driver || undefined}
    />
  );
}

/** كتلة المواعيد (2.2.1) — KeyValueList داخل Well. */
export function ScheduleBlock({ b }: { b: Booking }) {
  const t = resolveTimes(b);
  if (b.kind === 'fullDay') {
    return (
      <Well>
        <KeyValueList
          items={[
            { label: 'اليوم', value: dayDisplay(t.arrivalStart) },
            { label: 'الوقت', value: `من ${clockOf(t.arrivalStart)} إلى ${clockOf(t.arrivalEnd)}` },
          ]}
        />
      </Well>
    );
  }
  return (
    <Well>
      <KeyValueList
        items={[
          { label: 'جاهز للاستلام من', value: dayWord(b.readyFrom) },
          { label: 'الجلب', value: t.pickup ? dayWord(t.pickup) : 'يحدده السائق' },
          { label: 'الوصول', value: whenWordOf(b) },
        ]}
      />
    </Well>
  );
}

/** كتلة المال (2.2.2) — نسخة صاحب المشروع والسائق. */
export function MoneyBlock({ b, viewer }: { b: Booking; viewer: BookingViewer }) {
  const fee = b.offeredPrice ?? b.expectedPrice;
  const feeState = (() => {
    if (b.state === 'awaitingDriver' && b.expectedPrice != null) return 'السعر المتوقع، ولم يؤكده السائق بعد.';
    if (b.state === 'awaitingDriver') return 'السائق يحدد السعر.';
    if (b.state === 'awaitingPriceApproval') return 'بانتظار موافقتك.';
    return 'متفق عليها.';
  })();
  const items: Array<{ label: string; value: ReactNode }> = [
    {
      label: 'الأجرة',
      value: fee != null ? <Money value={moneyText(fee)} /> : '—',
    },
    { label: 'حالة الأجرة', value: feeState },
  ];
  if (b.cod) {
    items.push(
      { label: 'المبلغ عند التسليم', value: <Money value={moneyText(b.cod.amount)} /> },
      {
        label: 'المبلغ المستلم',
        value: b.cod.notReceivedReason
          ? `لم يُستلم: ${b.cod.notReceivedReason}`
          : b.cod.collectedByDriver
            ? <Money value={moneyText(b.cod.amount)} />
            : 'لم يُسجَّل بعد',
      },
      {
        label: 'طريقة الأجرة',
        value: b.cod.feePayer === 'ownerPays' ? 'تدفعها أنت' : 'يخصمها السائق من المبلغ',
      },
      {
        label: viewer === 'owner' ? 'لدى السائق لك' : 'لدى المشروع لك',
        value: b.cod.ownerConfirmedHandover
          ? 'استلمته.'
          : b.cod.driverHandedToOwner
            ? 'سجّل السائق أنه سلّمه. أكّد إن استلمته.'
            : 'لم يسلّمه بعد.',
      },
    );
  }
  return (
    <Well>
      <KeyValueList items={items} />
    </Well>
  );
}

/** الحمولة سطور تفصيل (O-10 البند 7). */
export function LoadBlock({ b }: { b: Booking }) {
  if (!b.load) return null;
  return (
    <Well>
      <KeyValueList
        items={[
          { label: 'الفئة', value: b.load.category },
          { label: 'الوزن التقريبي', value: b.load.weight ?? '—' },
          { label: 'عدد القطع', value: String(b.load.pieces) },
          ...(b.load.description ? [{ label: 'الوصف', value: b.load.description }] : []),
        ]}
      />
    </Well>
  );
}

/** الحمولة جملة واحدة (O-07 البند 6). */
export function loadSentence(b: Booking): string {
  if (!b.load) return '—';
  return [b.load.category, b.load.weight, b.load.pieces > 1 ? `${b.load.pieces} قطع` : null, b.load.description]
    .filter(Boolean)
    .join('، ');
}

/** السجل (2.2.4) — الأحدث أسفلًا، ومشكلات الحدود بلونها. */
export function ActivityLogOf({ b, viewer }: { b: Booking; viewer: BookingViewer }) {
  const { bookingDrivers } = useSim();
  const e = b.events;
  const project = projectNameOf(b);
  // عيب جولة التصليح 7د: صيغ 13.5 بالأسماء — «وافق عمر الزعبي بـ 3.500 د،
  // والجلب 7:30 ص» لا «وافق السائق 1055».
  const driverNameText = liveDriver(bookingDrivers, b.driverId)?.name ?? driverNumber(b.driverId);
  const items: ActivityItem[] = [];
  const day = (iso: string) => dayDisplay(iso);
  if (e.requestedAt) items.push({ text: 'أُرسل الطلب', time: clockOf(e.requestedAt), day: day(e.requestedAt) });
  if (e.driverRespondedAt) {
    const price = b.offeredPrice ?? b.expectedPrice;
    const pickupT = resolveTimes(b).pickup;
    items.push({
      text: (
        // R3 (الفحص 21): نص الحدث يُعزل (text عقدة React في ActivityLog)
        // والفاصلة العربية ملحومة بما بعدها nbsp (C2.4) فلا تنهي سطراً.
        <IsolatedText
          text={
            b.state === 'declined'
              ? `اعتذر ${driverNameText}`
              : `وافق ${driverNameText}${price != null ? ` بـ ${dinarText(moneyD(price))}` : ''}${
                  pickupT ? `،\u00A0والجلب ${time12(pickupT.split('T')[1])}` : ''
                }`
          }
        />
      ),
      time: clockOf(e.driverRespondedAt),
      day: day(e.driverRespondedAt),
    });
  }
  if (e.pickupAt) items.push({ text: `سجّل ${driverNameText} الاستلام`, time: clockOf(e.pickupAt), day: day(e.pickupAt) });
  if (e.noShowAt) items.push({ text: `سجّل ${project === 'Zman Greens' ? 'صاحب المشروع' : project} أن السائق لم يحضر`, time: clockOf(e.noShowAt), day: day(e.noShowAt) });
  if (e.driverObjectionAt) items.push({ text: 'اعترض السائق، والإدارة ستقرر', time: clockOf(e.driverObjectionAt), day: day(e.driverObjectionAt) });
  if (e.deliveredAt) items.push({ text: `سجّل ${driverNameText} التسليم`, time: clockOf(e.deliveredAt), day: day(e.deliveredAt) });
  if (e.failedAt) items.push({ text: `تعذّر التسليم: ${e.failedReason ?? '—'}`, time: clockOf(e.failedAt), day: day(e.failedAt) });
  if (e.returnedAt) items.push({ text: 'أرجع السائق الغرض', time: clockOf(e.returnedAt), day: day(e.returnedAt) });
  if (e.adminAt) items.push({ text: 'انتقل الحجز إلى الإدارة', time: clockOf(e.adminAt), day: day(e.adminAt) });
  if (e.cancelledAt) items.push({ text: `أُلغي الحجز: ${e.cancelReason ?? '—'}`, time: clockOf(e.cancelledAt), day: day(e.cancelledAt) });
  if (e.expiredAt) items.push({ text: 'انتهى الطلب بلا رد', time: clockOf(e.expiredAt), day: day(e.expiredAt) });
  if (e.rating) items.push({ text: `قيّمه ${viewer === 'owner' ? project : 'المشروع'} ${e.rating.stars} من 5`, time: e.closedAt ? clockOf(e.closedAt) : '—', day: e.closedAt ? day(e.closedAt) : undefined });
  if (e.closedAt && b.state === 'done') items.push({ text: 'اكتمل الحجز', time: clockOf(e.closedAt), day: day(e.closedAt) });
  if (!items.length) return null;
  return <ActivityLog items={items} />;
}

/**
 * بطاقة الخطوة التالية (3.4) موصولة الأزرار: actions تربط نص الزر
 * (الرئيسي أو الثانوي أو الروابط) بمعالجه، وcontactBar ترسم ContactBar
 * مكان الزر الرئيسي حين يكون التواصل هو الخطوة (ص1/ص4/…).
 */
export function NextActionView({
  b,
  viewer,
  actions,
  contactBar,
  density,
  saving,
}: {
  b: Booking;
  viewer: 'owner' | 'driver';
  actions: Record<string, () => void>;
  contactBar?: ReactNode;
  density?: 'regular' | 'large';
  saving?: boolean;
}) {
  const card = nextActionCard(b, viewer);
  const label = stateBadgeOf(b, viewer);
  // ت8 (القرار 23، وP7.1): تسمية البطاقة بدرجة التراكوتا — «بانتظار
  // قرارك» حين تنتظر صاحب المشروع قراره (السعر ص2/ص3، والوصول ص11،
  // والتقييم ص13)، و«الخطوة التالية» في ما عداها؛ وللسائق «الخطوة
  // التالية» دائماً (لا يرى قراره معلقاً على صاحب المشروع).
  const cardLabel =
    viewer === 'owner' && ['awaitingPriceApproval', 'delivered', 'done'].includes(b.state)
      ? 'بانتظار قرارك'
      : 'الخطوة التالية';
  return (
    <NextActionCard
      label={cardLabel}
      status={{ label: label.label, tone: label.tone }}
      sentence={card.sentence}
      explanation={card.explanation ?? undefined}
      primary={
        card.primary
          ? card.primary.kind === 'contact'
            ? undefined // ContactBar يحل مكان الزر (2.2.11 البند 2)
            : {
                label: card.primary.label,
                variant: 'primary',
                onPress: actions[card.primary.label] ?? (() => {}),
              }
          : undefined
      }
      secondary={
        card.secondary.length
          ? {
              label: card.secondary[0]!,
              variant: 'secondary',
              onPress: actions[card.secondary[0]!] ?? (() => {}),
            }
          : undefined
      }
      density={density}
      saving={saving}
    >
      {card.primary?.kind === 'contact' && contactBar ? contactBar : null}
      {card.secondaryContact && contactBar && card.primary?.kind !== 'contact' ? contactBar : null}
      {b.suggestion ? <SuggestionSectionInline b={b} viewer={viewer} /> : null}
    </NextActionCard>
  );
}

/** «السائق 1042» — الرقم الثابت في كل مكان (0.4.1). */
export function driverNumberOf(d: BookingDriver): string {
  return driverNumber(d.id);
}

/** صيغة عدد السائقين الموحدة للدليلين (عيب جولة التصليح 7): المفرد
 *  والمثنى والجمع بالعربية السليمة — «سائق واحد» و«سائقان» بلا رقم
 *  (الرقم مع المثنى حشو)، و«N سائقين» للثلاثة حتى العشرة، و«N سائقاً»
 *  فوقها. كان دليل المالك يقول «2 سائقين يطابقان» ودليل الزائر
 *  «2 سائقاً» للمجموعة نفسها. */
/**
 * صف خلايا فلاتر الدليل وسطر نتيجته (دليل السائقين — انتقل إلى الثالث
 * 27/12؛ المرجع نموذج 13-market ‏S07–S11 وS17–S19 حرفياً): أربع خلايا
 * متساوية (من/إلى/اليوم/السيارة) بقوائم منسدلة تحت خلاياها بعرض ثابت
 * (المحافظات والأيام 216 والسيارات 288 — MICRO-CARS-1.0)، واليوم تبدأ
 * قائمته من اليوم نفسه («اليوم» ثم «غداً» كما S10)، والخلية المختارة
 * داكنة وفي السيارة الاسم القصير («شاحنة»). والسطر (§2.4): العدد بوزن
 * 600 يميناً، ثم «امسح الكل» إن وُجد فلتر، و«المفضلون» يساراً على
 * السطر نفسه — حبة فيها قلب المكتبة 16 (للزائر بلا مفضلين — V-01:
 * «ولا رقاقة «المفضلون»»).
 */
export function DirectoryFilters({
  filters,
  onPatch,
  onClear,
  count,
  favorites = true,
}: {
  filters: DeliveryFilters;
  onPatch: (patch: Partial<DeliveryFilters>) => void;
  onClear: () => void;
  count: number;
  favorites?: boolean;
}) {
  const projectGov = 'عمّان';
  const govMenuOptions = (prefix: string) =>
    GOVERNORATES.flatMap((g) =>
      g === projectGov
        ? [{ value: `${prefix}:عمّان`, label: g, caption: 'محافظة مشروعك' }]
        : [{ value: `${prefix}:${g}`, label: g }],
    );
  /* S10: القائمة تبدأ من اليوم نفسه — الجمعة «اليوم» ثم السبت «غداً»
     ثم بقية الأسبوع (WEEK_DAYS من السبت: نبدأ من فهرس اليوم). */
  const todayIndex = WEEK_DAYS.indexOf(weekdayAr(SIM_TODAY));
  const dayMenuOptions = WEEK_DAYS.slice(todayIndex)
    .concat(WEEK_DAYS.slice(0, todayIndex))
    .flatMap((d, i) =>
      i === 0
        ? [{ value: `day:${d}`, label: d, caption: 'اليوم' }]
        : i === 1
          ? [{ value: `day:${d}`, label: d, caption: 'غداً' }]
          : [{ value: `day:${d}`, label: d }],
    );
  const carMenuOptions = VEHICLE_TYPES.map((v) => ({
    value: `car:${v.kind}`,
    label: v.kind,
    caption: v.carries,
  }));
  /* vehicle صارت قائمة (10-search §5) — الخلية الواحدة تعرض أولها
     وتعيّنها وحدها (الزائر لم يهاجر بعد للقائمة المتعددة). */
  const vehicleCell = filters.vehicle[0];
  const cells = [
    {
      value: filters.from ? `from:${filters.from}` : 'from',
      label: 'من',
      selectedLabel: filters.from || undefined,
      menu: { clearLabel: 'أي محافظة', options: govMenuOptions('from'), size: 'standard' as const },
    },
    {
      value: filters.to ? `to:${filters.to}` : 'to',
      label: 'إلى',
      selectedLabel: filters.to || undefined,
      menu: { clearLabel: 'أي محافظة', options: govMenuOptions('to'), size: 'standard' as const },
    },
    {
      value: filters.day ? `day:${filters.day}` : 'day',
      label: 'اليوم',
      selectedLabel: filters.day || undefined,
      menu: { clearLabel: 'أي يوم', options: dayMenuOptions, size: 'standard' as const },
    },
    {
      value: vehicleCell ? `car:${vehicleCell}` : 'car',
      label: 'السيارة',
      selectedLabel: vehicleCell || undefined,
      /* MICRO-CARS-1.0: الاسم القصير في الخلية (76 على 360) — قارئ
         الشاشة يسمع الكامل (selectedLabel فوق). */
      shortLabel: VEHICLE_TYPES.find((v) => v.kind === vehicleCell)?.short,
      menu: { clearLabel: 'أي سيارة', options: carMenuOptions, size: 'wide' as const },
    },
  ];
  const appliedValues = [
    filters.from ? `from:${filters.from}` : null,
    filters.to ? `to:${filters.to}` : null,
    filters.day ? `day:${filters.day}` : null,
    vehicleCell ? `car:${vehicleCell}` : null,
  ].filter((x): x is string => x !== null);
  const onCellsChange = (next: string[]) => {
    const patch: Partial<DeliveryFilters> = { from: '', to: '', day: '', vehicle: [] };
    for (const item of next) {
      if (item.startsWith('from:')) patch.from = item.slice('from:'.length);
      else if (item.startsWith('to:')) patch.to = item.slice('to:'.length);
      else if (item.startsWith('day:')) patch.day = item.slice('day:'.length);
      else if (item.startsWith('car:')) patch.vehicle = [item.slice('car:'.length)];
    }
    onPatch(patch);
  };
  const hasFilter = Boolean(filters.from || filters.to || filters.day || filters.vehicle.length || filters.favoritesOnly);
  return (
    <>
      <div className="sim-delivery-cells">
        <FilterChips
          leading={[]}
          layout="cells"
          cells={cells}
          value={appliedValues}
          onChange={onCellsChange}
          label="فلاتر الدليل"
          allLabel="الكل"
        />
      </div>
      <div className="sim-result-line" role="status" aria-live="polite">
        <b className="sim-result-line__count">{driversCountWord(count)}</b>
        {hasFilter ? (
          <Button variant="text" size="sm" onPress={onClear}>
            امسح الكل
          </Button>
        ) : null}
        {favorites ? (
          <button
            type="button"
            className={['sim-fav-toggle', filters.favoritesOnly ? 'sim-fav-toggle--on' : ''].filter(Boolean).join(' ')}
            aria-pressed={filters.favoritesOnly === true}
            onClick={() => onPatch({ favoritesOnly: !filters.favoritesOnly })}
          >
            <FavoriteIcon size={16} weight={filters.favoritesOnly ? 'fill' : 'regular'} aria-hidden="true" />
            المفضلون
          </button>
        ) : null}
      </div>
    </>
  );
}

export function driversCountWord(n: number): string {
  if (n === 0) return 'لا سائقين';
  if (n === 1) return 'سائق واحد';
  if (n === 2) return 'سائقان';
  if (n <= 10) return `${n} سائقين`;
  return `${n} سائقاً`;
}

/** العدد بعد «عند» — مربع التوصيل الثاني وبطاقة المجموع (3/TEXTS
 *  الدفعة 3): المثنى مجرور بعد الجار («عند سائقين» لا «عند سائقان»)؛
 *  المفرد وبقية الأعداد كما هي في driversCountWord. سطر النتيجة وزر
 *  العرض يبقيان على الكلمة المرفوعة (فاعل الجملة). */
export function driversCountAfterAt(n: number): string {
  if (n === 2) return 'سائقين';
  return driversCountWord(n);
}

/** سطر النتيجة في دليل المالك — العدد الموحد + الفعل (البند 5). */
export function driversMatchesWord(n: number): string {
  if (n === 0) return 'لا';
  if (n === 1) return 'سائق واحد يطابق';
  if (n === 2) return 'سائقان يطابقان';
  if (n <= 10) return `${n} سائقين يطابقون`;
  return `${n} سائقاً يطابق`;
}

/** الصافي لدى السائق لحجز فيه مبلغ (O-15/D-11 — قرار 13). */
export function codNetOf(b: Booking): number | null {
  if (!b.cod) return null;
  const fee = b.offeredPrice ?? b.expectedPrice ?? 0;
  if (!b.cod.collectedByDriver) return null;
  const net = b.cod.feePayer === 'driverDeducts' ? b.cod.amount - fee : b.cod.amount;
  if (b.cod.ownerConfirmedHandover) return null;
  return net;
}

/* ── MICRO-R7 (14-delivery §5): مبالغك عند السائقين ────────────────────
 * المجموع = ما تحسبه BalancesScreen للسائقين الذين لك عندهم (لا يُطرح
 * منه ما عليك لسائق آخر)، وعددهم عدد السائقين لا الحجوزات، و«متأخر»
 * مجموع الحجوزات التي مر على تسليم الغرض فيها أكثر من 24 ساعة ولم
 * تستلم فلوسها (قرار المالك 27/12: من سجّل أنه سلّمك — مثل عمر 9 — لا
 * يُحسب متأخراً). الترتيب: المتأخر أولاً والأقدم قبله، ثم من سجّل أنه
 * سلّمك، ثم الباقي. وهذه الفلوس لا تدخل في أي رقم في المالية — الدخل
 * والمصروف من حركات التطبيق وحدها. */

export interface DriverBalance {
  driverId: string;
  /** حجوزاته التي فيها مبلغ عند السائق. */
  list: readonly Booking[];
  /** مجموع الصوافي (سالب = عليك له). */
  net: number;
  /** مجموع المتأخر منها (فقط ما لم يُسجل تسليمه إليك). */
  lateNet: number;
  /** أقدم تسليم متأخر — لترتيب «الأقدم قبله» وعمر «متأخر 3 أيام». */
  oldestLateAt: string | null;
  /** سجّل السائق أنه سلّمك (لا يُحسب متأخراً). */
  handed: boolean;
  /** أحدث تسليم غرض عنده — سطر «منذ اليوم 2:10 م». */
  newestDeliveredAt: string | null;
}

/** متأخر: مر على التسليم أكثر من 24 ساعة ولم تستلم فلوسه ولم يسجل
 *  السائق تسليمه إليك. */
export function isLateAtDriver(b: Booking, now: string = SIM_NOW): boolean {
  if (!b.events.deliveredAt || !b.cod) return false;
  if (b.cod.driverHandedToOwner || b.cod.ownerConfirmedHandover) return false;
  return isPast(shiftIsoLike(b.events.deliveredAt, 24), now);
}

/** أيام التأخير منذ تسليم الغرض (الرقم في «متأخر 3 أيام»). */
export function lateDaysSince(deliveredAt: string, now: string = SIM_NOW): number {
  const a = new Date(`${deliveredAt}:00`).getTime();
  const b = new Date(`${now}:00`).getTime();
  return Math.max(1, Math.floor((b - a) / (24 * 60 * 60 * 1000)));
}

/** رصيد كل سائق فيه مبلغ لك عنده — بترتيب القسم 5 (المتأخر أولاً
 *  والأقدم قبله، ثم من سجّل أنه سلّمك، ثم الباقي بالأكبر مبلغاً). */
export function driversBalances(bookings: readonly Booking[]): DriverBalance[] {
  const byDriver = new Map<string, Booking[]>();
  for (const b of bookings) {
    if (codNetOf(b) === null) continue;
    const list = byDriver.get(b.driverId) ?? [];
    list.push(b);
    byDriver.set(b.driverId, list);
  }
  const rows: DriverBalance[] = [...byDriver.entries()].map(([driverId, list]) => {
    let lateNet = 0;
    let oldestLateAt: string | null = null;
    let newestDeliveredAt: string | null = null;
    for (const b of list) {
      const at = b.events.deliveredAt;
      if (at && (!newestDeliveredAt || at > newestDeliveredAt)) newestDeliveredAt = at;
      if (isLateAtDriver(b)) {
        lateNet += codNetOf(b) ?? 0;
        if (!oldestLateAt || at! < oldestLateAt) oldestLateAt = at!;
      }
    }
    return {
      driverId,
      list,
      net: list.reduce((s, b) => s + (codNetOf(b) ?? 0), 0),
      lateNet,
      oldestLateAt,
      handed: list.some((b) => b.cod?.driverHandedToOwner && !b.cod.ownerConfirmedHandover),
      newestDeliveredAt,
    };
  });
  return rows.sort((a, b) => {
    /* المتأخر أولاً، والأقدم قبله. */
    const aLate = a.lateNet > 0;
    const bLate = b.lateNet > 0;
    if (aLate !== bLate) return aLate ? -1 : 1;
    if (aLate && bLate) return (a.oldestLateAt ?? '').localeCompare(b.oldestLateAt ?? '');
    /* ثم من سجّل أنه سلّمك. */
    if (a.handed !== b.handed) return a.handed ? -1 : 1;
    /* ثم الباقي. */
    return b.net - a.net;
  });
}

/** سطر السبب في صف السائق (TEXTS): «متأخر 3 أيام»، «قال إنه سلّمك»،
 *  «منذ اليوم 2:10 م» — صيغ العمر من جدول العمر المشترك. */
export function balanceRowCaption(r: DriverBalance): string | null {
  if (r.lateNet > 0 && r.oldestLateAt) {
    return `متأخر ${arabicCount(lateDaysSince(r.oldestLateAt), { one: 'يوم', two: 'يومان', few: 'أيام', many: 'يوم' })}`;
  }
  if (r.handed) return 'قال إنه سلّمك';
  if (r.newestDeliveredAt) {
    return `منذ ${agendaDayLabel(r.newestDeliveredAt.split('T')[0]!)} ${clockOf(r.newestDeliveredAt)}`;
  }
  return null;
}

/** هل ينتظر تحديثًا من السائق (شارة «عملي» — D-08/D-09)? */
export function needsDriverUpdate(b: Booking, now: string = SIM_NOW): boolean {
  const t = resolveTimes(b);
  if (b.state === 'confirmed' && t.pickup && isPast(shiftIsoLike(t.pickup, 1), now)) return true;
  if ((b.state === 'withDriver' || b.state === 'confirmed') && isPast(t.arrivalEnd, now)) return true;
  return false;
}

/** ContactBar جاهز لطرف الحجز (2.2.11) بالرسالة الجاهزة إن وُجدت. */
export function ContactBarOf({
  phone,
  name,
  density,
  message,
  whatsAppLabel,
  showNumber = true,
  channels,
}: {
  phone: string;
  name: string;
  density?: 'regular' | 'large';
  message?: string;
  whatsAppLabel?: string;
  showNumber?: boolean;
  channels?: 'both' | 'call';
}) {
  return (
    <ContactBar
      value={phone}
      label={name}
      density={density}
      showNumber={showNumber}
      message={message}
      whatsAppLabel={whatsAppLabel}
      pair="links"
      channels={channels}
    />
  );
}

/** RatingStars عرضًا (سمعة السائق في الصفوف وD-11). */
export function RatingDisplay({ value }: { value: number }) {
  return <RatingStars mode="display" value={value} />;
}

/* ── MICRO-R7 (10-search): «حدّد بحثك» — الشريط وصفحة الخيارات ──────── */

/** عدّاد زر «حدّد بحثك» (§4-5): كل قسم فيه اختيار يُحسب واحداً ولو
 *  فيه اختياران (الطريق: من أو إلى قسم واحد)، وكل مفتاح واحد —
 *  والبحث المكتوب لا يُحسب (ليس هنا بحث مكتوب أصلاً). */
export function deliveryFilterCount(f: DeliveryFilters): number {
  let n = 0;
  if (f.from || f.to) n += 1;
  if (f.day) n += 1;
  if (f.vehicle.length) n += 1;
  if (f.rating !== null) n += 1;
  if (f.fixedRoute) n += 1;
  if (f.favoritesOnly) n += 1;
  return n;
}

/** الاختيارات السريعة الخمسة (L01) — من عمّان وإلى الزرقاء ويعمل
 *  اليوم وبكب و4.5 وأعلى: الضغط يختار فوراً وثاني ضغطة يزيل (§4-1)،
 *  وما لا يعطي أي نتيجة وحده لا يُعرض (§4-9). */
export interface QuickChip {
  id: string;
  label: string;
  selected: boolean;
  patch: Partial<DeliveryFilters>;
}

const BASE_FILTERS: DeliveryFilters = {
  from: '', to: '', day: '', vehicle: [], favoritesOnly: false,
  rating: null, fixedRoute: false, sort: 'rating',
};

function quickChipList(f: DeliveryFilters, matchedOf: (x: DeliveryFilters) => number): QuickChip[] {
  const today = weekdayAr(SIM_TODAY);
  const all: QuickChip[] = [
    { id: 'from', label: 'من عمّان', selected: f.from === 'عمّان', patch: f.from === 'عمّان' ? { from: '' } : { from: 'عمّان' } },
    { id: 'to', label: 'إلى الزرقاء', selected: f.to === 'الزرقاء', patch: f.to === 'الزرقاء' ? { to: '' } : { to: 'الزرقاء' } },
    { id: 'day', label: 'يعمل اليوم', selected: f.day === today, patch: f.day === today ? { day: '' } : { day: today } },
    { id: 'car', label: 'بكب', selected: f.vehicle.includes('بكب'), patch: f.vehicle.includes('بكب') ? { vehicle: [] } : { vehicle: ['بكب'] } },
    { id: 'rating', label: '4.5 وأعلى', selected: f.rating === 4.5, patch: f.rating === 4.5 ? { rating: null } : { rating: 4.5 } },
  ];
  /* §4-9: السريع الذي لا يعطي أي نتيجة وحده لا يُعرض. */
  return all.filter((q) => q.selected || matchedOf({ ...BASE_FILTERS, ...q.patch }) > 0);
}

/** الصف السريع (§4-6): المختار أولاً بترتيب الصفحة، وما اختاره في
 *  الصفحة وليس من السريعة (مثل «يوم السبت») في أوله أيضاً، ثم
 *  السريعة غير المختارة. */
function quickRowOf(f: DeliveryFilters, matchedOf: (x: DeliveryFilters) => number): QuickChip[] {
  const quicks = quickChipList(f, matchedOf);
  const today = weekdayAr(SIM_TODAY);
  const extra: QuickChip[] = [];
  if (f.from && f.from !== 'عمّان') extra.push({ id: 'x-from', label: `من ${f.from}`, selected: true, patch: { from: '' } });
  if (f.to && f.to !== 'الزرقاء') extra.push({ id: 'x-to', label: `إلى ${f.to}`, selected: true, patch: { to: '' } });
  if (f.day && f.day !== today) extra.push({ id: 'x-day', label: `يوم ${f.day}`, selected: true, patch: { day: '' } });
  for (const v of f.vehicle) {
    if (v !== 'بكب') extra.push({ id: `x-car-${v}`, label: v, selected: true, patch: { vehicle: f.vehicle.filter((x) => x !== v) } });
  }
  if (f.rating === 4) extra.push({ id: 'x-rating', label: '4 وأعلى', selected: true, patch: { rating: null } });
  if (f.fixedRoute) extra.push({ id: 'x-fixed', label: 'له خط ثابت على الطريق', selected: true, patch: { fixedRoute: false } });
  return [...extra, ...quicks];
}

/** شريط «حدّد بحثك» وسطر النتيجة (10-search §3 — يَحل محل صف الخلايا
 *  في دليل المالك): الزر الغامق وعليه العدد، وبجانبه زر الإشارة
 *  (المحفوظون)، وتحتهما صف الاختيارات السريعة، ثم سطر النتيجة
 *  بالعدد وزر الترتيب. */
export function DeliveryFilterBar({
  filters,
  onPatch,
  count,
  onOpenPage,
  onSort,
  matchedOf,
}: {
  filters: DeliveryFilters;
  onPatch: (patch: Partial<DeliveryFilters>) => void;
  count: number;
  onOpenPage: () => void;
  onSort: () => void;
  matchedOf: (x: DeliveryFilters) => number;
}) {
  const quick = quickRowOf(filters, matchedOf);
  return (
    <>
      <FilterBar
        label={t('title.searchFilters')}
        count={deliveryFilterCount(filters)}
        onOpen={onOpenPage}
        saved={{ label: 'المحفوظون', selected: filters.favoritesOnly, onPress: () => onPatch({ favoritesOnly: !filters.favoritesOnly }) }}
        quick={quick.map((q) => ({ id: q.id, label: q.label, selected: q.selected, onPress: () => onPatch(q.patch) }))}
        quickLabel="بحث سريع"
      />
      <div className="mds-result-line" role="status" aria-live="polite">
        <b className="mds-type-body">{count === 0 ? 'لا نتائج' : driversCountWord(count)}</b>
        <button type="button" className="mds-result-sort" onClick={onSort}>
          {filters.sort === 'rating' ? 'الأعلى تقييماً' : 'الأكثر توصيلات'}
          <ChevronDownIcon size={16} />
        </button>
      </div>
    </>
  );
}

/** صفحة الخيارات الكاملة (10-search §2/§3 — Sheet size="full"): الطريق
 *  (لوحا «من أين؟» و«إلى أين؟» القصيران)، واليوم والسيارة والتقييم
 *  رقائق، والمفتاحان، والزر الثابت «اعرض N سائقين». لا يتغير شيء خلفها
 *  حتى الزر (§4-2/§4-3)، و«امسح الكل» تمسح داخل الصفحة وحدها (§4-4). */
export function DeliveryFiltersPage({
  base,
  matchedOf,
  onApply,
  onDismiss,
}: {
  base: DeliveryFilters;
  matchedOf: (x: DeliveryFilters) => number;
  onApply: (next: DeliveryFilters) => void;
  onDismiss: () => void;
}) {
  const [draft, setDraft] = useState<DeliveryFilters>(base);
  const [choice, setChoice] = useState<null | 'from' | 'to'>(null);
  const patch = (p: Partial<DeliveryFilters>) => setDraft((d) => ({ ...d, ...p }));
  const count = matchedOf(draft);
  const today = weekdayAr(SIM_TODAY);

  /* الأيام: من اليوم نفسه سبعة (P01). */
  const todayIndex = WEEK_DAYS.indexOf(today);
  const days = WEEK_DAYS.slice(todayIndex).concat(WEEK_DAYS.slice(0, todayIndex)).slice(0, 7);

  /* سبب اللا نتيجة (§4-8): جرب إزالة كل اختيار وحده — الذي يعيد أكثر
     نتائج هو السبب؛ وإن لم ينفع أي واحد وحده فالزر «امسح الكل». */
  const activeCauses: Array<{ label: string; next: DeliveryFilters }> = [];
  if (draft.from) activeCauses.push({ label: `من ${draft.from}`, next: { ...draft, from: '' } });
  if (draft.to) activeCauses.push({ label: `إلى ${draft.to}`, next: { ...draft, to: '' } });
  if (draft.day) activeCauses.push({ label: `يوم ${draft.day}`, next: { ...draft, day: '' } });
  for (const v of draft.vehicle) activeCauses.push({ label: v, next: { ...draft, vehicle: draft.vehicle.filter((x) => x !== v) } });
  if (draft.rating !== null) activeCauses.push({ label: draft.rating === 4.5 ? '4.5 وأعلى' : '4 وأعلى', next: { ...draft, rating: null } });
  if (draft.fixedRoute) activeCauses.push({ label: 'له خط ثابت على الطريق', next: { ...draft, fixedRoute: false } });
  if (draft.favoritesOnly) activeCauses.push({ label: 'المحفوظون فقط', next: { ...draft, favoritesOnly: false } });
  const cause = count === 0
    ? activeCauses.map((c) => ({ c, n: matchedOf(c.next) })).sort((a, b) => b.n - a.n)[0] ?? null
    : null;
  const clearAll = { ...BASE_FILTERS, sort: draft.sort };

  return (
    <Sheet
      label={t('title.searchFilters')}
      size="full"
      onDismiss={onDismiss}
      /* §4-4 (P02): «امسح الكل» في headerActions الرأس الكامل — عادت
         إلى الرأس بعد وصول إصلاح 239 إلى main (الفرع الكامل صار يعرض
         headerActions بعد العنوان في طرفه). تمسح داخل الصفحة وحدها،
         ولا يُطبق المسح إلا بالزر الثابت. */
      headerActions={
        deliveryFilterCount(draft) > 0 ? (
          <Button variant="text" size="sm" onPress={() => setDraft(clearAll)}>
            امسح الكل
          </Button>
        ) : null
      }
    >
      <div className="sim-sheet__body sim-delivery-filters">
        <FilterGroup title="الطريق">
          <FilterRow
            label={t('searchFilters.fromWhere')}
            value={draft.from || 'أي مكان'}
            chosen={Boolean(draft.from)}
            onPress={() => setChoice('from')}
          />
          <FilterRow
            label={t('searchFilters.toWhere')}
            value={draft.to || 'أي مكان'}
            chosen={Boolean(draft.to)}
            onPress={() => setChoice('to')}
          />
        </FilterGroup>
        <FilterGroup title="اليوم">
          <FilterChips
            leading={days.map((d) => ({ value: `day:${d}`, label: d === today ? 'اليوم' : d === WEEK_DAYS[(todayIndex + 1) % 7] ? 'غداً' : d }))}
            value={draft.day ? [`day:${draft.day}`] : []}
            onChange={(values) => patch({ day: values[0]?.slice('day:'.length) ?? '' })}
            label="اختيارات اليوم"
          />
        </FilterGroup>
        <FilterGroup title="السيارة">
          <FilterChips
            leading={VEHICLE_TYPES.map((v) => ({ value: `car:${v.kind}`, label: v.kind }))}
            value={draft.vehicle.map((v) => `car:${v}`)}
            onChange={(values) => patch({ vehicle: values.map((x) => x.slice('car:'.length)) })}
            label="اختيارات السيارة"
          />
        </FilterGroup>
        <FilterGroup title="التقييم">
          <FilterChips
            leading={[
              { value: 'rating:4.5', label: '4.5 وأعلى' },
              { value: 'rating:4', label: '4 وأعلى' },
            ]}
            value={draft.rating !== null ? [`rating:${draft.rating}`] : []}
            onChange={(values) => patch({ rating: values[0] === 'rating:4.5' ? 4.5 : values[0] === 'rating:4' ? 4 : null })}
            label="اختيارات التقييم"
          />
        </FilterGroup>
        <FilterGroup>
          <Toggle label="له خط ثابت على الطريق" selected={draft.fixedRoute} onChange={(on) => patch({ fixedRoute: on })} />
          <Toggle label="المحفوظون فقط" selected={draft.favoritesOnly} onChange={(on) => patch({ favoritesOnly: on })} />
        </FilterGroup>
        {count > 0 ? (
          <div className="sim-delivery-filters__bar">
            <Button variant="primary" onPress={() => onApply(draft)}>
              اعرض {driversCountWord(count)}
            </Button>
          </div>
        ) : (
          <div className="sim-delivery-filters__none">
            <p className="mds-filter-none">
              لا سائق بهذا التحديد{cause ? `. السبب: ${cause.c.label}` : ''}
            </p>
            <Button
              variant="secondary"
              onPress={() => (cause && matchedOf(cause.c.next) > 0 ? setDraft(cause.c.next) : setDraft(clearAll))}
            >
              {cause && matchedOf(cause.c.next) > 0 ? `أزل «${cause.c.label}»` : 'امسح الكل'}
            </Button>
          </div>
        )}
      </div>
      {choice ? (
        <Sheet
          label={choice === 'from' ? t('searchFilters.fromWhere') : t('searchFilters.toWhere')}
          variant="choice"
          onDismiss={() => setChoice(null)}
        >
          <div className="sim-rows">
            <ObjectRow
              label="أي مكان"
              selected={!draft[choice]}
              trailing={!draft[choice] ? <SelectedIcon size={16} /> : undefined}
              onPress={() => {
                patch(choice === 'from' ? { from: '' } : { to: '' });
                setChoice(null);
              }}
            />
            {GOVERNORATES.map((g) => (
              <ObjectRow
                key={g}
                label={g}
                selected={draft[choice] === g}
                trailing={draft[choice] === g ? <SelectedIcon size={16} /> : undefined}
                onPress={() => {
                  patch(choice === 'from' ? { from: g } : { to: g });
                  setChoice(null);
                }}
              />
            ))}
          </div>
        </Sheet>
      ) : null}
    </Sheet>
  );
}
