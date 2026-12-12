/**
 * delivery/reducer.ts — المجموعة 4: مخفّض شريحة التوصيل — كل انتقالات
 * جدول 4.5 (PLAN-DELIVERY §4ب على مواصفة 3.3) تطبَّق على الحجوزات
 * الحية (state.bookings) بساعة المحاكاة المثبتة SIM_NOW فتصير حتمية:
 *
 * - كل حدث يسجَّل بلحظة SIM_NOW (لا ساعة جهاز — الأداة نفسها تثبّت
 *   تقويم المحاكاة على الجمعة 27/11/2026 11:00).
 * - «الأخطاء المتوقعة رحلات آمنة»: إجراء على حجز في حالة لا يقبلها
 *   (موافقة على سعر لحجز مؤكد مثلًا) لا يغيّر شيئًا — الشاشة تسأل
 *   التأكيد أولًا والمخفّض لا يثق بمدخله مرتين.
 * - الرقم الجديد للحجز فوق أعلى رقم قائم (B-20931 ← B-20932).
 */
import { SIM_NOW } from '../data/bookings';
import type { Booking, BookingState } from '../data/bookings';
import type { BookingSuggestion } from '../data/bookings';
import type { DeliveryAction, DeliveryUiState } from './types';
import type { SimState } from '../state/types';

/** فوق أعلى رقم حجز قائم (B-20931 ← B-20932). */
export function nextBookingId(bookings: readonly Booking[]): string {
  const max = bookings.reduce((m, b) => {
    const n = Number.parseInt(b.id.replace('B-', ''), 10);
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `B-${max + 1}`;
}

/** السائق الذي يمثّله دور السائق في المحاكاة (شريط السياق: عمر الزعبي). */
export const SIM_DRIVER_ID = 'D-1042';

/** أعدّ الحجز المطلوب بخلطٍ آمن (لا شيء حين لا وجود له أو لا يغيّر شيئًا). */
function mapBooking(state: SimState, id: string, when: (b: Booking) => Booking | null): SimState {
  let touched = false;
  const bookings = state.bookings.map((b) => {
    if (b.id !== id) return b;
    const next = when(b);
    if (!next || next === b) return b;
    touched = true;
    return next;
  });
  return touched ? { ...state, bookings } : state;
}

/** هل الحجز في إحدى الحالات المعطاة؟ */
function inState(b: Booking, states: readonly BookingState[]): boolean {
  return states.includes(b.state);
}

/** شريحة الواجهة: تحديث عابر بسيط. */
function ui(state: SimState, patch: Partial<DeliveryUiState>): SimState {
  return { ...state, delivery: { ...state.delivery, ...patch } };
}

/** بناء حجز جديد من مسودة O-05 — يبدأ «بانتظار السائق» (ص1/س1). */
function bookingFromDraft(state: SimState, draft: DeliveryAction & { type: 'booking/create' }): Booking {
  const d = draft.draft;
  const isPickup = d.kind === 'pickup';
  const isFullDay = d.kind === 'fullDay';
  return {
    id: nextBookingId(state.bookings),
    project: state.project,
    driverId: d.driverId,
    kind: d.kind,
    from: {
      governorate: d.from.governorate,
      area: d.from.area,
      address: d.from.address,
      // «اسأل عن» في إحضار أغراض؛ موقع المشروع في توصيل لعميل بلا شخص.
      ...(isPickup && d.from.contactName ? { contact: { label: 'askFor' as const, name: d.from.contactName, phone: d.from.contactPhone } } : {}),
      mapQuery: `${d.from.address}، ${d.from.area}، ${d.from.governorate}، الأردن`,
    },
    to: isFullDay || !d.to
      ? null
      : {
          governorate: d.to.governorate,
          area: d.to.area,
          address: d.to.address,
          ...(d.kind === 'toCustomer' && d.to.recipientName
            ? { contact: { label: 'recipient' as const, name: d.to.recipientName, phone: d.to.recipientPhone } }
            : {}),
          mapQuery: `${d.to.address}، ${d.to.area}، ${d.to.governorate}، الأردن`,
        },
    readyFrom: `${d.readyDate}T${d.readyTime}`,
    deliveryDate: `${d.deliveryDate}T00:00`,
    arrival: d.arrival ?? { kind: 'anyTime' },
    pickup: null,
    // المحاكاة: السائق يحدد سعره عند الموافقة (لا قائمة أسعار عامة في
    // نموذج الملف) — فالسعر المتوقع يبقى مجهولًا حتى يرد.
    expectedPrice: null,
    offeredPrice: null,
    cod: d.cod && d.cod.enabled && d.kind === 'toCustomer'
      ? { amount: Math.round(Number.parseFloat(d.cod.amount || '0') * 1000), feePayer: d.cod.feePayer }
      : null,
    load: isFullDay ? null : d.load,
    notes: d.notes || undefined,
    state: 'awaitingDriver',
    events: { requestedAt: SIM_NOW },
  };
}

/** مخفّض شريحة التوصيل — يُستدعى من المخفّد الرئيسي لكل DeliveryAction. */
export function deliveryReducer(state: SimState, action: DeliveryAction): SimState {
  switch (action.type) {
    // ── الواجهة العابرة (O-01/O-02/O-05/D) ──
    case 'delivery/segment':
      return ui(state, { segment: action.segment });
    case 'delivery/filters':
      return ui(state, { filters: { ...state.delivery.filters, ...action.patch } });
    case 'delivery/filtersClear':
      return ui(state, { filters: { from: '', to: '', day: [], vehicle: '', favoritesOnly: false } });
    case 'delivery/filterSheet':
      return ui(state, { filterSheet: action.which });
    case 'delivery/openDriver':
      return ui(state, { openDriverId: action.id });
    case 'delivery/openBooking':
      return ui(state, { openBookingId: action.id });
    case 'delivery/driverSegment':
      return ui(state, { driverSegment: action.segment });
    case 'delivery/selection':
      return ui(state, { selection: action.selection });
    case 'delivery/draft':
      return ui(state, { draft: action.draft, editOf: action.draft ? state.delivery.editOf : null });
    case 'delivery/draftPatch':
      return state.delivery.draft ? ui(state, { draft: { ...state.delivery.draft, ...action.patch } }) : state;
    case 'delivery/editOf':
      return ui(state, { editOf: action.bookingId });
    case 'delivery/guestSegment':
      return ui(state, { guestSegment: action.segment });
    case 'delivery/guestShare':
      return ui(state, { guestFromShare: action.fromShare });
    case 'delivery/projectLocation':
      return ui(state, {
        projectLocations: { ...state.delivery.projectLocations, [action.project]: action.location },
      });

    // ── المفضلة واستقبال السائق ──
    case 'driver/favorite':
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) =>
          d.id === action.driverId ? { ...d, favorite: !d.favorite } : d,
        ),
      };
    case 'driver/toggleReceiving':
      return {
        ...state,
        bookingDrivers: state.bookingDrivers.map((d) =>
          d.id === SIM_DRIVER_ID ? { ...d, status: d.status === 'receiving' ? 'paused' : 'receiving' } : d,
        ),
      };

    // ── إنشاء الحجز (O-05 → ص1/س1) ──
    case 'booking/create': {
      const booking = bookingFromDraft(state, action);
      return {
        ...state,
        bookings: [...state.bookings, booking],
        // المسودة تُمسح عند الإرسال (بند المسودة).
        delivery: { ...state.delivery, draft: null, editOf: null, openBookingId: booking.id },
      };
    }

    // ── رد السائق (D-06 الورقة أ/ب — س1) ──
    case 'booking/driverAccept':
      // المتوقع نفسه → مؤكد مباشرة؛ وإلا بانتظار موافقة المشروع.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingDriver'
          ? null
          : b.expectedPrice != null && action.price === b.expectedPrice
            ? {
                ...b,
                state: 'confirmed',
                pickup: action.pickup,
                offeredPrice: null,
                events: { ...b.events, driverRespondedAt: SIM_NOW },
              }
            : {
                ...b,
                state: 'awaitingPriceApproval',
                offeredPrice: action.price,
                pickup: action.pickup,
                events: { ...b.events, driverRespondedAt: SIM_NOW },
              },
      );
    case 'booking/driverDecline':
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingDriver'
          ? null
          : {
              ...b,
              state: 'declined',
              events: { ...b.events, driverRespondedAt: SIM_NOW, cancelledAt: SIM_NOW, cancelledBy: 'driver', cancelReason: action.reason },
            },
      );
    case 'booking/acceptAll': {
      // D-07: كل طلب بحسب سعره — المطابق يتأكد والباقي ينتظر الموافقة.
      let next = state;
      for (const id of action.bookingIds) {
        next = deliveryReducer(next, { type: 'booking/driverAccept', bookingId: id, price: action.price, pickup: action.pickup });
      }
      return next;
    }

    // ── قرارات صاحب المشروع ──
    case 'booking/approvePrice':
      // ص2/ص3 → مؤكد.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingPriceApproval'
          ? null
          : { ...b, state: 'confirmed', events: { ...b.events, driverRespondedAt: SIM_NOW } },
      );
    case 'booking/rejectPrice':
      // O-11.1: يُلغى الطلب ويصل السائق إشعار.
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'awaitingPriceApproval'
          ? null
          : { ...b, state: 'cancelled', events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: 'owner', cancelReason: 'رفض السعر' } },
      );
    case 'booking/ownerNoShow':
      // O-11.2: «لم يكتمل» ويمكن للسائق الاعتراض (س9).
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['confirmed'])
          ? null
          : {
              ...b,
              state: 'notDone',
              notDoneReason: 'driverNoShow',
              events: { ...b.events, noShowAt: SIM_NOW, closedAt: SIM_NOW, ratingOpenedAt: SIM_NOW },
            },
      );
    case 'booking/ownerConfirmArrival':
      // ص6/ص8/ص11 «وصل/كل شيء سليم» → مكتمل وتفتح نافذة التقييم.
      return mapBooking(state, action.bookingId, (b) => {
        if (!inState(b, ['confirmed', 'withDriver', 'delivered', 'failed'])) return null;
        const cod =
          b.cod && action.paidAmount !== undefined
            ? { ...b.cod, collectedByDriver: true }
            : b.cod && b.cod.collectedByDriver
              ? b.cod
              : b.cod && action.paidAmount === undefined && b.state === 'delivered'
                ? b.cod
                : b.cod;
        return {
          ...b,
          state: 'done',
          cod,
          events: { ...b.events, closedAt: SIM_NOW, ratingOpenedAt: SIM_NOW },
        };
      });
    case 'booking/ownerNotArrived':
      // O-11.4: ينتقل إلى الإدارة (adminReason: notArrived).
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['withDriver', 'failed', 'delivered'])
          ? null
          : { ...b, state: 'withAdmin', events: { ...b.events, adminAt: SIM_NOW, adminReason: 'notArrived', adminNote: action.reason } },
      );
    case 'booking/ownerProblem':
      // O-11.5: هناك مشكلة → الإدارة.
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['confirmed', 'withDriver', 'delivered', 'failed'])
          ? null
          : { ...b, state: 'withAdmin', events: { ...b.events, adminAt: SIM_NOW, adminReason: 'ownerProblem', adminNote: action.reason } },
      );
    case 'booking/ownerReceivedMoney':
      // O-11.6: يُزال الرصيد إن كان السائق سجّل التسليم.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (b.cod.ownerConfirmedHandover) return b;
          return { ...b, cod: { ...b.cod, ownerConfirmedHandover: true } };
        }),
      };
    case 'booking/undoConfirmArrival':
      // قرار 34: «تراجع» Toast «كل شيء سليم» — يعيد الحجز كما كان بالضبط
      // (الحالة ونافذة التقييم معًا — لقطة ما قبل التأكيد).
      return mapBooking(state, action.snapshot.id, () => action.snapshot);
    case 'booking/undoReceivedMoney':
      // قرار 34: «تراجع» Toast «استلمت» — يعيد الرصيد الذي أُزيل للتو.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (!b.cod.ownerConfirmedHandover) return b;
          return { ...b, cod: { ...b.cod, ownerConfirmedHandover: false } };
        }),
      };
    case 'booking/rate':
      // O-12: التقييم مرة واحدة ولا يتغير.
      return mapBooking(state, action.bookingId, (b) =>
        b.events.rating || !inState(b, ['done', 'notDone'])
          ? null
          : { ...b, events: { ...b.events, rating: { stars: action.stars, ...(action.reason ? { note: action.reason } : {}) } } },
      );
    case 'booking/cancel':
      // G-09: ألغِ الطلب (قبل رد السائق) أو ألغِ الحجز (مؤكد قبل الجلب).
      return mapBooking(state, action.bookingId, (b) => {
        if (action.by === 'owner' && !inState(b, ['awaitingDriver', 'awaitingPriceApproval', 'confirmed'])) return null;
        if (action.by === 'driver' && !inState(b, ['confirmed', 'awaitingDriver'])) return null;
        return {
          ...b,
          state: 'cancelled',
          events: { ...b.events, cancelledAt: SIM_NOW, cancelledBy: action.by, cancelReason: action.reason },
        };
      });

    // ── الاقتراحات (G-08): واحد مفتوح في كل مرة، والرد يطبّقه أو يرفضه.
    case 'booking/suggest':
      return mapBooking(state, action.bookingId, (b) =>
        !['confirmed', 'withDriver', 'failed'].includes(b.state) || b.suggestion
          ? null
          : {
              ...b,
              suggestion: {
                by: action.by,
                ...action.suggestion,
                suggestedAt: SIM_NOW,
              } satisfies BookingSuggestion,
            },
      );
    case 'booking/respondSuggestion':
      return mapBooking(state, action.bookingId, (b) => {
        const sug = b.suggestion;
        if (!sug) return null;
        const next: Booking = { ...b, suggestion: undefined };
        if (action.accept) {
          if (sug.price !== undefined) {
            if (sug.by === 'driver') next.offeredPrice = sug.price;
            else next.expectedPrice = sug.price;
          }
          if (sug.deliveryDate) next.deliveryDate = `${sug.deliveryDate}T00:00`;
          if (sug.arrival) next.arrival = sug.arrival;
          if (sug.pickup) next.pickup = sug.pickup;
        }
        return next;
      });

    // ── أوراق التنفيذ (D-10) ──
    case 'booking/pickup':
      // D-10.1 «استلمت الغرض» (واليوم الكامل «بدأت اليوم») — وس9 «استلمت
      // الغرض» بعد «لم يحضر» تعيده معك.
      return mapBooking(state, action.bookingId, (b) => {
        if (b.state === 'confirmed') {
          return { ...b, state: 'withDriver', events: { ...b.events, pickupAt: SIM_NOW } };
        }
        if (b.state === 'notDone' && b.notDoneReason === 'driverNoShow') {
          return {
            ...b,
            state: 'withDriver',
            notDoneReason: undefined,
            events: { ...b.events, pickupAt: SIM_NOW, driverObjectionAt: undefined },
          };
        }
        return null;
      });
    case 'booking/deliver':
      // D-10.2 «وصّلت» — من معك، أو مؤكد (وصّلت دون استلمت)، أو تعذّر
      // (المحاولة الثانية)؛ والمبلغ عند التسليم يسجَّل معه.
      return mapBooking(state, action.bookingId, (b) => {
        if (!inState(b, ['withDriver', 'confirmed', 'failed'])) return null;
        const cod = (() => {
          if (!b.cod || !action.cod) return b.cod;
          if (!action.cod.collected) {
            return { ...b.cod, collectedByDriver: false, notReceivedReason: action.cod.reason };
          }
          const amount = action.cod.amount !== undefined ? Math.round(action.cod.amount * 1000) : b.cod.amount;
          return { ...b.cod, collectedByDriver: true, amount, notReceivedReason: undefined };
        })();
        return { ...b, state: 'delivered', cod, events: { ...b.events, deliveredAt: SIM_NOW } };
      });
    case 'booking/fail':
      // D-10.3 «تعذّر التسليم» مع سببه.
      return mapBooking(state, action.bookingId, (b) =>
        !inState(b, ['withDriver'])
          ? null
          : { ...b, state: 'failed', events: { ...b.events, failedAt: SIM_NOW, failedReason: action.reason } },
      );
    case 'booking/returnGoods':
      // D-10.4 «أرجعت الغرض» → لم يكتمل (أجرة الإرجاع اقتراح G-08 لاحقًا).
      return mapBooking(state, action.bookingId, (b) =>
        b.state !== 'failed'
          ? null
          : {
              ...b,
              state: 'notDone',
              notDoneReason: 'goodsReturned',
              events: { ...b.events, returnedAt: SIM_NOW, closedAt: SIM_NOW },
            },
      );
    case 'booking/driverHandedMoney':
      // D-10.5 «سلّمت المبلغ» — بانتظار تأكيد المشروع.
      return {
        ...state,
        bookings: state.bookings.map((b) => {
          if (!action.bookingIds.includes(b.id) || !b.cod) return b;
          if (b.cod.driverHandedToOwner) return b;
          return { ...b, cod: { ...b.cod, driverHandedToOwner: true } };
        }),
      };
    case 'booking/objection':
      // D-10.6 «غير صحيح» — يذهب الاعتراض إلى الإدارة (يبقى لم يكتمل).
      return mapBooking(state, action.bookingId, (b) =>
        b.state === 'notDone' && b.notDoneReason === 'driverNoShow' && !b.events.driverObjectionAt
          ? { ...b, events: { ...b.events, driverObjectionAt: SIM_NOW } }
          : null,
      );
    default:
      return state;
  }
}
