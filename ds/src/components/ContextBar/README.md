# ContextBar

الحالة: مسودة

شريط السياق العلوي (الموجز 9.1، و23.16، و23.20) + الشاشات الرئيسية (MAIN-SCREENS-1.1 §1.2، وحدة ج4) + **مربع العنوان والبحث** (المعيار 4.0، K1.1–K1.4، A4).

## متى تُستخدم

- أعلى كل شاشة، لكل الأدوار بالتشريح نفسه (K1.1): **البداية** زر القائمة (الرئيسية) أو الرجوع (الفرعية)، **ثم مربع العنوان والبحث**، **ثم «اسأل»**، **ثم الإشعارات في الزاوية** (القرار 6).
- `variant="sub"` — الافتراضي — للشاشات الفرعية: بلا قائمة ولا إشعارات، و«اسأل» بعد المربع (القرار 2)، ومع `onMore` زر «⋯» في الزاوية (القرار 35).

## الشكل

- ارتفاع 56 (`size.context-bar`) بلون `canvas`.
- حد سفلي 1px `surface-edge` **يظهر فقط حين يمر المحتوى تحته** (إشارة المضيف عبر `caption`، 23.16).
- الحافة الآمنة العليا عبر `env(safe-area-inset-top)` (27.3).
- الطبقة `layer.bars` (23.15).
- المحتوى يتبع هامش التابلت 24 على الشاشات الواسعة (23.20).
- **مربع العنوان والبحث (K1.2، A4):** يرسم الشريط نفسه `label` في وسطه وهو **`h1` الوحيد في الشاشة** (L7). مع `search`: قرص سطح أبيض بحد `surface-edge` و`radius.full` بارتفاع `size.bar-button`، من البداية `row-gap` ثم أيقونة البحث 20 بلون `text-secondary` ثم `button-icon-gap` ثم الاسم بـ`body-strong` — والضغط يفتح البحث (K1.3). بلا `search`: الاسم عارية في الموضع والمقاس نفسهما — بلا خلفية ولا حد ولا أيقونة، وليس زراً أبداً. الأيقونة تُخفى حين يقل عرض الاسم عن `size.row-text-min-width` (الوصف المخفي يبقى)، وبخط 200% يلتف الاسم حتى سطرين وينمو الشريط.
- **البحث (K1.3، A4):** التوسع يخفي البلاطات (تلاشي `motion.quick`) ويحمل الصف زر رجوع + حقل كتابة (`type="search"` و`enterkeyhint="search"` بخط 16 على الأقل) + زر مسح حين يوجد نص (لمس 48)، وتحت الشريط غشاء `color.scrim` (طبقة `layer.scrim`) فوق الشاشة وتحته عمليات البحث الأخيرة (أيقونة `history` + النص + زر حذف) والنتائج وحالاتها (`loading`/`empty`/`error` بزر «أعد المحاولة»). Enter يعتمد، وEscape/الغشاء/رجوع يلغي ما لم يُعتمد ويطلق `onCancel` — لا فلترة صامتة. الكتابة تنتظر `quality.search-debounce-ms`. المكتبة لا تخزن شيئاً: المضيف يملك `query` والنتائج والأخيرة.
- **البحث المعتمد (K1.3):** سطر تحت الشريط «بحث: {النص}» وزر مسح ما دامت الشاشة مفلترة، يزول بـ`onClearApplied` أو بمغادرة الشاشة.
- **«⋯» (K1.1، القرار 35):** `onMore` على الشريط الفرعي يرسم IconButton بأيقونة `DotsThree` في الزاوية فقط حين للكائن أفعالاً ثانوية — والورقة ملك المضيف.
- **حركة K1.4:** تختفي البلاطات وتلاشي النتائج بـ`motion.quick`/`motion.fade`، والعودة بـ`motion.exit`؛ تقليل الحركة: تبدّل فوري. (تتمدد الفتحة بتغيير التصميم لا بتحريك `width` — M4؛ تنقيح تمدد `clip-path` يُستكمل مع سلّم A8.)

## الخصائص (23.18 + K1)

`variant` (`sub` — الافتراضي · `main` — شاشات التبويب)، `leading` (زر القائمة أو الرجوع)، `trailing` («اسأل» ثم الإشعارات)، `caption` (إشارة «مرَّ محتوى» للحد السفلي)، `label` (اسم الشاشة — عنوان المربع و`h1` الوحيد).

**K1 (A4):** `search` (إعدادة: `onOpen`/`onQueryChange`/`onSubmit`/`onCancel` — تمريرها يجعل المربع مدخل البحث)، `query` (النص المعتمد — يملكه المضيف)، `results` (محتوى النتائج يركّبه المضيف من P1)، `recent`/`onRecentPress`/`onRecentRemove` (الأخيرة يحفظها المضيف حتى `quality.recent-searches-max`)، `searchState` (`idle`/`loading`/`empty`/`error`)، `applied`/`onClearApplied` (سطر البحث المعتمد)، `onMore` (زر «⋯» الفرعي بالقرار 35).

> **`variant="main"` (ج4 → K1.1):** المربع يملأ كل العرض المتبقي، وصناديق اللمس متلاصقة (حساب 1.5 نفسه)، وحشوة الجانبين تتبع هامش التابلت على الجهاز اللوحي. **خانة البداية تنكمش (0 1 auto) ولا تتمدد على المحتوى:** عند خط 200% لا يستقر المحتوى المكبَّر في الصف (الاسم الأول للمربع وتسمية «اسأل» يتضخمان، والنهاية `0 0 auto`) فكان المركز — `h1` الشاشة الوحيد (L7/القرار 39) — ينهار وحده إلى صفر ويفيض الشريط (13.1/13.2). بالانكماش يتوزّع الضيق بين الخانتين: البداية تهبط بمحتواها إلى حد اللمس `size.touch-min` (قاعدة البند 81 نفسها — أسماؤه بسطر واحد مقتطع)، والمركز يحيا بـ«…». مربع الحساب القديم (`ProjectSwitcher` بـ`appearance="bar"`) صار مهجوراً (N4) — مدخل اللوحة زر القائمة (K4).

## حالات القائمة (9.0)

`ContextBar.states.ts`: default، mainScreenSwitcher، subScreenBack، scrolledHairline، notScrolled، mainVariant، mainTabletMargin، mainFlushPair.

## مثال

```tsx
import { ContextBar, IconButton, AskButton, NotificationsButton, t } from '@micro/ds';

// الشاشة الرئيسية (K1.1): القائمة، المربع (البحث)، «اسأل»، الإشعارات
<ContextBar
  variant="main"
  label={t('title.finance')}
  leading={<IconButton icon={<MenuIcon />} label={t('sr.menu')} onPress={openPanel} />}
  search={{ onQueryChange: runSearch, onSubmit: commitSearch, onCancel: clearSearch }}
  searchState={state}
  results={<ResultsList items={results} />}
  recent={recents}
  onRecentPress={commitRecent}
  onRecentRemove={dropRecent}
  applied={appliedQuery}
  onClearApplied={clearApplied}
  trailing={<><AskButton showLabel={false} onPress={openAsk} /><NotificationsButton value={n} onPress={openN} /></>}
  caption={scrolled}
/>

// الشاشة الفرعية: رجوع، المربع، «اسأل»، و«⋯» حين للكائن أفعالاً ثانوية (القرار 35)
<ContextBar
  label="حجز 1042"
  leading={<IconButton icon={<BackIcon />} label={t('sr.back')} onPress={goBack} />}
  onMore={openObjectActions}
  trailing={<AskButton showLabel={false} onPress={openAsk} />}
/>
```
