/**
 * ScreenRouter — the §5.1 map's runtime: one component per screen key, by
 * the current role. SA7أ–SA7د carry the owner, driver, supplier and
 * reviewer screens; the guest's GuestShell wrap arrives with SA7هـ.
 * M5: مفتاح الشاشة يُقرأ من سياق التثبيت إن وُجد — الطبقة الخارجة في
 * screenPresence تثبّت الشاشة السابقة أثناء حركة خروجها.
 */

import { useSim, useSimDispatch } from '../state/store';
import { DASHBOARD_NEXT_READY, MONEY_NEXT_READY, NOTIFY_ORDERS_NEXT_READY, PANEL_NEXT_READY } from '../state/featureFlags';
/* المساعدة وقص الصورة وتنزيل مايكرو (MICRO-HELP-PHOTO-INSTALL) خلف
   PANEL_NEXT_READY — لا مدخل ما دام المفتاح مطفأاً؛ مداخلها صفوف
   اللوحة التي تركها الثاني للثالث. */
import { HelpScreen } from './help/HelpScreen';
import { PhotoCropScreen } from './help/PhotoCropScreen';
import { useScreenKey } from '../motion/screenPresence';
import { CloseIcon } from '@micro/ds';
import { DriverScreen } from './driver/DriverScreen';
import { DriverBookingScreen } from './driver/DriverBookingScreen';
import { DriverApplyFormScreen, DriverApplyIntroScreen, DriverApplyStatusScreen, DriverWelcomeScreen } from './driver/DriverApplyScreens';
import { DriverEditScreen, DriverPricesScreen } from './driver/DriverManageScreens';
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
import { NotificationsScreen } from './NotificationsScreen';
import { DeliveryScreen, DriverDirectoryScreen } from './owner/DeliveryScreen';
import { DriverFileScreen } from './owner/DriverFileScreen';
import { BookingDetailScreen } from './owner/BookingDetailScreen';
import { BookingFormScreen } from './owner/BookingFormScreen';
import { BalancesScreen } from './owner/BalancesScreen';
import { DeliveryAdminScreen } from './reviewer/DeliveryAdminScreen';
import { FinanceScreen } from './owner/FinanceScreen';
import { MovementsScreen } from './owner/MovementsScreen';
/* الصناديق (MICRO-FUNDS) خلف MONEY_NEXT_READY — لا مدخل ما دام المفتاح
   مطفأاً؛ يدخلها «في صندوقين» في بطاقة رصيدك حين يُقلب. */
import { FundsScreen } from './owner/FundsScreen';
import { OrdersScreen } from './owner/OrdersScreen';
import { TodayScreen } from './owner/TodayScreen';
import { MarketScreen } from './market/MarketScreen';
import { MarketAllCategoriesScreen, MarketCategoryScreen, MarketResultsScreen, MarketSavedScreen } from './market/MarketScreens';
import { ListingDetailScreen } from './market/ListingDetailScreen';
import { MarketDetailKit } from './market/MarketDetailKit';
import { MARKET_NEXT_READY } from '../state/featureFlags';
import { ListingEditorScreen } from './market/ListingEditorScreen';
import { SupplierListingsScreen } from './market/SupplierListings';
import { PricingScreen } from './tools/PricingScreen';
import { ProductsScreen } from './owner/products/ProductsScreen';
import { MoneyReviewScreen } from './owner/MoneyReviewScreen';
import { PricingSavedScreen } from './tools/PricingSaved';
import { IndicatorDashboardScreen } from './indicators/DashboardScreen';
/* «أرقام مشروعك» القادمة (4-dashboard) خلف DASHBOARD_NEXT_READY —
   الوكيل الأول؛ المفتاح مطفأ فاللوحة القائمة كما هي. */
import { DashboardNextScreen } from './indicators/DashboardNext';
import { FinancialPositionScreen, IncomeListScreen, NetWorthSourcesScreen } from './indicators/IndicatorPages';
import { HourScreen } from './tools/HourScreen';
import { QuantityScreen } from './tools/QuantityScreen';
import { ShareScreen } from './tools/ShareScreen';
import { IdeaScreen } from './tools/IdeaScreen';
import { ToolsScreen } from './tools/ToolsScreen';
import { PaymentSchedulesScreen } from './owner/PaymentSchedulesScreen';
import { GuestMarket } from './market/GuestMarket';
import { ProjectSettingsScreen, AppSettingsScreen, AccountSettingsScreen } from './settings/SettingsScreens';

export function ScreenRouter() {
  const { role } = useSim();
  const dispatch = useSimDispatch();
  const screen = useScreenKey(useSim().ui.screen);

  // أمر المالك 26/12 (الجزء 3-أ): صفحة الإشعارات الكاملة خلف المفتاح،
  // لكل الأدوار — لا مدخل من main والمسار لا يُفعل إلا بعد فحص المنسق.
  if (screen === 'notifications' && NOTIFY_ORDERS_NEXT_READY)
    return <NotificationsScreen />;

  if (role === 'guest') {
    // S-مراجع (خطة 1.4): شاشات ما بعد إنشاء الحساب للزائر — G-01 ثم
    // V-04 — قبل قوقعته الافتراضية.
    if (screen === 'usageChoice')
      return (
        <>
          <UsageChoiceScreen />
          {/* R2-D11 (الوكيل الرابع — موضعه هنا وحده): مخرج ظاهر أعلى
              شاشة «كيف تريد استعمال مايكرو؟» — زر إغلاق بمنطقة لمس 48
              يعيد الزائر من حيث جاء (ui/back) — كان بلا رجوع ظاهر
              وزرها الوحيد معطلاً قبل الاختيار. */}
          <button type="button" className="sim-usage-exit" aria-label="إغلاق" onClick={() => dispatch({ type: 'ui/back' })}>
            <CloseIcon size={20} />
          </button>
        </>
      );
    if (screen === 'quickProject') return <QuickProjectScreen />;
    // S-سوق: شاشات السوق الفرعية للزائر (الرابط المشارك يفتح M-09 بلا
    // دخول — الكونسبت §3.4) بشريطها الفرعي داخل هيكله.
    if (screen === 'marketListing') {
      // سطر الربط وحده (أمر المالك 26/12 الجزء 2): خلف MARKET_NEXT_READY
      // تُستبدل التفاصيل بشاشة النموذج — والمفتاح مطفأ فالقائمة كما هي.
      return MARKET_NEXT_READY ? <MarketDetailKit /> : <ListingDetailScreen />;
    }
    if (screen === 'marketCategory') return <MarketCategoryScreen />;
    if (screen === 'marketResults') return <MarketResultsScreen />;
    if (screen === 'marketAllCats') return <MarketAllCategoriesScreen />;
    if (screen === 'listingEditor') return <ListingEditorScreen />;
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
      // S-سوق (S-01): إعلاناتي بشاشتها الجديدة.
      return <SupplierListingsScreen />;
    case 'pricingTool':
      // أدواتي-1 (MICRO-TOOLS-1.0 §5): «التكلفة والسعر» — المالك وحده.
      return <PricingScreen />;
    case 'pricingSaved':
      // أدواتي-1 (5.7): حساباتي المحفوظة.
      return <PricingSavedScreen />;
    case 'hourTool':
      // أدواتي-2 (§4.1): «قيمة ساعة عملك» — المالك وحده.
      return <HourScreen />;
    case 'quantityTool':
      // أدواتي-3 (§4.2): «كم أحتاج أن أبيع؟» — المالك وحده.
      return <QuantityScreen />;
    case 'shareTool':
      // أدواتي-4 (§4.3): «نصيب المشروع من فاتورة» — المالك وحده.
      return <ShareScreen />;
    case 'ideaTool':
      // أدواتي-5 (§4.4): «راجع فكرتك» — المالك وحده.
      return <IdeaScreen />;
    case 'paymentSchedules':
      // «مواعيد الدفع» (0.20.0 — القرار 81ج): لا مدخل هذه
      // الجولة (تُفتح المداخل في 0.20.0) — تُفتح من الاختبار.
      return <PaymentSchedulesScreen />;
    case 'tools':
      // شاشة «أدواتي» (MICRO-TOOLS-1.0 §2.2): الأدوات الخمس — المالك وحده.
      return <ToolsScreen />;
    case 'savedListings':
      // S-سوق (M-11): المحفوظة.
      return <MarketSavedScreen />;
    case 'products':
      // «منتجاتي» (الكونسبت §9 — P-22): المنتجات التي تُقترح عند البيع.
      return <ProductsScreen />;
    case 'moneyReview':
      // «راجع فلوسك» (الجزء 3 — القرار 81ج): أسئلة الطلبات والديون ثم
      // العدّ والفرق في ورقة المطابقة القائمة.
      return <MoneyReviewScreen />;
    // لوحة المؤشرات (MICRO-DASHBOARD-1.0): اللوحة (§3) وصفحاتها الثلاث (§4).
    // الجولة القادمة (4-dashboard): خلف المفتاح تحل اللوحة الجديدة محل
    // القائمة، والصفحات الثلاث تبقى مداخلها كما هي.
    case 'indicators':
      return DASHBOARD_NEXT_READY ? <DashboardNextScreen /> : <IndicatorDashboardScreen />;
    case 'incomeList':
      return <IncomeListScreen />;
    case 'financialPosition':
      return <FinancialPositionScreen />;
    case 'netWorthSources':
      return <NetWorthSourcesScreen />;
    case 'marketAllCats':
      // S-سوق (M-02): كل الأقسام.
      return <MarketAllCategoriesScreen />;
    case 'marketCategory':
      // S-سوق (M-03): القسم.
      return <MarketCategoryScreen />;
    case 'marketResults':
      // S-سوق (M-04): النتائج.
      return <MarketResultsScreen />;
    case 'marketListing':
      // S-سوق (M-09): تفاصيل الإعلان وشريط التواصل — سطر الربط وحده
      // (الجزء 2): خلف المفتاح شاشة النموذج، والمفتاح مطفأ فالقائمة كما هي.
      return MARKET_NEXT_READY ? <MarketDetailKit /> : <ListingDetailScreen />;
    case 'listingEditor':
      // S-سوق (S-05): المحرر الثلاثي بالمعاينة.
      return <ListingEditorScreen />;
    case 'driverDirectory':
      return <DriverDirectoryScreen />;
    case 'review':
      return <ReviewScreen />;
    case 'reports':
      return <ReportsScreen />;
    case 'drivers':
      return <DriversScreen />;
    case 'market':
      // قرار 50: سوق المورد تبويبه الأول بلا بحث (21.1) — جسم M-01 نفسه.
      return <MarketScreen />;
    case 'today':
      return <TodayScreen />;
    case 'finance':
      return <FinanceScreen />;
    case 'movements':
      return <MovementsScreen />;
    // الصناديق خلف المفتاح (لا مدخل): المفتاح مطفأ فلا تُرسم.
    case 'funds':
      return MONEY_NEXT_READY ? <FundsScreen /> : null;
    // المساعدة وقص الصورة خلف PANEL_NEXT_READY (لا مدخل)
    case 'help':
      return PANEL_NEXT_READY ? <HelpScreen /> : null;
    case 'cropProject':
      return PANEL_NEXT_READY ? <PhotoCropScreen target="project" /> : null;
    case 'cropPerson':
      return PANEL_NEXT_READY ? <PhotoCropScreen target="person" /> : null;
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
    // البند 146 (مراجعة الهاتف): الشاشتان المشتركتان خارج فرع الزائر أيضاً —
    // قرار 56 أضاف مدخل «ابدأ مشروعاً في مايكرو» إلى لوحة المورد فكان
    // default: null يرسم له شاشة فارغة (قيس ثلاث مرات: طبقة صفر أبناد).
    case 'usageChoice':
      return <UsageChoiceScreen />;
    case 'quickProject':
      return <QuickProjectScreen />;
    default:
      return null;
  }
}
