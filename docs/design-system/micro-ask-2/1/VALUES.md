# القيم

لا رمز جديد. كل قيمة من `tokens.json` بالاسم.

| الجزء | الخاصية | الرمز |
|---|---|---|
| سطر «كيف حُسب؟» والنسخ | اللمس | `size.touch-min` |
| | المسافة عما فوقه | الفجوة العادية ناقص `space.12` |
| | لون الزر، والضغط | `color.brand-text`، و`color.surface-pressed` مع `color.brand-anchor-pressed` |
| الشرح | بين السطر والنص، وبين الفقرات | `space.8`، و`space.12` |
| | النص | `type.body` |
| | سطر «رأي المساعد الذكي» | `type.caption`، `color.text-secondary`، أيقونة 20 |
| | ظهور النص | `motion.duration.sm`، `motion.ease.micro`. بلا حركة عند تقليلها |
| | تبدّل السطر حين يتأخر | `motion.brand.think.caption-after` |
| سطر لم يصل أو غير متاح | النص | `type.caption`، `color.text-secondary` |
| ورقة الحساب، الرأس | بين سطوره | `space.4` |
| | الرقم | `type.number-lg` |
| الحساب | الصفوف | `Statement` كما هو |
| `AskPoints` | الخط بين النقاط | `border.hairline`، `color.line-table` |
| | حشوة النقطة | `space.12` |
| | بين العنوان والجملة | `space.4` |
| | العنوان، والجملة | `type.body-strong`، و`type.body` بـ`color.text-secondary` |
| | الزر | `type.label-strong`، `color.brand-text`، `size.touch-min` |
| `AskSection` | بين العنوان والمحتوى | `space.8` |
| | العنوان، والمتأخر | `type.label-strong`، و`color.status-waiting-fg` |
| | المقارنة: أقل عرض، والفجوة | `size.listing-card-text-min`، `space.8` |
| | الفترة الحالية | `color.brand-selected-bg` |
| `AskNavResult` بحالته | الحد، والزاوية | `border.hairline`، `color.surface-edge`، `radius.lg` |
| | السطر الأخير | `size.touch-min`، `space.8`، وخط `color.line-table` فوقه |
| | هامشه | `layout.surface-padding-phone` |
