/**
 * BookingDetailScreen — O-10 تفاصيل الحجز (المجموعة 4، مواصفة 3.3 الجزء 8):
 * كل شيء عن الحجز والخطوة التالية أولًا — NextActionCard بجدول 3.4.1
 * بأزراره الحقيقية (قرارات مباشرة وأوراق قرارات)، ثم قسم السائق بصورته
 * ورقمه وتقييمه وتواصله بالرسالة الجاهزة 13.4.1، واللوحة بعد التأكيد،
 * ونوع الطلب والمسار بلون التقدم، والمواعيد والحمولة والمال والملاحظات
 * والسجل، وقائمة «⋯» بخيارات الجدول و«انسخ رقم الحجز».
 *
 * الأوراق (رفض السعر، لم يحضر، وصل الغرض بمبلغ، الغرض لم يصل، هناك
 * مشكلة، التقييم، الإلغاء) تعيش في OwnerDecisionSheets وتُفتح من هنا
 * بمعرّفاتها.
 */
import { dinarText } from '../parts';
import {
  ContextBar,
  ContactBar,
  IconButton,
  IsolatedText,
  KeyValueList,
  ObjectRow,
  Section,
  StatusBadge,
  Surface,
  Well,
  BackIcon,
  Sheet,
  AskButton,
} from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { bookingNumber, driverNumber, moneyD, resolveTimes, dayDisplay } from '../../data/bookings';
import type { Booking } from '../../data/bookings';
import {
  ActivityLogOf,
  ContactBarOf,
  LoadBlock,
  MoneyBlock,
  NextActionView,
  RouteLineOf,
  ScheduleBlock,
  liveDriver,
} from '../../delivery/parts';
import { askVoiceLongPress } from '../../ask/voice';
import { initialDraftFor } from './DriverFileScreen';
import { useDecisionToast } from '../../delivery/decisionToast';

export function BookingDetailScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === state.delivery.openBookingId);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // قرار 34: «كل شيء سليم» فوري بToast «تراجع» (U3 «يؤكد ما حدث فعلاً»).
  const decision = useDecisionToast();

  if (!b) {
    return (
      <div className="sim-screen" data-sim-screen-body="bookingDetail">
        <ContextBar label="تفاصيل الحجز" />
        <div className="sim-screen__body">
          <p className="sim-delivery-empty__line">لم يُوجد هذا الحجز.</p>
        </div>
      </div>
    );
  }

  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const driverName = driver?.name ?? driverNumber(b.driverId);
  const t = resolveTimes(b);
  const kindLabel = b.kind === 'toCustomer' ? 'توصيل لزبون' : b.kind === 'pickup' ? 'إحضار أغراض' : 'يوم كامل';
  // 13.4.1: الرسالة الجاهزة برقم الحجز.
  const waMessage = `مرحبا ${driverName}، معك صاحب مشروع ${projectNameOf(b)}. بخصوص طلب التوصيل رقم ${bookingNumber(b.id)} على مايكرو، من ${b.from.area} ${b.to ? `لـ${b.to.area} ` : ''}يوم ${dayDisplay(t.arrivalStart)}.\n`;

  // قرارات مباشرة (بلا ورقة) وأوراق (بمعرفاتها في SharedSheets).
  const actions: Record<string, () => void> = {
    'لا توجد مشكلة': () => decision.fireAllFine(b),
    'وصل الغرض': () =>
      b.cod
        ? dispatch({ type: 'ui/openSheet', id: `arrived:${b.id}` })
        : dispatch({ type: 'booking/ownerConfirmArrival', bookingId: b.id }),
    'لم يحضر السائق': () => dispatch({ type: 'ui/openSheet', id: `noShow:${b.id}` }),
    'هناك مشكلة': () => dispatch({ type: 'ui/openSheet', id: `problem:${b.id}` }),
    'الغرض لم يصل': () => dispatch({ type: 'ui/openSheet', id: `notArrived:${b.id}` }),
    'ارفض': () => dispatch({ type: 'ui/openSheet', id: `rejectPrice:${b.id}` }),
    'قيّم السائق': () => dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` }),
  };
  // الرئيسي المسمّى بسعر (ص2/ص3): وافق بـ X د — قرار 34: ورقة تأكيد
  // تسمي المبلغ (U3 «يُلزم طرفاً آخر») لا تنفيذ مباشر.
  const approveLabel = `وافق بـ ${dinarText(moneyD(b.offeredPrice ?? 0))}`;
  if (b.state === 'awaitingPriceApproval') {
    actions[approveLabel] = () => dispatch({ type: 'ui/openSheet', id: `approvePrice:${b.id}` });
  }
  // التقييم المسمّى بالسائق (ص13).
  const rateLabel = `قيّم ${driverName}`;
  if (b.state === 'done') {
    actions[rateLabel] = () => dispatch({ type: 'ui/openSheet', id: `rate:${b.id}` });
  }
  // احجز الطلب نفسه (O-13) وأرسل لسائق آخر (وضع الاختيار) وطلب آخر للسائق.
  actions['احجز الطلب نفسه'] = () => dispatch({ type: 'ui/openSheet', id: `sameDriver:${b.id}` });
  actions['أرسل لسائق آخر'] = () => {
    // وضع الاختيار: الشاشة نفسها، والفلاتر تبدأ من طريق الطلب (ب2).
    dispatch({ type: 'delivery/selection', selection: { kind: 'booking', id: b.id } });
    dispatch({
      type: 'delivery/filters',
      patch: { from: b.from.governorate, to: b.to?.governorate ?? '' },
    });
    dispatch({ type: 'ui/back' });
    dispatch({ type: 'ui/navigate', screen: 'driverDirectory', kind: 'forward' });
  };
  actions['طلب آخر للسائق'] = () => {
    dispatch({ type: 'delivery/editOf', bookingId: null });
    dispatch({
      type: 'delivery/draft',
      draft: initialDraftFor(b.driverId, b.project, state.delivery.projectLocations[b.project] ?? null),
    });
    dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'bookingDetail' });
  };
  actions['عدّل الطلب'] = () => {
    dispatch({ type: 'delivery/editOf', bookingId: b.id });
    dispatch({ type: 'ui/navigate', screen: 'bookingForm', kind: 'forward', from: 'bookingDetail' });
  };

  // قائمة «⋯» (3.4.1 menu + انسخ رقم الحجز).
  const menu: string[] = [
    ...new Set([
      // G-08: الاقتراح في المؤكد والمع السائق والتعذّر (معطل إن وُجد مفتوح).
      ...(['confirmed', 'withDriver', 'failed'].includes(b.state) && !b.suggestion ? ['اقترح تغيير السعر أو الموعد'] : []),
      ...(b.state === 'awaitingDriver' || b.state === 'confirmed' ? ['ألغِ الطلب'] : []),
      ...(b.state === 'confirmed' ? ['ألغِ الحجز'] : []),
      ...(['confirmed', 'withDriver', 'failed', 'delivered', 'done', 'notDone', 'withAdmin'].includes(b.state)
        ? ['بلّغ الإدارة']
        : []),
      'انسخ رقم الحجز',
    ]),
  ];
  const menuRun = (item: string) => {
    setMenuOpen(false);
    if (item === 'اقترح تغيير السعر أو الموعد') {
      dispatch({ type: 'ui/openSheet', id: `suggest:${b.id}` });
      return;
    }
    if (item === 'ألغِ الطلب' || item === 'ألغِ الحجز') {
      dispatch({ type: 'ui/openSheet', id: `cancelBooking:${b.id}` });
      return;
    }
    if (item === 'بلّغ الإدارة') {
      dispatch({ type: 'ui/openSheet', id: `reportBooking:${b.id}` });
      return;
    }
    if (item === 'انسخ رقم الحجز') {
      navigator.clipboard?.writeText(bookingNumber(b.id)).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  // اللوحة بعد التأكيد (قرار 17).
  const showPlate = ['confirmed', 'withDriver', 'failed', 'delivered', 'withAdmin'].includes(b.state) && driver;

  return (
    <div className="sim-screen" data-sim-screen-body="bookingDetail">
      {/* K1.1 الفرعي + القرار 35: رجوع، والمربع، و«اسأل» (القرار 2)،
          وmore† في الزاوية من المكتبة — يفتح ورقة أفعال الكائن الثانوية
          (اقتراح التعديل والإلغاء والتبليغ ونسخ الرقم — كانت يدوية
          IconButton في الزاوية فصارت من وسيط المكوّن نفسه). */}
      <ContextBar
        label="تفاصيل الحجز"
        leading={
          <IconButton label="رجوع إلى التوصيل" onPress={() => dispatch({ type: 'ui/back' })}>
            <BackIcon size={20} />
          </IconButton>
        }
        trailing={
          <AskButton
            selected={state.ui.askUnread}
            onPress={() => dispatch({ type: 'ui/openSheet', id: 'ask' })}
            onLongPress={() => askVoiceLongPress(dispatch)}
          />
        }
        onMore={() => setMenuOpen(true)}
      />
      <div className="sim-screen__body">
        <p className="sim-entity-title">الحجز {bookingNumber(b.id)}</p>

        {/* البطاقة أولًا (3.4.1) — ContactBar مكان الزر حين التواصل هو
            الخطوة (2.2.11 البند 2، بلا سطر الرقم). */}
        <NextActionView
          b={b}
          viewer="owner"
          actions={actions}
          contactBar={
            <ContactBar
              value={driver?.phone ?? ''}
              label={driverName}
              showNumber={false}
              message={waMessage}
              whatsAppLabel={b.state === 'awaitingDriver' ? 'ذكّره عبر واتساب' : undefined}
              pair="links"
            />
          }
        />

        {/* قسم السائق تحت البطاقة مباشرة (2.2.11 البند 1) — L4/P1
            (الفحص 6): الصف داخل سطح. */}
        <Section label="السائق">
          <Surface>
          <ObjectRow
            label={`${driverName} · السائق ${driverNumber(b.driverId)}`}
            caption={
              driver && !('isNew' in driver.rating)
                ? `${driver.rating.value.toFixed(1)} (${driver.rating.count} تقييماً)`
                : 'سائق جديد'
            }
            onPress={() => {
              dispatch({ type: 'delivery/openDriver', id: b.driverId });
              dispatch({ type: 'ui/navigate', screen: 'driverFile', kind: 'forward' });
            }}
          />
          </Surface>
          <ContactBarOf phone={driver?.phone ?? ''} name={driverName} message={waMessage} />
          {showPlate ? (
            <Well>
              <KeyValueList
                items={[
                  { label: 'اللوحة', value: driver!.plate },
                ]}
              />
              <p className="sim-delivery-empty__line">تأكد منها قبل تسليم الغرض.</p>
            </Well>
          ) : null}
        </Section>

        {/* نوع الطلب والمسار بلون التقدم (البند 5). */}
        <Section label="الطلب">
          <StatusBadge tone="neutral" label={kindLabel} />
          <RouteLineOf b={b} variant="full" driver={false} />
        </Section>

        <ScheduleBlockWithLabel b={b} />
        {b.load ? <LoadBlockWithLabel b={b} /> : null}
        <MoneyBlockWithLabel b={b} />
        {b.notes ? (
          <Section label="ملاحظات">
            <Well>
              <p className="sim-bookingdetail-note">{b.notes}</p>
            </Well>
          </Section>
        ) : null}
        {/* إصلاح جولة المراجعة 0.10.4 (سجل #10ب): عنوان قسم «السجل» —
            المواصفة O-10/D-06 تسما قسمًا من أقسام الشاشة، وكان يُرسم بلا
            عنوان بين أقسامها المعنونة. */}
        <Section label="السجل">
          <ActivityLogOf b={b} viewer="owner" />
        </Section>
        {/* S3 (الفحص 21/R3): تاريخ الإرسال داخل عزل LTR — سطر خام كان
            والتاريخ ينقلب مع الجملة RTL (نمط #61 نفسه: المكوّن يملك العزل). */}
        <p className="sim-delivery-empty__line">
          <IsolatedText text={`أُرسل ${dayDisplay(b.events.requestedAt)} من ${projectNameOf(b)}`} />
        </p>
      </div>
      {menuOpen ? (
        <BookingMenuSheet items={menu} copied={copied} onRun={menuRun} onDismiss={() => setMenuOpen(false)} />
      ) : null}
      {decision.node}
    </div>
  );
}

function projectNameOf(b: Booking): string {
  return b.project === 'yasmine' ? 'Zman Greens' : 'حلويات بيت الريف';
}

function ScheduleBlockWithLabel({ b }: { b: Booking }) {
  return (
    <Section label="المواعيد">
      <ScheduleBlock b={b} />
    </Section>
  );
}

function LoadBlockWithLabel({ b }: { b: Booking }) {
  return (
    <Section label="الحمولة">
      <LoadBlock b={b} />
    </Section>
  );
}

function MoneyBlockWithLabel({ b }: { b: Booking }) {
  return (
    <Section label="المال">
      <MoneyBlock b={b} viewer="owner" />
    </Section>
  );
}

function BookingMenuSheet({
  items,
  copied,
  onRun,
  onDismiss,
}: {
  items: string[];
  copied: boolean;
  onRun: (item: string) => void;
  onDismiss: () => void;
}) {
  return (
    <Sheet label="خيارات الحجز" variant="choice" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-rows">
          {items.map((item) => (
            <ObjectRow
              key={item}
              label={item === 'انسخ رقم الحجز' && copied ? 'نُسخ الرقم' : item}
              tone={item === 'ألغِ الحجز' || item === 'ألغِ الطلب' ? undefined : undefined}
              onPress={() => onRun(item)}
            />
          ))}
        </div>
      </div>
    </Sheet>
  );
}
