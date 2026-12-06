# ProjectSwitcher

مبدّل المشروع (الموجز 9.1، و23.20).

## متى تُستخدم

- بداية `ContextBar` في الشاشات الرئيسية (مكان زر الرجوع في الفرعية).

## الشكل

- زر: علامة كيان 32 + اسم المشروع `body-strong` سطر واحد + الدور `micro` بلون `text-secondary` + سهم `expand` (CaretDown Bold 16).
- **من له مشروع ودور واحد لا يرى السهم** (9.1) — عبر خاصية `locked`.
- الاسم يُقص بـ«…» ولا يدفع الأزرار (23.20: أدنى 120، وأقصى عرض الشريط − 3×48 − 16).
- يفتح ورقة بالمشاريع والأدوار (الحالي مع ✓) وآخرها صف «إخفاء المبالغ» (23.22) — الورقة على التطبيق المضيف؛ هذا زر التشغيل.

## الخصائص (23.18 + ACCOUNT-PANEL-1.0 §ج — أ16)

`label` (اسم المشروع أو اسمك)، `caption` (الدور)، `locked` (مشروع ودور واحد: بلا سهم — **إلا مع `target="panel"`**)، `subject` (`project` — الافتراضي · `person` — العلامة صورتك عبر `src` أو حرف اسمك، لدور شخصي)، `src` (صورة الشخص، تمرَّر للعلامة فقط مع `subject="person"`)، `target` (`sheet` — الافتراضي، السلوك الحالي كما هو · `panel` — المدخل يفتح اللوحة الجانبية: **السهم ظاهر دائمًا** و`aria-haspopup="dialog"`)، `expanded` (`aria-expanded` أثناء فتح الهدف)، `onPress`.

> **`target="panel"` (لوحة الحساب):** الزر يصير مدخل الحساب (ب1): السهم ظاهر دائمًا حتى مع مشروع ودور واحد («لأن اللوحة فيها إعداداته»)، والزر يحمل `aria-haspopup="dialog"` و`aria-expanded` عبر `expanded`. الافتراضي بلا الخيارين يعمل كما كان تمامًا.

## حالات القائمة (9.0)

`ProjectSwitcher.states.ts`: default، pressed، focused، withCaret، singleRoleNoCaret، subjectPerson، targetPanel.

## مثال

```tsx
import { ProjectSwitcher, t } from '@micro/ds';

<ProjectSwitcher label="ورشة الياسمين" caption={t('role.owner')} onPress={openProjects} />
```
