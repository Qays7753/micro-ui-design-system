/**
 * motion/arrival.tsx — ح32 «أول فتح بعد التثبيت» وح33 «كل فتح بعد ذلك»
 * **بعد ملحق الحركة 1.1** (يتقدم على 1.0 فيما يذكره): طبقة ثابتة بملء
 * الشاشة على `layer.brand` 80 بخلفية canvas وفي وسطها **الشعار العربي
 * الكامل** بصندوق 240×75 (§1.1) — إطارها الأول يطابق صورة البدء الثابتة
 * حرفيًا (ق1: مستطيل `ar-symbol-position` = (W÷2+57.37، H÷2−20.14، 42.35)
 * ±0.5px).
 *
 * **ح32 (first-launch، ملحق 1.1 §1.3):**
 *  - الدخول أندرويد فقط: الطبقة كلها opacity 0→1 في xs 120 قبل المرحلة أ
 *    (iPhone بلا دخول — الطبقة تطابق صورة البدء). أندرويد يزيح كل الفازات
 *    120 كاملة.
 *  - أ. الانفصال 0–240: الوحدات الأربع إزاحة خارجية 0→16 وحدة شبكة
 *    بـ`move` معًا، والاسم ثابت. (الوحدة هنا وحدة شبكة الرمز 192 — عند
 *    42.35px يساوي 16×42.35÷192 ≈ 3.53px؛ قوس الملحق «2.53px» لا يطابق
 *    هندسة الملف 192 وحدة — المسجَّل في REPORT-MOTION «يحتاج قرار المالك».)
 *  - ب. الالتئام 240–640: كل وحدة 16→0 في 240 بـ`micro`، التأخير من 240:
 *    left 0، top 40، bottom 80، right 160 (التراكوتا آخر ما يستقر).
 *  - ج. الخروج والطيران 640–1000: الاسم opacity 1→0 في exit.sm 120
 *    **بلا حركة**؛ الرمز من مركزه إلى مركز رمز الهدف و`scale(42.35→24)`
 *    أي 0.5666 في 360 بـ`micro`؛ خلفية الطبقة 1→0 في 200 (640–840)؛
 *    بلاطة AskButton opacity 0→1 في xs (880–1000)؛ تسمية «اسأل» إن ظهرت
 *    بعد 1000 بـsm.
 *  - النهاية عند 1000: رمز الزر ظاهر، الطبقة تُحذف، `onArrivalEnd`.
 *
 * **الزائر:** الشعار كله يطير كجسم واحد (الاسم لا يختفي) من صندوقه إلى
 * صندوق الشعار في `GuestShell` الحقيقي (أ و ب كما هما، ج 640–1000 بـ`micro`) —
 * الهدف علامة الغلاف (`data-ds-check="guest-mark"` أو `data-sim-guest-logo`)؛
 * إن لم يوجد (تحميل بارد بلا غلاف الزائر بعد) يخفت الشعار كله مع
 * الطبقة بلا طيران، والمسجَّل في REPORT-MOTION.
 *
 * **ح33 (handoff، ملحق 1.1 §1.4):** المرحلة ج وحدها من 0: الاسم 1→0 في
 * 120، والرمز يطير 360، والخلفية 1→0 في 200، والبلاطة 0→1 في xs من 240
 * إلى 360. `onArrivalEnd` عند 360 (iPhone) و480 (أندرويد، مع الدخول 120
 * قبلها). اللمس يمر من 0 (pointer-events:none مع الطيران).
 *
 * الخفيف وتقليل الحركة: الطبقة كلها opacity 1→0 في xs، والهدف ظاهر من
 * البداية (بلا أ/ب/ج ولا طيران ولا دخول أندرويد).
 *
 * عند النقل: أداة `ds/src/motion/arrival.tsx` كما هي (جزء التطبيق — ت4).
 */

import { useEffect, useRef, useState } from 'react';
import { Lockup, LOCKUP_GEOMETRY } from './Lockup';
import { MOTION } from './tokens';
import { BRAND_FLIGHT_START } from './symbol-metrics';

export type ArrivalKind = 'first-launch' | 'handoff';
/** مضيف الطبقة: زر Ask (الأدوار) أو شعار الزائر (GuestShell). */
export type ArrivalHost = 'ask' | 'guest';

export interface SymbolArrivalProps {
  kind: ArrivalKind;
  /** مضيف الطبقة: يعرف هل يطير الرمز وحده أم الشعار كله. */
  host?: ArrivalHost;
  /** الغرض: مستطيل الهدف — رمز AskButton أو صندوق شعار الزائر. */
  getTargetRect: () => DOMRect | null;
  /** مرساة العلامة (نقل التصليح — AskButton): الغلاف الذي يُعلم بعقد
   *  دخول البلاطة data-ds-ask-tile-in. بلا هذه الدالة يُستعام أول
   *  [data-sim-ask-target] في الصفحة — المختبر يمرر غلافه بنفسه
   *  فلا تُعلم بلاطة الشاشة خلفه. */
  getTargetAnchor?: () => HTMLElement | null;
  onArrivalEnd: () => void;
}

/**
 * مقياس وحدة شبكة الرمز داخل الملف إلى بكسل الشاشة عند مقاس العرض W:
 * الرمز في الملف 192 وحدة داخل `ar-symbol-position` فواحدته تتبع مقاسه
 * المرئي (42.35 عند صندوق 240) — CSS px داخل SVG = وحدات محلية.
 */
export const SYMBOL_UNITS = 192;

/** أندرويد الشبيه؟ (الدخول 120 قبل المرحلة أ — iPhone بلا دخول). */
function androidLike(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  return !/iPhone|iPad|iPod/.test(ua);
}

/**
 * التحويل الأساسي لعنصر `ar-symbol-position` المُعاد إنتاجه في CSS (يغلب
 * صفة transform الخاصة بالمجموعة — قيمها نفسها من الملف حرفيًا:
 * `translate(945 52) scale(1.270833)`).
 */
export const SYMBOL_BASE_TRANSFORM = 'translate(945px, 52px) scale(1.270833)';

/**
 * تحويل الطيران على `ar-symbol-position` بنظام إحداثيات المجموعة نفسه:
 * الهدف (مستطيل رمز الزر في الشاشة) يُحوَّل عكسيًا عبر سلسلة التحويل
 * (المجموعة → lockup-ar → viewBox → الشاشة) فتستقر الوحدة (96,96) على
 * مركز الهدف بالمقاس المطلوب — مستقلة عن موضع الصندوق وحجم النافذة.
 */
export function symbolFlightTransform(target: {
  left: number;
  top: number;
  width: number;
  height: number;
}, boxLeft: number, boxTop: number): string {
  const k = LOCKUP_GEOMETRY.box.w / 1440;
  const lockupScale = 1.041497;
  const groupScale = 1.270833;
  // الرمز المرئي عند الإطار 0: مقاسه 42.35 والمطلوب مقاس الهدف.
  const f = (target.width / LOCKUP_GEOMETRY.symbol.size) * groupScale;
  // مركز الهدف على الشاشة → مركز viewBox → مركز lockup-ar → مركز المجموعة.
  const cxBox = (target.left + target.width / 2 - boxLeft) / k;
  const cyBox = (target.top + target.height / 2 - boxTop) / k;
  const qx = (cxBox - 80) / lockupScale - 96 * f;
  const qy = (cyBox - 50) / lockupScale - 96 * f;
  return `translate(${qx}px, ${qy}px) scale(${f})`;
}

/**
 * الشعار كله يطير (الزائر): تحويل على غلاف الصندوق في نظام الشاشة —
 * scale = عرض الهدف ÷ 240 ومن مركز الصندوق إلى مركز الهدف.
 */
export function lockupFlightTransform(target: {
  left: number;
  top: number;
  width: number;
  height: number;
}): string {
  const s = target.width / LOCKUP_GEOMETRY.box.w;
  const dx = target.left + target.width / 2 - window.innerWidth / 2;
  const dy = target.top + target.height / 2 - window.innerHeight / 2;
  return `translate(${dx}px, ${dy}px) scale(${s})`;
}

/** خلط فازات الطبقة إلى صفات CSS (الأداة تُسلسل الحياة والمؤقتات). */
export function SymbolArrival({ kind, host = 'ask', getTargetRect, getTargetAnchor, onArrivalEnd }: SymbolArrivalProps) {
  const [flight, setFlight] = useState<string | null>(null);
  const [gone, setGone] = useState(false);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const targetAnchorRef = useRef<HTMLElement | null>(null);

  // §3.9 — المستويات: الخفيف وتقليل الحركة «تلاشي الطبقة xs فقط» —
  // بلا أ/ب/ج ولا طيران ولا دخول أندرويد، والهدف ظاهر من البداية.
  const [calm] = useState(() => {
    if (typeof document === 'undefined') return false;
    const root = document.documentElement;
    return (
      root.getAttribute('data-ds-motion-reduced') === 'true' ||
      root.getAttribute('data-ds-motion-tier') === 'light'
    );
  });

  // الدخول أندرويد 120 قبل المرحلة أ (ح32 و ح33 معًا — 1.4: «أندرويد:
  // الدخول 120 قبلها») — iPhone بلا دخول.
  const [androidEnter] = useState(() => androidLike() && !calm);
  const enterShift = androidEnter ? MOTION.brand['first-launch']['enter-android'] : 0;

  useEffect(() => {
    if (calm) {
      // الخفيف وتقليل الحركة: الطبقة كلها xs 120 بلا أ/ب/ج.
      const t = window.setTimeout(() => {
        setGone(true);
        // الإخفاء المعلَّم للبلاطة ينقشع — الهدف ظاهر من البداية.
        targetAnchorRef.current?.removeAttribute('data-ds-ask-tile-in');
        onArrivalEnd?.();
      }, MOTION.duration.xs + 20);
      return () => window.clearTimeout(t);
    }

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));

    // البلاطة والتسمية مخفيتان طوال الطبقة (ق1: الزر الهدف مخفي حتى
    // النهاية) — تُعلَّم على غلاف الزر بجوار الرمز، وتنقشعان لحظتيهما.
    /* نقل التصليح (AskButton): العلامة صارت عقد المكتبة
       data-ds-ask-tile-in على غلاف الزر — المرساة من المضيف إن مررها
       (المختبر) أو أول data-sim-ask-target في الصفحة. كان الاستعلام
       عن سمة بلا حامل فلم تُخفَ البلاطة قط ولم تلعب حركتها، والحركة
       نفسها صارت في المكتبة. */
    const anchor = getTargetAnchor?.() ?? document.querySelector<HTMLElement>('[data-sim-ask-target]');
    targetAnchorRef.current = anchor;
    if (anchor && host === 'ask') anchor.setAttribute('data-ds-ask-tile-in', 'hidden');

    // التحويل الأساسي للرمز يُكتب صريحًا عند التركيب (نفس قيم الملف
    // `translate(945 52) scale(1.270833)`) — بداية الانتقال المحسومة
    // للطيران لا الصفة (الانضمام والانفصال CSS على الوحدات لا هنا).
    const layer0 = layerRef.current;
    const symbol0 = layer0?.querySelector<SVGGElement>('#ar-symbol-position');
    if (symbol0 && host === 'ask') symbol0.style.transform = SYMBOL_BASE_TRANSFORM;

    const clearTileMark = () => {
      const a = targetAnchorRef.current;
      if (a) a.removeAttribute('data-ds-ask-tile-in');
    };

    // بلاطة Ask تدخل xs عند 880 (ح33: من 240 إلى 360) — ودخول أندرويد
    // يزيح اللحظتين 120 (1.4: «الدخول 120 قبلها»).
    const tileAt = kind === 'first-launch'
      ? MOTION.brand['first-launch']['tile-in-at']
      : MOTION.brand.handoff.total - MOTION.brand['first-launch']['tile-in'];
    at(tileAt + enterShift, () => anchor?.setAttribute('data-ds-ask-tile-in', 'enter'));

    // تسمية «اسأل» بعد 1000 بـsm (ح32 فقط — ح33 بلا تسمية جديدة). الصفة
    // تبقى على الغلاف بعد نهاية الطبقة فتُكمل تلاشيها naturally.
    if (kind === 'first-launch') {
      at(MOTION.brand['first-launch']['label-in-at'] + enterShift, () => {
        anchor?.setAttribute('data-sim-ask-label-in', 'enter');
      });
    }

    // ج — الطيران عند 640 (ح33: من 0): تحويل `ar-symbol-position` أو
    // الشعار كله (الزائر) إلى الهدف، ثم خلفية الطبقة تتلاشى 200.
    const flightStart = (kind === 'first-launch' ? BRAND_FLIGHT_START : 0) + enterShift;
    at(flightStart, () => {
      const target = getTargetRect();
      const layer = layerRef.current;
      // مرجع الانعكاس: صندوق الشعار نفسه (أصل viewBox داخل الطبقة —
      // الطبقة ملء الشاشة عند (0،0) أما الصندوق 240×75 في وسطها).
      const lockup = layer?.querySelector<HTMLElement>('[data-sim-lockup]');
      const box = lockup?.getBoundingClientRect();
      if (target && layer && box) {
        if (host === 'guest') {
          // الشعار كله يطير كجسم واحد (الاسم لا يختفي).
          if (lockup) lockup.style.transform = lockupFlightTransform(target);
        } else {
          const symbol = layer.querySelector<SVGGElement>('#ar-symbol-position');
          if (symbol) {
            symbol.style.transform = symbolFlightTransform(target, box.left, box.top);
            symbol.style.transition = `transform ${MOTION.brand[kind === 'first-launch' ? 'first-launch' : 'handoff'].flight}ms var(--ds-motion-ease-micro, ease)`;
          }
        }
        setFlight('out');
      } else {
        // بلا هدف: الزائر بلا GuestShell — الشعار يخفت مع الطبقة.
        setFlight('none');
      }
    });

    // النهاية: ح32 عند 1000 (+أندرويد 120)، ح33 عند 360 (+أندرويد).
    const total = (kind === 'first-launch'
      ? MOTION.brand['first-launch'].total
      : MOTION.brand.handoff.total) + enterShift;
    at(total + 40, () => {
      setGone(true);
      // صفة الإخفاء تنقشع فقط (البلاطة بلغت نهايتها) — صفة التسمية تبقى
      // فتُكمل fade حتى 1200 بعد نزول الطبقة.
      clearTileMark();
      onArrivalEnd?.();
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  const dataAttrs = {
    'data-sim-arrival': kind,
    'data-sim-arrival-host': host,
    'data-sim-arrival-flight': flight ?? undefined,
    ...(androidEnter ? { 'data-sim-arrival-android': '' } : {}),
  };
  return (
    <div
      ref={layerRef}
      className="sim-arrival"
      {...dataAttrs}
      /* الخفيف وتقليل الحركة: الطبقة كلها تلاشٍ xs (استُعيد من M12 —
         تركيبة الملحق 1.1 أسقطت النمط السطري فصارت الطبقة تختفي قافزة
         بلا تلاشٍ عند 140). */
      style={calm ? { animation: 'ds-arrival-fade 120ms ease both' } : undefined}
      aria-hidden="true"
    >
      {/* الخلفية عنصر مستقل تحت الشعار: تلاشيها وحده لا يلمس الشعار. */}
      <div
        className="sim-arrival__bg"
        style={
          !calm
            ? { animation: `ds-arrival-bg-fade ${MOTION.brand[kind === 'first-launch' ? 'first-launch' : 'handoff']['layer-fade']}ms var(--ds-motion-ease-micro, ease) ${(kind === 'first-launch' ? BRAND_FLIGHT_START : 0) + enterShift}ms both` }
            : undefined
        }
      />
      <Lockup className="sim-arrival__lockup" />
    </div>
  );
}
