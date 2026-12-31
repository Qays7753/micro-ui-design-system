# جولة المكوّنات — الجرد (COMPONENTS-AUDIT)

كل وكيل يكتب قسمه وحده: جدول (الشاشة، والجزء، والحالة من جدول ROUND-COMPONENTS.md، وما عُمل)، ثم «مرشحون لمكوّن»، ثم «مكوّنات لا تُستعمل» مع السبب. القياس «قبل» على ‎6cedf2bd‎ (main) والمفاتيح مفتوحة محلياً فقط (رُفعت false).

## الوكيل الأول — الزائر والمورد والسوق كله والبحث وبداية الدخول (31/12/2026)

**القياس على 360×740، خط 100%، chromium، لمس حقيقي** (`geom_dump.py` قبل/بعد: J01–J16 والتفاصيل الثلاثة ورحلتا المورد والزائر): كل النصوص والمربعات المرسومة في مواضعها ومقاساتها وألوانها وخطوطها نفسها، إلا ما ذُكر بمرجعه أدناه.

### الأرقام قبل ← بعد
| | قبل | بعد | البيان |
|---|---|---|---|
| زر خام `<button>` في الشاشات (أسطر) | 21 | 20 | J05: أربعة أزرار خرجت (بسطر واحد) وصارت `StartCard`؛ الباقي 20 موثّق في الجدول |
| قواعد CSS تغيّر مكوّناً من خارجه: StartFlow.css | 25 | 17 | StartArt 6 + StartCard ميتة 1 + ارتفاع زر مكرر 1 |
| القواعد نفسها: MarketDetailKit.css | 13 | 6 | Gallery 2 + Money 4 + PriceTierTable 3 |
| القواعد نفسها: market.css | 4 | 3 | SupplierHeader ميتة 1 |
| القواعد نفسها: sim.css (قسم البحث) | 5 | 4 | PageSearch guestBar 1 |
| **المجموع** | **47** | **30** | بقيت 30: كلها لخيار ناقص في مكوّن مشترك (بند 276 في DIAGNOSIS-PHONE.md) أو تركيب شاشة |

### الجدول
| الشاشة | الجزء | الحالة | ما عُمل |
|---|---|---|---|
| StartFlow J05 «الأدوار» | 4 أزرار خامة برسم يدوي (‏`.sim-start-card.sim-start-role`) | الشاشة ترسم شيئاً له مكوّن | ‏`StartCard variant="choice"` من المكتبة؛ حُذفت الأزرار و~90 سطر CSS. StartCard قُرّبت إلى نموذج design-kit/2-start J05: الفجوة 14 والحشو 0/16 (كانت 12 و16)، ومربع 24 بحد ‏`color.border-field` والمختار ‏`brand-anchor` (كان ‏`brand-text` و`surface-edge`)، والسطر وزن 500 |
| StartFlow J05 | نص البطاقة | القديم يخالف التصميم المعتمد | خط النص ‏`type.title-card-font` (IBM Plex) بدل Rubik الذي فرضته قاعدة المحاكي؛ **المرجع:** design-kit/2-start/screens/J05.html — نصوص البطاقة ترث خط الجسم، وRubik للعنوان h1 وحده. كذلك حد مربع الاختيار ‏`border-field` (المرجع نفسه) |
| StartFlow كل الشاشات ذات الرسم | 6 قواعد تغيّر ‎`.mds-start-art` (عرض/flex، وثلاث media، وshrink بلا fixed، وfill للترحيب) | المكوّن ينقصه خيار | ‏`StartArt mode?: 'fixed' \| 'shrink' \| 'fill'` — نفس القيم الحرفية (46/38/34% على 800/700/660) داخل StartArt.css؛ الشاشات تمرر ‏`mode="fill"` (J01/J02/J03/J14/J15) و‏`mode="shrink"` (الباقي)؛ حُذفت القواعد الست |
| StartFlow J06 بعد دمج main | الثاني استخرج J06 إلى ‏`StartProjectName.tsx` (MICRO-R8/2): رسمها بلا ‏`mode` (.fixed) بعد حذف قواعد StartFlow.css، و«Zman Greens» سقطت عن صندوق الرسم (قرار المنسق conf98 والنموذج J06 يرسم اسماً على الصندوق) | عيبان حدثا بالدمج في شاشة من نطاق الأول | ‏`mode="shrink"` وprop ‏`emptyArtName` تمرره الرحلة وحدها (التطبيق: صندوق بلا اسم حتى يُكتب)؛ قياس J06 على 360×740 مطابق لما قبل الجولة؛ اختبار في StartFlow.test |
| StartFlow الزر المثبت | ‏`.mds-button--primary/secondary { min-block-size: 52px }` | مكررة | ‏Button md = 52 أصلاً (`size.button`)؛ حُذفت |
| StartFlow الزر المثبت | عرض 100% + box-sizing؛ أيقونة leading 22 | المكوّن ينقصه خيار (مشترك) | بند 276/1 للرابع (`Button`)؛ القاعدتان باقيتان حتى يدخل الخيار |
| StartFlow J04/J16/J09 | ‏StepList: 6 قواعد (هامش، فجوة، دائرة 32، حشوة، فجوات 22/20/0) + خط Rubik | مشترك | بند 276/2؛ باقية |
| StartFlow J13/J14/J15 + Kit «غير متوفر» | ‏InlineBanner هامش/استدارة/حشوة، وnowrap | مشترك | بند 276/3؛ باقية |
| StartFlow J12 | ‏`.mds-side-panel-body { padding: 0 }` | مشترك | بند 276/4؛ باقية |
| StartFlow J03 لوح «ليس عندي حساب Google؟» | 3 أزرار خامة بأصناف المكتبة (‏`.mds-object-row--circle` بدائرة neutral وأيقونة 20 + شرح يلتف) | الشاشة ترسم شيئاً له مكوّن، والمكوّن ينقصه خيار (مشترك) | ObjectRow لا يعرض دائرة neutral ولا شرحاً بلا قصّ من خواصه: بند 276/5؛ الأزرار باقية حتى يدخل الخياران |
| StartFlow J11 «انتهت الجلسة» | ورقة مرسومة يدوياً (‏`.sim-start-j11-sheet` بhandle) فوق خلفية معتمة | الشاشة ترسم شيئاً له مكوّن | ‏`Sheet` موجود: لم يُستعمل — الورقة هنا ثابتة بلا ستارة تُغلق (عرض ساكن) وبعنوان وبطاقة حساب وزر Google؛ نقلها يغيّر الحشوات. **مرشح:** يُقرر مع بند Sheet ‏`presentation` بلا حشوة |
| StartFlow J11 + J12 | بطاقة الحساب (‏`.sim-start-account-card`: رمز 44 + اسم + بريد) مرسومة مرتين | رسم مكرر | لا مكوّن لها في القائمة؛ **مرشح لمكوّن** (مواضعها: J11 وJ12) |
| StartFlow J08 | قائمة «جهّز هذه قبل أن تبدأ» (‏`ul.sim-start-gear` بأيقونات 24) | تركيب شاشة | يبقى؛ لا مكوّن قائم مطابق |
| StartFlow J12 | 6 صفوف لوحة الهاتف المشترك (‏`button.sim-start-j12-row`) | الشاشة ترسم شيئاً متكرراً لا مكوّن له | **مرشح لمكوّن**: «صف قائمة اللوحة» (أيقونة 24 + نص، 56)؛ مواضعها: J12 هنا وSidePanel في «القائمة» عند الثالث — قرار المالك وClaude Design |
| StartFlow كل الشاشات | الروابط النصية (‏`<a href="#">` 48 لمساً، `TextLinks`) | الشاشة ترسم شيئاً متكرراً | **مرشح لمكوّن**: «رابط نصي» (J01/J02/J10/J11/J14/J15/J16/J04/المورد: 14 موضعاً في StartFlow.tsx)؛ `Button variant="text"` ليس بديلاً (وزن 600 ولون brand-text بلا حشو) |
| StartFlow J01 وJ10 | شعار القفل (‏`.sim-start-logo` img 144×45 في نافذة 120×28) | الشاشة ترسم شيئاً له مكوّن | `MicroLogo` يحركه الخامس (lockup الحركة) — يُترك له؛ **مرشح**: lockup ثابت (J01/J10/J13) |
| GoogleSlotSim | زر Google الشكلي خام | استثناء | أداة محاكاة (GoogleSignInSlot حاوية فقط — Google يرسم زره)؛ يُستعمل في StartFlow وGuestHome وGuestDelivery |
| StartShell «تجاوز» | زر خام عائم | استثناء | أداة محاكاة (قرار المالك 27/12) |
| StartHome (J07) وStartShow.css | — | ليست لل الأول | لم تُلمس؛ قواعد J07 في StartFlow.css (‏TabBar 84 وButton--text 44) مسجّلة في 276 |
| MarketDetailKit المعرض | ‏`.kit-body .mds-gallery-overlays { padding-block-start: 12px }` و`.kit-save::before { content: none }` و‏40 سطر لرسم الحلقة البيضاء | المكوّن ينقصه خيار | ‏`Gallery tone="light" indent="frame"` — الحلقة 40 بيضاء عند 12/12 وعلامة brand-text داخل Gallery.css؛ حُذفت القاعدتان ورسم `.kit-save`؛ حالتا الضغط والتعطيل للون light على الزر نفسه (ds-states شريحة 1080:1200 كان يقرأ «لا تغيير») |
| MarketDetailKit السعر | ‏`.kit-price .mds-money { 24/34/600 }` وكسر الكسر | المكوّن ينقصه خيار (مشترك) | ‏`Money size="inherit"` والمقاس على عنصر الشاشة؛ قاعدة الكسر ميتة (Money أصلاً)؛ وحدة «د» 0.6em بند 276/6 |
| MarketDetailKit بطاقات الشرائح | ‏`.mds-price-tier-cards { margin-top: 0 }` ميتة + سعر 17/24/500 وصندوق 24 | المكوّن ينقصه خيار | ‏`PriceTierTable size="sm"` (نموذج S12)؛ حُذفت القواعد الثلاث |
| MarketDetailKit العدّاد | ‏QuantityStepper: هامش/عرض، رقم 20/44، مجموع 20/24/500 و«تقريباً» 13/20 | مشترك | بند 276/7؛ باقية (الهامش والعرض تركيب الشاشة) |
| MarketDetailKit رسالة «غير متوفر» | ‏`.kit-banner .mds-inline-banner { flex-wrap: nowrap }` | مشترك | بند 276/3؛ باقية |
| MarketDetailKit الشريط | ‏`kit-act` + `kit-bt` (اتصل/واتساب بترولي وأخضر) مرسومين | الشاشة ترسم شيئاً له مكوّن | ‏`ContactBar` هو المكوّن: يُستعمل في الفرع الحي (زوج القنوات)؛ الفرع «البوابة» (زائر/نصيحة/بلا إنترنت) مرسوم لأن ContactBar بلا خيار «مفتوح بلا رقم» مع whatsapp بأخضر وزرين بعرض متساوٍ. **مرشح**: خيار `locked`/`gate` في ContactBar مع لون whatsapp (مواضع: kit، ListingDetailScreen القديم ‏`.sim-market-gate-bar`) |
| MarketDetailKit الرأس | رجوع/‏⋯/اسأل أزرار `KitPress` خام (IconButton وAskButton موجودان) | الشاشة ترسم شيئاً له مكوّن | لم يُنقل: IconButton دائرة 48 بخلفية محددة و«اسأل» شعار MicroLogo 36 في 48 — قياس J12/S12 يختلف عن افتراضات IconButton؛ **مرشح**: خيار خلفية/حجم في IconButton (مشترك) |
| MarketDetailKit صف المورّد | ‏`kit-rw` (رمز 44 + اسم + «موثّق · N» + سهم) مرسوم | الشاشة ترسم شيئاً له مكوّن | ‏`SupplierHeader` موجود (mark + caption + items + approved) لكن بلا سهم تابع ولا «أعلانات أخرى» بصيغة العدد: لم يُنقل كي لا يتغير الشكل؛ **مرشح**: خيار `trailing` في SupplierHeader (مواضع: kit، ListingDetailScreen) |
| MarketDetailKit «كيف تشتري» | ‏`kit-kv-row` (أيقونة 22 + نص 16/24 + شارة «الآن») 5 مرات | تركيب شاشة | يبقى؛ `KeyValueList` موجود (يُستعمل في ListingDetailScreen القديم) — النموذج S12 لا شكل KeyValueList (صفوف 56 بلا عناوين) |
| ListingEditorScreen | ‏`sim-picker-field` (div role=button حول TextField readonly) ×4 | الشاشة ترسم شيئاً متكرراً لا مكوّن له | **مرشح لمكوّن**: «حقل انتقاء» (يفتح ورقة الخيارات)؛ مواضعه: المحرر (القسم/الوحدة/الموقع/الساعات) وMarketSheets وPanelScreens عند الثالث |
| ListingEditorScreen (منطق) | «كل <قسم>» يُرفض | عيب شاشة | حُذف شرط الفروع: القسم كله اختيار صحيح (اختبار componentsRound) |
| ListingEditorScreen (منطق) | خطأ «الحالة» لا يظهر | عيب شاشة | ‏`Radio state="error"` وسطر الخطأ تحته (اختبار) |
| MarketSheets ورقة ⋮ من إعلاناتي | «أبلغ عن الإعلان» على إعلانك | عيب شاشة | حُذفت لصاحب الإعلان (اختبار) |
| MarketDetailKit شريط الاتصال | الرقم لا يظهر بعد كشفه | عيب شاشة | ‏`showNumber={revealed}` كالشاشة القديمة |
| MarketNextHome صف السوق | ‏`button.sim-next-toolrow__city` (المدينة + caret) و‏`button.sim-next-sellerline` | الشاشة ترسم شيئاً متكرراً لا مكوّن له | **مرشح**: «رأس موقع» (أيقونة + نص + caret 48) و«سطر دعوة» (سطران + سهم) — 2 موضعين |
| MarketNextFlow | ‏`button.sim-next-topbar__back` | الشاشة ترسم شيئاً له مكوّن | ‏IconButton موجود؛ لم يُنقل (شريط MarketNext بلا ContextBar) — يقيس مع القاعدة 1 |
| SearchNext | ‏4 أزرار خامة (chip قسم، سطر حديث، إزالة chip، chip مطبَّق) | الشاشة ترسم شيئاً له مكوّن جزئياً | ‏FilterChips `layout="applied"` موجود (يُستعمل في MarketSheets)؛ chips الأقسام في شريط الزائر وسطور «حديث» بلا مكوّن مطابق بالشكل: **مرشح** «chip قسم مصغّر» |
| SearchNext | sim.css: ‏PageSearch flex:1 (تركيب شاشة) + padding-block-start 64 للزائر + صفوف ObjectRow حشوة 8 | الأخيرة مشترك | ‏64 دخلت PageSearch (`guestBar` → ‏`--guest`)؛ ‏ObjectRow بند 276/10؛ flex:1 تركيب |
| MarketScreens/MarketScreen/SupplierListings | ‏Use المكتبة (ListingCard، FilterChips، Section، ObjectRow…) | صحيح | لم يتغير |
| market.css | ‏`.mds-supplier-header { width: 100% }` | ميتة | حُذفت (أصلاً 100%)؛ ‏ActionBar caption (بند 276/8) وTile action-text (بند 276/9)؛ ‏`.sim-actions-row > .mds-button:only-child { flex: 1 }` تركيب صف الشاشة — يبقى |
| GuestMarket/GuestDelivery | GuestShell وTile وGoogleSlotSim وDriverCard | صحيح | لم يتغير؛ «بلّغ» في MarketSheets مشترك |
| SearchNext القسم/النتائج | ‏FilterBar/FilterGroup/FilterRow (SearchFilters) وPageSearch وSkeleton وEmptyState | صحيح | لم يتغير |

### مرشحون لمكوّن (لا يُنشأ مكوّن؛ القرار للمالك وClaude Design)
1. **رابط نصي** (48 لمساً، وزن 600، body-strong في الترحيب): StartFlow.tsx ×14 موضعاً.
2. **حقل انتقاء** (TextField readonly داخل صفّاف يفتح ورقة): ListingEditor ×4، MarketSheets، PanelScreens (الثالث).
3. **صف قائمة اللوحة** (أيقونة 24 + نص، 56): StartFlow J12 ×6، SidePanel (الثالث).
4. **بطاقة حساب** (رمز 44 + اسم + بريد): StartFlow J11 وJ12.
5. **رأس موقع** (أيقونة + «كل الأردن» + caret): MarketNextHome؛ **سطر دعوة** (سطران + سهم): MarketNextHome.
6. **خيار «بوابة» في ContactBar** (زيران بعرض متساوٍ وواتساب أخضر بلا رقم): kit وListingDetailScreen القديم.
7. **chip قسم مصغّر** في نتائج البحث: SearchNext.
8. **lockup الشعار الثابت** (120×28 من 144×45): StartFlow J01/J10/J13 — مع الخامس (حركة الشعار).
9. **ورقة عرض ساكنة بلا حشوة** (J11): خيار في `Sheet` مع بند 276/4.

### مكوّنات لا تُستعمل من قائمة الأول
| المكوّن | الحكم | البيان |
|---|---|---|
| ‏`StartCard` | الشاشة ترسمه بيدها ← استُعمل | J05 الآن StartCard (كان 0 استعمال في المحاكي والمختبر بلا رسوم)؛ عيّنات المختبر الآن برسومها واختيار متعدد ومعطّل ونص طويل |
| ‏`SearchFilters` (FilterBar/FilterGroup/FilterRow) | مستعمل | ‏MarketNextSection (ورقة «كل الفلاتر») وdelivery/parts — لا يستورد باسم SearchFilters (صدّر الأسماء الثلاثة) |
| ‏`ListingStatusBadge` | له بديل في الشاشة | صفوف «إعلاناتي» (SupplierListings) ترسم الشارة بـStatusBadge + أيقونات ‏LISTING_STATUS_META (نموذج S-01: السبب سطر الصف)؛ ListingStatusBadge (caption تحت الشارة) لا يطابق شكل الصف؛ المختبر يعرضه. لا حذف |
| ‏`PermissionNotice` | له بديل | InlineBanner (‏locked/offline) + LockedDetails في السوق؛ لا موضع لها في شاشات الأول؛ المختبر يعرضها (App.tsx) |
| ‏`GoogleSignInSlot` | مستعمل | GuestShell وGuestDelivery (وضع sm) |
| ‏`LockedDetails` | له بديل | ورقة «سجّل دخولك» (MarketSheets ‏market-login) تحل محله في المحاكاة؛ المكوّن في المختبر |
| ‏`RatingStars`/`PriceTierBuilder` | مستعملة | PriceTierBuilder في المحرر؛ RatingStars لعرض التقييم لا موضع له في شاشات الأول |
| ‏`PriceTierTable` | مستعمل | kit وMarketSheets وReviewerSheets |
| ‏`ListingStatusBadge` في map.ts | — | مذكور في map.ts (أدوات) لا في شاشة |
| ‏`SupplierHeader` | مستعمل | ListingDetailScreen القديم (kit يرسم صف المورّد بيده — مرشح 6) |
| ‏`ContactBar` | مستعمل | kit (الفرع الحي) + 10 شاشات أخرى |

### ما رُفع (الوكيل الأول)
- المكتبة: ‏StartArt `mode`، StartCard مطابقة J05، Gallery `tone`/`indent`، PriceTierTable `size`، PageSearch `--guest`، `declare module '*.svg'` — واختبارات لكل خيار وعيّنات وسطور README.
- المحاكاة: StartFlow (StartCard + mode)، MarketDetailKit (Gallery/PriceTierTable/Money/‏showNumber)، MarketSheets (لا بلاغ على إعلانك)، ListingEditor (كل القسم + خطأ الحالة)، sim.css وmarket.css.
- رحلتا المورد والزائر باللمس على 360×740: سالكتان بعد الإصلاحات (سابقاً: المحرر يقف بلا سبب ظاهر في حالتين).

# جرد المكوّنات في المحاكي (جولة المكوّنات — 31/12/2026)

قاعدة الجولة وأسئلتها في `coordinator/ROUND-COMPONENTS.md`. كل وكيل يكتب قسمه وحده.
الحالات: **مكتبة كما هي** · **تغيير خارجي** (المكوّن ينقصه خيار) · **رسم له مكوّن** (استعماله) · **رسم متكرر بلا مكوّن** (مرشح) · **تركيب خاص بشاشة** (يبقى بقيم الرموز).

---

## الوكيل الثالث — المالك: الطلبات وصفحة الطلب ونماذجها، والقائمة والإعدادات (عدا «الخصوصية»)، والإشعارات، و«أدواتي»، ولوحة المؤشرات

**القياس على main ‏624a080e0 (قبل تعديلات هذا القسم):** 25 زراً خاماً `<button>` في شاشاتي (12 في PanelScreens، و7 في DashboardNext، و2 في SettingsScreens، و1 في كل من NotificationsScreen وOrdersScreen وPricingScreen)، و11 قاعدة تغيّر شكل مكوّن من خارجه (6 في الطلبات، و2 في القائمة، و1 في كل من الإشعارات/الحفظ والوقت ولوحة المؤشرات).

### الجرد (بلا تعديل)

#### الأزرار الخام — 25

| الشاشة | الموضع | الجزء | الحالة | ما عُمل |
|---|---|---|---|---|
| PanelScreens | ‏143 `SubRow` | صف صفحة فرعية (أيقونة 20 + عنوان + سطر + نهاية) — يتكرر في K05–K10 | رسم متكرر بلا مكوّن (ObjectRow ‏72 بعلامة 44 ليس هذا الصف؛ والصفوف 56/64 «أنماط تطبيق» بحسب README ‏ObjectRow) | مرشح «صف قائمة بإعدادات» |
| PanelScreens | ‏324 `sim-apanel-account` | بطاقة الحساب كزر — داخل `PROJECT_SWITCH_READY` ‏(false) | تركيب خاص بشاشة (بطاقة K01) | بلا مدخل حي؛ يبقى |
| PanelScreens | ‏412 صف المشروع الآخر | مبدّل المشروع K03 — داخل `PROJECT_SWITCH_READY` ‏(false) | رسم له مكوّن: `ProjectSwitcher` موجود ولا تستورده أي شاشة | سؤال للمالك (أسفل) |
| PanelScreens | ‏659، 667، 675 | صفوف ورقة «صورة المشروع» (صوّر الآن / اختر من الصور / احذف الصورة) | تركيب خاص بشاشة (K04) — لكنها بلا معالج: ضغطها بلا أثر | مرشح؛ والقياس الحي يقرأ ضغطاتها خاملة |
| PanelScreens | ‏684، 697 | زرا نص في ورقة الصورة | له بديل: `Button variant="text"` بلون brand لا text-primary | طلب خيار محايد (البند DIAGNOSIS أدناه) |
| PanelScreens | ‏775 | صف صورة «معلوماتي» (أفاتار 56 + شارة + نص) | تركيب خاص بشاشة | يبقى |
| PanelScreens | ‏1400 «غيّر الصورة» | زر نص | مثل 684 | مثل 684 |
| PanelScreens | ‏1418 «حفظ»، 1421 «إلغاء» | زران نص في تحرير الاسم | مثل 684 | مثل 684 |
| SettingsScreens | ‏162، 332 `sim-settings-logo` | صف الشعار/الصورة (EntityMark ‏lg + نص) | رسم له مكوّن: `ObjectRow` بـ`leading` (القاعدة تستعمل رموز الصف نفسها) | استعمال ObjectRow — انتظر قياس 360 |
| NotificationsScreen | ‏282 `sim-morning-message-button` | بطاقة «يومك في Zman Greens» (قرار 90) | تركيب خاص بشاشة واحدة | يبقى |
| OrdersScreen | ‏638 `sim-ordcal-late` | «N متأخرة» بجانب «ارجع لليوم» | له مكوّن: `Button variant="text"` (نفس الرموز: caption-strong وbrand-text ولمس 48) | استعمال Button |
| PricingScreen | ‏518 `DemandRow` | صف بند الطلب (اسم + تلميح) | له مكوّن: `ObjectRow` بlabel وcaption | استعمال ObjectRow — انتظر قياس 360 |
| DashboardNext | ‏679 `sim-dash-empty-btn` | «سجّل بيعاً» في المشروع الفارغ | له مكوّن: `Button` primary (52 مقابل ارتفاع الزر) | خلف `DASHBOARD_NEXT_READY=false`؛ مرشح |
| DashboardNext | ‏836 `sim-dash-needs-row` | صف «يحتاجك» (نقطة + جملتان + سهم) | له مكوّن: `NeedsYou` (M07 نقطة 5) | خلف المفتاح؛ استعمال NeedsYou عند فتحه |
| DashboardNext | ‏897 أيام الأعمدة (7 لكل أسبوع) | عمود اليوم بفقاعته وأعمدته | له مكوّن: `ChartBars` (محور «الماضي» وshortLabel) | خلف المفتاح؛ مع الـstyle التسعة |
| DashboardNext | ‏1078–1094 `sim-dash-link` ×4 | «التفاصيل»: أربعة مداخل بسهم | له مكوّن: `ObjectRow` بtrailing سهم | خلف المفتاح؛ مرشح |

#### ‏style مباشرة في Indicators — 9 (كلها في رسم الأعمدة اليدوي)

‏771 (فقاعة العمود)، 888–890 (خطوط الشبكة 0/50/100%)، 916 و921 (ارتفاع عمودي هذا الأسبوع والماضي + تأخير الحركة)، 932–934 (تسميات المحور). كلها تختفي باستعمال `ChartBars`؛ المفتاح مطفأ فلم تُمسّ في هذه الجولة.

#### قواعد تغيّر مكوّناً من خارجه — 11 (والباقي تركيب شاشة)

| الملف | القاعدة | المكوّن | الحالة | ما عُمل |
|---|---|---|---|---|
| sim.css | ‏1656 `.sim-ordcal-cal > .mds-month-grid { pointer-events:auto }` | MonthGrid | تركيب تمرير خاص بالشاشة (منطقة لاصقة) | يبقى — ليست شكلاً |
| sim.css | ‏1660 `.sim-ordcal-cal .mds-month-grid { margin-inline:-8 }` | MonthGrid | تغيير خارجي | طلب خيار `bleed` (أوّل مكونات الطلبات) |
| sim.css | ‏1785 `.sim-ordcal .mds-agenda-list { gap:0; isolation:isolate }` | AgendaList | تغيير خارجي | طلب خيار `gap="none"` والسياق |
| sim.css | ‏1809 `@media ≤359 .sim-ordcal-tools .mds-period-switcher { gap:0 }` | PeriodSwitcher | تغيير خارجي على 320 | خيار `compact` أو سلوك المكوّن الافتراضي على 320 |
| sim.css | ‏1815 `.sim-ordcal .mds-agenda-list-group { gap:0 }` | AgendaList | تغيير خارجي | مثل 1785 |
| sim.css | ‏1826–1833 `.sim-ordcal .mds-order-row/.mds-object-row { 64px; padding 10 }` و`gap:0` للنص | OrderRow (الثاني) وObjectRow (الثاني) | تغيير خارجي | طلب للثاني: كثافة «تقويم» (64) في ObjectRow/OrderRow |
| sim.css | ‏3799 `.sim-notifications-undo .mds-toast { pointer-events:auto }` | Toast | تركيب تمرير خاص بالشاشة (ليس شكلاً) | يبقى |
| sim.css | ‏3849 `.sim-saved-notice__actions .mds-button { color:on-dark-action }` | Button (الرابع) | تغيير خارجي: زر نص فوق خلفية داكنة | طلب خيار `onDark` للرابع |
| sim.css | ‏4501 `.sim-order-time > .mds-time-field/.mds-duration-field { inline-size:auto }` | TimeField/DurationField | تغيير خارجي: الحقلان بعرض المحتوى في سطر واحد | طلب خيار `inline` (الوقت من مكوناتي) |
| PanelScreens.css | ‏22 `.sim-kpanel .mds-side-panel-body { padding:0 }` | SidePanel | تغيير خارجي | خيار `bodyPadding="none"` في SidePanel (مكوّني) |
| PanelScreens.css | ‏776 `.sim-wipe .mds-button.sim-danger-fill` | Button (الرابع) | تغيير خارجي: زر خطر ممتلئ | طلب خيار `variant="danger"` ممتلئ للرابع |
| PanelScreens.css | ‏785–794 `.sim-ppage-security .mds-section/.mds-inline-banner` هوامش | Section/InlineBanner | هوامش تركيب الصفحة (قيم الرموز) | يبقى — تركيب خاص |
| dashboardNext.css | ‏240 `.sim-dash-hero .mds-amount-visibility-toggle` | AmountVisibilityToggle (الأول) | تغيير خارجي | خلف المفتاح؛ للرابع/الأول عند فتحه |
| dashboardNext.css | ‏77–79، 90، 231–232، 383–408 | صنف على عنصر صنف (`.sim-dash-delta--good` …) — ليست مكونات مكتبة | — | ليست تغييراً خارجياً؛ تصحيح العدّ |

العدّ: 6 (الطلبات) + 2 (القائمة) + 1 (الحفظ) + 1 (الوقت) + 1 (المؤشرات) = **11 قاعدة تغيير خارجي**؛ وقاعدتا `pointer-events` تركيب تمرير لا شكل، وقواعد هوامش «الدخول والأمان» مسافات تركيب، وقواعد dashboardNext على أصناف الشاشة نفسها ليست مكونات مكتبة.

### بعد البند 3 (التنفيذ والقياس، 31/12/2026 — `tools/ds-gates/measure-c3-item3.py`، `reports/c3-item3/`)

**الأرقام بعد ← قبل:** الأزرار الخامة في شاشاتي **24 ← 15** (‏PanelScreens 12←10، وDashboardNext 7←2، وOrdersScreen 1←0، وPricingScreen 1←0، وSettingsScreens 2 كما هما، وNotificationsScreen 1 كما هو؛ عدّ الجرد أعلاه قال 25 وهو 24 بِعَدّ `<button` في الملفات الستة نفسها). القواعد الخارجية التي تغيّر مكوّناً **11 ← 1** (‏dashboardNext.css ‏240 على AmountVisibilityToggle للأول/الرابع).

**خيارات أُضيفت إلى مكوّناتي (كل واحد باختبار وعيّنة وسطر README):** `AgendaList tight` (المجموعات متراصة وسياق رسم معزول)، و`MonthGrid bleed` (حافة space-2)، و`OrderRow density="tight"` (‏64 وحشوة 10 وسطرا النص بلا فجوة)، و`SidePanel layout="list"` (جسم بلا حشوة)، و`TimePicker`/`DurationPicker naturalWidth` (عرض المحتوى). حُذفت لها 6 قواعد في sim.css وقاعدة في PanelScreens.css. **PeriodSwitcher بلا خيار:** قاعدة 320 فيه (‏`@media ≤359 .sim-ordcal-tools .mds-period-switcher { gap:0 }`) كانت ميتة — الشريط وحيد الحجم (‏`--bar`) بلا فجوة أصلاً؛ القياس قبل/بعد على 320: ‏48 وسطر واحد في الحالتين، فحُذفت بلا خيار.

**المكوّنات استُعملت حيث وُجدت:** «N متأخرة» ‏`Button` text sm؛ و«تم الحفظ» ‏`Button mode="on-dark"` (‏DIAGNOSIS 269 عند الرابع نُفّذ) فحُذفت قاعدة 3849؛ وزر «امسح بيانات المشروع» ‏`Button variant="danger" tone="filled"` فحُذفت قاعدة PanelScreens.css ‏776؛ وصفوف «عند الحاجة» في الأسعار ‏`ObjectRow` في `Surface density="list"` (‏MICRO-TOOLS-1.0: الهامش مرة واحدة)؛ و«سجّل بيعاً» ‏`Button` primary، ومداخل «التفاصيل» الأربعة ‏`ObjectRow` (‏MICRO-DASHBOARD-2.0 §2 رقم 10) في غلاف يردّ حشوة البطاقة (تركيب شاشة). **صفوف ورقة الصورة (K04) تعمل الآن بلمس حقيقي** (‏`tools/ds-gates/probe-c3-photo-sheet.py`، ‏8/8): «صوّر الآن» و«اختر من الصور» يضعان صورة نموذجية ويغلقان الورقة، و«احذف الصورة» مع صورة فقط وبتأكيد (‏ConfirmSheet بكلمات ورقة الصورة القديمة نفسها) فيعود الرسم؛ وزرا النص القديمان في الورقة حُذفا لتكرارهما الصفوف.

**ما بقي مرسوماً يدوياً ولماذا:** صفّا الشعار/الصورة في SettingsScreens (‏DIAGNOSIS 280: ObjectRow يعطي وزناً 500 وعنواناً أعلى الصف — يحتاج خياراً عند الرابع)؛ وصفوف «يحتاجك» الثلاثة ورسم الأيام في اللوحة (‏DIAGNOSIS 281: نموذج 1.0 يدوي وChartBars بلا `previous`/`axis`)؛ والمرشحون الستة عند Claude Design.

**القياس قبل ← بعد على 360×740 (و320×568) chromium، خط 100%، المفاتيح مفتوحة** — كل ما لم يُذكر متطابق (حافة الشبكة ‏−2، مبدّل الفترة 48 سطر واحد، الأجندة gap 0 ومعزولة، حقل الوقت 134 والمدة 94، جسم اللوحة 0/0 والبطاقة عند 72 عرض 272، صفوف «يحتاجك» 60/600 والرسم 7 أيام 168):

| الموضع | قبل | بعد | السبب |
|---|---|---|---|
| صف الطلب (تقويماً وقائمة) على 360 | ‏92، فجوة السطرين 4 | ‏88، فجوة 0 | قاعدة الشاشة القديمة لم تكن تصيب الشكل المشترك بعد البند 2؛ الخيار أعاد فجوة 0 كما في نموذج 6-orders (‏10+24+20+10) |
| الصف نفسه على 320 | ‏112 | ‏108 | السبب نفسه |
| «سجّل بيعاً» | عرض 119، حشوة 28 | عرض 103، حشوة 20 | حشوة Button md (‏layout.button-padding)؛ الارتفاع 52 والخط 16/600 واللون والاستدارة كما هي |
| مداخل «التفاصيل» ×4 | ‏52، وزن 400 | ‏56، وزن 500 | شكل ObjectRow؛ قاعدة الشاشة القديمة كانت تكتب 500 ثم `font: inherit` فيعيده 400 |
| صفوف «عند الحاجة» | ‏71/49، اسم عند x=49 (حشوة مرتين) | ‏72/56، الاسم عند x=33 | Surface density=list + ObjectRow: الهامش مرة واحدة (البند 2ب) |

**الدليل:** ‏`reports/c3-item3/before.json` و`after.json` (‏`--port` مختلف لكل شجرة: خادم الشجرة السابقة إن بقي حياً أعطى «قبل» مطابقاً ل«بعد» — عُولج بإغلاق مجموعة العمليات).

### البند 4 — حالات المختبر لمكوّناتي (31/12/2026)

| المكوّن | كان في المختبر | أُضيف |
|---|---|---|
| OrderRow | قادمة، متأخر، ملغى، الكمية أول السطر، أ6 ×3، إعلاناتي، density=tight | مبالغ مخفية (‏AmountVisibilityProvider) واسم طويل يمشي |
| AgendaList | عادي، فراغ، بلا علامة، tight | نص طويل (الاسم يمشي والشرح يلتف) |
| MonthGrid | يوم، مدى، bleed، عرض، مربعات، خارج الشهر، عنوان، سادة، طيّ وتقدّم 0/½/1 واكتساح | أيام معطّلة بعد `max` |
| WeekStrip | عادي، تحميل | خطأ |
| PeriodSwitcher | 9 عيّنات (مالية، طلبات، يومي، شهر، شريط ×3، رأس بطاقة ×2) | عند `max`: «التالي» معطّل |
| TimePicker | حقل كامل، سطر quick (‏270) | خطأ (‏state=error) ومعطّل |
| DurationPicker | حقل كامل، quick، naturalWidth | معطّل، ومدى min/max |
| SidePanel | حية + عيّنة ساكنة + مفاتيح (قائمة طويلة، 360×640، بلا صورة، واجهة أخرى، كثافة السائق) | layout=list |
| StepList | مبكرة/وسط/نهاية/واحدة + خطوات تُعمل في مكانها | — (كامل) |
| Toast | افتراضي، تراجع | نص طويل يلتف عند 200% |
| NotificationCenter | افتراضي، تحميل، فراغ (والضغط يقرأ) | — (كامل) |
| ProjectSwitcher | رأس اللوحة K4، افتراضي، دور واحد | مقفول (locked)، مفتوح القائمة (expanded)، اسم وشرح طويلان |

الضغط والتعطيل تفحصهما ds-states لكل عنصر تفاعلي (شُغّلت شرائح الصفحات التسع على المحركين: صفر مخالفة من الثالث؛ الأربع في MonthGrid قائمة على main وبندُها 283 للرابع). خط 200% مفتاح عام في المختبر (‏`lab.scale200`)، وعرض 320 تُقاسه شاشات المحاكاة لا المختبر (‏360×780 في ds-small-screen). الفحوص: ‏`ds-states` و`ds-lab-live` على الشرائح ‏1576:1582 و1029:1038 و324:614 و1005:1026 و285:298 و132:133 و169:175.

### البند 5 — مبدّل المشروع (PROJECT_SWITCH_READY يبقى false) (31/12/2026)

**ما عُمل:** رأس بطاقة الحساب في K01 صار من المكتبة: زر الصورة (‏64 بشارة الكاميرا، يفتح ورقة الصورة K04 للمالك) + ‏`ProjectSwitcher appearance="panel" leading={false}` (الاسم بtitle-card والشرح والسهم) — والرسم اليدوي للبطاقة (‏`sim-apanel-account` زر/ div و`SlideName` والسهم) حُذف. خياران جديدان في ProjectSwitcher: ‏`leading={false}` (المضيف يركّب الصورة بنفسه) و`locked` داخل `appearance="panel"` يخفي السهم (لا قائمة تُفتح). قائمة K03 صفوف `ObjectRow`: الحالي بعلامة ✓ وكل مشروع آخر صف يبدّل إليه (كان «المشروع الآخر» ثابتاً بالفهرس فلا عودة إلى الأول)؛ الإغلاق بعد التبديل يؤجَّل نبضة كي لا يصيب النقر المُعاد توجيهه صفّ «أدواتي» تحت الإصبع. رسالة الصباح تسمّي المشروع المفتوح (كانت «Zman Greens» ثابتة). المفتاح كما هو false: المقفول لا يفتح القائمة، والقائمة تُقاس وحدها بـ‎?panel=k03.

**الاختبار بلمس حقيقي (‏`tools/ds-gates/probe-c3-project-switch.py`، المفاتيح كلها مفتوحة محلياً، 360×740 chromium):** الدخول مالكاً ← القائمة ← المبدّل ← «حلويات بيت الريف»، ثم «مشروعي الآن» و«المالية» و«الطلبات» و«التوصيل» و«السوق» والبحث و«اسأل» والإشعارات: لا اسم من بيانات ياسمين (سلمى الحوراني، ورشة الياسمين، أم أحمد) في أي شاشة، وأرقام اليوم والمالية تتغير (‏12.500 ← 0.000، و2,271.750 ← 170.000)، والسوق لا يتغير (عالمي)، والإشعارات بلا رسالة صباح (لا شيء مستحق اليوم — المواصفة)، و«اسأل» يسمّي الريف. ثم العودة إلى الأول: توقيع الشاشات الثماني مطابق لأول زيارة (‏`back == project1: true`). رأس البطاقة: ‏الصورة 64 عند x=264، والاسم 18/600، والسهم يفتح (‏`k01_header`).

**هل أفتح المفتاح؟** **جاهز من جهة الثالث** مع تحفظين: (1) بذرة الريف فقيرة — لا حركات في الحالة (عرض ثابت REEF) وطلبان فقط، فشاشاته شبه فارغة (الطلبات فارغة، والتوصيل «لا شيء الآن»)؛ (2) قاعدة مؤقتة واحدة لخلفية الصف الحالي (‏DIAGNOSIS 284 للرابع). لا شيء يمنع الفتح تقنياً؛ القرار للمالك.

### البند 6 — MICRO-R8/3: المسح (5-wipe) وما بعده (4-after-wipe) والسطران في ar.ts (31/12/2026)

**سطرا ‏`library-common.patch` في ‏`ar.ts`:** ‏`filterChips.more` ‏«أظهر المزيد»، و`ask.adviceSource` ‏«كتبها المساعد الذكي لأي مشروع. لم يرَ أرقامك، وقد يخطئ.» (‏اختبار AskScreen حدّث إلى النص الجديد).

**الورقة (‏`ProjectDataSheets.tsx` — W01–W23):**
- البطاقة الحمراء «سيُمسح» بلا توصيلات، وجملتها «لا يمكن إرجاعها داخل مايكرو.»، وتحتها «يبقى كما هو» دائماً: «توصيلاتك (N)، وما نشرته في السوق، واسم المشروع، ومشاريعك الأخرى، وحسابك.» وبلا توصيلات تُحذف الكلمة الأولى (W08/W11) — ‏`.sim-wipe-keep` من ‏5-settings.css.
- الخطوات ثلاث حتى يفشل تنظيف الهاتف؛ حينها رابعة «نظّف هذا الهاتف» (W17/W18): الخطوات الثلاث ✓، والبطاقة الحمراء تختفي، و«أعد المحاولة» تنظّف الهاتف وحده (لا ترسل المسح ثانية). في المحاكاة يفشل التنظيف وحده حين يكون مفتاح «خطأ الحفظ» مفتوحاً.
- W15/W16: نسخة قديمة — الخطوة 1 «نزّل نسخة جديدة» و«سُجّل شيء جديد بعد النسخة السابقة، فلم يُمسح شيء.»، والاسم يبقى ✓؛ وبعد النسخة الجديدة إلى الخطوة 3 مباشرة، ولا يُمسح شيء تلقائياً (‎?panel=wipe-old).
- W21: انقطع الاتصال أثناء المسح (مفتاح «بلا اتصال») — «انقطع الاتصال، ولا أعرف هل اكتمل المسح.» و«تحقّق الآن»: بلا اتصال تبقى؛ وبعد عوده يكتمل المسح فتنظّف الهاتف (‎?panel=wipe-interrupted).
- W10: رفض السيرفر «لم يُمسح شيء. أعد المحاولة.» (‎?panel=wipe-refused).
- W20: صف «إعدادات المشروع» يصير «نظّف هذا الهاتف» — «مُسحت بيانات المشروع، وبقيت نسخة قديمة هنا.» — ويفتح الورقة على الخطوة 4 (الحالة ‏`ui.phoneCleanupPending`).
- ما بقي للثاني: W19 (سطر «بقي تنظيف هذا الهاتف.» فوق شاشة البداية) وH12/H13 (ترتيب شاشة البداية بعد المسح) — ‏DIAGNOSIS 285 بملف الشاشة ملك الثاني.
- الفحص: ‏25 اختباراً في ‏panelProjectData.test.tsx (W02 وW10 وW15/W16 وW17/W18 وW21 والنجاح)، وحالات القياس الست بلا فيض على 360 و320 (chromium).

### مرشحون لمكوّن (لا تُنشأ — قرار المالك وClaude Design)

1. **صف القائمة الجانبية** (`PanelRow`: دائرة 36 بلون مجموعة + أيقونة 20 + عنوان + سطر + مفتاح/«تعمل»، ‏64؛ و`bare` ‏56 بأيقونة 24) — يتكرر 11 مرة في K01 وحده. التصميم: design-kit/3-panel K01 (micro-r7 1/13 §3: المحتوى «كما هو»).
2. **صف الصفحة الفرعية** (`SubRow`: أيقونة 20 + عنوان 16/500 + سطر 13 + قيمة) — K05–K10.
3. **زر نص محايد** (`sim-ppage-textbtn`: text-primary 600، لمس 48، بلا حشو) — 5 مواضع في K-صفحات؛ والمكتبة عندها النصي بbrand-text وحده.
4. **صفوف ورقة الصورة** (K04: 56 بأيقونة 24، أحدها بلون الخطر) — 3.
5. **بطاقة رسالة الصباح** (قرار 90) — 1.
6. **رسم الأعمدة في لوحة المؤشرات** — بديله الجاهز `ChartBars`؛ مرشح فقط إن لم يطابق المحور «الماضي».

### مكوّنات لا تُستعمل — السبب

| المكوّن | الحالة | الدليل |
|---|---|---|
| NotificationRow | داخل NotificationCenter | `src/components/NotificationsPage/*` |
| NotificationBanner | داخل Toast | `src/components/Toast/*` |
| NotificationsBell | داخل NotificationsButton | `src/components/NotificationsButton/*` |
| NotificationsButton | تستعمله الشاشات (parts.tsx) | حي |
| NotificationsPage | داخل NotificationCenter | — |
| NotificationCenter | تستعمله الشاشات (NotificationsScreen وparts وSheets) | حي |
| DatePicker | داخل DateQuickChips وPeriodSwitcher | — |
| LineItemRow | تستعمله SaleOrderForm | حي |
| StatusTrack | داخل ObjectSheet، وفي motion/lab وحده | لا شاشة تركّبه مباشرة — بديل: PaymentProgress في صفحة الطلب |
| LinkedObjects | داخل ObjectSheet | — |
| DayTimeline | لا يستورده أحد (ذكر في map.ts نصاً فقط) | الشاشة تعرض الوقت في صف التقويم (OrderRow بtime) — سؤال للمالك: هل يُعرض يوم بمدة بـDayTimeline أم يُحذف؟ |
| ProjectSwitcher | لا يستورده أحد (PROJECT_SWITCH_READY=false) | PanelScreens يرسم K03 بيده خلف المفتاح — سؤال للمالك |
| ToolRow | يستعمله MarketNextHome وحده (الأول) | «الطلبات» تستعمل PeriodSwitcher بtrailing — بديل قائم |
| Toast | تستعمله 26 ملفاً | حي |
| SidePanel، StepList، AgendaList، MonthGrid، WeekStrip، TimePicker، DurationPicker، DateQuickChips، DateLine، PeriodSwitcher، AmountKeypad، OrderCard، PaymentProgress، NeedsYou | تستعملها الشاشات | حية |
| SlotPicker | داخل DurationPicker وTextField وTile وTimePicker | — |

### رحلة الطلب بلمس حقيقي (360×740، chromium، خط 100%) — `tools/ds-gates/probe-c3-order-journey.py`

الرحلة: طلب بوقت (4:00 م) ومدة (45 دقيقة) وسعر 30 مدفوعاً كاملاً ← تعديل السعر إلى 35 (بقى 5) ← تسليم بدين (الاسم مطلوب) ← تحصيل 5 بـ«تم الحفظ» و«تراجع» ← تراجع التحصيل ← مرتجع 5 بردّ الآن. النتيجة 30/30، بلا overflow في أي خطوة.

| العيب | الأصل | ما عُمل |
|---|---|---|
| اختيار ساعة في `TimePicker quick` يغلق اللوح ثم يعيد فتحه فوراً (ونفسه في `DurationPicker quick`) | المكوّن: زر «أضف وقتاً»/«أضف مدة» بـ`onClick` خام؛ النقر بعد اللمس يُعاد توجيهه إليه بعد حذف الرقاقة | الزران بـ`usePress` (النقر ذو الأصل اللمسي لا يُعدّ ضغطة ثانية)؛ اختبار يعيد إنتاج العيب على الكود القديم |
| تحصيل أو دفعة مقدمة من صفحة الطلب بلا «تم الحفظ» ولا «تراجع» (كل أنواع الحفظ الأخرى لها) | الشاشة/المخفّض: `movement/save` بطلب مرتبط لا يرفع القطعة | `withSavedNotice` للحفظ المرتبط بطلب؛ الحر (بيع ومصروف) كما هو |
| تحذير React «non-boolean attribute» في خادم dev | قائم على main قبل أي لمسة؛ معاملاته فارغة في Playwright | بند DIAGNOSIS مفتوح للتحديد |

---

## الوكيل الثاني — «مشروعي الآن» (TodayScreen وStartHome وfirstProject) والمالية (FinanceScreen وFundsScreen وMovementsScreen وBalancesScreen وPaymentSchedulesScreen وMoneyReviewScreen وWeekBalanceCard) ونماذج المال (ExpenseForm وCollectPayForm وOwnerMoneyForm وPriorDebtForm وTransferForm وShortfallChoice وReconSheet وEditMovementSheets)

**القياس على main ‏be02b3fc2:** 3 أزرار خامّة `<button>` في شاشاتي (StartHome ‏81، وfirstProject ‏415، وEditMovementSheets ‏217)، و8 قواعد في sim.css تلمس صنف مكتبة من شاشاتي (من 46 قاعدة في الملف كله) — عُملت واحدة (محدد مسافة التركيب) والباقي خيارات في مكونات مشتركة (البند DIAGNOSIS 272)؛ وDebtSummary لا تستعمله أي شاشة. شاشاتي تُركَّب من مكوّات المكتبة أساساً: لا `<button>` ولا `<input>` إلا المواضع الثلاثة أدناه، و`StartHome` وحدها فيه `h1/h2`.

### الجرد

#### TodayScreen («مشروعي الآن»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| بطاقة المشروع الفارغ | ‏321 `StageEmptyCard` | `EmptyState` + `StartArt` + `Button` (firstProject ‏118) | مكتبة كما هي | — |
| لافتة «أول…» | ‏359 `FirstBanner` | `InlineBanner` (firstProject ‏272) | مكتبة كما هي | — |
| بطاقة الحالة (غياب / تذكير المراجعة) | ‏381، 395 `Surface focus` + `sim-situation-line` + `Button` | مكتبة كما هي؛ السطر نص الشاشة | تركيب خاص بشاشة | يبقى؛ والرصيد غير المعروف في التذكير صار جملة §7.3 بلا رقم (البند 1) |
| بطل «مبيعات اليوم» | ‏419 `HeroSurface` + `sim-hero-delta` | مكتبة كما هي؛ `sim-hero-delta` داخل فتحة الشاشة | تركيب خاص بشاشة | يبقى |
| الدرج السريع | ‏474 `QuickActionsDrawer` (parts.tsx — الأول) | مكتبة كما هي | مكتبة كما هي | — |
| «يحتاجك» | ‏488 `NeedsYou` | مكوّني | مكتبة كما هي | — |
| بلاطتا «رصيدك» و«لك» | ‏510، 522 `Tile` + `Money size="inherit"` + `StatusBadge` | مكتبة كما هي | مكتبة كما هي | — |
| «كم أنجزت» | ‏604 `FinishSection` → `Section` + `ObjectRow` | مكتبة كما هي | مكتبة كما هي | — |
| صفوف الطلبات والتوصيل | ‏124 `ObjectRow`/`OrderRow`/`DeliveryRow` | مكتبة كما هي | مكتبة كما هي | — |

#### StartHome (الشاشة الأولى للمشروع الفارغ)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| العنوان والاسم | ‏74 `sim-start-body` + `h1/h2` | نص الشاشة | تركيب خاص بشاشة | يبقى |
| بلاطات J07 (أربع بلاطات برسم) | ‏81 `<button class="sim-start-j07-tile">` ×4؛ أنماطها في StartFlow.css ‏373–413 (الأول) | رسم له مكوّن: `StartCard variant="tile"` — وصل main في 58a195e36 (الأول) بعد جرد هذا القسم | رسم له مكوّن — الخطوة التالية | الاستبدال يحتاج قياساً قبل/بعد على 360 (البلاطة الخامة من نموذج J07 وStartCard من النموذج نفسه: 172/16/12) وتحديث firstProject.test.tsx ‏88 (يقرأ `.sim-start-j07-tile-title`) وتنسيقاً مع الأول على StartFlow.css؛ لم يُنفَّذ في هذه الجولة كي لا يتغير الشكل بلا قياس |
| الشريط | `TabBar` + `TabBarTab` + `MenuIcon`/`NotificationsIcon` | مكتبة كما هي | مكتبة كما هي | — |

#### firstProject (قطع «المشروع الجديد»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| بطاقة «كم معك الآن؟» | ‏373 `sim-first-money` + `AmountField` ×2 + `Button secondary focus` | مكتبة؛ وحقل المبلغ فوق سطح الإرساء | تغيير خارجي (الحقل): `.sim-first-money .mds-amount-field-label { color: on-anchor }` و`.mds-amount-field { min-inline-size: 0 }` (sim.css ‏4324، 4338) | طلب خيار للحقل (label فوق الإرساء + ملء العرض) — البند DIAGNOSIS أدناه؛ القاعدتان باقيتان حتى ذلك |
| «لاحقاً» | ‏415 `<button class="sim-first-later">` | له مكوّن ناقصه خيار: `Button variant="text"` بلون brand لا on-anchor، وله خلفية ضغط | رسم له مكوّن (خيار ناقص) | طلب خيار `tone="anchor"` للنصي — البند DIAGNOSIS أدناه؛ الزر الخام باقٍ حتى ذلك |
| «أكمل متى شئت» / الأزرار السريعة الأولى | ‏315 `ObjectRow`، ‏335 `QuickActions` | مكتبة كما هي | مكتبة كما هي | — |

#### FinanceScreen («المالية»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| البطل «رصيدك» و«فلوسك» | ‏388 `HeroSurface`، ‏267 `MoneyQuad` | مكتبة كما هي | مكتبة كما هي | — |
| لوح الوسط (شرح الرصيد) | ‏208 `sim-money-explain-row` ×3–4 | رسم متكرر بلا مكوّن: صف «علامة عملية + تسمية + مبلغ» وسطر مجموع | مرشح | «مرشحون لمكوّن» (1) |
| «رصيدك في» (المشروع الجديد) | ‏346 `Section` + `ObjectRow` + `Money` | مكتبة كما هي | مكتبة كما هي | — |
| بطاقة الأسبوع | ‏479 `WeekBars` (parts.tsx — الأول) و`WeekBalanceCard` → `ChartBalance` | مكتبة كما هي | مكتبة كما هي | — |
| الأزرار السريعة / الرقائق الأولى | ‏453 `QuickActionsDrawer`/`FirstQuickChips` | مكتبة (`QuickActions`) | مكتبة كما هي | — |
| «يحتاجك» و«مين عليه لك» و«لمين عليك» | ‏514 `NeedsYou`، ‏540 `BalanceRow` | مكوّني | مكتبة كما هي | — |
| آخر الحركات | ‏586 `TransferRow`/`MovementRow` | مكوّني | مكتبة كما هي | — |
| شبكة البلاطات بصندوق واحد | sim.css ‏3082 `#finance-funds .mds-tile-grid > .sim-money-tile-span-row` | تغيير خارجي لشبكة `Tile` (الصنف لا يركب إلا بصندوق واحد — غير حي في بذرة صندوقين) | تغيير خارجي | طلب خيار `spanRow` لصاحب `Tile` — البند DIAGNOSIS أدناه |

#### FundsScreen («الصناديق» — خلف `MONEY_NEXT_READY=false`)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| «معك الآن» والرقم | ‏73 `sim-funds-total` + `Money size="lg"` | مكتبة؛ التسمية والرقم تركيب الشاشة (F01) | تركيب خاص بشاشة | يبقى؛ والرصيد غير المعروف «غير معروف» (البند 1) |
| بلاطتا الصندوقين | ‏83، 111 `Tile` + `Money` | مكتبة كما هي | مكتبة كما هي | — |
| «أضف الحساب»/«افصل الحساب» | ‏100، 121 `Tile empty` | مكتبة كما هي | مكتبة كما هي | — |
| الأفعال | ‏147 `Surface density="list"` + `ObjectRow` ×7 | مكتبة كما هي | مكتبة كما هي | — |
| رسم الدمج والفصل | ‏246، 311 `sim-funds-merge`/`sim-funds-split` + `sim-funds-box` | رسم متكرر بلا مكوّن (صندوقان بسهم بينهما — مرّتان) | مرشح | «مرشحون لمكوّن» (2)؛ خلف المفتاح |
| «كم في الحساب الآن؟»/«أضف الحساب» | ‏299، 368 `Sheet size="full"` + `AmountField` + `Checkbox` + `Button` | مكتبة كما هي؛ عنوان الورقة الكاملة يلتفّ بقاعدة خارجية | تغيير خارجي (Sheet — مشترك) | البند DIAGNOSIS أدناه (للرابع) |

#### MovementsScreen («الحركات»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| رأس اليوم (التاريخ + دخل/خرج) | ‏141 `sim-mov-head` | رسم بلا مكوّن (مرة واحدة في الشاشة؛ `Money unit="none"` داخلها من المكتبة) | تركيب خاص بشاشة | يبقى |
| الصفوف | ‏179 `TransferRow`، ‏188 `MovementRow` | مكوّني | مكتبة كما هي | — |
| الفلاتر | `FilterChips` (الرابع) | مكتبة كما هي | مكتبة كما هي | — |
| شريط الفعل / الفراغ / التوست | `SimActionBar`→`ActionBar`، `IsolatedText`، `Toast` | مكتبة كما هي | مكتبة كما هي | — |

#### BalancesScreen («مبالغ عند السائقين»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| رأس المجموع | ‏174 `Surface.mds-balance-head` + `Money` | `Money size="lg"` ثم قاعدة خارجية تجعله عنوان الشاشة (sim.css ‏2399: خط title-screen) | تغيير خارجي (Money — الرابع) | جرُّب `size="inherit"` وخط على عنصر الشاشة: القياس على 360 أعطى الأرقام مزاحة 1.7px (bdi ‏93×36 مقابل 91.3×36) فأُعيد كما كان — طلب خيار حجم «عنوان شاشة» في Money — البند DIAGNOSIS 272 |
| الصفوف | `BalanceRow`/`ObjectRow` + `Metric` + `EntityMark` | مكتبة كما هي | مكتبة كما هي | — |
| الرأس والفراغ والأوراق | `ContextBar`، `EmptyState`، `Sheet`، `KeyValueList`، `Well` | مكتبة كما هي | مكتبة كما هي | — |
| تسمية أصناف الشاشة ببادئة `mds-` | `mds-balance-head/facts` (أصناف المحاكي لا المكتبة) | تسمية لا شكل | — | تُترك (اختبار money-colors يقرأ الاسم)؛ ملاحظة للتسمية في الجولة التالية |

#### PaymentSchedulesScreen («مواعيد الدفع»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| لوحة «عليك حتى / رصيدك / يبقى بعدها» | ‏154 `Surface` + `KeyValueList` | مكتبة كما هي | مكتبة كما هي | — |
| مجموعات الأيام | ‏208 `Surface density="list"` + `ObjectRow` + `Button` | مكتبة كما هي | مكتبة كما هي | — |
| شريط «أضف موعداً» | ‏287 `ActionBar` | مكتبة كما هي | مكتبة كما هي | — |
| نموذج الموعد | ‏404 `Sheet size="full"` + `SegmentedControl` + `AmountField` + `TextField` + `DateQuickChips` | مكتبة كما هي؛ عنوان الورقة الكاملة بقاعدة خارجية (مشترك) | تغيير خارجي (Sheet) | للرابع — البند DIAGNOSIS |
| ورقة الدفعة والأوراق المترتبة | ‏505–686 `Sheet variant="choice"` + `ObjectRow` + `Button` | مكتبة كما هي | مكتبة كما هي | — |

#### MoneyReviewScreen («راجع فلوسك»)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| المقدمة (آخر مراجعة / الغياب) | ‏573 `sim-review-intro` | نص الشاشة | تركيب خاص بشاشة | يبقى |
| رؤوس الخطوات ×4 | ‏74 `StepHead` → `ObjectRow` + `StatusBadge`/`Button` | مكتبة كما هي (غلاف محلي) | مكتبة كما هي | — |
| بطاقات المراجعة | `ReviewCard` | مكتبة (الرابع) | مكتبة كما هي | — |
| ورقة اختيار الصندوق | ‏127 `Sheet` + `ObjectRow` + `FundPicker` | مكتبة كما هي | مكتبة كما هي | — |
| الفراغ / النتيجة / التذييل | `sim-review-result`، `sim-review-footer` | نص الشاشة | تركيب خاص بشاشة | يبقى |

#### WeekBalanceCard

| الجزء | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|
| بطاقة «هذا الأسبوع» | `ChartBalance` + `pluralAr` (المكتبة) | مكتبة كما هي | — |

#### نماذج المال (ExpenseForm، CollectPayForm، OwnerMoneyForm، PriorDebtForm، TransferForm، ShortfallChoice)

| الجزء | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|
| الجسم والعنوان والحفظ | `Sheet size="full"` + `FormBody`/`SaveButton` (محرّك المكتبة) | مكتبة كما هي؛ عنوان الورقة الكاملة بقاعدة خارجية | تغيير خارجي (Sheet — للرابع) |
| الحقول | `AmountField`، `NameField`، `TextField`، `TextArea`، `DateLine`، `Checkbox`، `Radio`، `ChoiceGrid`، `SegmentedControl`، `FundPicker` | مكتبة كما هي | — |
| مساعدة الخطأ | `InlineBanner` + `sim-form-help--error` | مكتبة + سطر نص الشاشة | تركيب خاص بشاشة |
| خيار المصدر / الصندوق | `PaySourceChoice`، `FundChoice`، `ShortfallChoice` → `Radio`/`Button` | مكتبة كما هي | — |
| رصيد الصندوق تحت الخيار | `FundPicker balance` | مكتبة كما هي | صار من المصدر الواحد (البند 1) |
| الصف المعاين في PriorDebtForm | `Surface` + `MovementRow` | مكوّني | مكتبة كما هي |

#### ReconSheet (المطابقة P-50–P-53)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| P-50: صفوف الصناديق | ‏343 `Surface` + `KeyValueList` + `Radio`/`AmountField` | مكتبة كما هي | مكتبة كما هي | — |
| P-52: رأس الفرق | ‏257 `Surface sim-recon-diff-head` | مكتبة + نص الشاشة | تركيب خاص بشاشة | يبقى |
| P-52: مسافة السطحين | sim.css ‏2934 `.sim-recon-questions > .mds-surface + .mds-surface` | مسافة تركيب بين سطحين (ليست شكلاً) — لكن المحدد كان يلمس صنف المكتبة | تركيب خاص بشاشة | **عُمل:** القاعدة نفسها بالقيمة نفسها على صنف الشاشة `sim-recon-list` (السطح الثاني)؛ `.mds-surface` خرج من المحدد؛ العنصر والقيمة كما كانا |

#### EditMovementSheets (تعديل الحركة وإلغاؤها وسجلّها)

| الجزء | الموضع | من أين يأتي | الحالة | ما عُمل |
|---|---|---|---|---|
| مفتاح «من أين؟» | ‏215 `<div role="radiogroup" class="sim-edit-seg">` + `<button>` ×2 | له مكوّن: `SegmentedControl` — لكن شكله حبة (radius-full) والنموذج V02 (.sg) مستطيل مدوّر 9/12 | رسم له مكوّن (خيار ناقص) | طلب خيار شكل للرابع/الأول — البند DIAGNOSIS؛ يبقى حتى ذلك (لا يتغير الشكل) |
| «بعد الحفظ»/«بعد الإلغاء» | ‏241، 345 `BeforeAfter` | مكتبة؛ وصفوفه تُلبَس بطاقة بيضاء من الخارج (sim.css ‏3253–3262) | تغيير خارجي (BeforeAfter — الرابع) | طلب خيار `variant="card"` — البند DIAGNOSIS |
| شريط الفعل الأبيض | ‏266 `sim-edit-act` + `Button`؛ `.sim-edit-act .mds-button--danger` (sim.css ‏3284) | تغيير خارجي (Button — الرابع): خطر محدَّد لا ممتلئ | تغيير خارجي | طلب خيار — البند DIAGNOSIS |
| سكة «كيف كانت» | ‏399 `<ol class="sim-edit-timeline">` | رسم متكرر بلا مكوّن (سكة نقاط 12 وخط شعري — نموذج V08 .tl)؛ `StepList` أرقام 32 لا نقاط | مرشح | «مرشحون لمكوّن» (3) |
| أسطر التفاصيل | ‏403 `sim-edit-ln` | صف «تسمية/قيمة» — `KeyValueList` (الرابع) له شكل آخر (Well) | تركيب خاص بشاشة | يبقى؛ ملاحظة في المرشحين (4) |
| الحقول والأوراق | `AmountField`، `TextField`، `Sheet`، `ConfirmSheet`، `MovementRow`، `Surface` | مكتبة كما هي | مكتبة كما هي | — |

### عدّ القواعد التي تغيّر مكوّناً من خارجه في شاشاتي — 8

| القاعدة (sim.css) | المكوّن | ما عُمل |
|---|---|---|
| ‏2399 `.mds-balance-head .mds-balance-total .mds-money` | Money (الرابع) | بند DIAGNOSIS 272 (جرّب inherit: إزاحة 1.7px فلا) |
| ‏2934 `.sim-recon-questions > .mds-surface + .mds-surface` | Surface | **حُذفت** — مسافة التركيب على صنف الشاشة `sim-recon-list` بالقيمة نفسها |
| ‏2460 `.mds-sheet--size-full .mds-sheet-title-full` | Sheet (مشترك) | بند DIAGNOSIS للرابع |
| ‏3082 `#finance-funds .mds-tile-grid > .sim-money-tile-span-row` | Tile | بند DIAGNOSIS لصاحب Tile |
| ‏3253/3257 `.sim-edit-after .mds-before-after-*` | BeforeAfter (الرابع) | بند DIAGNOSIS للرابع |
| ‏3284 `.sim-edit-act .mds-button--danger` | Button (الرابع) | بند DIAGNOSIS للرابع |
| ‏4324/4338 `.sim-first-money .mds-amount-field(-label)` | AmountField (مشترك) | بند DIAGNOSIS للرابع |

### مرشحون لمكوّن (لا تُنشأ — قرار المالك وClaude Design)

1. **صف عملية حسابية** (`sim-money-explain-row`: علامة +/−/= معزولة عن القارئ + تسمية + مبلغ، وسطر مجموع) — المالية (لوح الوسط §4 Q12–Q15)، ‏3–4 مرات.
2. **رسم صندوقين وسهم** (`sim-funds-merge`/`sim-funds-split`/`sim-funds-box`: صندوقان بسهم بينهما ورسم نزول) — الصناديق، خلف `MONEY_NEXT_READY`، مرّتان.
3. **سكة نقاط** (`sim-edit-timeline`: نقطة 12 لكل نسخة، «الآن» بلون الإرساء، وخط شعري واصل) — سجلّ الحركة V08؛ نموذج micro-r3-2/4-edit-movement ‏.tl.
4. **سطر تفاصيل** (`sim-edit-ln`: تسمية صغيرة/قيمة بولد بين الطرفين، 44) — سجلّ الحركة وتفاصيله؛ `KeyValueList` داخل `Well` ليس هذا الشكل.

### مكوّنات لا تُستعمل — السبب

| المكوّن | الحالة | الدليل |
|---|---|---|
| BalanceRow | تستعمله المالية وحدها (قسما الديون) | FinanceScreen ‏540، 559 — حي |
| AmountKeypad | تستعمله Sheets.tsx (الثالث) مباشرة؛ شاشاتي تستعمله داخل `AmountField` فقط | Sheets.tsx — حي |
| DebtCard، FundCard، MovementTypeControl | تستعملها Sheets.tsx (الثالث) لا شاشاتي | Sheets.tsx — حية |
| PaymentProgress | تستعمله صفحة الطلب (الثالث) والمختبر | OrderPage.tsx — حي |
| DebtSummary | **لا تستعمله أي شاشة** — المختبر وحده (finance.tsx ‏227)؛ البطاقة المجمعة في صفحة الدين ترسمها Sheets.tsx بغيره | مرشح حذف أو ربط — سؤال للمالك |
| FundPicker | تستعمله نماذج المال و«راجع فلوسك» وأوراق الثالث | TransferForm، MoneyReviewScreen، Sheets.tsx — حي |
| MoneyQuad، MovementRow، TransferRow، NeedsYou | تستعملها شاشاتي | حية |

### رقم واحد لكل معنى (البند 4) — أرقام Zman Greens بالفلس من البذرة (initialState، 27/11/2026)

| المعنى | الدالة الواحدة | الشاشات | الرقم في Zman Greens |
|---|---|---|---|
| رصيد صندوق / مجموع الصناديق | `fundBalance`/`totalBalance` (data) عبر `fundFilsOrUnknown`/`totalFilsOrUnknown` (firstProject) — والمؤشرات `holdings().boxes` بالدالة الأولية نفسها `movementEffectOnFund` | «مشروعي الآن» (رصيدك)، المالية (فلوسك والرصيد)، الصناديق، مواعيد الدفع (رصيدك/يبقى بعدها)، ورقة المطابقة، اختيار الصندوق | كاش 892.750 + حساب 1.379.000 = 2.271.750 |
| ما لك (المستحقات المفتوحة) | `debtsSummary().forYou` (data) — كان «مشروعي الآن» يجمعه باليد فصار منها (هذه الرفعة)؛ والمؤشرات `holdings().receivables` بالمعادلة نفسها | «مشروعي الآن» (لك)، المالية (لك و«مين عليه لك») | 257.500 |
| ما عليك (الديون المفتوحة) | `debtsSummary().againstYou` (data) | المالية (عليك و«لمين عليك» وبطل «رصيدك») | 1.472.000 |
| بطل «رصيدك» في المالية | `cash + account + forYou − againstYou` (FinanceScreen ‏195) | المالية | 1.057.250 |
| مبيعات اليوم | `daySalesOf` (indicators/figures) | «مشروعي الآن» (بطاقة مبيعات اليوم)، «اسأل» (عند الخامس) | 12.500 |
| مصروف اليوم / ربح اليوم | `periodFigures(اليوم).expenses/.netProfit` | لوحة المؤشرات (الثالث) | 21.500 / ‎−9.000 |
| مبيعات الشهر / مصروفه / ربحه | `periodFigures(الشهر)` | لوحة المؤشرات (الثالث)؛ والبطاقة الأسبوعية «دخل/خرج» معنى آخر (أدناه) | 714.750 / 460.000 / 254.750 |
| دخل الأسبوع وخرجه | مجموع يدوي في WeekBalanceCard (كل داخل/خارج محفوظ بلا تحويلات) | المالية (بطاقة «هذا الأسبوع») | معنى مختلف عن «مبيعات/مصروف»: يشمل الإيداعات الشخصية والسلف والسحب — ليست بالمؤشرات؛ ملاحظة للمالك |

**اختلاف بالدليل (بند DIAGNOSIS 273):** «ما عليك» في لوحة المؤشرات (`holdings().whatYouOwe`) = الديون 1.472.000 **+ الدفعات المقدمة 275.750** = 1.747.750، فصافي القيمة فيها 781.500؛ وبطل «رصيدك» في المالية يطرح الديون وحده (1.472.000) فيظهر 1.057.250 — فرق 275.750 في يوم فيه دفعات مقدمة. أحدهما يخالف §8 أو مانج؛ القرار للمالك/الثالث ولم يُغيَّر رقم.
## قسم الوكيل الرابع — السائق والمراجع والتوصيل عند المالك، وكل المشترك، والرسوم البيانية، و`tokens.json` والمختبر والبوابات

> في قسم الرابع: **A** مكتبة كما هي · **B** تغيير خارجي (المكوّن ينقصه خيار) · **C** رسم له مكوّن (استعماله) · **D** رسم متكرر بلا مكوّن (مرشح) · **E** تركيب خاص بشاشة.

### 1. البند 1 — تغيير من مكان واحد (قلب الرموز محلياً ثم ردّها)

**الطريقة:** قُلبت خمس مجموعات في `docs/design-system/tokens.json` مؤقتاً (brand-anchor/pressed ← بنفسجي، brand-text ← أخضر، brand-signal ← أزرق، font.text ← DejaVu Sans Mono، radius lg/xl/signature-outer/money-tile/notification-card ← 2px)، وبُني المختبر والمحاكي بالمفاتيح كلها مفتوحة، ومشى المسبار الدائم `tools/ds-gates/probe-token-flip.py` كل شاشات الأدوار الخمسة وشاشات `?start=` و`?panel=` و`?dash=` و`?extra=`، وقرأ لكل عنصر ظاهر قيمه المحسوبة. ثم أُعيدت القيم: `sha256` لـ`tokens.json` قبل القلب وبعده واحد (`f7f18c3b…`).

| ما بقي على القديم | قبل | بعد | الحكم |
|---|---|---|---|
| **الألوان** (anchor/الفعل/البرتقالي): عناصر ما زالت على القيم القديمة | 0 في المختبر و0 في 88 شاشة محاكاة | 0 | كل لون يجري من الرمز. القيم الخام الوحيدة في `ds/sim/src` خارج ملفات هذه الجولة: `screens/panel/PanelScreens.css:451` ‏`#0E3E46` و`:516` و`:576` ‏`#0B6A75` و`:557` ‏`#0E7550` (الثالث) — لم تظهر في الشاشات الممسوحة فتُسجَّل له بالموضع |
| **خط الأساس**: عناصر صريحة على «IBM Plex Sans Arabic» بعد قلب `font.text` | 655 في المختبر و219 في المحاكاة | **0** | **عيب في ds/src أُصلح من أصله:** `fonts/fonts.css` كان يعيد كتابة `--mds-font-text` و`--mds-font-display` بنص حرفي (`'IBM Plex Sans Arabic', 'MDS Fallback Text', sans-serif`) فوق قيمة الرمز، فأي تغيير لـ`font.*` لا يصل الصفحة. الآن `generate-tokens.mjs` يخرج أجزاء كل مكدّس (`--mds-font-text-family-1` و`-generic`) و`generate-fonts.mjs` و`fonts.css` يركّبان المكدّس منها مع إدخال الخط الاحتياطي بعد خط الويب نفسه (الترتيب والقيم كما كانت) |
| **استدارة البطاقات** (16/20/24/28px) | 24: إطوار المختبر `lab-*-stage` فقط (أداة لا تصميم) · 20: `span.mds-page-search-cap--right/left` (PageSearch.css:109-124 — قيمة خام معفاة بقرار المالك 91 «أطراف مربع البحث (20 و21) ليست رموزاً» في `raw_values_allowlist`) · 16: `button.kit-sf.kit-rw` و`div.kit-sf` في `screens/market/MarketDetailKit.css` (الخامس) | كما هي | بطاقات المكتبة كلها تتبع الرمز؛ الباقي معفى موثق أو عند صاحبه |
| **خط الأساس حجم 16px** | 430 عنصرًا | — | لم يُقلب الحجم (الثابت 1)؛ القيمة من `type.body` وغيره، فليست عيبًا |

**قائمة المستثنين (رسوم الصور والشعار):** `ds/src/components/QuickActions/art/*.svg` (21 ملفاً)، `ds/src/icons/assets/ask-symbol.svg`، `ds/sim/src/symbol.ts:14-17` (رمز مايكرو بألوانه)، `assets/brand/micro-logo/**`، رسوم `StartArt` و`MicroLogoFirst`، وكل رموز `color.art-*` في `tokens.json`، وخيار `art` في `EmptyState`. ومعها أدوات لا تصميم: أطراف `lab-*-stage` في المختبر.

**ما لم تصلْه الجولة:** `owner/driverFile` و`owner/bookingForm` و`owner/balances` (رحلة الأداة لم تصلها في البناءين تحت حمل الجهاز) — شاشات من مكوّنات المكتبة، وتُقاس في جولة مستقلة.

### 2. البند 2 — بوابة دائمة: `tools/ds-gates/ds-sim-raw.py`

تعدّ في `ds/sim/src` (الاختبارات وأدوات المحاكير مستثناة **بالاسم**: `shell/RoleScreen.tsx` و`SimPanel.tsx` و`SimBar.tsx` و`TasksSheet.tsx` و`VersionBadge.tsx` و`tasks/tasks.ts` و`motion/lab/**`، ومنتقيات `.sim-panel` و`.sim-bar` و`.sim-motion-lab`): الأزرار الخام `<button>`، وقواعد CSS التي تصيب صنف مكتبة معرَّفاً في `ds/src` (تغيير المكوّن من خارجه)، وقيم اللون الخام، و`px` الخام. **الأرقام المثبّتة لكل ملف في `config.json` ← `sim_raw_pins`: 221 ملفاً؛ المجاميع: أزرار خام 66، تجاوزات من خارج المكوّن 93، قيم لون 23، px خام 437.** الرقم ينزل ولا يزيد: فوق المثبّت فشل، وتحته فشل حتى يُنزل المثبّت، وملف بلا سطر فشل، وسطر لملف محذوف فشل. مثبتة بشواهد خمسة (`--prove`: bad وclean وstale وunpinned وdeadpin) ومسجّلة في `run-ds-gates.py` و`check-all.py`.

### 3. البند 3 — الأحمر الباقي في المكتبة

| البند | ما عُمل | الدليل |
|---|---|---|
| **13.21** PeriodSwitcher | عنوان بطاقة الأسبوع («8 إلى 14/11») كان نصًا خامًا؛ صار عبر `IsolatedText` (`PeriodSwitcher.tsx:151`) | أداة 13 على المختبر محركين: صفر 13.21 في PeriodSwitcher |
| **13.21** NotificationRow | الوقت والسياق والموعد والنتيجة نصوص خام؛ صارت عبر `IsolatedText` (`NotificationRow.tsx:63-80`) | كما أعلاه |
| **13.21** الباقي | `span.mds-ask-draft-row-value` «23/12/2026» ×10 (محركان) — `AskDraftCard` ملف الخامس | مسجَّل له |
| **13.9** الفواصل المرسومة | (1) `IsolatedText` يلصق « · » بجيرتيه بفراغين غير قابلين للكسر (U+00A0) — مساعد واحد يخدم كل مكوّن؛ صُحّحت ستة اختبارات حرفية وفق قاعدة U+00A0. (2) `FundCard` (caption نصي) و`ReviewCard` (label في مساريه الثلاثة) صارت عبر المساعد. (3) `OrderRow`: الفاصلة بعد جزء نصي يسبقها رابط كلمات U+2060، وبعد جزء Money (سطر ذرّي inline-flex — قيس على المحركين أن U+00A0 لا يمنع الكسر بعده) المال وفاصلتها وحدة واحدة `mds-order-row-caption-unit` والفراغ بعدها خارجها؛ مفتاح قاموس جديد `order.captionComma`. (4) عيّنتا `FundCard` في `ds/lab/src/domains/finance.tsx` (عقد ReactNode لا يستطيع المكوّن لمسها): المبلغ والفاصل في `span` بلا التفاف | أداة 13 على المختبر: 13.9 صفر في كل شاشات compose على المحركين (كان 13 فشلاً)؛ m24 خضراء |
| **13.41** وشهاداته | الفحص يستنسخ الحالة المضادة بحذف صنف الحالة وحده؛ Toggle يحمل حالته في `input:checked` فقيس الحالة بنفسها (0 قناة) وأسقط الشهادتين النظيفتين. الآن يُلغي اختيار كل إدخال في النسخة، وشهادتا `clean` و`money-tiles-clean` صارتا بتشريح Toggle الحقيقي | `--prove`: 7 ok، 0 failed — PROVEN |
| **13.38** ×4 | `.mds-filter-bar-quick` على 360 بمجموعة L06 — البند 261 | قرار المالك |

**بنود DIAGNOSIS-PHONE.md (تحقق على main اليوم):** 203 مغلق سابقًا ومؤكد (ds-copy أخضر) · 204: جزء البطل وأيام MonthGrid أُصلحا في 30/12، وبقي قياس الشرائح على بناء ساكن (تُقاس في بطارية هذه الجولة) · 236: ds-dup أخضر (كتلة caption زالت) · 238: ds-raw-values أخضر (0px معفى موثق) · 239: `delivery/parts.tsx:1105-1112` يمرّر «امسح الكل» في `headerActions` بالفعل (الحل المؤقت زال) · 240: ds-copy أخضر (النصوص الثلاثة في القاموس) · 156 (تحديث 77): رحلة touch_audit للمالك في قسم التوصيل — رحلة هذه الجولة بلمس حقيقي قطعت الحجز والقبول والتسليم والفلوس (أدناه) · 159: `drafts.ts:102-104` و`Sheets.tsx:750` عبر `filsToMoneyString` · 160: الخياران `contentHeight` و`corner` في Tile ولا مستعمل لهما اليوم في شاشات المحاكاة (فinance صارت MoneyQuad) · 162: «نقداً ·» في بطاقة الإعلان — IsolatedText يلصق الفاصل الآن.

### 4. البند 4 — جرد السائق والمراجع والتوصيل عند المالك

الجرد قرائي كامل (كل موضع بملف وسطر)؛ وفيما يلي ما عُمل وما بقي مرتبًا بالحالة. القاعدة: لا يتغير الشكل المعتمد، وكل خيار جديد في المكوّن اختياري.

| الشاشة | الجزء | الحالة | الموضع | ما عُمل / ما بقي |
|---|---|---|---|---|
| DriverApplyScreens | حالة التقديم (شارة + سبب) | C | `DriverApplyScreens.tsx:174-187` | بقي: `DriverApprovalStatus` يرسم الشارة والجملة والسبب، والشاشة تزيد `PageHeader` «لم يُقبل طلبك» — الاستبدال يغيّر الشكل فيحتاج قرار شكل (انظر المرشحين) |
| DriverScreens | وصلة نصية في البطل («أوقف الاستقبال») | B | `DriverScreens.tsx:651` زر خام `sim-hero-link` داخل HeroSurface | بقي: HeroSurface بلا خيار وصلة نصية في `actions` (الأفعال أيقونات) — مطلوب خيار في المكتبة |
| DriverScreens/Reviewer/DriverFile/Admin | رأس الكيان (علامة + اسم + تعليق + تقييم) | D | 6 مواضع: `DriverScreens.tsx:678-697`، `DriverFileScreen.tsx:210-234`، `AdminScreens.tsx:331-337` و`438-444` و`633-658` و`1318-1329` | مرشح لمكوّن |
| parts.tsx و5 شاشات | سطر النتيجة (عدد + فرز/خلايا/مسح/مفضلة) | D | `delivery/parts.tsx:756-774` و`1049-1055`، `DriverScreens.tsx:483-518`، `ReviewerScreens.tsx:203-238`، `AdminTasks.tsx:134-161`، `AdminScreens.tsx:208-238` و`896-926` | مرشح لمكوّن؛ زرّاه الخامان `parts.tsx:764` و`:1051` مثبّتان في البوابة (66) |
| DriverManageScreens | اختيار المركبة | C | `DriverManageScreens.tsx:301` زر خام `aria-pressed` | بقي: `Radio`/`ChoiceGrid` — يحتاج مطابقة شكل قبل وبعد |
| 13 موضعًا | أجسام الأوراق `sim-sheet__body` وأكواد الأزرار `sim-sheet__actions` | B | `DriverSheets.tsx` و`OwnerDecisionSheets.tsx` و`AdminScreens.tsx` و`parts.tsx` | بقي: Sheet بلا كثافة قائمة ولا مقعد أزرار سفلية — خياران مطلوبان في المكتبة |
| 10 مواضع | تأكيدات «نعم/لا» غير هدمية مبنية يدويًا | C | `DriverSheets.tsx:293-311` و`510-527` و`538-564`، `OwnerDecisionSheets.tsx:100-121` و`132-152` و`163-188` و`338-355` و`417-435` | بقي: `ConfirmSheet destructive={false}` موجود؛ التعليق القائل إنه هدمي فقط متقادم |
| DeliveryScreen | لافتة الاختيار | B/C | `sim.css:2534-2537` على `.mds-inline-banner` | بقي: `InlineBanner` بلا `actions`/`trailing` تفي بالشكل |
| ReviewerScreens | أيقونة الشخص في صف الدليل | B | `sim.css:2182-2185` على `ProfileIcon` | بقي: خانة بداية ObjectRow بلا حجم أيقونة |
| DriverManageScreens/decisionToast | صنف خروج `mds-toast--closing` من الخارج | B | `DriverManageScreens.tsx:151-170`، `decisionToast.tsx:70` | بقي: Toast بلا خاصية خروج |
| sim.css | عنوان الورقة الكاملة يلتف | B | `sim.css:2460-2462` | بقي: Sheet `size=full` بلا خيار التفاف العنوان |
| DeliveryScreen/DriverScreens/… | الفراغ «لا يوجد» نصيًا | C | `DeliveryScreen.tsx:370-385` و`406-418`، `DriverScreens.tsx:139-146` و`321-324`، `DeliveryAdminScreen.tsx:145` و`171` | بقي: `EmptyState` موجود |

**مرشحون لمكوّن (لا يُنشأ مكوّن — القرار للمالك وClaude Design):** (1) رأس الكيان (6 مواضع أعلاه)؛ (2) سطر النتيجة مع فرزه وخلاياه (7 مواضع)؛ (3) عنوان الكائن `sim-entity-title` (`DriverBookingScreen.tsx:108`، `BookingDetailScreen.tsx:183`، `AdminScreens.tsx:810` و`1039`)؛ (4) رأس خطوات أفقي `sim-steps` (`BookingFormScreen.tsx:75-89`، `DriverApplyScreens.tsx:415-427`)؛ (5) غلاف «تترك ما كتبته؟» المتكرر (10 مواضع)؛ (6) شريط رجوع فرعي (ContextBar + رجوع + شعار) (`AdminScreens.tsx:81-97` وغيرها)؛ (7) ورقة اختيار من قائمة (Sheet + صفوف + علامة الاختيار) (3 مواضع)؛ (8) صف أفعال الكائن `sim-admin-links` (3 مواضع)؛ (9) سطر نص ثانوي واحد بثلاثة أسماء (`sim-form-section__caption` ×50 و`sim-delivery-empty__line` ×31 و`sim-apply-line` ×16)؛ (10) ورقة السبب (راديو + نص + زر) (7 مواضع)؛ (11) زوج وقت من/إلى (`BookingFormScreen.tsx:442-457`).

**مكوّنات لا تُستعمل (تسعة):** `DriverApprovalStatus` — الشاشة ترسمه بيدها (`DriverApplyScreens.tsx:174-187`) ← يُستعمل بعد قرار الشكل. `ChartCard` — `WeekBars` في `screens/parts.tsx:1304-1365` (الأول) ترسمه بيدها ← يستعمله. `ChartCompare` — `DashboardNext.tsx:886-956` (الثالث) ترسمه بيدها ← يستعمله. `ChartLine` — `DashboardNext.tsx:726-768` يرسم خط البطل بيده (سطح داكن لا يناسب ChartCard… ChartLine كما صُمّم) ← قرار المالك. `SlideToConfirm` — إتمام التسليم زر عادي (`Sheets.tsx:1406-1436`) ونص المهمة `tasks/tasks.ts:176-177` يذكره ← قرار المالك. `SlotPicker` — لا شاشة مواعيد متاحة؛ `TimePicker` شبكته الخاصة ← قرار المالك. `DebtSummary` — `MoneyQuad` يعرض الرقمين (`FinanceScreen.tsx:267` و`309-330`) ← قرار المالك. `LedgerRow` — `MovementRow` يغطيه ← قرار المالك. `LockedDetails` — لا حالة مقفلة في المحاكاة، وأخوته (`ListingCard.tsx:385-388` و`ContactBar.tsx:147-148` و`PriceTierTable.tsx:49-51`) يرسمون أقفالهم بيدهم ← قرار المالك.

### 5. البند 5 — الرحلة بلمس حقيقي على 360×740

`ds/sim/tools/probe_delivery_journey.py` (لمس بإحداثيات، `hasTouch/isMobile`، على بناء `ds/sim/dist`): حجز من المالك (O-14 ← O-05 ← O-07 ← O-10) ← تبديل الدور بلا مسح البيانات ← قبول السائق بورقة D-06 (يحدد سعره) ← موافقة المالك على السعر (ص3، ورقة قرار 34) ← «استلمت» ← «وصّلت» مع سؤال المبلغ ← «سلّمت المبلغ» من «مبالغ لديك» ← «تمام» ← «استلمت 25 د» بقرار فوري وToast «تراجع». **46/46 سليماً** (`reports/delivery-journey/journey-360x740-chromium.json`).

**عيبان وُجدا وأُصلاا من أصلهما:**
1. زر ورقة القبول كان يعرض نص الحقل خامًا «وافق بـ 3.5 د» (مخالف 79ز) — صار `moneyD` «وافق بـ 3.500 د» (`DriverSheets.tsx:156`) مع اختبار كاسر (`driver.test.tsx`).
2. رقم اللوحة في بطاقة «مؤكد» يُرسم معكوسًا «55021-13» (الواصلة محايدة في خوارزمية الاتجاه) — `IsolatedText` يعزل الآن `أرقام-أرقام` كوحدة LTR واحدة (`lib/isolate.tsx`) مع اختبار.

### 6. بنود DIAGNOSIS من الأول والثالث تخص المشترك (نُفّذت أولاً بعد الدمج)

| البند | ما عُمل | الدليل |
|---|---|---|
| 265 (بطل HeroSurface بقيمة ناقصة «—» يُقرأ «شرطة») | الرمز `aria-hidden` وشقيق `mds-visually-hidden` بجملة `money.ariaMissing` (جملة Money نفسها؛ المكوّن لا يعرف شاشة مضيفه) | `HeroSurface.test.tsx` 41/41 |
| 269 (قواعد تغيّر مكوّناً من خارجه) | `Button` `tone="filled"` على danger (الزر الخطر الممتلئ خارج ConfirmSheet — قواعد التأكيد انتقلت من ConfirmSheet.css إلى Button.css)، `Button` `mode="on-dark"` على text (حبر on-dark-action)، `AmountVisibilityToggle` `tone="on-anchor"` (حبر on-anchor-secondary؛ بطاقة HeroSurface تمرّره) | اختبارات في `Button.test.tsx` و`AmountVisibilityToggle.test.tsx` و`ConfirmSheet.test.tsx` و`dashboard-38.test.ts`؛ عيّنتان في قسم الأزرار بالمختبر. حذف القواعد الثلاث من الشاشات وتمرير الخيارات على الثالث (مواضعها في البند) |
| 270 (المختبر: TimePicker quick بلا عيّنة) | سطر `TimePicker quick` في قسم الوقت إلى جانب الحقل الكامل | `data-ds-check="time-picker-quick"` |
| الباقي من 269 | كثافة تقويم الطلبات على ObjectRow وOrderRow (صف 64 وحشوة 10 وفراغ 0) تحتاج خيار كثافة بمعجم 23.18 ورموزاً لقيمها — مسجَّل للمالك | — |

