# DELIVERY-PHOTOS-R4 — صور السائقين الحقيقية في المحاكاة (الوكيل الرابع)

> جولة `DELIVERY-PHOTOS-R4`: صور حقيقية للتوصيل **في المحاكاة وحدها**، بنفس طريقة صور السوق (`MARKET-POLISH-R4` الجزء 4: توليد مشهدي ثم webp بحدود مقيدة عبر `import.meta.env.BASE_URL`). النطاق: `ds/sim/src/delivery/` وشاشات التوصيل التي تعرض صورة السائق (مالك/سائق/مراجع/زائر) و`ds/sim/public/delivery/` — **المكتبة `ds/src` و`version.ts` و`whatsNew.ts` لا تُمسّ**. المرجع: `docs/references/micro-delivery/micro-delivery-ux-spec-v3.3.md` (§2.1.6 «صورة السائق»، §2.3.4 `EntityMark: src`، §2.3.5 `PhotoUploader: single`، وكل ذكر لصورة في الشاشات O وD وA وV) وقرارات المالك في `PLAN-DELIVERY.md`. «ناجح» أدناه معناه مع دليل مسجّل، لا انطباع.

## الجزء 1 — الجرد: كل مكان صورة في التوصيل (رُفع قبل أي صورة)

### 1.1 ما تقوله المواصفة (3.3)

- **§2.1.6 (صورة السائق):** «مربع مستدير في كل مكان، لا دائرة» (23.5) — جدول الأماكن: بطاقة `DriverCard` 4:5 أعلى البطاقة (العلويتان `radius.lg` والسفليتان 0)؛ وبخط 200% بلاطة 96 `radius.inset`؛ والملف O-04 بنسبة 1:1 وأقصاه `size.profile-photo-max` (320) و`radius.lg`؛ والصفوف `EntityMark` `md` (44)؛ ورأسا A-06 وD-13 `EntityMark` `lg` (64)؛ والتقديم D-02.1 عبر `PhotoUploader` `single` ثم معاينة `DriverCard` `preview` بعرض 160. القص من المركز (`object-fit: cover`)، والحد الداخلي `border.hairline` بلون `entity-image-edge`، والتحميل هيكل `skeleton` بمساحة محجوزة، وعند الفشل/الغياب خلفية `entity-bg` وأول حرف بعد حذف «ال» (بحجم 40 في البطاقة والملف).
- **§2.3.4 (`EntityMark: src`):** الخيار `src` رابط الصورة؛ أثناء التحميل خلفية `entity-bg`؛ «إن فشل التحميل أو لم توجد صورة: الحرف، كما هو».
- **§2.3.5 (`PhotoUploader: single`):** بلاطة واحدة 4:5 بعرض 160 وزرا «صوّر الآن» و«اختر من الهاتف»، وبعد الرفع تصير البلاطة `DriverCard` `preview` بالصورة والاسم من حقل الاسم.

### 1.2 الأماكن الموصولة في المحاكاة اليوم (تعمل عبر `driverPhoto` في `ds/sim/src/delivery/parts.tsx:111` — اليوم SVG بيانات، وبعد هذه الجولة ملف webp حقيقي أو «بلا صورة»)

| # | المكان (الشاشة) | المكوّن | النسبة والمقاس | الاستدارة | ملف المحاكاة | مصدر البيانات |
|---|---|---|---|---|---|---|
| 1 | O-01 دليل السائقين (المالك): البطاقات | `DriverCard photo` | 4:5 بعرض البطاقة (158 على 360، ارتفاع 197.5) | العلويتان `radius.lg` والسفليتان 0 | `screens/owner/DeliveryScreen.tsx:366`‏ (`DriverCardOf`) | `BOOKING_DRIVERS` (المستقبلون فقط — قرار 14) |
| 2 | O-01 نفسه بخط 200% | `DriverCard photo` (تموضع البداية) | 4:5 بعرض `size.photo-tile` (96) | `radius.inset` أربع زوايا | الموضع نفسه (تصغير الخط من إعدادات الجهاز) | نفسه |
| 3 | V-01 دليل السائقين (الزائر) | `DriverCard photo` (بلا قلب مفضلين) | 4:5 | كالبطاقة | `screens/market/GuestDelivery.tsx:94`‏ (`GuestDriverCardOf`) | `BOOKING_DRIVERS` (المستقبلون فقط) |
| 4 | O-04 ملف السائق: رأس الكيان | `EntityMark size="lg" src` | 64 | `radius.entity-64` | `screens/owner/DriverFileScreen.tsx:169`‏ (`DriverFileBody`) | `BOOKING_DRIVERS` |
| 5 | O-04/V-02 «غير متاح الآن» | `img.sim-driverfile-photo` | 1:1 بعرض المحتوى وأقصاه `size.profile-photo-max` (320) | `radius.lg` | `screens/owner/DriverFileScreen.tsx:138` (و`sim.css:1856`) | `BOOKING_DRIVERS` (رأس الملف المفتوح) |
| 6 | O-09 «حجوزاتي» → «بانتظار قرارك» (صفوف القرار) | `EntityMark src` (`md`) | 44 | `radius.entity-44` | `screens/owner/DeliveryScreen.tsx:692`‏ (`NeedsRow` — استثناء موثق C5/قرار 33: بلا صورة لا علامة أصلا) | `liveDriver(bookingDrivers, b.driverId)` |
| 7 | D-13 «ملفي» (السائق نفسه): رأس الملف | `EntityMark size="lg" src` | 64 | `radius.entity-64` | `screens/driver/DriverScreens.tsx:696` | السائق الحي = `D-1042` |
| 8 | A-03 «مراجعة تقديم سائق»: رأس الكيان | `EntityMark size="lg" src` | 64 | `radius.entity-64` | `screens/reviewer/AdminScreens.tsx:433` | `photoDriver` (مقدمو `booking` فقط) |
| 9 | A-03 القسم «الصورة» (البند 4/ر-أ C7) | `EntityMark src` (`md`) في صف | 44 | `radius.entity-44` | `screens/reviewer/AdminScreens.tsx:464` | `photoDriver` أو رفع محاكى `driverApply.photo` |
| 10 | A-04 «مراجعة تعديل ملف»: رأس الكيان | `EntityMark size="lg" src` | 64 | `radius.entity-64` | `screens/reviewer/AdminScreens.tsx:329` | تعديل D-16 المعلق (`SIM_DRIVER_ID` = `D-1042`) |
| 11 | A-06 «سجل السائق»: رأس الكيان | `EntityMark size="lg" src` | 64 | `radius.entity-64` | `screens/reviewer/AdminScreens.tsx:615` | `bookingDrivers` بالمعرف المفتوح |
| 12 | A-05 «كل السائقين»: الصفوف | `EntityMark src` (`md`) | 44 | `radius.entity-44` | `screens/reviewer/ReviewerScreens.tsx:246` | `BOOKING_DRIVERS` كاملًا (بكل الحالات) |
| 13 | A-11 «الإشارات المتكررة»: صفوف السائقين | `EntityMark src` (`md`) | 44 | `radius.entity-44` | `screens/reviewer/AdminTasks.tsx:74` | `liveDriver(bookingDrivers, s.ref)` |
| 14 | A-12 «الوثائق»: صفوف الوثائق | `EntityMark src` (`md`) | 44 | `radius.entity-44` | `screens/reviewer/AdminTasks.tsx:170` | `bookingDrivers.find(driverId)` |
| 15 | V-02 ملف السائق للزائر | يعيد استخدام `DriverFileBody` (الموضعان 4 و5 بوضع الزائر بلا أرقام هواتف) | — | — | `screens/market/GuestDelivery.tsx:42` | `BOOKING_DRIVERS` |

**السلوك المطلوب عند التوصيل:** المساحة محجوزة بالنسبة قبل وصول الصورة (لا تقفز الشبكة — `DriverCard.css:18` و`EntityMark.css`)، والحرف بديل عند الغياب والفشل (كلاهما جاهز في المكتبة ولا يُعدّل).

### 1.3 فجوات موثقة: المواصفة تذكر صورة والمحاكاة لا تعرض مكاناً لها

فجوات قائمة قبل هذه الجولة، **خارج ولاية «الصورة وحدها»** (بناؤها يغيّر تخطيط الشاشات لا سلك الصورة)، تُسجَّل هنا وتُعرض على المالك:

| المكان | نص المواصفة | واقع المحاكاة |
|---|---|---|
| O-05 «سطر السائق» في نموذج الحجز | §2.2.11/سطر 1863: `ObjectRow` بـ`EntityMark` 32 بصورته | `screens/owner/BookingFormScreen.tsx` — الصف نصي بلا علامة |
| O-10 قسم «السائق» في تفاصيل الحجز | سطر 2117: `EntityMark` 44 بصورته والاسم والتقييم | `screens/owner/BookingDetailScreen.tsx:203` — الصف بلا علامة |
| O-12/O-13 ورقة التقييم/«للسائق نفسه» | سطر 2217: `EntityMark` بصورة السائق | `OwnerDecisionSheets.tsx:352` و`BookingFormScreen.tsx:831` — بلا علامة |
| A-02 صفوف طلبات السائقين | سطر 2823: `EntityMark` 44 بالصورة | `screens/reviewer/AdminScreens.tsx:246` — بلا علامة |
| A-09 «الطرفان» (بند السائق) | سطر 2961: الصورة والاسم و«السائق 1042» | `screens/reviewer/AdminScreens.tsx:1043` — شريطا اتصال بلا علامة |
| D-02.1 «الصورة الشخصية» (التقديم) | §2.3.5 وسطر 2338: بلاطة `PhotoUploader` `single` 4:5×160 ثم معاينة `DriverCard` `preview` | `screens/driver/DriverApplyScreens.tsx:487–501` — رفع محاكى بزرين نصيين (`صوّر الآن`/`اختر من الهاتف` يقلبان منطقياً `photo: true`) بلا بلاطة ولا معاينة — قرار المحاكاة «بلا كاميرا/ملفات» (النمط نفسه في محرر السوق) |

كذلك ورقة `DriverDecisionSheet` القديمة (`screens/reviewer/ReviewerSheets.tsx:146`، سائقو `data/delivery.ts` القدامى omar/yazan بعلامة حرفية بلا `src`): **لا يفتحها أحد** (لا مرسل لـ`driverDecision:` في الشجرة كلها) — رمز ميت يُوثَّق ولا يُمس.

### 1.4 السائقون في بيانات المحاكاة وقرار الصورة لكل منهم

| السائق | حالته في البيانات | القرار |
|---|---|---|
| `D-1042` عمر الزعبي | `receiving`، مفضّل، 4.8 (23) | **صورة مولّدة واحدة** تُستعمل في كل أماكنه أعلاه (O-01، V-01، O-04، O-09، D-13، A-04، A-06، A-05، A-11، A-12) |
| `D-1055` سائد الحوراني | `receiving`، 4.5 (11) | **صورة مولّدة واحدة** تُستعمل في كل أماكنه (O-01، V-01، O-04، O-09، A-06، A-05، A-11، A-12) |
| `D-1061` مهند العامري | **سائق جديد** `rating: { isNew: true }`، `pendingReview`، قدّم في 26/11 | **يبقى بلا صورة عمداً** — هو نفسه مثال المهمة («سائق جديد»، صورة لم تُرفع بعد): يظهر الحرف (م) في A-03 وA-05 وكل مكان يظهر فيه، فتُرى حالة الحرف حية بجانب الصور الحقيقية |
| `yazan` يزن القضاة (بيانات قديمة، مسار السوق في قائمة الانتظار) | `pendingReview` في `data/delivery.ts` | لا يمرّ بـ`driverPhoto` أصلاً (مقدم `market` في A-03 بلا علامة صورة بتصميم الشيفرة) — يبقى كما هو |

### 1.5 طريقة التوليد والحدود (كما صور السوق)

توليد مشهدي (لا أشخاص حقيقيين ولا مشاهير ولا تشبيه بمعروف؛ بالغون بمظهر أردني طبيعي، لباس عمل عادي، خلفية هادئة، إضاءة نهارية، نصفية من الصدر لأعلى بالمركز تصلح لقص 4:5 و1:1 ومصغّر 44 من المركز؛ بلا شعارات ولا نص ولا لوحات أرقام مقروءة) → PNG في مجلد التجهيز → `webp` أطول ضلع 800 و≤80KB للصورة في `ds/sim/public/delivery/` → سطر لكل صورة في `ds/sim/public/delivery/CREDITS.md` («مولّدة» + المطالبة) → الرابط بدالة بنمط `marketPhotoUrl` (`import.meta.env.BASE_URL` — لا روابط خارجية وقت التشغيل). السكربتات: `scripts-local/gen-delivery-images.py` و`convert-delivery-images.py` و`vlm-delivery-images.py`، وسجل الجولة في `logs/`.

## الجزء 2 — الصور

(يُستكمل عند التسليم: الملفات المولدة، وفحص الرؤية، وسطور CREDITS، والأحجام.)

## الجزء 3 — التوصيل في الكود

(يُستكمل عند التسليم: دالة الرابط وتمريرها، وسلوك الحرف عند الغياب والفشل في «غير متاح الآن»، وأثر التخطيط.)

## الجزء 4 — التحقق

(يُستكمل عند التسليم: اللقطات 390×844 بخط 100% و130% و200%، وحالات التحميل والصورة المعطوبة وبلا صورة، وأداة 13 وtouch_audit وvitest وtypecheck وlint، وحجم البناء قبل وبعد.)
