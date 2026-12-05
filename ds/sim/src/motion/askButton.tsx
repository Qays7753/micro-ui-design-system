/**
 * motion/askButton.tsx — نموذج AskButton المعدَّل (ملحق الحركة 1.1 §2/§3)
 * **بنفس الأسماء والخصائص التي ستدخل المكتبة** (`showLabel`، و`invite`،
 * و`onInviteEnd(played)`) — تغيير مكوّن لا حركة: المصدر عيب المكوّن في
 * ds/src ولا يُعدَّل هناك من المحاكاة؛ المسجَّل «للوكيل الأول» في
 * DIAGNOSIS-PHONE.md و«سجل النقل» في REPORT-MOTION.md.
 *
 * 1. البلاطة المرئية: 40×40 (`size.ask-button`) داخل زرٍ منطقة لمسه
 *    48×48 فعلية (الحشوة 4×2 — قرار المالك 2026-12-06: الحكم بمنطقة
 *    اللمس الفعلية)، خلفية surface، حد hairline بلون surface-edge،
 *    وr-md 12؛ وفي وسطها MicroSymbol بمقاس `size.ask-button-symbol` 24
 *    بألوانه الأصلية.
 * 2. الموسّع `showLabel`: كبسولة بارتفاع 40 وr-md، حشوة البداية 8
 *    والنهاية 12، الرمز 24 ثم 8 ثم «اسأل» label-strong بلون text-primary.
 *    لا تسمية إن كان عرض ContextBar أقل من 360 (ق2).
 * 3. التسمية تظهر حتى أول فتح لـAskPanel ثم تنطوي إلى الأبد (التطبيق
 *    يمرر showLabel=false — «يحفظ أنه حدث»). الانطواء exit.sm على
 *    التسمية فقط (opacity) والبلاطة تأخذ عرضها عند إغلاق اللوحة.
 * 4. نقطة غير المقروء 6px في مركز الرمز (MicroSymbol unread) — داخل
 *    فراغ المركز عند 24.
 * 5. الضغط ح02 على البلاطة كلها (scale 0.96 + pressed، إلغاء 8px)
 *    والضغط المطول = التسجيل الصوتي المباشر (9.1)؛ والتفكير ح35 على
 *    رمزها بجسر data-sim-ask-loading القائم.
 * 6. قارئ الشاشة: «اسأل Micro» ومع النقطة «اسأل Micro، فيه جواب جديد».
 * 7. ح41 الدعوة: مع `invite` تنتظر المكتبة هدوء `invite.idle` 3000 بلا
 *    pointerdown ولا scroll ولا keydown في الصفحة (أي تفاعل يعيد العدّ)،
 *    فإن لم يتحقق الهدوء خلال `invite.max-wait` 20000 تُلغى:
 *    `onInviteEnd(false)`. وعند الهدوء تلعب مرة واحدة 1280: الدوران
 *    −360 على svg في 1200 بـmove، والوحدات تتباعد 24 ثم تلتئم (التراكوتا
 *    آخراً 1280) — وضغط الزر أثناء الحركة يفتح Ask فوراً والرمز يعود
 *    في xs، وكذلك paused أو انتقال الشاشة، ثم `onInviteEnd(false)`.
 *    تقليل الحركة: بلا دوران ولا إزاحة — خلفية البلاطة تتلوّن مرة.
 *
 * عند النقل: يدخل `ds/src/components/AskButton/` (الشكل والتسمية) و
 * `ds/src/motion/` (انتظار الهدوء والتنفيذ) ويُحذف هذا النموذج.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MicroSymbol } from './MicroSymbol';
import { MOTION } from './tokens';

/** نصوص الملحق §2-7 (مفاتيح المكتبة عند النقل: ask.label وغيرها). */
export const ASK_TEXTS = {
  'ask.label': 'اسأل',
  'ask.button_name': 'اسأل Micro',
  'ask.unread': 'فيه جواب جديد',
} as const;

/** مهلة الضغط المطول (9.1 — التسجيل الصوتي المباشر). */
const LONG_PRESS_MS = 500;

export interface AskButtonProps {
  /** نقطة غير المقروء (4.2). */
  selected?: boolean;
  onPress?: () => void;
  /** الضغط المطول = التسجيل الصوتي المباشر (9.1). */
  onLongPress?: () => void;
  /** §2-2: تسمية «اسأل» بجانب الرمز (التطبيق يوقفها بعد أول فتح Ask). */
  showLabel?: boolean;
  /** §3: الدعوة مسلّحة — المكتبة تنتظر الهدوء ثم تلعب مرة واحدة. */
  invite?: boolean;
  /** §3: نهاية الدعوة (لُعبت true / أُلغيت false). */
  onInviteEnd?: (played: boolean) => void;
  /** §3 (تطبيق): شروط لحظية تُعاد فحصها لحظة اللعب (لا ورقة مفتوحة،
   *  والتفكير ليس في loading) — false يعيد انتظار الهدوء. */
  inviteAllowed?: () => boolean;
  className?: string;
  id?: string;
}

type InvitePhase = 'idle' | 'waiting' | 'playing';

export function AskButton({
  selected = false,
  onPress,
  onLongPress,
  showLabel = false,
  invite = false,
  onInviteEnd,
  inviteAllowed,
  className,
  id,
}: AskButtonProps) {
  // §2-2 — لا تسمية إن كان عرض شريط السياق أقل من 360 (ق2) — القياس عند
  // التركيب وعند تغيّر النافذة (خط 200% يغيّر العرض الفعلي كذلك).
  const [wide, setWide] = useState(true);
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const measure = () => {
      const bar = rootRef.current?.closest('.mds-context-bar');
      const w = bar
        ? bar.getBoundingClientRect().width
        : (rootRef.current?.closest('.sim-screen')?.getBoundingClientRect().width ?? 390);
      setWide(w >= 360);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // ── ح41 الدعوة (§3) — انتظار الهدوء ثم اللعب مرة واحدة ──
  // «waiting» مشتقة من السلاح نفسه (بلا setState في التأثير)، و«playing»
  // حالة يكتبها مؤقت الهدوء لا التأثير — والمرآة تتحدث بعد الإيثار
  // (نمط askWatcher) لقراءة المعالجات اللحظية.
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(false);
  useEffect(() => {
    playingRef.current = playing;
  });
  // انتهت محاولة هذا السلاح (لُعبت أو أُلغيت): «مرة واحدة لكل invite» —
  // لا إعادة حتى يرفع المضيف السلاح من جديد. هبوط السلاح يصفّر الانتهاء
  // بتعديل حالة وقت الرسم بالنمط الموثق (screenPresence نفسه — بلا مرجع).
  const [ended, setEnded] = useState(false);
  const [prevInvite, setPrevInvite] = useState(invite);
  if (prevInvite !== invite) {
    setPrevInvite(invite);
    if (!invite) setEnded(false);
  }
  const armedRef = useRef(false);
  const phase: InvitePhase = !invite || ended ? 'idle' : playing ? 'playing' : 'waiting';
  const timers = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(
    (played: boolean) => {
      clearTimers();
      // الرمز يعود إلى أصله: الطبيعي بعد اكتمال اللفة (−360 ≡ 0 — ق3)،
      // وعند القطع بالضغط: من الزاوية الحالية في xs (ملحق 3.5 (2)).
      const svg = btnRef.current?.querySelector('svg');
      if (svg) {
        if (!played) {
          const mid = getComputedStyle(svg).transform;
          svg.style.transition = 'none';
          svg.style.transform = mid === 'none' ? '' : mid;
          void svg.getBoundingClientRect();
          svg.style.transition = `transform ${MOTION.duration.xs}ms var(--ds-motion-ease-micro, ease)`;
          svg.style.transform = 'rotate(0deg)';
        } else {
          svg.style.transition = 'none';
          svg.style.transform = '';
        }
      }
      setPlaying(false);
      playingRef.current = false;
      armedRef.current = false;
      setEnded(true);
      onInviteEnd?.(played);
    },
    [clearTimers, onInviteEnd],
  );

  useEffect(() => {
    if (!invite) return undefined;
    // مسلّحة: انتظار الهدوء — أي pointerdown/scroll/keydown يعيد العدّ؛
    // ولا لعب إن لم يتحقق الهدوء خلال max-wait (ق1).
    armedRef.current = true;
    let quietT = 0;
    const scheduleQuiet = () => {
      quietT = window.setTimeout(() => {
        // شروط التطبيق اللحظية عند لحظة اللعب (لا ورقة، ولا تفكير).
        if (inviteAllowed && !inviteAllowed()) {
          timers.current.push(scheduleQuiet());
          return;
        }
        startPlay();
      }, MOTION.brand.invite.idle);
      return quietT;
    };
    const startPlay = () => {
      setPlaying(true);
      playingRef.current = true;
      // §3 الخصائص — الدوران على svg نفسه: −360 في 1200 بـmove (دورة
      // واحدة متصلة عكس عقارب الساعة كما ح35)، والإزاحة على الوحدات CSS.
      const svg = btnRef.current?.querySelector('svg');
      if (svg) {
        svg.style.transition = `transform ${MOTION.brand.invite.ms}ms var(--ds-motion-ease-move, ease)`;
        svg.style.transform = `rotate(${MOTION.brand.invite.turn}deg)`;
      }
      // اللعب مرة واحدة لكل سلاح (§3 التكرار): 1280 ثم onInviteEnd(true).
      const total = MOTION.brand.invite.ms + MOTION.brand.invite['signal-extra'];
      timers.current.push(window.setTimeout(() => finish(true), total + 20));
    };
    const onInteract = () => {
      if (!armedRef.current || playingRef.current) return;
      window.clearTimeout(quietT);
      timers.current.push(scheduleQuiet());
    };
    const onHide = () => {
      // paused أو مغادرة التبويب: القطع (§3 القطع) — أُلغيت لا لُعبت.
      if (armedRef.current && document.hidden) finish(false);
    };
    timers.current.push(scheduleQuiet());
    timers.current.push(
      window.setTimeout(() => {
        if (armedRef.current && !playingRef.current) finish(false); // ق1: بعد 20000
      }, MOTION.brand.invite['max-wait']),
    );
    window.addEventListener('pointerdown', onInteract, true);
    window.addEventListener('scroll', onInteract, true);
    window.addEventListener('keydown', onInteract, true);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener('pointerdown', onInteract, true);
      window.removeEventListener('scroll', onInteract, true);
      window.removeEventListener('keydown', onInteract, true);
      document.removeEventListener('visibilitychange', onHide);
      clearTimers();
      // القطع بالتفكيك (انتقال الشاشة) — بلا onInviteEnd (المكوّن يرحل).
      armedRef.current = false;
      playingRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invite]);

  // §2-5 — الضغط ح02 على البلاطة كلها: scale 0.96 فور النزول وإلغاؤه
  // بتحريك 8px؛ والضغط المطول (9.1) يفتح التسجيل بلا نقرة بعده.
  const [pressed, setPressed] = useState(false);
  const downAt = useRef<{ x: number; y: number } | null>(null);
  const lpTimer = useRef<number | null>(null);
  const longFired = useRef(false);
  const clearLp = useCallback(() => {
    if (lpTimer.current !== null) {
      window.clearTimeout(lpTimer.current);
      lpTimer.current = null;
    }
  }, []);
  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      downAt.current = { x: e.clientX, y: e.clientY };
      longFired.current = false;
      setPressed(true);
      if (onLongPress) {
        lpTimer.current = window.setTimeout(() => {
          lpTimer.current = null;
          longFired.current = true;
          downAt.current = null;
          setPressed(false);
          onLongPress();
        }, LONG_PRESS_MS);
      }
    },
    [onLongPress],
  );
  const endPress = useCallback(() => {
    clearLp();
    downAt.current = null;
    setPressed(false);
  }, [clearLp]);
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const d = downAt.current;
      if (!d) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > MOTION['press-cancel-px']) endPress();
    },
    [endPress],
  );
  // الإطلاق على pointerup (usePress Pointer-only نفسه — النقر الصناعي
  // click لا يُطلق شيئًا)، والإلغاء إن سبقه تحريك 8px أو ضغط مطول.
  const onPointerUp = useCallback(() => {
    const wasDown = downAt.current !== null;
    const wasLong = longFired.current;
    endPress();
    if (!wasDown || wasLong) {
      longFired.current = false;
      return;
    }
    if (playingRef.current) finish(false);
    onPress?.();
  }, [endPress, finish, onPress]);
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      // قارئ الشاشة ولوحة المفاتيح: Enter/Space يطلقان الضغط (23.2).
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (playingRef.current) finish(false);
      onPress?.();
    },
    [finish, onPress],
  );

  const label = wide && showLabel;
  const classes = ['sim-ask-anchor', className].filter(Boolean).join(' ');
  return (
    <span
      ref={rootRef}
      id={id}
      className={classes}
      data-sim-ask-tile=""
      data-sim-invite={phase === 'idle' ? undefined : phase}
    >
      <button
        ref={btnRef}
        type="button"
        className="sim-ask-tile-btn"
        data-sim-ask-labeled={label ? '' : undefined}
        aria-label={
          selected
            ? `${ASK_TEXTS['ask.button_name']}، ${ASK_TEXTS['ask.unread']}`
            : ASK_TEXTS['ask.button_name']
        }
        data-pressed={pressed ? '' : undefined}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={endPress}
        onPointerLeave={endPress}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
      >
        <span className="sim-ask-tile-face">
          <MicroSymbol size={24} motion="none" unread={selected} />
          {label ? <span className="sim-ask-label">{ASK_TEXTS['ask.label']}</span> : null}
        </span>
      </button>
    </span>
  );
}
