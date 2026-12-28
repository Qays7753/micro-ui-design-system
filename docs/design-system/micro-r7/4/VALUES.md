# القيم: الدفعة 4

المصدر `docs/design-system/tokens.json`.

## 1. قيم تتغير

| الاسم | القديم | الجديد | السبب |
|---|---|---|---|
| `type.welcome-title` | 32 على 42 | 27 على 38 | العنوان الجديد سطر واحد على 360 |

تستعمله شاشات الدخول الأربع وحدها، فيتغير فيها كلها.

## 2. قيم جديدة (في `tokens-add.json`)

| الاسم | القديم | الجديد | السبب |
|---|---|---|---|
| `size.start-art-welcome-min` | لا يوجد | 200 | أقل ارتفاع للرسم |
| `size.start-logo-board` | لا يوجد | 144 | عرض لوحة الشعار في الشاشة الأولى. موجود رقماً في `StartFlow.css` |
| `size.start-logo-splash` | لا يوجد | 210 | الشعار في صورة البدء. موجود رقماً في `StartFlow.tsx` |

## 3. حركة الشعار: `motion.brand.logo.first.*`

كلها جديدة، فالقديم «لا يوجد».

| الاسم | القيمة | السبب |
|---|---|---|
| `symbol-max`، `symbol-ratio` | 116، 0.3 | الرمز الكبير: 30% من عرض الشاشة، وحده 116 |
| `symbol-small` | 46 | الرمز مع الاسم |
| `gap`، `fit-ratio` | 16، 4.2 | حتى يتسع الاسم في نصف الشاشة، ولو على 320 |
| `center` | 0.46 | وسط الشاشة للعين، أعلى قليلاً من النصف |
| `seed-rate` | 1.62 | سرعة تركيب القطع |
| `english-at-ms`، `arabic-at-ms` | 820، 1580 | بداية كل اسم |
| `name-in-ms`، `name-hold-ms`، `name-out-ms` | 300، 460، 240 | يخرج، يبقى، يعود |
| `name-slide` | 0.75 | مسافة الانزلاق من عرض اللوحة |
| `resize-ms`، `resize-lead-ms` | 300، 60 | يصغر ويكبر، ويبدأ قبل الاسم |
| `open`، `open-more`، `open-less` | 32، 13، 9 | فتحة الرمز حين يخرج الاسم ويعود |
| `pulse-at-ms`، `pulse-lead-ms` | 2340، 200 | بداية التكبير، ثم النبض |
| `pulse-ms`، `pulse-step-ms` | 230، 230 | نبضتان متتاليتان |
| `pulse-scale`، `pulse-spread`، `pulse-out` | 0.13، 10، 9 | كم يكبر، وكم تبتعد قطعه |
| `fly-at-ms`، `fly-ms`، `fly-lift` | 2960، 400، 0.86 | الطيران إلى مكانه |
| `page-lead-ms` | 60 | الشاشة تظهر بعد بداية الطيران |
| `word-ms` | 340 | الاسم ينكشف في مكانه |
| `reduced-ms` | 160 | مع تقليل الحركة |

## 4. قيم موجودة يتغير مكانها

| المكان | القديم | الجديد |
|---|---|---|
| رابطا الشاشة الأولى | `color.text-primary` | `color.brand-text` |
| خلفية حركة الشعار | `color.surface` | `color.canvas` |
| بطاقة الدعوة | لا يوجد | `color.brand-anchor`، `radius.xl`، `type.title-section` |
| إطار «هنا» حول زر Google | لا يوجد | `color.brand-signal`، `border.focus-ring-width` |
