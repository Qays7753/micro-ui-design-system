/**
 * ScreenRouter — the §5.1 map's runtime: one component per screen key, by
 * the current role. SA7أ–SA7د carry the owner, driver, supplier and
 * reviewer screens; the guest's GuestShell wrap arrives with SA7هـ.
 * M5: مفتاح الشاشة يُقرأ من سياق التثبيت إن وُجد — الطبقة الخارجة في
 * screenPresence تثبّت الشاشة السابقة أثناء حركة خروجها.
 */

import { useSim } from '../state/store';
import { useScreenKey } from '../motion/screenPresence';
import { DriverScreen } from './driver/DriverScreen';
import { DriverBookingScreen } from './driver/DriverBookingScreen';
import { DriverApplyFormScreen, DriverApplyIntroScreen, DriverApplyStatusScreen, DriverWelcomeScreen } from './driver/DriverApplyScreens';
import { DriverEditScreen, DriverPricesScreen } from './driver/DriverManageScreens';
import { SupplierScreen } from './supplier/SupplierScreen';
import { ReviewScreen, ReportsScreen, DriversScreen } from './reviewer/ReviewerScreens';
import {
  AdminDriverRequestsScreen,
  AdminDriverReviewScreen,
  AdminDriverRecordScreen,
  AdminSuspendScreen,
  AdminHoldingsScreen,
  AdminBookingScreen,
  AdminProjectScreen,
} from './reviewer/AdminScreens';
import { AdminSignalsScreen, AdminDocsScreen, AdminRoadScreen } from './reviewer/AdminTasks';
import { UsageChoiceScreen, NotificationsSetupScreen, QuickProjectScreen } from './common/CommonScreens';
import { DeliveryScreen, DriverDirectoryScreen } from './owner/DeliveryScreen';
import { DriverFileScreen } from './owner/DriverFileScreen';
import { BookingDetailScreen } from './owner/BookingDetailScreen';
import { BookingFormScreen } from './owner/BookingFormScreen';
import { BalancesScreen } from './owner/BalancesScreen';
import { DeliveryAdminScreen } from './reviewer/DeliveryAdminScreen';
import { FinanceScreen } from './owner/FinanceScreen';
import { MovementsScreen } from './owner/MovementsScreen';
import { OrdersScreen } from './owner/OrdersScreen';
import { TodayScreen } from './owner/TodayScreen';
import { MarketScreen } from './market/MarketScreen';
import { GuestMarket } from './market/GuestMarket';
import { ProjectSettingsScreen, AppSettingsScreen, AccountSettingsScreen } from './settings/SettingsScreens';

export function ScreenRouter() {
  const { role } = useSim();
  const screen = useScreenKey(useSim().ui.screen);

  if (role === 'guest') {
    // S-مراجع (خطة 1.4): شاشات ما بعد إنشاء الحساب للزائر — G-01 ثم
    // V-04 — قبل قوقعته الافتراضية.
    if (screen === 'usageChoice') return <UsageChoiceScreen />;
    if (screen === 'quickProject') return <QuickProjectScreen />;
    return <GuestMarket />;
  }

  switch (screen) {
    // المجموعة 4 (9.0): تبويبات السائق الأربعة + تفاصيل الحجز (D-06/D-09).
    case 'driverOrders':
    case 'myJobs':
    case 'driverLog':
    case 'driverMine':
      return <DriverScreen />;
    case 'driverBooking':
      return <DriverBookingScreen />;
    case 'myListings':
    case 'savedListings':
      return <SupplierScreen />;
    case 'driverDirectory':
      return <DriverDirectoryScreen />;
    case 'review':
      return <ReviewScreen />;
    case 'reports':
      return <ReportsScreen />;
    case 'drivers':
      return <DriversScreen />;
    case 'market':
      return role === 'supplier' ? <SupplierScreen /> : <MarketScreen />;
    case 'today':
      return <TodayScreen />;
    case 'finance':
      return <FinanceScreen />;
    case 'movements':
      return <MovementsScreen />;
    case 'orders':
      // بند 1 (ملاحظات المالك 0.3.14): القائمة والتقويم طريقتا عرض لنفس
      // الشاشة داخل OrdersScreen — ordersCalendar لم يعد شاشة.
      return <OrdersScreen />;
    case 'delivery':
      return <DeliveryScreen />;
    // المجموعة 4: ملف السائق (O-04) — صفحة فرعية بزاوية رجوع.
    case 'driverFile':
      return <DriverFileScreen />;
    // المجموعة 4: تفاصيل الحجز (O-10).
    case 'bookingDetail':
      return <BookingDetailScreen />;
    // المجموعة 4: نموذج الحجز بخطواته (O-05 — عمق: L1.1/خطة 1.2) —
    // تدفق متتالٍ يستأثر الشاشة كلها، فلا ورقة تُغلق بسحب عابر فيضيع
    // ما كُتب (القاعدة 4).
    case 'bookingForm':
      return <BookingFormScreen />;
    // المجموعة 4: مبالغ لدى السائقين (O-15).
    case 'balances':
      return <BalancesScreen />;
    // المجموعة 4 (A-01): التوصيل للمشرف — شاشة الإدارة.
    case 'deliveryAdmin':
      return <DeliveryAdminScreen />;
    case 'settingsProject':
      return <ProjectSettingsScreen />;
    case 'settingsApp':
      return <AppSettingsScreen />;
    case 'settingsAccount':
      return <AccountSettingsScreen />;
    // S-سائق (خطة 1.3): التقديم (D-01..D-04) والأسعار والتعديل المراجَع.
    case 'driverApply':
      return <DriverApplyIntroScreen />;
    case 'driverApplyForm':
      return <DriverApplyFormScreen />;
    case 'driverApplyStatus':
      return <DriverApplyStatusScreen />;
    case 'driverWelcome':
      return <DriverWelcomeScreen />;
    case 'driverPrices':
      return <DriverPricesScreen />;
    case 'driverEdit':
      return <DriverEditScreen />;
    // S-مراجع (خطة 1.5): شاشات الإدارة الفرعية (المراجع).
    case 'adminDriverRequests':
      return <AdminDriverRequestsScreen />;
    case 'adminDriverReview':
      return <AdminDriverReviewScreen />;
    case 'adminDriverRecord':
      return <AdminDriverRecordScreen />;
    case 'adminSuspend':
      return <AdminSuspendScreen />;
    case 'adminHoldings':
      return <AdminHoldingsScreen />;
    case 'adminBooking':
      return <AdminBookingScreen />;
    case 'adminSignals':
      return <AdminSignalsScreen />;
    case 'adminDocs':
      return <AdminDocsScreen />;
    case 'adminRoad':
      return <AdminRoadScreen />;
    case 'adminProject':
      return <AdminProjectScreen />;
    // S-مراجع (خطة 1.4): الشاشات المشتركة.
    case 'notificationsSetup':
      return <NotificationsSetupScreen />;
    default:
      return null;
  }
}
