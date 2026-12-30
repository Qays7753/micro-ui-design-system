# القيم: الدفعة 2

**لا قيمة جديدة، ولا قيمة تغيّرت.** لذلك `tokens-add.json` فارغ.

| القطعة | الشيء | القديم | الجديد | السبب |
|---|---|---|---|---|
| `AskConsent` | الإطار | — | `border.hairline` + `color.border-field`، زاوية `radius.md`، حشو `space.16` | مثل `AskReplies`: ينتظر جواباً |
| `AskConsent` | ✓ و✕ | — | `color.status-done-fg`، `color.status-problem-fg` | معهما كلمتا «يُرسل» و«لا يُرسل» |
| `AskAnswer` نصيحة | الإطار | — | `border.hairline` + `color.surface-edge`، زاوية `radius.md` | يفصلها عن أجوبة البيانات |
| `AskAnswer` نصيحة | العنوان والمصدر | — | `color.text-secondary` | أهدأ من جواب مايكرو |
| `AskPanel` | سبب السؤال الأول | — | `color.status-waiting-fg` | لون «فات موعدها» في كل التطبيق |
| `AskPanel` | الكلمة المكتوبة داخل السؤال | — | `color.brand-signal-text` | يرى لماذا ظهر السؤال |
| `StepList` | خطوة مكتملة | — | `color.status-done-bg`، `color.status-done-fg` | ✓ |
| `StepList` | خطوة قادمة | — | `border.hairline` + `color.border-field` | رقم بلا تعبئة: لم يأتِ دوره |
| بطاقة ما سيُمسح | الخلفية | — | `color.status-problem-bg`، زاوية `radius.lg` | خطر |
| زر المسح | الخلفية | `color.brand-anchor` | `color.status-problem-fg` | مثل زر `ConfirmSheet` |
| سطر «أضف وقتاً» | الارتفاع واللون | حقل 56 | `size.touch-min`، `color.brand-text` | اختياري، فلا يأخذ حجم حقل |
| `AmountField` | الكلام داخل الحقل الفارغ | 0.000 بلون المبلغ | `role.placeholder`، `type.body` | لا يشبه مبلغاً مكتوباً |

## الحركة

لا حركة جديدة. الألواح تفتح وتغلق بحركة `Sheet` الموجودة. اختيار الساعة يغلق اللوح بحركة إغلاقه نفسها. الخطوة التالية في المسح تظهر فوراً بلا حركة: شيء خطر لا يحتاج زينة. والحركة المخففة لا يتغير فيها شيء. iPhone: لم يُجرَّب.
