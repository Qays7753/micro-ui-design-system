# القيم: الدفعة 2

فوق قيم الدفعة 1. المصدر `docs/design-system/tokens.json`.

## 1. قيم جديدة (في `tokens-add.json`)

`cqi` نسبة من عرض البطاقة. فتبقى النسبة واحدة على كل هاتف.

| الاسم | القديم | الجديد | السبب |
|---|---|---|---|
| `size.money-quad.cell` | لا يوجد | 104 | ارتفاع القطعة |
| `size.money-quad.cell-gap` | لا يوجد | 6 | بين القطع، وحول المربع |
| `size.money-quad.center` | لا يوجد | `max(82px, 25cqi)` | ضلع المربع |
| `size.money-quad.number` | لا يوجد | 7.2cqi | رقم القطعة حتى 4 خانات: 23.6 على 360 |
| `size.money-quad.number-6` | لا يوجد | 6cqi | حتى 6 خانات |
| `size.money-quad.number-9` | لا يوجد | 4.2cqi | 7 خانات فأكثر |
| `size.money-quad.center-number` | لا يوجد | 6.9cqi | رقم الوسط حتى 4 خانات |
| `size.money-quad.center-number-6` | لا يوجد | 5.8cqi | حتى 6 خانات |
| `size.money-quad.center-number-9` | لا يوجد | 4.5cqi | 7 خانات فأكثر |
| `size.money-quad.fils` | لا يوجد | `max(10px, 52%)` | الفلس، ولا ينزل عن 10 |
| `radius.money-quad-inner` | لا يوجد | 8 | الزوايا الداخلية. الخارجية `radius.money-tile` 20 |
| `size.period-step` | لا يوجد | 48 | زر السهم في الأسبوع والشهر |
| `size.period-now-min` | لا يوجد | 64 | أقل عرض لوسط شهر الطلبات |

## 2. لونا الرسم الرباعي: قيم موجودة يتغير استعمالها

| المكان | القديم | الجديد | السبب |
|---|---|---|---|
| `ChartQuad`، «لك» | `color.brand-logo` #164D59 | `role.money-in` #0E7550 | «لك» أخضر في كل التطبيق |
| `ChartQuad`، «عليك» | `color.brand-signal` #D97757 | `role.money-out` #1A5A66 | «عليك» بترولي في كل التطبيق، والبرتقالي للتنبيه والتحويل |

## 3. قيم موجودة يتغير مكانها

| المكان | القديم | الجديد |
|---|---|---|
| زر السهم في «هذا الأسبوع» | بلا أرضية | دائرة `color.brand-selected-bg`، والسهم `color.brand-anchor` |
| السهم نفسه | رأس فقط (caret) | سهم له ذيل: `arrow-right` و`arrow-left`، 22 في الأسبوع و20 في الشهر |
| زر سهم لا يعمل | شفافية 35% | أرضية `color.surface-pressed` وسهم `color.disabled-fg` |
| الكاش والحساب | `Tile` | `color.surface` بحد `color.surface-edge` |
| الوسط | لا يوجد | `color.brand-anchor`، والكلمة `color.on-anchor-secondary`، و«ينقصك» `color.status-waiting-bg` |

## 4. أرقام في النموذج قُرّبت إلى قيمكم

| الشيء | النموذج | هنا |
|---|---|---|
| جملة «يحتاجك» الأولى | 20 | `type.title-card` 18 |
| عنوان «هذا الأسبوع» | 20 | `type.title-card` 18 |
| زاوية المربع في الوسط | 22 | `radius.xl` 24 |
| زاوية بطاقة الشهر | 14 | `radius.md` 12 |
