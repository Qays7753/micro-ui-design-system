/**
 * delivery/drafts.ts — مسودات O-05 من كل مدخل (مواصفة التوصيل 3.3 ر-ص10
 * وO-13 وO-14، وجدول الانتقالات 4.5):
 *
 * - **initialDraftFor:** أول حجز يدوي من ملف السائق (O-04) — موقع المشروع
 *   معبّأ والباقي افتراضي.
 * - **draftFromOrder:** O-14 «اختيار سائق من طلبات مانج» — ينقل الاسم
 *   والعنوان **فقط، لا أي مبلغ (§0.6)**، والباقي افتراضيات النموذج.
 * - **draftFromBooking:** «أرسل لسائق آخر» (ر-ص5) — كل شيء والتواريخ نفسها،
 *   السائق وحده هو الجديد، والقديم يُلغى عند إرسال الجديد (editOf).
 * - **draftSameAgain:** «احجز الطلب نفسه» (O-13) — كل شيء إلا التواريخ.
 */
import type { Order, ProjectId } from '../data/types';
import type { Booking } from '../data/bookings';
import type { BookingDraft } from './types';

/** موقع المشروع من بيانات المحاكاة (نفس قيم طبقة الحجوزات). */
export const PROJECT_LOCATION: Record<ProjectId, { governorate: string; area: string; address: string }> = {
  yasmine: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الورشة خلف المخابز' },
  reef: { governorate: 'عمّان', area: 'تلاع العلي', address: 'مجمع الصالون، المدخل الخلفي' },
};

/** مسودة ابتدائية لسائق ومشروع (O-05 يفتح معبّأ السائق وموقع المشروع). */
export function initialDraftFor(driverId: string, project: ProjectId): BookingDraft {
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

/** O-14: من طلب في مانج — الاسم والعنوان وحدهما (§0.6: لا مبلغ من مانج). */
export function draftFromOrder(driverId: string, order: Order, project: ProjectId): BookingDraft {
  const loc = PROJECT_LOCATION[project];
  const at = order.location!;
  return {
    driverId,
    kind: 'toCustomer',
    from: { ...loc, contactName: '', contactPhone: '', isProjectLocation: true },
    to: {
      governorate: at.governorate,
      area: at.area,
      address: at.address ?? '',
      recipientName: order.customer,
      recipientPhone: '',
    },
    readyDate: '2026-11-27',
    readyTime: '16:00',
    deliveryDate: '2026-11-27',
    arrival: null,
    load: null,
    cod: null,
    notes: order.content,
    source: { kind: 'order', orderId: order.id },
  };
}

/** «أرسل لسائق آخر» (ر-ص5): كل شيء والتواريخ نفسها، والسائق وحده جديد. */
export function draftFromBooking(driverId: string, b: Booking): BookingDraft {
  return {
    driverId,
    kind: b.kind,
    from: {
      governorate: b.from.governorate,
      area: b.from.area,
      address: b.from.address,
      contactName: b.from.contact?.name ?? '',
      contactPhone: b.from.contact?.phone ?? '',
      isProjectLocation: !b.from.contact,
    },
    to: b.to
      ? {
          governorate: b.to.governorate,
          area: b.to.area,
          address: b.to.address,
          recipientName: b.to.contact?.name ?? '',
          recipientPhone: b.to.contact?.phone ?? '',
        }
      : null,
    readyDate: b.readyFrom.split('T')[0]!,
    readyTime: b.readyFrom.split('T')[1] ?? '',
    deliveryDate: b.deliveryDate.split('T')[0]!,
    arrival: b.arrival,
    load: b.load
      ? { category: b.load.category, weight: b.load.weight ?? '', pieces: b.load.pieces, description: b.load.description ?? '' }
      : null,
    // ج3: قيمة الحقل أرقام بلا تجميع ولا وحدة — moneyD مجمّعة فتُنزع فواصلها.
    cod: b.cod ? { enabled: true, amount: String(b.cod.amount / 1000), feePayer: b.cod.feePayer } : null,
    notes: b.notes ?? '',
    source: { kind: 'booking', bookingId: b.id },
  };
}

/** «احجز الطلب نفسه» (O-13): كل شيء إلا التواريخ. */
export function draftSameAgain(b: Booking): BookingDraft {
  return {
    ...draftFromBooking(b.driverId, b),
    readyDate: '',
    readyTime: '',
    deliveryDate: '',
    arrival: b.arrival,
  };
}
