# StartArt — لوحة رسم شاشة البداية

الحالة: مسودة (micro-final/2-start §11.1، وmicro-r5 للنسخ المعتمد؛ والرسوم المنفردة الثلاث من MICRO-R8 الدفعة 1 §4)

لوحة الرسم المتحركة في شاشات البداية: مشهد واحد لكل شاشة، والرسم داخل
المكوّن من `art/` كما هو بلا تعديل. لا يُمرَّر رسم من الخارج.

- `scene` المشهد: `welcome` (الترحيب بأجزائه) و`account` و`browser` و
  `project` و`driver` و`review`، ومن MICRO-R8 الأجزاء المنفردة `orders`
  و`money` و`delivery` (تملأ إطارها في الشاشة الفارغة).
- `space="banner"` للترحيب وتحته رسالة (304 بدل 316)، و`paused` يوقف
  الحركة (تقليل الحركة يوقفها تلقائياً)، و`projectName` اسم المشروع
  على اللوحة، و`label` وصف للقارئ.
- مدد الحركة كلها رموز `motion.start-art.*` (البند 250 مغلق بها).

```tsx
import { StartArt } from '@micro/ds';

<StartArt scene="welcome" label="مساعد ذكي، وموعد طلبك، وحركاتك المالية" />
<StartArt scene="orders" label="تقويم وطلب" />
```
