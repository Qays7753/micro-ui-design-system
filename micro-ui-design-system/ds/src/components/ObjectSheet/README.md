# ObjectSheet — ورقة تفاصيل الكائن

الحالة: مسودة

تفاصيل أي كائن يُفتح من صف أو بطاقة — §1.19 من مواصفات الدفعة الثانية
(نمط التركيب 10.2(5)). **ليست** للإنشاء (نموذج في `Sheet` عادي).

- **التركيب:** `Sheet` (شكل التفاصيل: خلفية canvas وسطوح بيضاء
  والارتفاع داخل زوج ت6 ‏50–92%) برأس مهيكل عبر خيار `header` الإضافي
  الجديد في `Sheet` (سابقة `headerActions` في 4.21): **صف العلامة**
  — `EntityMark` ‏64 في البداية ثم 12 ثم العنوان `title-section`
  (سطران بقص «…») — ثم **صف البيانات** تحته بعرض كامل تحت زاوية
  الإغلاق/الإجراءات: `MetricSmall` أو `Money size="lg"` (كلاهما
  `number-lg`) ثم `StatusBadge`.
- **الأجزاء تمرَّر كأبناء** بترتيب المواصفة (ق1): `StatusTrack` إن
  كان للكائن مراحل، ثم `LinkedObjects`، ثم سطوح المعلومات
  (`KeyValueList` داخل `Well`، سطحان قبل السجل كحد أقصى)، ثم
  `ActivityLog`، و`ActionBar` واحد (الخطوة التالية: زر أساسي واحد +
  ثانوي نصي اختياري) آخر ابن (ق2). بين الأجزاء `surface-to-surface`
  (إيقاع `Sheet` نفسه). بلا `HeroSurface` إطلاقًا (ق3).
- **إجراءات إضافية** (تعديل/حذف): `IconButton` بأيقونة `more` عبر
  `headerActions` بجوار زر الإغلاق.
- **الحالات:** التحميل: رأس هيكلي وسطحان هيكليان. الخطأ: `ErrorState`
  وحده مكان المحتوى (مع `onRetry`). المقفل بالصلاحيات: `PermissionNotice`
  مكان المحتوى داخل سطح — والرأس يبقى (الكائن معروف).
- **الحركة (§1.19-5 + الموجز 12):** من صف أو بطاقة تنقلب علامة الرأس
  من علامة الصف المفتوح (العنصر المشترك) بـ`motion.emphasized`
  (تحويل وحده) — واللوحة تظهر بـ`motion.fade` (البديل الموثق الذي
  يمنع القفزة). تقليل الحركة أو غياب علامة المصدر أو غياب Web
  Animations: التلاشي وحده. المكوّن يكتشف الدعم بنفسه.
- قارئ الشاشة: دلالات `Sheet` نفسها (dialog وaria-modal والتركيز).
- 200%: المحتوى يتمرر و`ActionBar` ثابت. 320: الورقة بعرض الشاشة.

## الاستخدام

```tsx
import { ObjectSheet, EntityMark, Money, StatusBadge, ActionBar } from '@micro/ds';

<ObjectSheet
  label="طلب 1175 لسلمى الحوراني"
  leading={<EntityMark size="lg" value="سلمى الحوراني" />}
  value={<Money value="45" size="lg" />}
  trailing={<StatusBadge tone="waiting" label="مجدول" />}
  onDismiss={close}
>
  {/* StatusTrack · LinkedObjects · سطوح KeyValueList · ActivityLog */}
  <ActionBar label="أكمل الطلب" onPress={next} />
</ObjectSheet>
```
