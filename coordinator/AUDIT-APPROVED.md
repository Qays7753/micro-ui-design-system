# تدقيق المعتمد: مكتبة، ومختبر، ومحاكي (المنسق، 31/12/2026)

على `main` 3d1b272c3. قراءة فقط، بلا تعديل كود. الطريقة: ملفات الاعتماد وحزم Claude Design، ومقارنة كود الحزم بـ`ds/src`، وعدّ رسوم المحاكي على 90 شاشة ولوحاً (360، والمفاتيح مفتوحة)، ومقارنة صور المعتمد بصور المختبر والمحاكي.
**لم يُفحص:** الحركة، وخط 200%، وSafari، وكل الحالات الفرعية. السائق والتوصيل مؤجلان.

## 1. المعتمد في المحاكي، والمكتبة ناقصة أو قديمة
| # | المعتمد | في المحاكي | في المكتبة | لمن |
|---|---|---|---|---|
| 1 | القائمة الجانبية (design-kit/3-panel، وr7/1/13) | `sim-apanel-*` و`PanelRow` ×12 | `SidePanel` إطار فقط؛ البطاقة والصفوف بالدوائر الملونة ليست فيها | 3 |
| 2 | صفحات الحساب والإعدادات (K04 إلى K10) | `sim-ppage-*` و`SubRow` | لا صف مطابق | 3 |
| 3 | أرقام مشروعك (design-kit/4-dashboard) | `sim-dash-*`: البطل بخطين ودخل وخرج، وأعمدة الأسبوعين، وصفوف «يحتاجك» | `HeroSurface` و`ChartBars` بلا هذه الخيارات | 2 |
| 4 | تفاصيل الإعلان (r3-2/3-market S12) | `kit-*`: الرأس، وصف المورد، وأزرار الزائر، و«كيف تشتري» | `SupplierHeader` قديم؛ `ContactBar pair="channel"` و`QuantityStepper variant="face"` موجودان | 1 |
| 5 | سطر الموقع وسطر البائع في السوق (S01) | `sim-next-toolrow__city` و`sim-next-sellerline` | لا يوجد | 1 |
| 6 | المساعدة والتنزيل (r3-2/6) | `sim-help-*` و`sim-install-*` | `Disclosure` بلا بطاقة؛ `StepList` بلا أيقونة طرفية | 3، و`StepList` للأول |
| 7 | بطاقات أول يوم (J07) | `sim-start-j07-tile` | `StartCard variant="tile"` موجود ولا يُستعمل | 1 |
| 8 | «قبل وبعد» كبطاقة (r3-2/4 V05) | الشكل من قواعد في `sim.css` | `BeforeAfter` بلا بطاقة | 2 |
| 9 | «كيف حُسبت» في فلوسك | `sim-money-explain-*` | لا يوجد | 2 |

ومعها 75 قاعدة في CSS المحاكي تغيّر مكوّناً من خارجه.

## 2. المختبر يعرض القديم والمكتبة فيها الجديد
الفلاتر في صفحة السوق (الأول)، و`SidePanel` بمحتوى قديم (الثالث)، وصفحات التركيب الخمس (المالية، والسوق، والتوصيل، والطلبات، والرسوم) بشريط علوي ملغى وبطاقات قديمة (الرابع)، و`FundCard` و`FundPicker` باسم «درج الكاش» و«المحفظة» الملغاة (الثاني)، و`PageSearch` بأقسام قديمة، و`GuestShell` قديم (الأول)، و`ask-panel` و`ask-panel-options` برأس قديم (الخامس).

## 3. قديم وجديد معاً بلا علامة
| القديم | المعتمد |
|---|---|
| `DebtCard` | `BalanceRow` |
| `FundCard` | `MoneyQuad`، و`Tile` في «الصناديق» |
| `NotificationCenter` | `NotificationsPage` |
| `OrderCard` | `OrderRow` |
| `ListingCard` بصف المورد | `ListingCard` السعر أولاً |
| `FilterChips` `cells` و`links` | `SearchFilters` |
| `ContactBar pair="links"` (الافتراضي) | `pair="channel"` في السوق |
| `AgendaList headerFormat="legacy"` (الافتراضي) | `numeric` |

الأربعة الأولى ما زالت في `ds/sim/src/screens/Sheets.tsx`.

## 4. معتمد ولم يُركَّب
`TabBar` والسؤال المفتوح من r8/3، وتعديلات الدفعة أ للإدارة: موزعة في الأوامر. و`NotificationBanner` و`ToolRow` مبنيان ولا تستعملهما أي شاشة.

## 5. مطابق بالنظر
`NeedsYou`، `MoneyQuad`، `ChartBalance`، `PeriodSwitcher`، `MovementRow`، `OrderRow`، `SearchFilters`، `CategoriesGrid`، `PriceTierTable cards`، `StartCard` الاختيار، `StartArt`، `StepList`، `NotificationsPage`، `NotificationRow`، `AskTrial`، `AskConsent`.
