# ActivityLog — سجل الأحداث

الحالة: مسودة

سجل أحداث كائن داخل `ObjectSheet` — §1.18 من مواصفات الدفعة الثانية.
**ليس** قائمة الإشعارات (تلك `NotificationCenter`).

- **الخط والنقاط:** خط رأسي في البداية بسمك `border.hairline` بلون
  `surface-edge`، ولكل حدث نقطة `size.dot-unread` بلون `border-field`
  على الخط، ثم 12، ثم نص الحدث `body` أساسي، والوقت تحته `caption`
  ثانوي (`row-line-gap`). بين الأحداث `layout.row-gap`.
- **عناوين الأيام** `label-strong` حين يتغير اليوم («اليوم»، «أمس»،
  والتاريخ) — التطبيق يحسب التسميات ويمررها في `day` (العرض لا يلمس
  الساعة).
- **الأحدث أولًا** (ترتيب التطبيق يمر كما هو)، و**5 أحداث ظاهرة** والباقي
  داخل `Disclosure` «السجل كاملاً» بحالته الداخلية.
- **الفارغ: لا يُعرض المكوّن أصلًا.** التحميل: 3 أحداث هيكل مع
  `aria-busy`. المبالغ في نص الحدث عبر عقد `Money` فتخفى مع الصفحة
  (23.22).
- حدث جديد يظهر بـ`motion.fade`. قارئ الشاشة: `ol`، كل عنصر
  «<النص>، <الوقت>». 200%: النص ينكسر. 320: عرض الحاوية.

## الاستخدام

```tsx
import { ActivityLog, Money } from '@micro/ds';

<ActivityLog
  items={[
    { day: 'اليوم', text: 'أنت أنشأت الطلب', time: '9:15 ص' },
    { day: 'اليوم',
      text: <>عمر الزعبي أرسل عرض سعر <Money value="3" /></>,
      time: '9:40 ص' },
  ]}
/>
```

- المعايير: ق1 خمسة أحداث كحد أقصى خارج الموسّع (آلي). ق2 الترتيب من
  الأحدث (آلي).
## خط النقاط بالبطاقات (`layout="cards"` — R3/5)

- **`layout="cards"`†:** خط زمني بنقطة عند بداية كل حدث (`size.track-dot`
  12؛ نقطة الأحدث بلون `brand-anchor` وباقي النقاط بلون `handle`)، وخط
  بين النقاط بسمك `border.track-line` بلون `surface-edge`، والمحتوى
  بعد 28 من البداية. **الوقت** عنوان فوق (16 على سطر 24 بوزن 600)، و**نص
  الحدث داخل بطاقة** بيضاء تحته (سطح، حد `surface-edge` شعري،
  `radius.lg`، حشوة أفقية 16، وأرضية ارتفاع 44 `size.movement-detail-row`
  يتوسّطها السطر الواحد). المرجع: نموذج `design-kit/8-edit-movement`
  ‏V08 ‎.tl («النسخ السابقة: ما تغيّر وحده»). تمرّ الصفوف المتغيّرة
  بـ`KeyValueList layout="inline"` في نص الحدث.
- الافتراضي يبقى الحدث نصًا فوق الوقت كما كان.

```tsx
<ActivityLog
  layout="cards"
  items={[
    { time: 'الآن',
      text: <KeyValueList layout="inline" items={[{ label: 'المبلغ', value: <Money value="9.500" direction="out" /> }, { label: 'من', value: 'الكاش' }]} /> },
    { time: 'قبل 27/11، 3:05 م',
      text: <KeyValueList layout="inline" items={[{ label: 'المبلغ', value: <Money value="8.000" direction="out" /> }]} /> },
  ]}
/>
```

