# NotificationsBell — زرّ جرس الإشعارات

الحالة: مسودة (micro-r5/2-notifications-search — منقول حرفياً من MICRO-NOTIFICATIONS.html)

زر الجرس في الشريط العلوي مع عدد الإشعارات غير المقروءة. حين يصل إشعار
جديد يدقّ الجرس مرة (`arrivalKey` تتغير فيشغّل الحركة).

- `count` الرقم على الجرس (الصفر يخفي العدد)، و`label` اسم الزر لقارئ
  الشاشة، و`onPress` يفتح صفحة الإشعارات.
- العلامة على طرف الجرس النهائي (`inset-inline-end`) فتنعكس مع الاتجاه.

```tsx
import { NotificationsBell } from '@micro/ds';

<NotificationsBell count={3} label="الإشعارات" arrivalKey={lastId} onPress={openNotifications} />
```
