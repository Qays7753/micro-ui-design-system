/**
 * DeliveryAdminScreen — A-01 التوصيل: المهام والبحث (المجموعة 4، مواصفة
 * 3.3 الجزء 10): حقل بحث بعرض الشاشة (رقم سائق أو حجز أو اسم أو هاتف أو
 * رقم وطني أو لوحة)، وقسم المهام بصفوفه الثمانية بالترتيب الأخطر أولًا
 * (أغراض ومبالغ ثم أشخاص ثم متابعة)، وكل صف: اسم المهمة وعددها في
 * النهاية و«أقدمها منذ {المدة}» تحته — والأقدم في «حجوزات لدى الإدارة»
 * إن تجاوز 24 ساعة بلون المشكلة مع أيقونة تنبيه، والمهمة الفارغة سطرها
 * ثانوي بلا عدد، ورابطا الأسفل «كل السائقين» و«دعوات السائقين».
 * النظام نفسه: على الهاتف، والتواصل «اتصل» وحده (خارج قسم الطرفين).
 */
import { ObjectRow, SearchField, Section, StatusBadge, Surface } from '@micro/ds';
import { useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { SIM_NOW, bookingNumber, dayDisplay, isPast } from '../../data/bookings';

/** 24 ساعة على لحظة ISO محلية (عتبة «لدى الإدارة»). */
function shiftIsoAdmin(iso: string, hours: number): string {
  const d = new Date(`${iso}:00`);
  d.setHours(d.getHours() + hours);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function DeliveryAdminScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const [query, setQuery] = useState('');

  // المهام من البيانات الحية (الأخطر أولًا — A-01 جدول المهام).
  const withAdmin = state.bookings.filter((b) => b.state === 'withAdmin');
  const objections = state.bookings.filter((b) => b.state === 'notDone' && b.events.driverObjectionAt);
  const reports: string[] = []; // البلاغات لا تعيش في الحالة بعد (G-06 يسجل لاحقًا).
  const driverRequests = state.bookingDrivers.filter((d) => d.status === 'pendingReview');
  const fileEdits: string[] = []; // تعديلات الملفات تنتظر D-16 الحقيقي.
  const signals: string[] = []; // الإشارات المتكررة تنتظر الإدارة الكاملة.
  const docs: string[] = []; // الوثائق تنتظر صفحتها (A-12).
  const roadRequests: string[] = []; // طلبات «أريد سائقًا» لا تُخزن بعد.

  const tasks: Array<{ name: string; count: number; oldest?: string; danger?: boolean }> = [
    { name: 'حجوزات لدى الإدارة', count: withAdmin.length, oldest: withAdmin[0]?.events.adminAt },
    { name: 'اعتراضات', count: objections.length, oldest: objections[0]?.events.driverObjectionAt },
    { name: 'بلاغات', count: reports.length },
    { name: 'طلبات السائقين', count: driverRequests.length, oldest: driverRequests[0]?.submittedAt },
    { name: 'تعديلات الملفات', count: fileEdits.length },
    { name: 'الإشارات المتكررة', count: signals.length },
    { name: 'الوثائق', count: docs.length },
    { name: 'طلبات سائق لطريق', count: roadRequests.length },
  ];
  const anyTask = tasks.some((t) => t.count > 0);

  // البحث: رقم سائق أو حجز أو اسم أو هاتف أو رقم وطني أو لوحة.
  const results = (() => {
    const q = query.trim();
    if (!q) return null;
    const clean = q.replace(/^[DB]-/, '');
    const byBooking = state.bookings.filter((b) => bookingNumber(b.id) === clean);
    const byDriver = state.bookingDrivers.filter(
      (d) => d.id.replace(/^D-/, '') === clean || d.name.includes(q) || d.phone === q || d.plate === q,
    );
    return { byBooking, byDriver, empty: !byBooking.length && !byDriver.length };
  })();

  return (
    <div className="sim-screen" data-sim-screen-body="deliveryAdmin">
      <div className="sim-admin-bar">
        <h1 className="sim-bookingdetail-h1">التوصيل</h1>
      </div>
      <div className="sim-screen__body">
        <SearchField
          label="ابحث"
          placeholder="رقم سائق، أو رقم حجز، أو اسم، أو هاتف، أو رقم وطني، أو لوحة"
          value={query}
          onChange={setQuery}
        />
        {results ? (
          <Section label="نتائج البحث">
            {results.empty ? (
              <p className="sim-delivery-empty__line">لا نتائج تطابق «{query}».</p>
            ) : (
              <div className="sim-rows">
                {results.byBooking.map((b) => (
                  <ObjectRow
                    key={b.id}
                    label={`الحجز ${bookingNumber(b.id)}`}
                    caption={`${dayDisplay(b.events.requestedAt)} · ${b.from.governorate} ← ${b.to?.governorate ?? 'يوم كامل'}`}
                    onPress={() => {
                      dispatch({ type: 'delivery/openBooking', id: b.id });
                      dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
                    }}
                  />
                ))}
                {results.byDriver.map((d) => (
                  <ObjectRow
                    key={d.id}
                    label={`${d.name} · السائق ${d.id.replace(/^D-/, '')}`}
                    caption={`${d.vehicle.kind} · ${d.home.governorate}`}
                  />
                ))}
              </div>
            )}
          </Section>
        ) : (
          <>
            {!anyTask ? <p className="sim-delivery-empty__line">لا شيء ينتظرك.</p> : null}
            <Surface>
              <div className="sim-rows">
                {tasks.map((t) => {
                  const over24 = t.name === 'حجوزات لدى الإدارة' && t.oldest && isPast(shiftIsoAdmin(t.oldest, 24), SIM_NOW);
                  return (
                    <ObjectRow
                      key={t.name}
                      label={t.name}
                      caption={
                        t.count === 0
                          ? undefined
                          : over24
                            ? `أقدمها منذ أكثر من يوم`
                            : t.oldest
                              ? `أقدمها ${dayDisplay(t.oldest)}`
                              : undefined
                      }
                      value={t.count > 0 ? String(t.count) : '0'}
                      trailing={over24 ? <StatusBadge tone="problem" label="أكثر من يوم" /> : undefined}
                      disabled={t.count === 0}
                    />
                  );
                })}
              </div>
            </Surface>
            <div className="sim-admin-links">
              <p className="sim-delivery-empty__line">كل السائقين ودعوات السائقين تُركَّب مع شاشات الإدارة الكاملة.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
