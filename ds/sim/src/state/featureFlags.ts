/**
 * featureFlags.ts — مفتاح واحد لكل ما ينتظر 0.20.0 (الجزء 2 من أمر
 * الوكيل الثالث، 23/12/2026): زرّا بطاقة «رصيدك» («مواعيد الدفع» و«راجع
 * فلوسك») وخطوة «دفعت فات موعدها» في المراجعة يظهران معاً أو لا
 * يظهران — مفتاح واحد لا زر يفتح صفحة فارغة (MICRO-PAYMENTS-REVIEW-
 * LOGIC-1.1 §6: «زرّا البطاقة يظهران معاً بعد اكتمال الاثنين»).
 *
 * مُقلب في 25/12/2026 (أمر الوكيل الثالث — الجزء 1 بند 5): 0.20.0
 * صارت في المتناول فالزران وخطوة الدفعات ظاهران معاً.
 */
export const PAYMENTS_REVIEW_READY = true;

/**
 * المفاتيح على main = النسخة المنشورة 0.20.7 (ONE-COPY، «وضع المفاتيح في كل
 * بناء وصورة»، قرار المالك 2027-01-02): كلها مفتوحة و`PROJECT_SWITCH_READY`
 * وحده مطفأ. الشاشات القديمة لا تُحذف بهذا الأمر.
 *
 * `VITE_SIM_LEGACY_SCREENS=1` يعيد القيم القديمة (ما كانت عليه قبل هذا الأمر)
 * لاختبارات الشاشات القديمة وحدها: المشروع الثاني في vitest.config.ts،
 * وقائمة ملفاته في coordinator/ORDER-1-legacy-tests.txt. البناء العادي لا
 * يضبطه، فقيمته فيه هي النسخة المنشورة.
 */
const LEGACY_SCREENS = import.meta.env.VITE_SIM_LEGACY_SCREENS === '1';

/**
 * conf98 الجزء 2 — شاشات رحلة الدخول الجديدة (ds/sim/src/screens/start/).
 * القيمة القديمة (الاختبارات القديمة): مطفأ، ولا مدخل يصل إليها.
 */
export const START_FLOW_READY = LEGACY_SCREENS ? false : true;

/**
 * السوق 2.0 (MICRO-MARKET-2.0): رئيسية السوق الجديدة و«كل الأقسام» وفلاتر
 * القسم والنتائج وتفاصيل الإعلان (MarketNext*.tsx وMarketDetailKit).
 * القيمة القديمة (الاختبارات القديمة): مفتوح بـ`VITE_MARKET_NEXT=1` وحده.
 */
export const MARKET_NEXT_READY = LEGACY_SCREENS ? import.meta.env.VITE_MARKET_NEXT === '1' : true;

/**
 * شاشات المال الجديدة (أمر المالك 26/12/2026): «هذا الأسبوع» والصناديق
 * وتعديل الحركة. القيمة القديمة (الاختبارات القديمة): مفتوح بـ
 * `VITE_MONEY_NEXT=1` وحده.
 */
export const MONEY_NEXT_READY = LEGACY_SCREENS ? import.meta.env.VITE_MONEY_NEXT === '1' : true;

/**
 * شاشات الرابع الجديدة (أمر المالك 26/12، الجزء 3): صفحة الإشعارات الكاملة
 * بالأدوار الأربعة، والبحث بPageSearch في الصفحات الخمس، وصف أدوات «الطلبات»،
 * وفلتر السائقين والسيارات السبع. القيمة القديمة (الاختبارات القديمة): مطفأ.
 */
export const NOTIFY_ORDERS_NEXT_READY = LEGACY_SCREENS ? false : true;

/**
 * البحث الجديد (أمر المالك 27/12/2026 — الجزء 2): مربع اسم الصفحة الذي يكبر
 * ويصير بحثاً (SearchNextHost في screens/search/SearchNext.tsx).
 * القيمة القديمة (الاختبارات القديمة): مطفأ.
 */
export const SEARCH_NEXT_READY = LEGACY_SCREENS ? false : true;

/**
 * القائمة الجانبية وشاشات ما بعدها (conf98 الجزء 3): نماذج design-kit/3-panel.
 * القيمة القديمة (الاختبارات القديمة): مطفأ.
 */
export const PANEL_NEXT_READY = LEGACY_SCREENS ? false : true;

/**
 * «أرقام مشروعك» القادمة (أمر المالك 27/12/2026 — الجزء 1): لوحة
 * design-kit/4-dashboard في screens/indicators/DashboardNext.tsx.
 * القيمة القديمة (الاختبارات القديمة): مطفأ.
 */
export const DASHBOARD_NEXT_READY = LEGACY_SCREENS ? false : true;

/**
 * الجولة 3 البند 10 — تبديل المشاريع و«أنشئ مشروعاً جديداً»: مطفأ على main
 * وفي النسخة المنشورة، فيُخفي تبديل المشاريع وزرَّي «أنشئ مشروعاً جديداً»
 * (K03 وK07) عن من عنده مشروع، ومن لا مشروع له يبقى يستطيع الإنشاء.
 * الشاشات لا تُحذف.
 */
export const PROJECT_SWITCH_READY = false;
