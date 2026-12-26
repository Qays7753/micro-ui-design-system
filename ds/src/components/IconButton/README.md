# IconButton

الحالة: مسودة

زر الأيقونة الدائري (الموجز 23.2، 23.3) + بلاطة الشريط `variant="secondary"` (MAIN-SCREENS-1.1 §1.1، وحدة ج2).

## الخصائص (23.18)

| الخاصية | القيم | ملاحظات |
|---|---|---|
| `label` | نص | **إلزامي** — زر أيقوني بلا نص ظاهر يجب أن يسمّي نفسه لقارئ الشاشة (29.1-م4)، والنص من القاموس |
| `children` | عنصر | أيقونة واحدة بمقاس 24 (23.3) |
| `variant` | `plain` (الافتراضي) · `secondary` | **ج2:** `secondary` = عائلة بلاطة الشريط (1.1): بلاطة مربعة `size.bar-button` (40) من `surface` بحد `hairline` بلون `surface-edge` واستدارة `radius.md`، متمركزة داخل لمس 48 نفسه، والأيقونة 24 بـ`text-primary`؛ المضغوط `surface-pressed` مع تصغير `press-scale.button`، وحلقة التركيز تتبع البلاطة. الافتراضي لم يتغير |
| `onPress` · `onLongPress` | دالة | عبر `lib/use-press` — الإلغاء عند تحرك الإصبع أكثر من 8px |
| `disabled` | `true` / `false` | الأيقونة إلى `disabled-fg` والخلفية تبقى فارغة (23.2) |
| `density` | `regular` (48) · `large` (56) | large = وضع السائق (23.18، الموجز 7) |

## حالات التفاعل (23.2)

- **عادي:** دائرة 48 بلا خلفية، الأيقونة `text-secondary`.
- **مضغوط:** دائرة ممتلئة بـ`surface-pressed` — بلا تصغير ولا تموّج.
- **تركيز:** حلقة دائرية 2px `brand-text` بإزاحة 2 على `:focus-visible` فقط.
- **معطّل:** أيقونة `disabled-fg` (معفى من التباين حسب WCAG).

## حالات `variant="secondary"` (1.1)

- **عادي:** البلاطة 40 `surface` بحد رفيع، والأيقونة `text-primary`، واللمس 48.
- **مضغوط:** البلاطة `surface-pressed` وتصغير `press-scale.button`.
- **تركيز:** حلقة `radius.md` تتبع البلاطة.
- **معطّل:** الأيقونة `disabled-fg` والبلاطة ساكنة.

## حالات القائمة (9.0)

`IconButton.states.ts`: default، pressed، focused، disabled، large.

## variant="primary" (MICRO-ORDERS-CALENDAR أ4 — القرار 5)

زر «+» الممتلئ لصف الشهر في «الطلبات»: بلاطة `size.bar-button` (40)
بنفس تشريح secondary (radius.md، داخل لمس 48) لكن **معبأة
`brand-anchor`** والأيقونة `on-anchor`، والضغط
`brand-anchor-pressed` مع مقياس الضغط نفسه، والحلقة تتبع البلاطة.
الافتراضيات لا تتغير.
