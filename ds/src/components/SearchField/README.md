# SearchField — البحث داخل قسم (الملحق §1.1)

الحالة: مسودة

- **يُستخدم:** للبحث داخل قسم واحد فوق قائمته.
- **لا يُستخدم:** للبحث العام (عبر Ask)، ولا في قائمة فيها أقل من 6 عناصر.

## التشريح

ارتفاع `size.search` (52) واستدارة كاملة وخلفية `surface` وحد `border.field` بلون `border-field`؛ أيقونة البحث 20 بلون `text-secondary` تبعد `layout.chip-padding` عن البداية ثم `layout.button-icon-gap` ثم الحقل (body ≥16)، وفي النهاية زر المسح — **لا يظهر إلا وفيه نص** (ق2) — بأيقونة `clear` 20 ولمس 48 واسم «امسح البحث»، ويبعد 4 عن حافة النهاية.

- زر المسح معطّلًا يخفت لون أيقونته إلى `disabled-fg` بلا أثر ضغط (‏23.2).
- **لا حالة خطأ** (§1.1-4) — الاستعلام الخاطئ «12 نتيجة» لا حقل أحمر.
- التركيز بحد التركيز وهالته كـ`TextField`، والمعطّل بالشكل الرمادي الواحد لكل الحقول (‏`disabled-bg` خلفيةً وحداً، ونص `disabled-fg`) — المراجعة R2/18.
- لا تسمية ظاهرة (استثناء موثق من 23.24(10)) — النص الإرشادي يقوم مقامها و`label` يطابقه.

## الخصائص (23.18)

`label` (اسم الوصول)، `placeholder` («ابحث في <اسم القسم>»)، `value`، `onChange`، `disabled`.

**MICRO-ADMIN أ:** `results` (نتائج البحث تحت الحقل: `label` و`groups` من `SearchResultGroup`، أو `message` سطر واحد بدل المجموعات — «لا نتائج»، و`onSelect` و`onDismiss`، و`placement` ‏`drop` الافتراضي أو `inline` للشاشة الكاملة؛ بلا `results` الحقل كما كان تماماً)، و`shortcut` (حرف مفتاح الانتقال إلى الحقل يُرسم في الحقل الفارغ، مثل «/»). التطبيق يبحث؛ الحقل يعرض.

## حالات القائمة (9.0 + §1.1)

`SearchField.states.ts`: default، focused، disabled، withText، results، message.

## مثال

```tsx
import { SearchField } from '@micro/ds';

<SearchField
  label="ابحث في الطلبات"
  placeholder="ابحث في الطلبات"
  value={query}
  onChange={setQuery}
/>
```
