# AskButton

الحالة: مسودة

بلاطة Ask Micro في الشريط (MAIN-SCREENS-1.1 §1.2، والموجز 9.1 و4.2(1) و23.24(2)، وملحق الحركة 1.1 §2/§3).

## متى تُستخدم

- في نهاية `ContextBar` في كل الشاشات: آخر عنصر، في الزاوية.
- يفتح لوحة Ask (ورقة في التطبيق المضيف). الضغط المطول = تسجيل صوتي مباشر (يراجع المستخدم النص قبل الإرسال — 1.8).
- `showLabel` حتى أول استعمال، ثم يمرر التطبيق `false` («يحفظ أنه حدث» — الذاكرة للتطبيق).
- `invite` مسلّحة من التطبيق (شروط الأهلية وسجلها عنده — `InviteGate` في المحاكاة): المكوّن ينتظر هدوء الصفحة ثم يلعب مرة واحدة.

## الشكل

- **بلاطة مرئية 40** (`size.bar-button` — 7.2: `size.ask-button` اسم بديل له، والمصدر `bar-button`) خلفية `surface`، حدّ `hairline` بلون `surface-edge`، و`radius.md`، داخل **منطقة لمس 48×48 فعلية** (قرار المالك 2026-12-06: الحكم بمنطقة اللمس الفعلية).
- **الرمز 24** (`size.icon-24`) بألوانه الأصلية (الوحدات الأربع بلوني `brand-logo`/`brand-signal`/`brand-data`).
- **نقطة غير المقروء:** 6px (`size.dot-ask`) بلون `brand-anchor` في **المركز الفارغ للرمز** — على مرساة الرمز نفسه فتبقى عليه داخل الكبسولة.
- **الكبسولة (`showLabel`):** ارتفاع 40، حشوة البداية 8 والنهاية 12، الرمز ثم 8 ثم «اسأل» بـ`label-strong` بلون `text-primary` — ولا تسمية إن كان عرض الشريط أقل من 360 (ق2). بعد إسقاط `showLabel` تنطوي التسمية وحدها (exit.sm) وتأخذ البلاطة عرضها الجديد.
- الضغط ح02 على البلاطة كلها (scale 0.96 + `surface-pressed`، إلغاء 8px)، والدخول بلوحة المفاتيح (Enter/Space — 23.2).
- **الدعوة (ح41):** مع `invite` ينتظر المكوّن هدوء الصفحة 3000 (أي `pointerdown`/`scroll`/`keydown` يعيد العدّ)، وإن لم يتحقق خلال 20000 أُلغيت (`onInviteEnd(false)` — ق1). عند الهدوء تُلعب مرة واحدة: لفة −360 على الرمز في 1200 بـmove والوحدات تتباعد 24 ثم تلتئم (0/35/65/100 — التراكوتا آخرًا +80) ثم `onInviteEnd(true)`. الضغط أثناءها يفتح Ask فورًا والرمز يعود في xs، وتقليل الحركة يترك التوقيتات بخلفية البلاطة تتلوّن مرة.
- الحلقة: `:focus-visible` فقط.

## الخصائص (23.18)

`selected` (نقطة غير المقروء)، `onPress` (فتح Ask)، `onLongPress` (التسجيل الصوتي)، `showLabel` (تسمية «اسأل»)، `invite` (الدعوة مسلّحة)، `onInviteEnd(played)` (نهايتها)، `inviteAllowed()` (شروط التطبيق اللحظية لحظة اللعب).

## حالات القائمة (9.0)

`AskButton.states.ts`: default، pressed، focused، unreadDot، labeled، labelFold، inviteWaiting، invitePlaying، longPressRecording.

## تلميح «اسأل مايكرو» (K1.5 من المعيار 4.0)

بعد لفة الدعوة كاملة (`onInviteEnd(true)`) وبتمرير `inviteTip` (نص المضيف: «اسأل مايكرو») مع `inviteTipAllowed={true}`، تظهر فقاعة تسمّي الرمز:

- **الخصائص:** `inviteTip` (النص)، `inviteTipAllowed` (بوابات المضيف: المرات والتوقفات — K1.5.2)، و`onInviteTipEnd(reason)` تُطلق مرة واحدة لكل فقاعة: `timeout` · `dismissed` · `opened` · `blocked` · `interrupted`. **المكتبة لا تحفظ شيئاً** — المضيف يحفظ عدّه من `onInviteTipEnd` و`onInviteEnd`.
- **الموانع (K1.5.1) تمنع الظهور (`blocked`):** بحواس المكتبة — حقل مركّز، الصفحة ليست في أعلاها (أكثر من 8)، بحث الشريط موسّع، طبقة حقيقية مفتوحة (ورقة/لوحة جانبية/Toast/حوار عناصرُها الثابتة المرئية بتشريح المكتبة نفسه)، وانقطاع الاتصال؛ وحالة تظهر أثناء العرض تقطعه فوراً (`interrupted`). وما تعرفه الشاشة وحدها — هيكل التحميل، الحفظ الجاري، يوم التثبيت، حركة الفتح، التفكير داخل «اسأل مايكرو» المفتوح أصلاً — يمرّ عبر `inviteTipAllowed` وبوابات `inviteAllowed` عند اللفة (كما في K1.5.2).
- **الحماية (K1.5.4):** قبل الظهور تفحص المكتبة مستطيل الجسم بخمس نقاط (`document.elementsFromPoint`) — تحت أي نقطة عنصر قابل للضغط أو قيمة (Money/Metric/HeroSurface) لا تظهر (`blocked`). هذا يحمي كل شاشة وكل حجم خط بلا قوائم استثناء.
- **الخروج (K1.5.3):** مرور `motion.brand.invite.tip-ms` (5000) = `timeout`؛ لمسة خارجها أو تمرير أو مفتاح = `dismissed` **واللمسة تصل هدفها كاملة**؛ الضغطة المقصودة عليها (بعد `quality.invite-tip-tap-guard-ms` من ظهورها، وpointerup على جسمها، وحركة أقل من `motion.press-cancel-px`) أو على الزر نفسه = `opened` وتفتح «اسأل مايكرو».
- **الشكل (K1.5.4):** `brand-anchor` بنص `on-anchor`، `type.micro`، حشوة 4/8، `radius.sm`، سهم 8 نحو مركز الرمز، ارتفاع 24، `elevation.float` و`layer.toast`، بلا غشاء ولا زر إغلاق. منطقة الضغط جسمها تحت منطقة لمس الشريط فقط — الجزء الأعلى والسهم يمرّران اللمس (`pointer-events: none`).
- **الحركة (K1.5.5/1.5.6):** اللفة أولاً ثم الفقاعة (شفافية وإزاحة 4 نحو الرمز على `motion.duration.sm`)؛ تقليل الحركة: شفافية وحدها بلا إزاحة. الفقاعة `aria-hidden` — قارئ الشاشة يسمع اسم الزر («اسأل مايكرو»، القرار 22) لا الفقاعة (Y2).

## النقل من المحاكاة (سجل النقل في REPORT-MOTION)

هذا الشكل هو النموذج المؤقت نفسه (`ds/sim/src/motion/askButton.tsx`) بنفس الأسماء والخصائص — عند اعتماده تُحذف نسخة المحاكاة، وتوكنات الدعوة تسكن `ds/src/motion/tokens.ts` و`ds/src/motion/motion.css`.

## مثال

```tsx
import { AskButton } from '@micro/ds';

<AskButton
  selected
  showLabel
  onPress={openAsk}
  onLongPress={recordVoice}
  invite={inviteArmed}
  onInviteEnd={(played) => logInvite(played)}
  inviteAllowed={() => noSheetOpen && !thinking}
/>
