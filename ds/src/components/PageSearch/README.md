# PageSearch — بحث الصفحة

الحالة: مسودة (micro-r5/2-notifications-search — منقول حرفياً من MICRO-SEARCH.html بمدده ومنحنياته)

شريط عنوان الصفحة الذي ينفتح منه مربع البحث: المربع يكبر من زر الفتح
إلى عرض الشريط، وتظهر النتائج تحته، و«إلغاء» يرجع إلى الشكل المغلق.
حركة الفتح والإغلاق بـ`transform` و`opacity` فقط.

- `title` اسم الصفحة، و`prefix` كلمة «ابحث في»، و`open` و`value`
  و`applied` (بحث مطبَّق) من المضيف.
- `onOpen` و`onCancel` و`onValueChange` و`onSubmit`؛ و`start` و`end`
  زران على طرفي الشريط، و`results` و`navigation` محتوى شاشة النتائج.
- `placement="below"` يضع مربع البحث تحت الشريط بدل داخله.
- المواضع منطقية (`inset-inline-*`) من البند 253؛ إشارات `translateX`
  وأصل التحويل ما زالت فيزيائية من النموذج ومقيسة على RTL.

```tsx
import { PageSearch } from '@micro/ds';

<PageSearch title="الطلبات" prefix="ابحث في" openLabel="افتح البحث" inputLabel="البحث"
  cancelText="إلغاء" clearLabel="امسح" open={open} value={q}
  start={<BackButton />} end={<MenuButton />}
  onOpen={() => setOpen(true)} onCancel={() => setOpen(false)}
  onValueChange={setQ} onSubmit={run}
  results={<Results />}
>
  <span>الطلبات</span>
</PageSearch>
```

## guestBar (جولة المكوّنات)
مع `guestBar` يضاف الصنف `mds-page-search--guest`: صفحة النتائج تُفسح
للمربع المغلق فوقها بفاصل `size.tab-bar` (64 — نموذج t-guest) — كانت
قاعدة من خارجه في المحاكاة.
