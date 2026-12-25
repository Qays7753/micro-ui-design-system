/**
 * DriverBookingScreen — D-06 تفاصيل الطلب الجديد وD-09 تفاصيل الحجز
 * للسائق (المجموعة 4، مواصفة 3.3 الجزء 9): الشاشة نفسها بحسب الحالة —
 * الطلب الجديد (س1) بطاقته «وافق» و«اعتذر» (الورقتان أ وب)، والحجز
 * المؤكد بطاقة جدول 3.4.2 بأزرار التنفيذ (56 — density large)، وقسم
 * المشروع أولًا (أول اتصال للسائق غالبًا مع صاحب المشروع — 13.4.2)،
 * والمسار بتواصل المستلم و«اسأل عن» وروابط الخرائط، والمواعيد والحمولة
 * وكتلة المال بنسخة السائق، والملاحظات والسجل.
 */
import {
  ContextBar,
  ContactBar,
  IconButton,
  AskButton,
  ObjectRow,
  Section,
  Sheet,
  StatusBadge,
  Surface,
  Well,
  BackIcon,
} from '@micro/ds';
import { useState } from 'react';
import { arabicCount } from '../../lib/arabicCount';
import { useSim, useSimDispatch } from '../../state/store';
import { askVoiceLongPress } from '../../ask/voice';
import { bookingNumber, driverNumber } from '../../data/bookings';
import { OWNER_CONTACT_PHONE } from '../../data/contact';
import {
  ActivityLogOf,
  ContactBarOf,
  LoadBlock,
  MoneyBlock,
  NextActionView,
  RouteLineOf,
  ScheduleBlock,
  liveDriver,
  weekdayDateDisplay,
} from '../../delivery/parts';

export function DriverBookingScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const b = state.bookings.find((x) => x.id === state.delivery.openBookingId);
  const [menuOpen, setMenuOpen] = useState(false);
  if (!b) {
    return (
      <div className="sim-screen" data-sim-screen-body="driverBooking">
        <ContextBar label="تفاصيل الحجز" />
        <div className="sim-screen__body">
          <p className="sim-delivery-empty__line">لم يُوجد هذا الحجز.</p>
        </div>
      </div>
    );
  }

  const project = b.project === 'yasmine' ? 'ورشة الياسمين للخياطة' : 'حلويات بيت الريف';
  const driver = liveDriver(state.bookingDrivers, b.driverId);
  const driverName = driver?.name ?? driverNumber(b.driverId);
  const kindLabel = b.kind === 'toCustomer' ? 'توصيل لعميل' : b.kind === 'pickup' ? 'إحضار أغراض' : 'يوم كامل';
  // 13.4.2: رسالة السائق إلى صاحب المشروع.
  const waMessage = `مرحبا صاحب مشروع ${project}، معك ${driverName}، السائق رقم ${driverNumber(b.driverId)} على مايكرو. بخصوص طلب التوصيل رقم ${bookingNumber(b.id)} من ${project}، من ${b.from.area} ${b.to ? `لـ${b.to.area} ` : ''}.\n`;

  const actions: Record<string, () => void> = {
    وافق: () => dispatch({ type: 'ui/openSheet', id: `accept:${b.id}` }),
    اعتذر: () => dispatch({ type: 'ui/openSheet', id: `decline:${b.id}` }),
    'استلمت الغرض': () => dispatch({ type: 'ui/openSheet', id: `pickup:${b.id}` }),
    'بدأت اليوم': () => dispatch({ type: 'ui/openSheet', id: `pickup:${b.id}` }),
    وصّلت: () => dispatch({ type: 'ui/openSheet', id: `deliver:${b.id}` }),
    'أنهيت اليوم': () => dispatch({ type: 'ui/openSheet', id: `deliver:${b.id}` }),
    'تعذّر التسليم': () => dispatch({ type: 'ui/openSheet', id: `fail:${b.id}` }),
    'تعذّر إكمال اليوم': () => dispatch({ type: 'ui/openSheet', id: `fail:${b.id}` }),
    'أرجعت الغرض': () => dispatch({ type: 'ui/openSheet', id: `returnGoods:${b.id}` }),
    'سلّمت المبلغ': () => dispatch({ type: 'ui/openSheet', id: `handedMoney:${b.id}` }),
    'غير صحيح': () => dispatch({ type: 'ui/openSheet', id: `objection:${b.id}` }),
    'بلّغ الإدارة': () => dispatch({ type: 'ui/openSheet', id: `reportBooking:${b.id}` }),
    'اقترح أجرة الإرجاع': () => dispatch({ type: 'ui/openSheet', id: `returnFee:${b.id}` }),
  };

  const menu: string[] = [];
  if (['confirmed', 'withDriver', 'failed'].includes(b.state) && !b.suggestion) menu.push('اقترح تغيير السعر أو الموعد');
  if (['confirmed', 'awaitingDriver'].includes(b.state)) menu.push('ألغِ الحجز');
  if (['confirmed', 'withDriver', 'failed', 'delivered', 'done', 'notDone', 'withAdmin'].includes(b.state)) {
    menu.push('بلّغ الإدارة');
  }
  menu.push('انسخ رقم الحجز');

  return (
    <div className="sim-screen" data-sim-screen-body="driverBooking">
      {/* K1.1 الفرعي + القرار 35: رجوع، والمربع، و«اسأل» (القرار 2)،
          وmore† في الزاوية من المكتبة — يفتح ورقة أفعال الحجز الثانوية
          (اقتراح التعديل والإلغاء والتبليغ ونسخ الرقم — كانت يدوية
          IconButton في الزاوية فصارت من وسيط المكوّن نفسه، كما D-09
          في ت-ع12). */}
      <ContextBar
        label="تفاصيل الحجز"
        leading={
          <IconButton label="رجوع" onPress={() => dispatch({ type: 'ui/back' })}>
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

        {/* البطاقة (3.4.2) — أزرارها 56 (density large). */}
        <NextActionView
          b={b}
          viewer="driver"
          density="large"
          actions={actions}
          contactBar={
            <ContactBar
              value={state.bookingDrivers.find((d) => d.id === b.driverId) === null ? '' : projectPhoneOf()}
              label={project}
              showNumber={false}
              message={waMessage}
              density="large"
            />
          }
        />

        {/* D-06 البند 4: «لديك يوم الوصول N حجوزات» — عيب جولة التصليح 7:
            يوم الأسبوع والتاريخ الكامل DD/MM/YYYY لا ISO الخام. */}
        {b.state === 'awaitingDriver' ? (
          <p className="sim-delivery-empty__line">
            {(() => {
              const day = b.deliveryDate.split('T')[0]!;
              const same = state.bookings.filter(
                (x) =>
                  x.id !== b.id &&
                  x.driverId === b.driverId &&
                  ['confirmed', 'withDriver', 'failed'].includes(x.state) &&
                  x.deliveryDate.split('T')[0] === day,
              );
              return same.length
                ? `لديك يوم ${weekdayDateDisplay(day)} ${arabicCount(same.length, { one: 'حجز', two: 'حجزان', few: 'حجوزات', many: 'حجزاً' })}.`
                : `لا حجوزات لديك يوم ${weekdayDateDisplay(day)}.`;
            })()}
          </p>
        ) : null}

        {/* قسم المشروع أولًا (13.4.2) — L4/P1 (الفحص 6): الصف داخل سطح؛
            وC5/القرار 33 (الفحص 10): صف تشغيلي بلا علامة كيان (لا حرف
            المشروع — الأدلة والحساب وحدها). */}
        <Section label="المشروع">
          <Surface>
            <ObjectRow
              label={project}
              caption="صاحب المشروع"
            />
          </Surface>
          <ContactBarOf phone={projectPhoneOf()} name={project} message={waMessage} density="large" />
        </Section>

        <Section label="الطلب">
          <StatusBadge tone="neutral" label={kindLabel} />
          {/* المسار بتواصل المستلم و«اسأل عن» وروابط الخرائط (2.1.2). */}
          <RouteLineOf b={b} variant="full" driver />
        </Section>

        <Section label="المواعيد">
          <ScheduleBlock b={b} />
        </Section>
        {b.load ? (
          <Section label="الحمولة">
            <LoadBlock b={b} />
          </Section>
        ) : null}
        <Section label="المال">
          <MoneyBlock b={b} viewer="driver" />
          {b.cod ? (
            <p className="sim-delivery-empty__line">
              لا تسلّم الغرض إن لم يدفع العميل المبلغ كاملًا، إلا إن سمح لك صاحب المشروع.
            </p>
          ) : null}
        </Section>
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
          <ActivityLogOf b={b} viewer="driver" />
        </Section>
      </div>
      {menuOpen ? (
        <DriverMenuSheet
          items={menu}
          onRun={(item) => {
            setMenuOpen(false);
            if (item === 'اقترح تغيير السعر أو الموعد') {
              dispatch({ type: 'ui/openSheet', id: `suggest:${b.id}` });
            } else if (item === 'ألغِ الحجز') {
              dispatch({ type: 'ui/openSheet', id: `cancelDriver:${b.id}` });
            } else if (item === 'بلّغ الإدارة') {
              dispatch({ type: 'ui/openSheet', id: `reportBooking:${b.id}` });
            } else if (item === 'انسخ رقم الحجز') {
              navigator.clipboard?.writeText(bookingNumber(b.id)).catch(() => {});
            }
          }}
          onDismiss={() => setMenuOpen(false)}
        />
      ) : null}
    </div>
  );
}

/** هاتف صاحب المشروع في بيانات المحاكاة — رقم المالك المشترك للتواصل
 * (قرار المالك: كل رقم يُتصل به في المحاكاة رقم المالك نفسه). */
function projectPhoneOf(): string {
  return OWNER_CONTACT_PHONE;
}

function DriverMenuSheet({
  items,
  onRun,
  onDismiss,
}: {
  items: string[];
  onRun: (item: string) => void;
  onDismiss: () => void;
}) {
  return (
    <Sheet label="خيارات الحجز" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <div className="sim-rows">
          {items.map((item) => (
            <ObjectRow key={item} label={item} onPress={() => onRun(item)} />
          ))}
        </div>
      </div>
    </Sheet>
  );
}
