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
| **المجموع** | **47** | **30** | بقيت 30: كلها لخيار ناقص في مكوّن مشترك (بند 266 في DIAGNOSIS-PHONE.md) أو تركيب شاشة |

### الجدول
| الشاشة | الجزء | الحالة | ما عُمل |
|---|---|---|---|
| StartFlow J05 «الأدوار» | 4 أزرار خامة برسم يدوي (‏`.sim-start-card.sim-start-role`) | الشاشة ترسم شيئاً له مكوّن | ‏`StartCard variant="choice"` من المكتبة؛ حُذفت الأزرار و~90 سطر CSS. StartCard قُرّبت إلى نموذج design-kit/2-start J05: الفجوة 14 والحشو 0/16 (كانت 12 و16)، ومربع 24 بحد ‏`color.border-field` والمختار ‏`brand-anchor` (كان ‏`brand-text` و`surface-edge`)، والسطر وزن 500 |
| StartFlow J05 | نص البطاقة | القديم يخالف التصميم المعتمد | خط النص ‏`type.title-card-font` (IBM Plex) بدل Rubik الذي فرضته قاعدة المحاكي؛ **المرجع:** design-kit/2-start/screens/J05.html — نصوص البطاقة ترث خط الجسم، وRubik للعنوان h1 وحده. كذلك حد مربع الاختيار ‏`border-field` (المرجع نفسه) |
| StartFlow كل الشاشات ذات الرسم | 6 قواعد تغيّر ‎`.mds-start-art` (عرض/flex، وثلاث media، وshrink بلا fixed، وfill للترحيب) | المكوّن ينقصه خيار | ‏`StartArt mode?: 'fixed' \| 'shrink' \| 'fill'` — نفس القيم الحرفية (46/38/34% على 800/700/660) داخل StartArt.css؛ الشاشات تمرر ‏`mode="fill"` (J01/J02/J03/J14/J15) و‏`mode="shrink"` (الباقي)؛ حُذفت القواعد الست |
| StartFlow J06 بعد دمج main | الثاني استخرج J06 إلى ‏`StartProjectName.tsx` (MICRO-R8/2): رسمها بلا ‏`mode` (.fixed) بعد حذف قواعد StartFlow.css، و«Zman Greens» سقطت عن صندوق الرسم (قرار المنسق conf98 والنموذج J06 يرسم اسماً على الصندوق) | عيبان حدثا بالدمج في شاشة من نطاق الأول | ‏`mode="shrink"` وprop ‏`emptyArtName` تمرره الرحلة وحدها (التطبيق: صندوق بلا اسم حتى يُكتب)؛ قياس J06 على 360×740 مطابق لما قبل الجولة؛ اختبار في StartFlow.test |
| StartFlow الزر المثبت | ‏`.mds-button--primary/secondary { min-block-size: 52px }` | مكررة | ‏Button md = 52 أصلاً (`size.button`)؛ حُذفت |
| StartFlow الزر المثبت | عرض 100% + box-sizing؛ أيقونة leading 22 | المكوّن ينقصه خيار (مشترك) | بند 266/1 للرابع (`Button`)؛ القاعدتان باقيتان حتى يدخل الخيار |
| StartFlow J04/J16/J09 | ‏StepList: 6 قواعد (هامش، فجوة، دائرة 32، حشوة، فجوات 22/20/0) + خط Rubik | مشترك | بند 266/2؛ باقية |
| StartFlow J13/J14/J15 + Kit «غير متوفر» | ‏InlineBanner هامش/استدارة/حشوة، وnowrap | مشترك | بند 266/3؛ باقية |
| StartFlow J12 | ‏`.mds-side-panel-body { padding: 0 }` | مشترك | بند 266/4؛ باقية |
| StartFlow J03 لوح «ليس عندي حساب Google؟» | 3 أزرار خامة بأصناف المكتبة (‏`.mds-object-row--circle` بدائرة neutral وأيقونة 20 + شرح يلتف) | الشاشة ترسم شيئاً له مكوّن، والمكوّن ينقصه خيار (مشترك) | ObjectRow لا يعرض دائرة neutral ولا شرحاً بلا قصّ من خواصه: بند 266/5؛ الأزرار باقية حتى يدخل الخياران |
| StartFlow J11 «انتهت الجلسة» | ورقة مرسومة يدوياً (‏`.sim-start-j11-sheet` بhandle) فوق خلفية معتمة | الشاشة ترسم شيئاً له مكوّن | ‏`Sheet` موجود: لم يُستعمل — الورقة هنا ثابتة بلا ستارة تُغلق (عرض ساكن) وبعنوان وبطاقة حساب وزر Google؛ نقلها يغيّر الحشوات. **مرشح:** يُقرر مع بند Sheet ‏`presentation` بلا حشوة |
| StartFlow J11 + J12 | بطاقة الحساب (‏`.sim-start-account-card`: رمز 44 + اسم + بريد) مرسومة مرتين | رسم مكرر | لا مكوّن لها في القائمة؛ **مرشح لمكوّن** (مواضعها: J11 وJ12) |
| StartFlow J08 | قائمة «جهّز هذه قبل أن تبدأ» (‏`ul.sim-start-gear` بأيقونات 24) | تركيب شاشة | يبقى؛ لا مكوّن قائم مطابق |
| StartFlow J12 | 6 صفوف لوحة الهاتف المشترك (‏`button.sim-start-j12-row`) | الشاشة ترسم شيئاً متكرراً لا مكوّن له | **مرشح لمكوّن**: «صف قائمة اللوحة» (أيقونة 24 + نص، 56)؛ مواضعها: J12 هنا وSidePanel في «القائمة» عند الثالث — قرار المالك وClaude Design |
| StartFlow كل الشاشات | الروابط النصية (‏`<a href="#">` 48 لمساً، `TextLinks`) | الشاشة ترسم شيئاً متكرراً | **مرشح لمكوّن**: «رابط نصي» (J01/J02/J10/J11/J14/J15/J16/J04/المورد: 14 موضعاً في StartFlow.tsx)؛ `Button variant="text"` ليس بديلاً (وزن 600 ولون brand-text بلا حشو) |
| StartFlow J01 وJ10 | شعار القفل (‏`.sim-start-logo` img 144×45 في نافذة 120×28) | الشاشة ترسم شيئاً له مكوّن | `MicroLogo` يحركه الخامس (lockup الحركة) — يُترك له؛ **مرشح**: lockup ثابت (J01/J10/J13) |
| GoogleSlotSim | زر Google الشكلي خام | استثناء | أداة محاكاة (GoogleSignInSlot حاوية فقط — Google يرسم زره)؛ يُستعمل في StartFlow وGuestHome وGuestDelivery |
| StartShell «تجاوز» | زر خام عائم | استثناء | أداة محاكاة (قرار المالك 27/12) |
| StartHome (J07) وStartShow.css | — | ليست لل الأول | لم تُلمس؛ قواعد J07 في StartFlow.css (‏TabBar 84 وButton--text 44) مسجّلة في 266 |
| MarketDetailKit المعرض | ‏`.kit-body .mds-gallery-overlays { padding-block-start: 12px }` و`.kit-save::before { content: none }` و‏40 سطر لرسم الحلقة البيضاء | المكوّن ينقصه خيار | ‏`Gallery tone="light" indent="frame"` — الحلقة 40 بيضاء عند 12/12 وعلامة brand-text داخل Gallery.css؛ حُذفت القاعدتان ورسم `.kit-save` |
| MarketDetailKit السعر | ‏`.kit-price .mds-money { 24/34/600 }` وكسر الكسر | المكوّن ينقصه خيار (مشترك) | ‏`Money size="inherit"` والمقاس على عنصر الشاشة؛ قاعدة الكسر ميتة (Money أصلاً)؛ وحدة «د» 0.6em بند 266/6 |
| MarketDetailKit بطاقات الشرائح | ‏`.mds-price-tier-cards { margin-top: 0 }` ميتة + سعر 17/24/500 وصندوق 24 | المكوّن ينقصه خيار | ‏`PriceTierTable size="sm"` (نموذج S12)؛ حُذفت القواعد الثلاث |
| MarketDetailKit العدّاد | ‏QuantityStepper: هامش/عرض، رقم 20/44، مجموع 20/24/500 و«تقريباً» 13/20 | مشترك | بند 266/7؛ باقية (الهامش والعرض تركيب الشاشة) |
| MarketDetailKit رسالة «غير متوفر» | ‏`.kit-banner .mds-inline-banner { flex-wrap: nowrap }` | مشترك | بند 266/3؛ باقية |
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
| SearchNext | sim.css: ‏PageSearch flex:1 (تركيب شاشة) + padding-block-start 64 للزائر + صفوف ObjectRow حشوة 8 | الأخيرة مشترك | ‏64 دخلت PageSearch (`guestBar` → ‏`--guest`)؛ ‏ObjectRow بند 266/10؛ flex:1 تركيب |
| MarketScreens/MarketScreen/SupplierListings | ‏Use المكتبة (ListingCard، FilterChips، Section، ObjectRow…) | صحيح | لم يتغير |
| market.css | ‏`.mds-supplier-header { width: 100% }` | ميتة | حُذفت (أصلاً 100%)؛ ‏ActionBar caption (بند 266/8) وTile action-text (بند 266/9)؛ ‏`.sim-actions-row > .mds-button:only-child { flex: 1 }` تركيب صف الشاشة — يبقى |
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
9. **ورقة عرض ساكنة بلا حشوة** (J11): خيار في `Sheet` مع بند 266/4.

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
