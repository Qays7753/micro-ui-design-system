# NotificationRow — صف إشعار واحد

الحالة: مسودة (micro-r5/2-notifications-search — منقول حرفياً من MICRO-NOTIFICATIONS.html)

صفّ إشعار في قائمة الإشعارات: الصورة والختم على البداية، ثم الجملة وسطر
السياق والوقت، وأزرار الأفعال إن كانت للإشعار. المكوّن يعرض ما يُمرَّر
إليه فقط؛ القراءة والأرشفة عند المضيف.

- `item` بيانات الإشعار (`NotificationData`)، و`onOpen(id)` ضغط الصف،
  و`onAction(id, actionId)` ضغط أحد أفعاله.
- الحالات: غير مقروء (علامة والوزن)، و`hidden` بالمبالغ المخفية، و`offline`
  بلا اتصال، و`returned` راجع إليه بعد عودته.
- `unreadLabel` و`hiddenLabel` كلمتان لقارئ الشاشة.

```tsx
import { NotificationRow } from '@micro/ds';

<NotificationRow item={n} unreadLabel="غير مقروء" hiddenLabel="المبالغ مخفية" onOpen={openNotification} onAction={runAction} />
```
