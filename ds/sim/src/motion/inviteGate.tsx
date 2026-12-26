/**
 * motion/inviteGate.tsx — دعوة «اسأل» بعد MICRO-R6 (القرار 93 — أمر
 * المالك 26/12/2026): «invite مرة أو مرتين في اليوم: الأولى بعد 3
 * ثوانٍ بلا لمس في أول ظهور لـ«مشروعي الآن»، والثانية بعد 6 ساعات
 * على الأقل. تحل محل شروط ح41 القديمة».
 *
 * البوابة (جانب التطبيق — r6 §5: «المواعيد كلها من التطبيق»): أول
 * ظهور لـ«مشروعي الآن» في اليوم يبدأ **انتظار الهدوء** — 3 ثوانٍ بلا
 * لمس (أي لمسة أو تمرير أو مفتاح يعيد العدّ — ق1 القديمة نفسها، أُبقي
 * انتظار الهدوء)، فإذا تمّ سلّحت `ui.inviteArmed` **فتلعب الحركة من
 * المكوّن فوراً** (AskButton الجديد: invite يعني «العب الآن»)، ولا هدوء
 * خلال `motion.brand.invite.max-wait` يلغي الانتظار كله — لم تُلعب،
 * فلا يُسجّل شيء.
 *
 * الآلة معزولة عن ضجيج الحالة (نمط AskWatcher نفسه): الأثر يعتمد على
 * مفتاح الدخول وحده (المالك على «مشروعي الآن» أم لا) لا على كائن
 * الحالة كله — فتغيير عابر (توست، مراقب، تجديد شاشة) لا يقتل الهدوء،
 * والخروج من «مشروعي الآن» وحده يلغيه. الشروط اللحظية (لا ورقة مفتوحة،
 * ولا تفكير جارٍ، وprofile standard) تُفحص قبل البدء وعند اللعب معاً
 * من أحدث حالة (stateRef) — نظافة «لا حركة أخرى في الوقت نفسه».
 *
 * الثانية: دخول لاحق في اليوم نفسه بعد 6 ساعات على الأقل من لحظة
 * الأولى (lastInviteAt) — نفس الهدوء. وضع التقييم (البند 9 القديم):
 * يبدأ الانتظار في **كل** دخول بتخطي قواعد اليوم والساعات (الهدوء
 * وشروط اللحظة تبقى).
 *
 * البطاقة تحت الزر (r6 §3): `<MicroLogoTip>` في أول يومين، مرة في
 * اليوم، تفتح في اللحظة نفسها التي تبدأ فيها الدعوة (تظهر عند 1000
 * وتبقى 6000 — المكوّن نفسه)، وتحل محل inviteTip القديم. تُرسم في
 * parts.tsx (عنصر position:relative بعرض الشاشة) ومرساتها askMarkRef.
 */

import { useEffect, useRef } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { todayISO } from '../state/clock';
import { MOTION } from './tokens';

/** الثانية بعد 6 ساعات على الأقل من الأولى — رقم واحد في مكان واحد. */
export const SECOND_INVITE_GAP_MS = 6 * 60 * 60 * 1000;

export function InviteGate() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // أحدث حالة تُقرأ لحظة اللعب — الإسناد في أثر بلا قائمة (نمط البيت)،
  // وكل مستهلكيه مؤقتات وأحداث بعد الالتزام فلا يقرأ قديماً.
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  });

  // مفتاح الدخول وحده: «المالك على «مشروعي الآن»» — الأثر يعيش معه،
  // فالخروج منه يلغي الانتظار وكل تغيير عابر آخر لا يمسه.
  const onToday = state.role === 'owner' && state.ui.screen === 'today';
  useEffect(() => {
    if (!onToday) return undefined;
    const s = stateRef.current;
    // الشروط اللحظية قبل البدء (لا ورقة، ولا تفكير، وprofile).
    if (s.ui.sheet !== null || s.ui.askPending !== null || s.toggles.driverMode) return undefined;
    if (s.ui.inviteArmed) return undefined;
    const today = todayISO();
    const eligible = s.toggles.evaluation
      || inviteTodayOk(today, { lastInviteDay: s.lastInviteDay, lastInviteAt: s.lastInviteAt });
    if (!eligible) return undefined;

    // انتظار الهدوء: 3 ثوانٍ بلا لمس، أي تفاعل يعيد العدّ. السقف واحد
    // لكل دخول (ق1): لا هدوء خلال max-wait من لحظة الدخول يلغي
    // الانتظار كله (لم تُلعب — لا سلاح ولا تسجيل)، فمواته يقتل الآلة.
    const timers: number[] = [];
    let quietT = 0;
    let cancelled = false;
    const momentStillOk = () => {
      const now = stateRef.current;
      return (
        now.ui.sheet === null &&
        now.ui.askPending === null &&
        !now.toggles.driverMode
      );
    };
    const startQuiet = () => {
      if (cancelled) return;
      window.clearTimeout(quietT);
      quietT = window.setTimeout(() => {
        // السلاح قائم أصلاً (لعبت الدعوة): لا شيء يُعاد.
        if (stateRef.current.ui.inviteArmed) return;
        if (!momentStillOk()) {
          // ورقة فتحت فوق الصفحة: جولة هدوء جديدة — والسقف الأصلي باق.
          startQuiet();
          return;
        }
        dispatch({ type: 'invite/arm', day: todayISO() });
      }, MOTION.brand.invite.idle);
      timers.push(quietT);
    };
    const maxWaitT = window.setTimeout(() => {
      // ق1: لا هدوء خلال max-wait — إلغاء كامل بلا تسجيل.
      cancelled = true;
      window.clearTimeout(quietT);
      timers.length = 0;
    }, MOTION.brand.invite['max-wait']);
    timers.push(maxWaitT);
    const onInteract = () => {
      startQuiet();
    };
    window.addEventListener('pointerdown', onInteract, true);
    window.addEventListener('scroll', onInteract, true);
    window.addEventListener('keydown', onInteract, true);
    startQuiet();
    return () => {      window.removeEventListener('pointerdown', onInteract, true);
      window.removeEventListener('scroll', onInteract, true);
      window.removeEventListener('keydown', onInteract, true);
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
    };
  }, [onToday, dispatch]);

  return null;
}

/** قواعد اليوم الجديدة (مرة أو مرتين، والثانية بعد 6 ساعات) — نقية
 *  ومختبرة (inviteGate.test.tsx). وضع التقييم يخطّيها وحده. */
export function inviteTodayOk(
  today: string,
  rec: { lastInviteDay: string | null; lastInviteAt: number | null },
  now: number = Date.now(),
): boolean {
  if (rec.lastInviteDay !== today) return true; // الأولى اليوم
  // يومها لُعبت مرة: الثانية بعد 6 ساعات على الأقل من لحظتها.
  if (rec.lastInviteAt === null) return false; // لحظة مجهولة (لقطة قديمة): آمن
  return now - rec.lastInviteAt >= SECOND_INVITE_GAP_MS;
}
