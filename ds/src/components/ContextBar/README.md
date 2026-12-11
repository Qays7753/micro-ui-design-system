# ContextBar

الحالة: مسودة

شريط السياق العلوي (الموجز 9.1، و23.16، و23.20) + الشاشات الرئيسية (MAIN-SCREENS-1.1 §1.2، وحدة ج4).

## متى تُستخدم

- أعلى كل شاشة: `variant="main"` للشاشات الرئيسية (مربع الحساب يملأ بدايتها)، و`variant="sub"` — الافتراضي — للشاشات الفرعية (زر الرجوع في البداية). النهاية [مؤكد]: الجرس ثم AskButton — Ask آخر عنصر في الزاوية، وموضعه ثابت في كل الشاشات.

## الشكل

- ارتفاع 56 (`size.context-bar`) بلون `canvas`.
- حد سفلي 1px `surface-edge` **يظهر فقط حين يمر المحتوى تحته** (إشارة المضيف عبر `caption`، 23.16).
- الحافة الآمنة العليا عبر `env(safe-area-inset-top)` (27.3).
- الطبقة `layer.bars` (23.15).
- المحتوى يتبع هامش التابلت 24 على الشاشات الواسعة (23.20).

## الخصائص (23.18 + MAIN-SCREENS-1.1 §1.2 — ج4)

`variant` (`sub` — الافتراضي، السلوك الحالي كما هو بالضبط · `main` — شريط الشاشات الرئيسية، أدناه)، `leading` (البداية)، `trailing` (الجرس ثم Ask في النهاية)، `caption` (إشارة «مرَّ محتوى» للحد السفلي)، `label` (اسم الشريط).

> **`variant="main"` (ج4):** خانة البداية تنمو فيملأ مربع الحساب (`ProjectSwitcher` بـ`appearance="bar"`) كل العرض المتبقي، وصناديق اللمس متلاصقة — الفراغ المرئي 8 بين بلاطتين هو إزاحتا 4 من حافتي البلاطتين (حساب 1.5 نفسه: على 320 المحتوى 288 = 192 لمس المربع + 48 الجرس + 48 «اسأل») — وحشوة الجانبين تتبعان هامش التابلت `layout.screen-margin-tablet` على الجهاز اللوحي. **لا `PageHeader` في الشاشات الرئيسية** (1.2): المربع هو الهوية، والعنوان المخفي لقارئ الشاشة على التطبيق. الجرس على البلاطة الثانوية (`IconButton variant="secondary"`) مع نقطة غير المقروء على زاوية البلاطة العليا عند البداية (1.2.2).

## حالات القائمة (9.0)

`ContextBar.states.ts`: default، mainScreenSwitcher، subScreenBack، scrolledHairline، notScrolled، mainVariant، mainTabletMargin، mainFlushPair.

## مثال

```tsx
import { ContextBar, AskButton, NotificationsButton, ProjectSwitcher, t } from '@micro/ds';

<ContextBar
  variant="main"
  label={t('sr.switchProject')}
  leading={<ProjectSwitcher label="ورشة الياسمين" caption={t('role.owner')} appearance="bar" onPress={open} />}
  trailing={<><NotificationsButton value={3} onPress={openN} /><AskButton onPress={openAsk} /></>}
  caption={scrolled}
/>
```
