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
import { filsToMoneyString } from '../format';

/** موقع المشروع الافتراضي (بيانات المحاكاة) — والحقيقة في الحالة:
 *  ما حُفظ في O-06 يعلو هذا (الياسمين مكتمل، والريف يُطلب موقعه في
 *  ورقة المعلومات الناقصة قبل أول إرسال). */
export const PROJECT_LOCATION: Record<ProjectId, { governorate: string; area: string; address: string }> = {
  yasmine: { governorate: 'عمّان', area: 'ماركا الشمالية', address: 'مخزن الورشة خلف المخابز' },
  reef: { governorate: 'عمّان', area: 'تلاع العلي', address: 'مجمع الصالون، المدخل الخلفي' },
};

export type ProjectLocation = { governorate: string; area: string; address: string };

/** مسودة ابتدائية لسائق ومشروع (O-05 يفتح معبّأ السائق وموقع المشروع) —
 *  loc من الحالة (null = الموقع ناقص: يُطلب في O-06 عند الإرسال). */
export function initialDraftFor(driverId: string, _project: ProjectId, loc: ProjectLocation | null): BookingDraft {
  const at = loc ?? { governorate: '', area: '', address: '' };
  return {
    driverId,
    kind: 'toCustomer',
    from: { ...at, contactName: '', contactPhone: '', isProjectLocation: true },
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
export function draftFromOrder(driverId: string, order: Order, loc: ProjectLocation | null): BookingDraft {
  const from = loc ?? { governorate: '', area: '', address: '' };
  const at = order.location!;
  return {
    driverId,
    kind: 'toCustomer',
    from: { ...from, contactName: '', contactPhone: '', isProjectLocation: true },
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
    // 79ز (البند 159 للثالث): مدخل المال من filsToMoneyString وحدها —
    // لا قسمة يدوية تهرّب من قاعدة الفلوس والعزل (R4-49).
    cod: b.cod ? { enabled: true, amount: filsToMoneyString(b.cod.amount), feePayer: b.cod.feePayer } : null,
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
