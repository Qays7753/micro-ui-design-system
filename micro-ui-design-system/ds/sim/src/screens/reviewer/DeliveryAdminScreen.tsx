/**
 * DeliveryAdminScreen — A-01 التوصيل: المهام والبحث (المجموعة 4، مواصفة
 * 3.3 الجزء 10): حقل بحث بعرض الشاشة (رقم سائق أو حجز أو اسم أو هاتف أو
 * رقم وطني أو لوحة — واسم مشروع أيضاً يفتح A-15)، وقسم المهام بصفوفه
 * الثمانية بالترتيب الأخطر أولًا (أغراض ومبالغ ثم أشخاص ثم متابعة)، وكل
 * صف يفتح شاشته (S-مراجع: A-02/A-04/A-08/A-10/A-11/A-12/A-13)، وأقدم
 * «حجوزات لدى الإدارة» فوق 24 ساعة بلون المشكلة، ورابطا الأسفل «كل
 * السائقين» (تبويب A-05) و«دعوات السائقين» (A-17).
 *
 * S-مراجع (خطة 1.4 — G-07): حين ينقطع الاتصال (مفتاح «بلا اتصال») تظهر
 * النتائج في حالة فشل التحميل الحقيقية (ErrorState) بلا نتائج مزيفة —
 * البحث في الإدارة يذهب إلى الخادم في التطبيق الحقيقي.
 */
import { ErrorState, ObjectRow, SearchField, Section, StatusBadge, Surface } from '@micro/ds';
import { useState } from 'react';
import { ContextBarShell } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { SIM_NOW, bookingNumber, dayDisplay, isPast } from '../../data/bookings';
import { ADMIN_DOCS, ADMIN_SIGNALS, ROAD_REQUESTS, docDaysLeft } from '../../data/admin';
import { PROJECTS } from '../../data/workspace';
import { SIM_DRIVER_ID } from '../../delivery/reducer';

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
  const [searchNonce, setSearchNonce] = useState(0);

  // المهام من البيانات الحية (الأخطر أولًا — A-01 جدول المهام).
  const withAdmin = state.bookings.filter((b) => b.state === 'withAdmin');
  const objections = state.bookings.filter(
    (b) => (b.state === 'notDone' && b.events.driverObjectionAt) || b.events.rating?.objection === 'pending',
  );
  const reports = state.admin.reports.length;
  const driverRequests =
    state.bookingDrivers.filter((d) => d.status === 'pendingReview').length +
    state.driversQueue.length +
    (state.driverApply.status === 'review' ? 1 : 0);
  const fileEdits = state.driverProfileEdit ? 1 : 0;
  const signals = ADMIN_SIGNALS.filter((s) => !state.admin.ignoredSignals.includes(s.ref)).length;
  // الوثائق: المعتمدون وحدهم، المنتهية والتي تنتهي خلال 30 يوماً (ر-أ8).
  const docs = ADMIN_DOCS.filter((d) => {
    const driver = state.bookingDrivers.find((x) => x.id === d.driverId);
    return driver && driver.status !== 'pendingReview' && driver.status !== 'rejected' && docDaysLeft(d) <= 30;
  }).length;
  const roadRequests = ROAD_REQUESTS.length + state.admin.roadRequests.length;

  const tasks: Array<{ name: string; count: number; oldest?: string; open: () => void }> = [
    {
      name: 'حجوزات لدى الإدارة',
      count: withAdmin.length,
      oldest: withAdmin[0]?.events.adminAt,
      open: () => {
        dispatch({ type: 'admin/openHoldings', filter: 'holdings' });
        dispatch({ type: 'ui/navigate', screen: 'adminHoldings', kind: 'forward' });
      },
    },
    {
      name: 'اعتراضات',
      count: objections.length,
      oldest: objections[0]?.events.driverObjectionAt,
      open: () => {
        dispatch({ type: 'admin/openHoldings', filter: 'objections' });
        dispatch({ type: 'ui/navigate', screen: 'adminHoldings', kind: 'forward' });
      },
    },
    {
      name: 'بلاغات',
      count: reports,
      open: () => {
        dispatch({ type: 'admin/openHoldings', filter: 'reports' });
        dispatch({ type: 'ui/navigate', screen: 'adminHoldings', kind: 'forward' });
      },
    },
    {
      name: 'طلبات السائقين',
      count: driverRequests,
      open: () => {
        dispatch({ type: 'admin/openHoldings', filter: null });
        dispatch({ type: 'ui/navigate', screen: 'adminDriverRequests', kind: 'forward' });
      },
    },
    {
      name: 'تعديلات الملفات',
      count: fileEdits,
      open: () => {
        if (state.driverProfileEdit) {
          dispatch({ type: 'admin/openDriver', id: SIM_DRIVER_ID, mode: 'edit' });
          dispatch({ type: 'ui/navigate', screen: 'adminDriverReview', kind: 'forward' });
        }
      },
    },
    {
      name: 'الإشارات المتكررة',
      count: signals,
      open: () => dispatch({ type: 'ui/navigate', screen: 'adminSignals', kind: 'forward' }),
    },
    {
      name: 'الوثائق',
      count: docs,
      open: () => dispatch({ type: 'ui/navigate', screen: 'adminDocs', kind: 'forward' }),
    },
    {
      name: 'طلبات سائق لطريق',
      count: roadRequests,
      open: () => dispatch({ type: 'ui/navigate', screen: 'adminRoad', kind: 'forward' }),
    },
  ];
  const anyTask = tasks.some((t) => t.count > 0);

  // البحث: رقم سائق أو حجز أو اسم أو هاتف أو رقم وطني أو لوحة أو مشروع.
  const results = (() => {
    const q = query.trim();
    if (!q) return null;
    const clean = q.replace(/^[DB]-/, '');
    const byBooking = state.bookings.filter((b) => bookingNumber(b.id) === clean || b.id === q);
    const byDriver = state.bookingDrivers.filter(
      (d) => d.id.replace(/^D-/, '') === clean || d.name.includes(q) || d.phone === q || d.plate === q,
    );
    const byProject = PROJECTS.filter((p) => p.name.includes(q));
    return { byBooking, byDriver, byProject, empty: !byBooking.length && !byDriver.length && !byProject.length };
  })();

  return (
    <div className="sim-screen" data-sim-screen-body="deliveryAdmin">
      {/* القرار 39 (L7): شريط رئيسي كتبويبات المراجع — اسم الشاشة في
          مربع الشريط (h1 الوحيد) بدل رأس h1 يدوي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <SearchField
          label="ابحث"
          placeholder="رقم سائق، أو رقم حجز، أو اسم، أو هاتف، أو رقم وطني، أو لوحة"
          value={query}
          onChange={setQuery}
        />
        {results ? (
          state.toggles.offline ? (
            // G-07 (خطة 1.4): فشل تحميل النتائج والاتصال مقطوع — الصادق
            // بلا نتائج مزيفة، مع إعادة المحاولة.
            <ErrorState
              label="لم تُحمَّل النتائج. الاتصال انقطع."
              onRetry={() => setSearchNonce((n) => n + 1)}
              key={searchNonce}
            />
          ) : (
            <>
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
                          if (b.state === 'withAdmin') {
                            dispatch({ type: 'admin/openBooking', id: b.id });
                            dispatch({ type: 'ui/navigate', screen: 'adminBooking', kind: 'forward' });
                          } else {
                            dispatch({ type: 'delivery/openBooking', id: b.id });
                            dispatch({ type: 'ui/navigate', screen: 'bookingDetail', kind: 'forward' });
                          }
                        }}
                      />
                    ))}
                    {results.byDriver.map((d) => (
                      <ObjectRow
                        key={d.id}
                        label={`${d.name} · السائق ${d.id.replace(/^D-/, '')}`}
                        caption={`${d.vehicle.kind} · ${d.home.governorate}`}
                        onPress={() => {
                          dispatch({ type: 'admin/openDriver', id: d.id });
                          dispatch({ type: 'ui/navigate', screen: 'adminDriverRecord', kind: 'forward' });
                        }}
                      />
                    ))}
                    {results.byProject.map((p) => (
                      <ObjectRow
                        key={p.id}
                        label={p.name}
                        caption="مشروع"
                        onPress={() => {
                          dispatch({ type: 'admin/openProject', id: p.id });
                          dispatch({ type: 'ui/navigate', screen: 'adminProject', kind: 'forward' });
                        }}
                      />
                    ))}
                  </div>
                )}
              </Section>
            </>
          )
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
                            ? 'أقدمها منذ أكثر من يوم'
                            : t.oldest
                              ? `أقدمها ${dayDisplay(t.oldest)}`
                              : undefined
                      }
                      value={t.count > 0 ? String(t.count) : '0'}
                      trailing={over24 ? <StatusBadge tone="problem" label="أكثر من يوم" /> : undefined}
                      disabled={t.count === 0}
                      onPress={t.count > 0 ? t.open : undefined}
                    />
                  );
                })}
              </div>
            </Surface>
            <div className="sim-admin-links">
              {/* L4/P1 (الفحص 6): الصفوف داخل سطح — لا صف يتيم خارج Surface. */}
              <Surface>
                <div className="sim-rows">
                  <ObjectRow
                    label="كل السائقين"
                    caption="دليل السائقين وشاراتهم (A-05)"
                    onPress={() => dispatch({ type: 'ui/navigate', screen: 'drivers', kind: 'tab' })}
                  />
                  <ObjectRow
                    label="دعوات السائقين"
                    caption="دعوات على الطرق المطلوبة (A-17)"
                    onPress={() => dispatch({ type: 'ui/openSheet', id: 'adminInvites' })}
                  />
                </div>
              </Surface>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
