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
