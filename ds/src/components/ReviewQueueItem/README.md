# ReviewQueueItem

الحالة: مسودة

صفه في جدول تغطية المكوّنات (الجزء 20 من `docs/design-system/DESIGN-STANDARD-4.0.md`، الصف 102).

## جولة الإصلاح (1/1/2027) — MICRO-ADMIN أ

- **`ageTone`**: `neutral` (الافتراضي) · `problem` — العمر المتجاوز حده يُكتب بلون المشكلة بوزن caption-strong وأمامه أيقونة التنبيه 16 (نموذج لوحة الإدارة). غياب العمر لا يرسم شيئًا كما كان.
- **`selected`**: العنصر المفتوح بجانب القائمة — قرص مدوّر (radius-md) بخلفية brand-selected-bg داخل البطاقة، والكلام على خطه (حاشية 8 من الجانبين).

```tsx
<ReviewQueueItem label="قماش ساتان، لفّة 25 م" caption="تعديل إعلان · مؤسسة الخطيب للأقمشة" age="3 أيام" ageTone="problem" onPress={open} />
<ReviewQueueItem label="يزن القضاة" caption="سائق جديد · الزرقاء" age="10 دقائق" selected onPress={open} />
```
