/**
 * motion/inviteGate.tsx — سلاح ح41 (ملحق الحركة 1.1 §3، جانب التطبيق):
 * عند دخول «مشروعي الآن» (أول ظهور لليوم بأهلية الملحق) يسلّح الدعوة —
 * `ui.inviteArmed` — فيمرر AskButton `invite` فتنتظر المكتبة الهدوء 3000
 * وتلعب مرة واحدة ثم `onInviteEnd` يسجّل يومها (مرة في اليوم كحد أقصى).
 *
 * **وضع التقييم (أمر المالك، البند 9):** مفعّلًا — تُسلَّح في **كل** دخول
 * لـ«مشروعي الآن» بتخطي قواعد الأيام (التثبيت/7 أيام/3 أيام/مرة في اليوم)؛
 * وشروط اللحظة (لا ورقة مفتوحة، والتفكير ليس في loading، وprofile
 * standard) تبقى — هي نظافة «لا حركة أخرى في الوقت نفسه» (3.4) لا أهلية
 * يومية. وإطفاؤه: أهلية الملحق كاملة عبر `inviteEligible`.
 *
 * الأهلية نفسها دوال نقية بساعة مصطنعة (state/inviteEligibility، ق5)
 * ومختبرة ولو كان وضع التقييم مفعّلًا.
 */

import { useEffect, useRef } from 'react';
import { useSim, useSimDispatch } from '../state/store';
import { inviteDayRulesOk } from '../state/inviteEligibility';
import { todayISO } from '../state/clock';

export function InviteGate() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // المشاهدة السابقة (null = أول تشغيل للبوابة — دخول أيضًا): الدخول
  // «صار المالك على «مشروعي الآن» ولم يكن عليه» — دورة الأدوار وشاشة
  // الإقلاع الأولية معًا.
  const prev = useRef<{ role: string | null; screen: string } | null>(null);

  useEffect(() => {
    const before = prev.current;
    prev.current = { role: state.role, screen: state.ui.screen };
    const onToday = state.role === 'owner' && state.ui.screen === 'today';
    const wasOnToday = before?.role === 'owner' && before.screen === 'today';
    if (!onToday || wasOnToday) return;
    // الشروط اللحظية تبقى في الوضعين (لا ورقة، ولا تفكير، وprofile).
    const moment = {
      profile: state.toggles.driverMode ? ('driver' as const) : ('standard' as const),
      sheetOpen: state.ui.sheet !== null,
      askLoading: state.ui.askPending !== null,
    };
    if (moment.sheetOpen || moment.askLoading || moment.profile !== 'standard') return;
    const today = todayISO();
    const record = {
      installDay: state.installDay,
      askOpenDays: state.askOpenDays,
      lastInviteDay: state.lastInviteDay,
    };
    // وضع التقييم: كل دخول (تخطي قواعد الأيام) — وإلا أهلية الملحق كاملة.
    const ok = state.toggles.evaluation || inviteDayRulesOk(today, record);
    if (ok) dispatch({ type: 'invite/arm' });
  }, [state, dispatch]);

  return null;
}
