# InlineBanner

الحالة: مسودة

الشريط المثبت أعلى المحتوى (الموجز 517، و658، و23.23، و23.17).

## متى تُستخدم

- للشبكة والصلاحيات والمعلومة، مثبت أعلى المحتوى (517). «عاد الاتصال، لديك مسودة» مع زر «راجع واحفظ» (658).

## الشكل (1649)

- **النبرة من `tone`** · أيقونة 20 + نص · **لا سطح ملوّن كامل** — زوج الألوان الفاتح من 5.2:
  - `offline`: WifiSlash بلون المشكلة — «الاتصال انقطع»
  - `locked`: LockSimple بلون المحايد — «هذا خارج صلاحياتك»
  - `info`: Info بلون المعلومة
- `position: sticky` أعلى المحتوى، الطبقة `layer.content` (1242).
- زر إجراء اختياري في النهاية (658).

## قارئ الشاشة (23.17)

انقطاع الشبكة يُعلن مؤدبًا (`role="status"`). الفوري يبقى لفشل الحفظ في `SaveState` وحده.

## الخصائص (23.18)

`tone`، `label`، `trailing`، والتمريرات القياسية.

## مثال

```tsx
import { InlineBanner, Button, t } from '@micro/ds';

<InlineBanner
  tone="offline"
  label={t('banner.offline')}
/>
<InlineBanner
  tone="info"
  label={t('banner.backOnline')}
  trailing={<Button variant="secondary" size="sm">{t('button.reviewAndSave')}</Button>}
/>
```

## مانج (§3.6)

- **`placement="inline"` (ن-خ21):** البطاقة سطح في تدفق الصفحة (بطاقات تنبيه «مشروعي الآن») — ليست مثبتة أبدًا (ق1)، بهيئة Surface: خلفية `surface` وحد `border.hairline` بلون `surface-edge` واستدارة Surface وحشيته، وأيقونة النغمة 20 في البداية تحمل النغمة فوق السطح الأبيض، والنص `body`.
- **`actions` (ن-خ22):** حتى زرين تحت النص من البداية بفجوة `layout.row-gap`: الأول `Button variant="secondary" size="sm"` والثاني نصي دائمًا (ق3). أكثر من زرين يُقصّ مع تحذير تطوير (ق2).
- **النغمات:** `waiting` (ساعة 20 Regular — رسم نغمة الانتظار نفسه — مع زوج الانتظار) و`neutral` (بلا أيقونة كسابقة StatusBadge المحايدة — بطاقة تذكير المطابقة) و`problem` (WarningCircle 20 Regular — رسم نغمة المشكلة بسجل البنر كسابطة ساعة الانتظار — مع زوج المشكلة؛ مرجع التوصيل 3.3 §7.3/O-16 ل حالة إيقاف حجز التوصيل: DIAGNOSIS-PHONE #55). والمبلغ داخل النص يركب `Money` (compact) — `label` يقبل العقدة لذلك.
