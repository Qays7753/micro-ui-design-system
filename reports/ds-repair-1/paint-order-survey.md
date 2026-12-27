# مسح النمط: طبقة مرسومة مطلقة فوق نص ساكن (جولة التصليح، البند 2)

المرجع: عيبا FilterChips وProjectSwitcher أعلاه. المسح الشامل بحث في
`ds/src/components/**/*.css` عن كل قاعدة `position: absolute` تحمل خلفية
(طبقة مرسومة)، ثم فُحص جوار كل طبقة: هل يقع نص/محتوى ساكن تحت نطاقها؟

## معطوب وأُصلح في هذه الجولة

| المسار | الطبقة | المحتوى المدفون | الإصلاح |
| --- | --- | --- | --- |
| FilterChips.css | `.mds-filter-chip::after` (بلاطة 40) | `.mds-filter-chip-label` و`.mds-filter-chip-check` | `position: relative; z-index: 1` على المحتوى — الزائف آخر الشجرة فلا يجدي تموضعه وحده (مسبار chips-paint: 0 ← التسمية تملك نقطتها) |
| ProjectSwitcher.css | `.mds-project-switcher-tile` (بلاطة الشريط) | `.mds-project-switcher-text` (الاسم والدور) | `position: relative` على العمود — البلاطة أول متموضع فالمحتوى اللاحق يفوز بترتيب الشجرة (نمط IconButton الموثق ج2؛ مسبار account-paint: صفر بكسل حبر ← 281) |

## سليم بالنمط الموثق نفسه (المحتوى متموضع فيفوز بالترتيب)

- IconButton.css — `.mds-icon-button--secondary > svg { position: relative }`
  فوق `.mds-icon-button-tile` (التعليق الأصلي للنمط، ج2).
- DriverCard.css — `.mds-driver-card-favorite svg { position: relative }`
  فوق `.mds-driver-card-favorite::before` (الدائرة).
- MonthGrid.css — `.mds-month-cell-button--in-range > * { position: relative }`
  فوق شريط `--in-range::before` («الشريط خلف الدائرة»).

## سليم بطبقة تحمل z-index صريحًا

- ChartLine.css — `.mds-chart-line-badge { z-index: 1 }`.
- Gallery.css — `.mds-gallery-nav { z-index: 1 }` (م23: فوق كل متموضع).

## سليم بنيويًا (الطبقة تحمل محتواها، أو لا تلامس نصًا، أو عناية مقصودة)

- ActivityLog.css — النقطة خارج التدفق (inset سالب بجانب السطر).
- AskButton.css / NotificationsButton.css / ProjectSwitcher.css — نقطة
  غير المقروء فوق الرمز قصدًا (علامة، 4.2).
- ChartBars.css — الأعمدة داخل منطقتها `barzone` فوق صف التسميات
  (padding-block-end يحجز التسميات، الأعمدة لا تصلها).
- ChartLine.css — تسميات المحور خارج مسار القيمة.
- DayTimeline.css — اللحظات نفسها آباء متموضعة لمحتواها.
- EntityMark.css — شارة الزاوية تحمل محتواها فوق حرف الصورة الرمزية.
- EvidenceSlot.css — زر الإعادة يحمل أيقونته.
- Gallery.css — خلفية العارض والهيكل العظمي تراكب مقصود (شاشة كاملة).
- GoogleSignInSlot.css — حارس شفاف يقصد حجب النقر أثناء الطلب.
- HeroSurface.css — `.mds-hero-source::after` خط تسطير في منطقة الإزاحة
  تحت نص الوصلة (لا يغطي المحارف).
- PaymentProgress.css — الملء داخل مساره الخاص؛ السطر تسميته خارج المسار.
- Sheet.css / SidePanel.css — الستار واللوحة تراكب مقصود.
- SlideToConfirm.css — المقبض فوق المسار قصدًا.
- Toggle.css — الإبهام فوق المسار قصدًا.

## خارج ملكتي (سُجّل ولم يُلمس)

- OrderRow.css — `.mds-order-row-swipe` و`.mds-order-row-attention`:
  ملك الوكيل الثاني (البنود 27 و28 من التشخيص، DIAGNOSIS-PHONE).
