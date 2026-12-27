# القيم: الدفعة 3

المصدر `docs/design-system/tokens.json`.

## 1. قيم جديدة أو معدلة (في `tokens-add.json`)

| الاسم | القديم | الجديد | السبب |
|---|---|---|---|
| `size.listing-mini-width` | 120 | 142 | الصورة أكبر، والسعر مع وحدته، ويظهر طرف البطاقة الثالثة |
| `size.tile-action` | لا يوجد | 112 | ارتفاع مربعي التوصيل |
| `size.icon` | بلا 28 | يُضاف 28 | المقود في «احجز توصيلاً» |

## 2. قيم موجودة يتغير مكانها

| المكان | القديم | الجديد |
|---|---|---|
| الاختيار السريع المختار | لا يوجد | `color.brand-anchor` و`color.on-anchor` |
| زر «حدّد بحثك» | أربع خلايا | `size.button`، `radius.lg`، `color.brand-anchor` |
| عدد الاختيارات | لا يوجد | `color.brand-signal`، والرقم `color.text-primary` |
| زر المحفوظين | مفتاح نصي | مربع `size.button` بحد `color.surface-edge` |
| زاوية مربعي التوصيل | `radius.sm` | `radius.money-tile` |
| رقم المربع | لا يوجد | `type.title-section` |
| مجموع صفحة المبالغ | `type.number-lg` | `type.title-screen` |
| «متأخر» | لا يوجد | `color.status-waiting-fg` |
| الفلس في سعر أقل من دينار | `color.text-secondary` | لون الرقم نفسه |

## 3. أرقام في النموذج قُرّبت إلى قيمكم

| الشيء | النموذج | هنا |
|---|---|---|
| بين الاختيارات السريعة | 7 | `layout.chip-gap` 8 |
| بين بطاقات «شاهدتها مؤخراً» | 10 | `layout.tile-gap` 12 |
