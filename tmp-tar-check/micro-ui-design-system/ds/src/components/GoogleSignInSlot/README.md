# GoogleSignInSlot — خانة دخول Google

الحالة: مسودة

الحاوية الرسمية لزر دخول Google — §1.25 من مواصفات الدفعة الثانية.
تُستخدم في `GuestShell` و`LockedDetails` وشاشة الدخول. **لا تُستخدم**
لأي زر دخول مرسوم يدويًا.

- **الحاوية فقط (§1.25-2):** الزر يرسمه Google نفسه عبر مكتبة Google
  Identity Services — لا يُعاد رسمه ولا تُغيَّر ألوانه. التطبيق يحمّل
  GIS ثم يستدعي `google.accounts.id.renderButton` على حاوية المكوّن:
  ```ts
  google.accounts.id.renderButton(
    slotRef.current.querySelector('.mds-google-slot-container'),
    { size: 'large', type: 'standard', text: 'signin', locale: 'ar' },
  );
  ```
- الحاوية بارتفاع `size.touch-min` والزر (40) في منتصفها رأسيًا.
  **الوضع الكامل (`md`):** عرض الزر عرض الحاوية حتى حد Google
  ‏400 (`size.google-button-max`) في المنتصف. **وضع الشريط (`sm`):**
  الزر القياسي بعرضه الطبيعي.
- **الحالات (§1.25-4):** التحميل (قبل أن يرسم Google): مستطيل
  `skeleton` بارتفاع `size.google-button` و`r-full` بنبض رمز النبض
  نفسه. أثناء طلب الدخول (`busy`): الحاوية `aria-busy` وفوق الزر طبقة
  شفافة تمنع الضغط الثاني (ق3). الخطأ: سطر `caption` بلون
  `status-problem-fg` مع أيقونة `field-error` تحت الحاوية بفجوة
  `field-to-help`، يُعلن فورًا (`role=alert`)، ومع `onRetry` يحمل السطر
  إعادة المحاولة نفسها.
- ق1: لا عنصر بصري داخل الحاوية غير ما ترسمه Google والهيكل. ق2: الزر
  مطابق لإرشادات Google (يرسمه Google نفسه). ق3: الضغطة الثانية أثناء
  الطلب لا تفتح طلبًا ثانيًا (الطبقة الشفافة).
- 200%: زر Google لا يتأثر بإعداداتنا — صف الـ48 والسطر يتكيفان.
- تقليل الحركة: النبض يقف (23.10).

## الاستخدام

```tsx
import { GoogleSignInSlot } from '@micro/ds';

// الوضع الكامل (LockedDetails وشاشة الدخول)
<GoogleSignInSlot state="idle" ref={slotRef} />

// وضع الشريط (GuestShell)
<GoogleSignInSlot size="sm" state="idle" />
```
