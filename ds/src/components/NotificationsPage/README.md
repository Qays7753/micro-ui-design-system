# NotificationsPage — صفحة الإشعارات

الحالة: مسودة (micro-r5/2-notifications-search — منقول حرفياً من MICRO-NOTIFICATIONS.html)

صفحة الإشعارات كاملة: شريط بزر الرجوع والعنوان وما يزيد عليه المضيف، ثم
مجموعات الأيام ورؤوسها الثابتة، وزر «إشعار جديد» حين يصل شيء والمستخدم
بعيد عن الأعلى. المكوّن يعرض ما يُمرَّر إليه فقط.

- `groups` مجموعات الأيام (عنوان وصفوف)، و`notices` إشعارات الصفحة، و`state`
  بين `ready` و`loading` و`empty` بنصوصها من المضيف.
- `onBack` و`onOpen(id)` و`onAction(id, actionId)` و`onMarkAllRead` و`onNoticeAction(id)`.
- `hidden` بالمبالغ المخفية، و`offline` بلا اتصال، و`returnedId` الإشعار
  الذي عاد إليه المستخدم، و`scrollRef` مرجع القائمة.

```tsx
import { NotificationsPage } from '@micro/ds';

<NotificationsPage
  title="الإشعارات" backLabel="رجوع" state="ready" groups={groups}
  loadingTitle="جارٍ التحميل" emptyTitle="لا إشعارات" emptyText="ستظهر هنا أول رسالة تصلك"
  markAllText="علّم الكل كمقروء" newItemText="إشعار جديد" footer="نهاية الإشعارات"
  onBack={goBack} onOpen={openNotification}
/>
```

## جولة الإصلاح 31/12/2026
- **زر تنبيه الإشعار من `Button` (R1):** `primary` بمقاس `sm`؛ كان مرسوماً باليد بلون مربوط بالبترولي لا باسم «الزر الأساسي».
- **حبة «إشعارات جديدة»:** شكلها كما في التصميم المعتمد، ولونها من رمز الزر الأساسي (‏`role.primary`) لا من البترولي مباشرة.
- **سهم الرجوع:** بسهم له ذيل (D9)، وكلمة الرجوع «رجوع» يمرّرها المضيف في `backLabel`.
