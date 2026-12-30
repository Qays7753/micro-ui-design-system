# NotificationBanner — لافتة الإشعار الواصل

الحالة: مسودة (micro-r5/2-notifications-search — منقول حرفياً من MICRO-NOTIFICATIONS.html)

لافتة واحدة تظهر أعلى الشاشة حين يصل إشعار جديد والمستخدم في الشاشة:
صورته وختمه وجملته وسطر سياقه، وتختفي وحدها بعد `duration` أو بضغطة.
المكوّن يعرض ما يُمرَّر إليه فقط — لا يجلب إشعارات ولا يخزنها.

- `item` بيانات الإشعار (معرّف، صورة وختم من `notification-kit`، جملة،
  وسطر سياق اختياري)، و`null` يعني لا لافتة.
- الضغط على اللافتة يبلّغ `onOpen(id)` والزر «إخفاء» يبلّغ `onDismiss(id)`؛
  و`hidden` يعرضها بمبالغ مخفية، و`hiddenLabel` نص حالة إخفاء المبالغ.
- طبقتها `layer.notification-banner` وظلها `elevation.notification-banner`
  مع حد 1px بلون `surface-edge`؛ وحركتها من رموز الحركة.

```tsx
import { NotificationBanner } from '@micro/ds';

<NotificationBanner item={arrived} onOpen={openNotification} onDismiss={dismissBanner} hiddenLabel="المبالغ مخفية" />
```
