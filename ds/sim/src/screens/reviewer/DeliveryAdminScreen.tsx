/**
 * DeliveryAdminScreen — A-01 التوصيل: المهام والبحث (المجموعة 4، مواصفة
 * 3.3 الجزء 10): بحث من مربع الشريط (رقم سائق أو حجز أو اسم أو هاتف أو
 * لوحة — واسم مشروع أيضاً يفتح A-15)، وقسم المهام بصفوفه الثمانية
 * بالترتيب الأخطر أولًا (أغراض ومبالغ ثم أشخاص ثم متابعة)، وكل صف يفتح
 * شاشته (S-مراجع: A-02/A-04/A-08/A-10/A-11/A-12/A-13)، وأقدم «حجوزات
 * لدى الإدارة» فوق 24 ساعة بلون المشكلة، ورابطا الأسفل «كل السائقين»
 * (تبويب A-05) و«دعوات السائقين» (A-17).
 *
 * S3 (K1.3، وL8/القرار 27): حُذف SearchField من المحتوى — النتائج
 * الحية في لوحة المربع، والبحث المعتمد يعرض نتائجه في الشاشة بعناصر
 * 21.1 نفسها (deliveryAdminItems في barSearch.tsx) فلا تفترق المطابقة.
 *
 * S-مراجع (خطة 1.4 — G-07): حين ينقطع الاتصال (مفتاح «بلا اتصال») تظهر
 * النتائج في حالة فشل التحميل الحقيقية (ErrorState) بلا نتائج مزيفة —
 * البحث في الإدارة يذهب إلى الخادم في التطبيق الحقيقي.
 */
import { ErrorState, ObjectRow, Section, StatusBadge, Surface } from '@micro/ds';
import { useState } from 'react';
import { ContextBarShell } from '../parts';
import { useSim, useSimDispatch } from '../../state/store';
import { SIM_NOW, dayDisplay, isPast } from '../../data/bookings';
import { ADMIN_DOCS, ADMIN_SIGNALS, ROAD_REQUESTS, docDaysLeft } from '../../data/admin';
import { SIM_DRIVER_ID } from '../../delivery/reducer';
import { deliveryAdminItems } from '../barSearch';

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

  // S3 (K1.3، وL8/القراران 27 و40): البحث المعتمد من مربع الشريط —
  //  النتائج الحية في لوحة المربع، والمعتمد يعرض نتائجه في الشاشة.
  const applied = state.ui.search.trim();
  const results = applied ? deliveryAdminItems(state).filter((it) => it.text.includes(applied)) : null;

  return (
    <div className="sim-screen" data-sim-screen-body="deliveryAdmin">
      {/* القرار 39 (L7): شريط رئيسي كتبويبات المراجع — اسم الشاشة في
          مربع الشريط (h1 الوحيد) بدل رأس h1 يدوي. */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        {results ? (
          state.toggles.offline ? (
            // G-07 (خطة 1.4): فشل تحميل النتائج والاتصال مقطوع — الصادق
            // بلا نتائج مزيفة، مع إعادة المحاولة.
            <ErrorState
              label="لم تُحمَّل النتائج. انقطع الاتصال بالإنترنت."
              onRetry={() => setSearchNonce((n) => n + 1)}
              key={searchNonce}
            />
          ) : (
            <Section label="نتائج البحث">
              {results.length === 0 ? (
                <p className="sim-delivery-empty__line">لا نتائج تطابق «{applied}».</p>
              ) : (
                <Surface>
                {/* L4/P1 (الفحص 6): الصفوف داخل سطح. */}
                <div className="sim-rows">
                  {results.map((it) => (
                    <ObjectRow
                      key={it.key}
                      label={it.label}
                      caption={it.caption}
                      onPress={() => {
                        if (Array.isArray(it.open)) {
                          for (const a of it.open) dispatch(a);
                        } else {
                          dispatch(it.open);
                        }
                      }}
                    />
                  ))}
                </div>
                </Surface>
              )}
            </Section>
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
