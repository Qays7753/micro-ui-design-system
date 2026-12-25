/**
 * motion/lab/MotionLab.tsx — مختبر الحركة (الملحق §10): صفحة داخل
 * المحاكاة داخل MotionProvider، تشغّل كل حركة بزر، وبجانبها المعرّف
 * والمدة المتوقعة والمدة المقاسة وعدّاد الإطارات (الكلي، والأبطأ من
 * 34، وأطول إطار). التحكم: السرعة (scale 1/0.5/0.25/0.1)، ومفاتيح
 * تفرض كل حالة: تقليل الحركة، وtier=light («خفيف»)، وprofile=driver
 * (وضع السائق نفسه)، وpaused. اتجاه الصفحة rtl ثابت.
 *
 * صفوف الحركات تنمو مع الوحدات: M4 أوراق (ح05–ح07) ولوحة المفاتيح (ح12) —
 * المختبر يشتغل على أوراق حقيقية من المكتبة والجسر M4، ومصدر لوحة
 * مفاتيح وهمي للخطاف.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AmountVisibilityProvider,
  AskButton,
  ChartBars,
  ClearIcon,
  IconButton,
  InsightCard,
  Money,
  NotificationsButton,
  ObjectRow,
  SaveState,
  SegmentedControl,
  Sheet,
  Skeleton,
  StatusTrack,
  Surface,
  Toast,
  Toggle,
  usePresence as useLibPresence,
} from '@micro/ds';
import { setMotionPrefs, useMotionPrefs } from '../motionPrefs';
import { landedTotalMs, useLandedTimer } from '../landed';
import { PRESENCE_ENTER_TOTAL, PRESENCE_LEAVE_MS, usePresence } from '@micro/ds';
import { swipeTransitionStyle, useSwipeAction } from '@micro/ds'; // ح38: مكتبية منذ الجزء 5ج
import { staggerRootAttrs, useStaggerOnce } from '../stagger';
import { useChartMorph, type BarDatum } from '../chartMorph';
import { useExpandInPlace } from '../expandInPlace';
import { useLiveExpiry } from '../useLiveExpiry';
import { MicroSymbol } from '../MicroSymbol';
import { MICRO_SYMBOL_SIZE } from '../symbol-metrics';
import { SymbolArrival, type ArrivalKind } from '../arrival';
import { SaveButton } from '../saveButton';
import { useSkeletonGate } from '../skeletonGate';
import { setSimulatedReduced } from '../reducedSim';
import { fakeViewportSource, useKeyboardOffset } from '../useKeyboardOffset';
import { ValueSwap } from '../valueSwap';
import { useToastExit } from '../toastMotion';
import { useScrollRestore } from '../scrollRestore';
import { focusNextInList } from '../focusNext';
import { MOTION } from '../tokens';
import { useFrameStats } from '../useFrameStats';

const SCALES = [1, 0.5, 0.25, 0.1] as const;

function moneyNum(v: number): string {
  return String(v / 1000);
}

function ms(n: number): string {
  return n === 0 ? '—' : `${Math.round(n)}ms`;
}

/* === عروض M7 — كل عرض مكوّن محلي صغير يشغّل الحركة بقيمها === */

/** ح24/ح25 — «يُرسل…» ثم «حُفظ» و✓: حفظ وهمي بمدة قابلة للاختيار —
 *  أقل من 300 لا يظهر «يُرسل…» أصلًا (انتقال مبكر)، وأكثر يظهره عند 300
 *  (مهلة ح24 نفسها التي يستعملها الزر في ح40). */
function SaveStateDemo({ delay }: { delay: number }) {
  const [state, setState] = useState<'draft' | 'sending' | 'saved'>('draft');
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  const run = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    setState('sending');
    timer.current = window.setTimeout(() => setState('saved'), delay);
  };
  return (
    <span className="sim-motion-lab__save-demo" data-lab-save-state={state} data-lab-save-delay={delay}>
      <SaveState saveState={state} />
      <button type="button" className="sim-motion-lab__run" onClick={run}>
        {delay === 0 ? 'احفظ — فوري' : `احفظ — ${delay}ms`}
      </button>
    </span>
  );
}

/** ح27 — Toast بالدخول والخروج المقاسين: يظهر 3000 ثم يخرج 120 (أو
 *  «إخفاء» يدويًا يبدأ الخروج نفسه). */
function ToastDemo({ onGone }: { onGone: () => void }) {
  const t = useToastExit();
  useEffect(() => {
    if (!t.visible) onGone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.visible]);
  if (!t.visible) return null;
  return (
    <span data-lab-toast={t.closing ? 'closing' : 'in'}>
      <Toast
        label="إشعار تجريبي — ح27"
        onDismiss={t.dismiss}
        className={t.closing ? 'mds-toast--closing' : undefined}
      />
    </span>
  );
}

/** ح28 — بوابة الهيكل: بيانات بعد 200 (لا هيكل أبدًا) أو بعد 400 (هيكل
 *  من 300 إلى 800 على الأقل) — الطور معروض بجانبها. كل جولة تركيبٌ جديد
 *  (المفتاح) فساعة البوابة تبدأ من الضغط لا من فتح المختبر. */
function SkeletonGateDemo({ delay }: { delay: number }) {
  const [runId, setRunId] = useState(0);
  return (
    <span className="sim-motion-lab__skeleton-demo" data-lab-skeleton-delay={delay}>
      {runId > 0 ? <GateRun key={runId} delay={delay} /> : null}
      <button type="button" className="sim-motion-lab__run" onClick={() => setRunId((v) => v + 1)}>
        {delay === 200 ? 'بيانات بعد 200' : 'بيانات بعد 400'}
      </button>
    </span>
  );
}

function GateRun({ delay }: { delay: number }) {
  const [ready, setReady] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => {
    timer.current = window.setTimeout(() => setReady(true), delay);
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, [delay]);
  const phase = useSkeletonGate(ready);
  return (
    <span data-lab-skeleton={phase} data-lab-skeleton-delay={delay}>
      {phase === 'skeleton' ? <Skeleton variant="body" /> : null}
      {phase === 'content' ? <span className="sim-skeleton-to-content">المحتوى وصل ✓</span> : null}
    </span>
  );
}

/* ح14/ح15 — قائمة تجريبية: أضف/احذف عنصرًا فترى الدخول والخروج وFLIP
   لما بعدهم، والتراجع يعيد المحذوف في مكانه بدخول ح14. */
function PresenceListDemo() {
  const [rows, setRows] = useState<Array<{ id: string; label: string }>>([
    { id: 'p1', label: 'صف 1 — يستقر' },
    { id: 'p2', label: 'صف 2 — يستقر' },
  ]);
  const { held, presenceOf, leavingCount, enteringCount } = usePresence(rows);
  const next = useRef(3);
  const add = () => {
    const id = `p${next.current++}`;
    setRows((r) => [...r, { id, label: `صف ${id.slice(1)} — داخَل الآن` }]);
  };
  const remove = (id: string) => setRows((r) => r.filter((x) => x.id !== id));
  return (
    <span data-lab-presence data-lab-presence-leaving={leavingCount} data-lab-presence-entering={enteringCount}>
      <Surface flip density="list" className="sim-motion-lab__presence-list">
        {held.map((r) => (
          <div
            key={r.id}
            data-flip-key={r.id}
            data-sim-presence={presenceOf(r.id) ?? undefined}
            className="sim-motion-lab__fake-row"
          >
            <span style={{ flex: 1 }}>{r.label}</span>
            <button type="button" className="sim-motion-lab__run" onClick={() => remove(r.id)}>
              احذف
            </button>
          </div>
        ))}
      </Surface>
      <button type="button" className="sim-motion-lab__run" data-testid="presence-add" data-lab-presence-add="yes" onClick={add}>
        أضف صفًا (ح14)
      </button>
    </span>
  );
}

/* ح38 — صف قابل للسحب: اسحبه يمينًا (نحو البداية) فيكشف الزر، وأفلت
   بقاعدة الإفلات — الضغط على الزر يفتح تأكيدًا في الورقة الفعلية. */
function SwipeRowDemo() {
  const [openId, setOpenId] = useState<string | null>(null);
  const sw = useSwipeAction({
    id: 'lab-row',
    openId,
    setOpenId,
    onAction: () => {
      window.setTimeout(() => setOpenId(null), 0);
    },
  });
  return (
    <span data-lab-swipe={sw.open ? 'open' : 'closed'} data-lab-swipe-dx={Math.round(sw.translateX)}>
      <div className="sim-swipe">
        <div
          className="sim-swipe__action"
          style={{ opacity: sw.actionOpacity, width: Math.round(sw.translateX) }}
        >
          <button type="button" className="sim-motion-lab__run" data-lab-swipe-action="yes" onClick={sw.actionPress} style={{ opacity: sw.actionOpacity }} disabled={sw.actionOpacity < 0.9}>
            حذف من المتتبّع
          </button>
        </div>
        <div
          className="sim-swipe__row sim-motion-lab__fake-row"
          data-flip-key="swipe-row"
          style={{
            transform: `translateX(${Math.round(sw.translateX)}px)`,
            ...swipeTransitionStyle(sw.settle),
          }}
          onPointerDown={sw.onPointerDown}
          onPointerMove={sw.onPointerMove}
          onPointerUp={sw.onPointerUp}
          onPointerCancel={sw.onPointerCancel}
          data-lab-swipe-row="yes"
        >
          صف طلب — اسحبه يمينًا (ح38)
        </div>
      </div>
    </span>
  );
}


/* ح13 — تتابع الأقسام: إعادة تركيب بمفتاح فتتتابع الأقسام الأربعة من الأعلى
   (أول زيارة في الجلسة للشاشة التجريبية)، والمرور الثاني بلا حركة (ق2). */
function StaggerDemo() {
  const [run, setRun] = useState(0);
  const first = useStaggerOnce(`lab-stagger-${run}`);
  return (
    <span data-lab-stagger={first ? 'appear' : 'rest'}>
      <div className="sim-motion-lab__stagger" {...staggerRootAttrs(first)} key={run}>
        <div className="sim-motion-lab__fake-row">قسم تجريبي 1</div>
        <div className="sim-motion-lab__fake-row">قسم تجريبي 2</div>
        <div className="sim-motion-lab__fake-row">قسم تجريبي 3</div>
        <div className="sim-motion-lab__fake-row">قسم تجريبي 4</div>
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-stagger-run="yes" onClick={() => setRun((v) => v + 1)}>
        أعد التتابع (ح13)
      </button>
    </span>
  );
}


/* ── عروض M9 — الرسوم والمسار والدفع والوقت الحي والتوسيع في المكان ── */

const WEEK_A: BarDatum[] = [
  { key: 'd1', value: 40 }, { key: 'd2', value: 65 }, { key: 'd3', value: 30 },
  { key: 'd4', value: 80 }, { key: 'd5', value: 55 },
];
const WEEK_B: BarDatum[] = [
  { key: 'd1', value: 70 }, { key: 'd2', value: 20 }, { key: 'd3', value: 60 },
  { key: 'd4', value: 45 }, { key: 'd5', value: 90 },
];
const WEEK_LONG: BarDatum[] = [
  { key: 'd1', value: 40 }, { key: 'd2', value: 65 }, { key: 'd3', value: 30 },
  { key: 'd4', value: 80 }, { key: 'd5', value: 55 }, { key: 'd6', value: 35 }, { key: 'd7', value: 60 },
];

/** ح19/ح20 — رسم أعمدة تجريبي بأداة useChartMorph. */
function ChartDemo() {
  const chart = useChartMorph(WEEK_A);
  return (
    <span data-lab-chart={chart.phase} data-lab-chart-labels={chart.labelsHidden ? 'hidden' : 'shown'}>
      <div
        className="sim-chart"
        data-sim-chart={chart.phase === 'idle' ? undefined : chart.phase}
        data-sim-chart-fade={chart.fadeContainer ? 'true' : undefined}
      >
        <div className="sim-chart__bars">
          {chart.bars.map((b) => (
            <div key={b.key} className="sim-chart__bar-wrap" data-flip-key={b.key}>
              <div
                className="sim-chart__bar"
                data-sim-morph={b.scaleYFrom !== null ? 'from' : b.zeroReveal ? 'zero-in' : b.zeroHide ? 'zero-out' : undefined}
                style={(b.scaleYFrom !== null
                  ? ({ '--sim-chart-from': String(b.scaleYFrom), height: `${b.value}%` } as React.CSSProperties)
                  : { height: `${b.value}%` }) as React.CSSProperties}
              />
            </div>
          ))}
        </div>
        <div className="sim-chart__labels" data-sim-labels={chart.labelsHidden ? 'hidden' : chart.phase === 'morphing' ? 'in' : undefined}>
          <span>القيم المكتوبة تخفى أثناء morph وتعود بعد 280</span>
        </div>
      </div>
      <button type="button" className="sim-motion-lab__run" data-testid="lab-chart-appear" data-lab-chart-appear="yes" onClick={chart.appear}>
        شغّل الظهور (ح19)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-chart-morph="yes" onClick={() => chart.morph(WEEK_B)}>
        بدّل البيانات (ح20)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-chart-diff="yes" onClick={() => chart.morph(WEEK_LONG)}>
        عدد مختلف (تلاشٍ sm)
      </button>
    </span>
  );
}

/** ح21 — المسار: زر التقدّم يشغّل الامتلاء والنقطة والنص بأوقات الملحق. */
function TrackDemo() {
  const [advance, setAdvance] = useState(0);
  return (
    <span data-lab-track={advance === 0 ? 'idle' : 'advancing'} data-sim-track={advance === 0 ? undefined : 'advancing'}>
      <div className="sim-track">
        <div className="sim-track__line">
          <div className="sim-track__fill" style={{ width: advance ? '100%' : '40%' }} />
          <div className="sim-track__dot" style={{ insetInlineStart: advance ? 'calc(100% - 12px)' : '40%' }} />
        </div>
        <div className="sim-track__text">{advance ? 'الخطوة التالية: التسليم' : 'الحالية: التحضير'}</div>
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-track-run="yes" onClick={() => setAdvance((v) => v + 1)}>
        قدّم المسار (ح21)
      </button>
    </span>
  );
}

/** ح22 — نسبة الدفع: الشريط scaleX من النسبة القديمة إلى الجديدة. */
function PayDemo() {
  const [paid, setPaid] = useState(30);
  return (
    <span data-lab-pay={paid} data-sim-pay={paid === 30 ? undefined : 'advancing'}>
      <div className="sim-pay">
        <div className="sim-pay__bar">
          <div className="sim-pay__fill" style={{ width: `${paid}%` }} />
        </div>
        <span className="sim-pay__label">المدفوع {paid}%</span>
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-pay-run="yes" onClick={() => setPaid((v) => (v === 30 ? 70 : 30))}>
        غيّر المدفوع (ح22)
      </button>
    </span>
  );
}

/** ح23 — الوقت الحي: فحص كل دقيقة محاذى + عند الظهور — بلا عدّاد. */
function ExpiryDemo() {
  const [mode, setMode] = useState<'plenty' | 'soon' | 'expired'>('soon');
  const [actionsClosing, setActionsClosing] = useState(false);
  // الساعة تُقرأ في رد الضغط (لا في الرسم — react-hooks/purity) وتُخزَّن.
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const applyMode = (m: 'plenty' | 'soon' | 'expired') => {
    setExpiresAt(Date.now() + (m === 'plenty' ? 5 * 60 * 60 * 1000 : m === 'soon' ? 40 * 60 * 1000 : -1000));
  };
  // البداية: «قريبًا» تُطبَّق من أول تفاعل؛ قبلها يظهر الطور Plenty الافتراضي.
  const live = useLiveExpiry(expiresAt ?? Number.MAX_SAFE_INTEGER - 10 ** 12);
  // طور إغلاق الأزرار: عند «انتهى» تبقى 120 وتخفت exit.sm ثم تُنزع.
  useEffect(() => {
    if (live.phase !== 'expired') return undefined;
    const t0 = window.setTimeout(() => setActionsClosing(true), 0);
    const t = window.setTimeout(() => setActionsClosing(false), 220);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t);
    };
  }, [live.phase]);
  return (
    <span data-lab-expiry={live.phase}>
      <div
        className="sim-expiry"
        data-sim-expiry={live.phase === 'plenty' ? undefined : `${live.phase}-in`}
      >
        <span className="sim-expiry__line">ينتهي 1:00 م</span>
        {live.phase === 'soon' ? <span className="sim-expiry__badge">ينتهي قريباً</span> : null}
        {live.phase === 'expired' ? <span className="sim-expiry__state">انتهى</span> : null}
        {live.phase !== 'expired' || actionsClosing ? (
          <span className="sim-expiry__actions">
            <button type="button" className="sim-motion-lab__run">أبقِ العرض</button>
          </span>
        ) : null}
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-expiry-recheck="yes" onClick={live.recheck}>
        فحص الآن (ح23)
      </button>
      <span className="sim-motion-lab__meta">الفحص التالي بعد {Math.round(live.nextTickInMs / 1000)} ثانية — محاذى لبداية الدقيقة</span>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-expiry-mode="expired"
        onClick={() => {
          const next = mode === 'expired' ? 'soon' : 'expired';
          setMode(next);
          applyMode(next);
        }}
      >
        مرّر الوقت (منتهي↔قريب)
      </button>
    </span>
  );
}

/** ح39 — التوسيع والطي في المكان: قصّ الحاوي + FLIP ما بعده (في المختبر
   على عنصر مستقل — والاستعمال الحقيقي «إظهار المزيد» في نموذج الطلب). */
function ExpandDemo() {
  const ref = useRef<HTMLDivElement | null>(null);
  const ex = useExpandInPlace(ref);
  return (
    <span data-lab-expand={ex.expanded ? 'open' : 'closed'}>
      <div className="sim-expand" ref={ref} style={ex.clipStyle}>
        <div className="sim-motion-lab__fake-row">المشروع: ورشة الياسمين للخياطة</div>
        {ex.expanded ? (
          <div className="sim-motion-lab__fake-row" style={ex.contentStyle}>
            البيانات: أرباح الشهر ومجاميع الصناديق ومستحقات الأسبوع
          </div>
        ) : null}
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-expand-run="yes" onClick={ex.toggle}>
        {ex.expanded ? 'أطوِ (ح39)' : 'إظهار المزيد (ح39)'}
      </button>
      <span className="sim-expand__arrow" style={ex.arrowStyle} data-lab-expand-arrow={ex.expanded ? '180' : '0'}>
        ▾
      </span>
    </span>
  );
}


/* ── عروض A10 (القرار 43، F5.6.1) — الحركات المنقولة نفسها من مكوّنات
   المكتبة الحقيقية: كل صف هنا يركّب النسخة التي تنتقل مع المكتبة إلى
   التطبيق، وعدّاد الإطارات يقيس نافذتها على السلّم نفسه (الفحص 31)،
   وتقليل الحركة قناتاه (النظام ومزوّد التطبيق) في قواعد motion.css. ── */

const LIB_STAGES = [{ label: 'أُنشئ' }, { label: 'مؤكد' }, { label: 'قيد التنفيذ' }, { label: 'تمّ' }];

/** ح21 من المكتبة — StatusTrack الحقيقي: التقدّم يملأ المقطع الجديد
    scaleX من بداية السطر (اليمين) ويكبّر النقطة داخل لون المكتمل
    وتدخل التسمية — والكل عند 440 (ق1)؛ الرجوع تلاشٍ متقاطع للمكوّن
    كله بلا امتلاء عكسي. */
function LibTrackDemo({ start }: { start: (ms: number) => void }) {
  const [v, setV] = useState(0);
  const advance = () => {
    start(440 + 240);
    setV((x) => (x + 1) % LIB_STAGES.length);
  };
  const regress = () => {
    start(MOTION.duration.sm + 240);
    setV((x) => (x - 1 + LIB_STAGES.length) % LIB_STAGES.length);
  };
  return (
    <span data-lab-lib-track={v}>
      <StatusTrack items={LIB_STAGES} value={v} />
      <button type="button" className="sim-motion-lab__run" data-lab-lib-track-advance="yes" onClick={advance}>
        قدّم مسار المكتبة (ح21)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-lib-track-regress="yes" onClick={regress}>
        أرجع حالة (تلاشٍ كامل)
      </button>
    </span>
  );
}

/** ح14/ح15/ح26 من المكتبة — الصفوف الحقيقية داخل Surface flip: الدخول
    والخروج بأداة usePresence المصدَّرة من المكتبة، والانقلاب لما بعده
    بقياس السطح نفسه، و«وصل هنا» عبر landed: frequent. */
function LibRowsDemo({ start }: { start: (ms: number) => void }) {
  const [rows, setRows] = useState<Array<{ id: string; label: string }>>([
    { id: 'a1', label: 'صف المكتبة 1' },
    { id: 'a2', label: 'صف المكتبة 2' },
    { id: 'a3', label: 'صف المكتبة 3' },
  ]);
  const { held, presenceOf, onPresenceEnd } = useLibPresence(rows);
  const next = useRef(4);
  const [landedId, setLandedId] = useState<string | null>(null);
  const [ended, setEnded] = useState('—');
  const add = () => {
    start(280 + 200 + 240);
    const id = `a${next.current++}`;
    setRows((r) => [...r, { id, label: `صف المكتبة ${id.slice(1)} — دخل الآن` }]);
  };
  const removeFirst = () => {
    start(120 + 200 + 240);
    setRows((r) => (r.length ? r.slice(1) : r));
  };
  const land = () => {
    const last = rows[rows.length - 1];
    if (!last) return;
    start(MOTION.landed.frequent.hold + MOTION.landed.frequent.fade + 240);
    setEnded('…');
    setLandedId(last.id);
  };
  return (
    <span data-lab-lib-rows={rows.length}>
      <Surface flip density="list" className="sim-motion-lab__lib-list">
        {held.map((r) => (
          <ObjectRow
            key={r.id}
            id={r.id}
            label={r.label}
            caption="presence وlanded من المكتبة"
            value={<Money value="1290.750" />}
            trailing="12:30"
            presence={presenceOf(r.id)}
            onPresenceEnd={() => onPresenceEnd(r.id)}
            landed={landedId === r.id ? 'frequent' : false}
            onLandedEnd={() => {
              setLandedId(null);
              setEnded(`onLandedEnd عند ${ms(landedTotalMs('frequent', false))} ✓`);
            }}
          />
        ))}
      </Surface>
      <button type="button" className="sim-motion-lab__run" data-lab-lib-rows-add="yes" onClick={add}>
        أضف صفًا (ح14)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-lib-rows-remove="yes" onClick={removeFirst}>
        احذف الأول (ح15)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-lib-rows-land="yes" onClick={land}>
        أضئ «وصل هنا» (ح26)
      </button>
      <span className="sim-motion-lab__meta" data-lab-lib-rows-end={ended}>
        {ended}
      </span>
    </span>
  );
}

/** ح39 من المكتبة — InsightCard الحقيقية: التوسيع في المكان بالقص
    المقيس (duration.md micro) والرسم يُركب عند بدء التوسيع حرفيًا (ق3)
    والمحتوى يدخل بتلاشٍ بعد 80. */
function LibExpandDemo({ start }: { start: (ms: number) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    start(MOTION.duration.md + 240);
    setOpen((v) => !v);
  };
  return (
    <span data-lab-lib-expand={open ? 'open' : 'closed'}>
      <InsightCard
        title="صافي الربح"
        sentence={['صافي ربحك ', { money: 312 }, ' د']}
        expandable="inline"
        expanded={open}
        onToggle={toggle}
      >
        <ChartBars items={[{ label: 'أ', value: 2 }, { label: 'ب', value: 3 }, { label: 'ج', value: 1 }]} />
      </InsightCard>
    </span>
  );
}

/** ح17 من المكتبة — Money الحقيقية: الطبقة القديمة تخرج بانزياح والجديدة
    تدخل والإضاءة 800 — والوحدة في مكانها النهائي من أول إطار. */
function LibSwapDemo({ start }: { start: (ms: number) => void }) {
  const [v, setV] = useState(1245.75);
  const swap = () => {
    start(800 + 240);
    setV((x) => x + 450);
  };
  return (
    <span data-lab-lib-swap={v}>
      <Money value={moneyNum(v)} />
      <button type="button" className="sim-motion-lab__run" data-lab-lib-swap-run="yes" onClick={swap}>
        بدّل رقم المكتبة (ح17)
      </button>
    </span>
  );
}

/* ── عروض M10 — الرمز بأركانه والوصول والتفكير والاستماع والجواب ── */

/** فحص الرمز §10.4: شبكة 192 فوق الرمز بمقاس 96 تُظهر حدود الإزاحة 32
    والترتيب الأصلي عند النهاية. */
function SymbolGridRow() {
  const [assembleKey, setAssembleKey] = useState(0);
  const [ended, setEnded] = useState('—');
  return (
    <span data-lab-symbol-grid="yes">
      <div className="sim-symbol-grid" data-lab-symbol-grid-stage={assembleKey}>
        <div className="sim-symbol-grid__canvas">
          <span className="sim-symbol-grid__bounds" style={{ width: 64, height: 64 }} />
          <MicroSymbol key={assembleKey} size={96} motion="assemble" onMotionEnd={() => setEnded('onMotionEnd عند 640 ✓')} />
        </div>
        <span className="sim-motion-lab__meta" data-lab-symbol-end={ended}>{ended}</span>
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-symbol-run="yes" onClick={() => { setEnded('…'); setAssembleKey((v) => v + 1); }}>
        أعد التجمّع (ح34)
      </button>
    </span>
  );
}

/** ح35 — Ask يفكر: دوران −90 كل 240 move بتوقف 120، والإنهاء بخطوات 160
    حتى مضاعف 360 — والنص بعد 6000. */
function ThinkDemo() {
  const [thinking, setThinking] = useState(false);
  const [endedAt, setEndedAt] = useState('—');
  return (
    <span data-lab-think={thinking ? 'on' : 'off'}>
      <div className="sim-think-row">
        <MicroSymbol size={MICRO_SYMBOL_SIZE.sm} motion="think" thinking={thinking} onMotionEnd={() => setEndedAt('انتهى عند مضاعف 360 ✓')} />
        {thinking ? <span className="sim-motion-lab__meta">يفكر…</span> : null}
      </div>
      <span className="sim-motion-lab__meta" data-lab-think-end={endedAt}>{endedAt}</span>
      <button type="button" className="sim-motion-lab__run" data-lab-think-toggle="yes" onClick={() => { setEndedAt('…'); setThinking((v) => !v); }}>
        {thinking ? 'أوقف التفكير (ح35 الإنهاء)' : 'ابدأ التفكير (ح35)'}
      </button>
    </span>
  );
}

/** ح36 — Ask يستمع: تنعيم τ=50/200 والإزاحة 32×L بتحويل 80 خطي. */
function ListenDemo() {
  const [level, setLevel] = useState(0);
  return (
    <span data-lab-listen={level}>
      <div className="sim-listen-row" data-lab-listen-offset={Math.round(MOTION.brand['offset-max'] * 0) /* العرض عبر الوحدة نفسها */}>
        <MicroSymbol size={MICRO_SYMBOL_SIZE.sm} motion="listen" level={level} />
        <span className="sim-motion-lab__meta">المستوى {Math.round(level * 100)}%</span>
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-listen-up="yes" onClick={() => setLevel(1)}>
        مستوى كامل (32 ±1 بعد 200)
      </button>
      <button type="button" className="sim-motion-lab__run" data-lab-listen-down="yes" onClick={() => setLevel(0)}>
        صمت (أقل من 0.5)
      </button>
    </span>
  );
}

/** ح32/ح33 المعدّلتان (ملحق 1.1) — طبقة الوصول بالشعار العربي الكامل
    (240×75): الانفصال/الالتئام/خروج الاسم/طيران الرمز إلى بلاطة AskButton
    المعدَّلة (رمزها 24). */
function ArrivalDemo() {
  const [kind, setKind] = useState<ArrivalKind | null>(null);
  const [runId, setRunId] = useState(0);
  const targetRef = useRef<HTMLDivElement | null>(null);
  return (
    <span data-lab-arrival={kind ?? 'none'}>
      {/* سطر توصيل (نقل التصليح — AskButton): الغلاف يحمل سمة المرساة
          نفسها (data-sim-ask-target) فتعثر عليه طبقة الوصول فيعلّم عقد
          المكتبة data-ds-ask-tile-in على بلاطته — حركة دخول البلاطة
          (ح33) انتقلت إلى المكتبة وتُرى هنا. */}
      <div ref={targetRef} className="sim-arrival-target" data-lab-arrival-target="yes" data-sim-ask-target="">
        <AskButton showLabel onPress={() => {}} />
        <span>الهدف (AskButton 1.1)</span>
      </div>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-arrival-first="yes"
        onClick={() => { setKind(null); window.setTimeout(() => { setRunId((v) => v + 1); setKind('first-launch'); }, 30); }}
      >
        أول فتح (ح32 — الشعار الكامل)
      </button>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-arrival-handoff="yes"
        onClick={() => { setKind(null); window.setTimeout(() => { setRunId((v) => v + 1); setKind('handoff'); }, 30); }}
      >
        فتح لاحق (ح33)
      </button>
      {kind ? (
        <SymbolArrival
          key={runId}
          kind={kind}
          host="ask"
          getTargetRect={() =>
            targetRef.current?.querySelector('svg')?.getBoundingClientRect() ?? null}
          getTargetAnchor={() => targetRef.current}
          onArrivalEnd={() => setKind(null)}
        />
      ) : null}
    </span>
  );
}

/** ح41 الدعوة (ملحق 1.1 §3) — AskButton بسلح الدعوة، وزر يحاكي تفاعلًا
    (pointerdown في الصفحة) لاختبار انتظار الهدوء: أي تفاعل يعيد العدّ،
    وبعد 3000 هدوء تلعب 1280 ثم onInviteEnd(true)؛ وبعد 20000 بلا هدوء
    onInviteEnd(false). */
function InviteDemo() {
  const [armed, setArmed] = useState(false);
  const [runId, setRunId] = useState(0);
  const [end, setEnd] = useState('—');
  return (
    <span data-lab-invite={armed ? 'armed' : 'off'} data-lab-invite-end={end}>
      <AskButton
        key={runId}
        showLabel
        onPress={() => {}}
        invite={armed}
        inviteAllowed={() => true}
        onInviteEnd={(played) => setEnd(played ? 'لُعبت onInviteEnd(true)' : 'أُلغيت onInviteEnd(false)')}
      />
      <span className="sim-motion-lab__meta">الحالة: {end}</span>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-invite-arm="yes"
        onClick={() => { setEnd('…'); setRunId((v) => v + 1); setArmed(true); }}
      >
        سلّح الدعوة (انتظر 3000 هدوء)
      </button>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-invite-interact="yes"
        onClick={() => {
          // زر يحاكي تفاعلًا في الصفحة — يعيد عدّ الهدوء (ق1).
          const Ev = typeof PointerEvent === 'function' ? PointerEvent : Event;
          window.dispatchEvent(new Ev('pointerdown', { bubbles: true }));
        }}
      >
        حاكي تفاعلًا (يعيد العدّ)
      </button>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-invite-disarm="yes"
        onClick={() => { setArmed(false); setEnd('—'); }}
      >
        أطفئ السلاح
      </button>
    </span>
  );
}

/** ح37 — الجواب: رسالة جديدة تدخل sm 200 بانزياح 8 بلا حركة على النص. */
function AnswerDemo() {
  const [msgs, setMsgs] = useState<Array<{ id: number; text: string }>>([]);
  const next = useRef(1);
  return (
    <span data-lab-answer={msgs.length}>
      <div className="sim-answers">
        {msgs.map((m) => (
          <div key={m.id} className="sim-answer-msg" data-sim-answer="new">
            {m.text}
          </div>
        ))}
      </div>
      <button type="button" className="sim-motion-lab__run" data-lab-answer-run="yes" onClick={() => setMsgs((m) => [...m, { id: next.current++, text: `جواب تجريبي ${next.current - 1} — نصه ثابت بلا حركة حرفاً حرفاً` }])}>
        رسالة جديدة (ح37)
      </button>
    </span>
  );
}

/** ت9 — استعادة الموضع: صندوقا «شاشة» A/B في المختبر يشاركان الأداة نفسها
 *  على حاوي محلي (مسار element) — غادر إلى B وعد إلى A: الموضع يعاد قبل
 *  أول رسم بـappear=false، والقيمة المقروءة بعد التركيب هي الدليل. */
const SCROLL_A = Array.from({ length: 24 }, (_, i) => `أ-${i + 1}`);
const SCROLL_B = Array.from({ length: 8 }, (_, i) => `ب-${i + 1}`);

function ScrollRestoreDemo() {
  const [which, setWhich] = useState<'a' | 'b'>('a');
  const boxRef = useRef<HTMLDivElement | null>(null);
  useScrollRestore(`lab-scroll-${which}`, { element: () => boxRef.current });
  const [restored, setRestored] = useState<number | null>(null);
  // القياس بعد التركيب: ما استعادته الأداة فعلاً (وليست نواة).
  useEffect(() => {
    setRestored(boxRef.current?.scrollTop ?? 0);
  }, [which]);
  return (
    <span data-lab-scroll={which}>
      <div ref={boxRef} className="sim-lab-scrollbox" data-lab-scrollbox={which}>
        {(which === 'a' ? SCROLL_A : SCROLL_B).map((label) => (
          <div key={label} className="sim-lab-scrollbox__row">{label}</div>
        ))}
      </div>
      <button
        type="button"
        className="sim-motion-lab__run"
        data-lab-scroll-toggle="yes"
        onClick={() => setWhich((w) => (w === 'a' ? 'b' : 'a'))}
      >
        غادر إلى الشاشة الأخرى وعُد (ت9)
      </button>
      <span className="sim-motion-lab__meta" data-lab-scroll-restored={restored ?? 0}>
        الموضع بعد العودة: {restored ?? 0}px — المحفوظ للذاكرة لا للتخزين
      </span>
    </span>
  );
}

/** ت20 — المراجِع: احسم صفاً فيخرج بح15 (leave 120 exit) وبعد
 *  onPresenceEnd ينتقل التركيز إلى الصف التالي — المؤشر يظهر عليه. */
function FocusNextDemo() {
  const [items, setItems] = useState([{ id: 'w1' }, { id: 'w2' }, { id: 'w3' }]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [leaveEnded, setLeaveEnded] = useState<{ id: string; index: number } | null>(null);
  const { held, presenceOf, onPresenceEnd } = usePresence(items, {
    onLeaveEnd: (id, index) => setLeaveEnded({ id, index }),
  });
  // وصول المرجع داخل تأثير فقط (react-hooks) — المؤشر بعد التركيز.
  useEffect(() => {
    if (!leaveEnded) return undefined;
    const t = window.setTimeout(() => {
      focusNextInList(listRef.current, leaveEnded.id, 'data-flip-key', leaveEnded.index);
      setFocused(document.activeElement?.getAttribute('data-lab-focus-row') ?? null);
      setLeaveEnded(null);
    }, 0);
    return () => window.clearTimeout(t);
  }, [leaveEnded]);
  const resolve = (id: string) => {
    setFocused(null);
    setItems((prev) => prev.filter((i) => i.id !== id));
  };
  const reset = () => {
    setFocused(null);
    setItems([{ id: 'w1' }, { id: 'w2' }, { id: 'w3' }]);
  };
  return (
    <span data-lab-focus={items.length}>
      <div ref={listRef} className="sim-rows">
        {held.map((i) => (
          <div
            key={i.id}
            data-flip-key={i.id}
            data-sim-presence={presenceOf(i.id)}
            onAnimationEnd={(e) => {
              if (presenceOf(i.id) === 'leaving' && e.target === e.currentTarget) onPresenceEnd(i.id);
            }}
          >
            <button
              type="button"
              className="sim-motion-lab__run"
              data-lab-focus-row={i.id}
              onClick={() => resolve(i.id)}
            >
              احسم {i.id}
            </button>
          </div>
        ))}
      </div>
      <span className="sim-motion-lab__meta" data-lab-focus-active={focused ?? 'none'}>
        التركيز الآن: {focused ?? 'لا شيء'}
      </span>
      <button type="button" className="sim-motion-lab__run" data-lab-focus-reset="yes" onClick={reset}>
        أعِد الثلاثة
      </button>
    </span>
  );
}

export function MotionLab() {
  const prefs = useMotionPrefs();
  const { stats, start } = useFrameStats();
  const [demoOpen, setDemoOpen] = useState(false);
  const [closedFired, setClosedFired] = useState(false);
  const [kbOpen, setKbOpen] = useState(false);
  const [demoValue, setDemoValue] = useState(35000);
  const [rowHidden, setRowHidden] = useState(false);
  const kbSource = useMemo(() => fakeViewportSource(), []);
  const kb = useKeyboardOffset(kbSource);

  /* M7 — حالة العروض: وصل هنا (ح26)، وToast (ح27)، والحفظ داخل الزر (ح40). */
  const [landedKind, setLandedKind] = useState<'frequent' | 'rare' | null>(null);
  const [landedEnd, setLandedEnd] = useState('—');
  useLandedTimer(
    landedKind !== null,
    landedKind ?? 'frequent',
    () => {
      setLandedEnd(`onLandedEnd عند ${ms(landedTotalMs(landedKind ?? 'frequent', false))} ✓`);
      setLandedKind(null);
    },
  );
  const [toastShown, setToastShown] = useState(false);
  const [saveShown, setSaveShown] = useState('لم بعد');
  const [saveDelay, setSaveDelay] = useState<'0' | '600'>('0');


  const runDemoSheet = () => {
    // نافذة القياس: مدة حركة الدخول (ح05: lg 360) + هامش.
    start(MOTION.duration.lg * prefs.labScale + 240);
    setClosedFired(false);
    setDemoOpen(true);
  };

  // ح06 — شغّل: يفتح الورقة ثم يفكّها بعد اكتمال دخولها للجولة التالية؛
  // الخروج المقيس (exit.lg 250) هو إغلاق المكتبة نفسه (الستار/زر
  // الإغلاق/Escape) وbadge onClosed يقرأ خاصية المكتبة الحقيقية.
  const runCloseDemo = () => {
    if (demoOpen) {
      setClosedFired(false);
      setDemoOpen(false);
      return;
    }
    start((MOTION.duration.lg + MOTION.exit.lg) * prefs.labScale + 240);
    setClosedFired(false);
    setDemoOpen(true);
    window.setTimeout(
      () => setDemoOpen(false),
      MOTION.duration.lg * prefs.labScale + 160,
    );
  };

  // ح07 — شغّل: يفتح الورقة ويترك السحب للمالك من منطقة القبض.
  const runDragDemo = () => {
    start((MOTION.duration.lg + MOTION.gesture['release-max']) * prefs.labScale + 240);
    setClosedFired(false);
    setDemoOpen(true);
  };

  // ح12 — لوحة المفاتيح الوهمية: تنكّس ارتفاع المنظور البصري 800→500
  // فتُحسب الإزاحة 300 ويصعد الشريط بها بمدة md 280 ميكرو.
  const toggleKb = (v: boolean) => {
    setKbOpen(v);
    kbSource.set({ height: v ? 500 : 800 });
  };

  return (
    <div className="sim-motion-lab" data-sim-motion-lab="open" dir="rtl">
      <header className="sim-motion-lab__head">
        <h1 className="sim-motion-lab__title">مختبر الحركة</h1>
        <IconButton label="إغلاق مختبر الحركة" onPress={() => setMotionPrefs({ labOpen: false })}>
          <ClearIcon size={20} />
        </IconButton>
      </header>

      <div className="sim-motion-lab__body">
        <Surface>
          <div className="sim-motion-lab__speed" data-sim-lab-speed={String(prefs.labScale)}>
            <span className="sim-motion-lab__label">السرعة</span>
            <SegmentedControl
              label="سرعة الحركة"
              leading={SCALES.map((s) => ({ value: String(s), label: String(s) }))}
              value={String(prefs.labScale)}
              onChange={(v) => setMotionPrefs({ labScale: Number(v) })}
            />
          </div>
          <Toggle
            label="تقليل الحركة"
            selected={prefs.reducedSim}
            onChange={(v) => {
              setSimulatedReduced(v);
              setMotionPrefs({ reducedSim: v });
            }}
          />
          <Toggle
            label="خفيف (tier=light)"
            selected={prefs.mode === 'light'}
            onChange={(v) => setMotionPrefs({ mode: v ? 'light' : 'addendum' })}
          />
          <Toggle
            label="إيقاف مؤقت (paused)"
            selected={prefs.forcedPaused}
            onChange={(v) => setMotionPrefs({ forcedPaused: v })}
          />
        </Surface>

        <Surface>
          <div className="sim-motion-lab__row" data-lab-motion="ref-sheet-open">
            <div className="sim-motion-lab__row-info">
              <b>ح05 فتح الورقة — المرجع</b>
              <span className="sim-motion-lab__meta">اللوحة والستار معًا — المتوقع lg {ms(MOTION.duration.lg)} بـmicro</span>
              <span className="sim-motion-lab__meta">التركيز على العنوان بعد الحركة (ق2)</span>
            </div>
            <div className="sim-motion-lab__row-end">
              <span className="sim-motion-lab__stats" data-sim-frame-stats={stats.frames}>
                {stats.frames} إطارًا · بطيء {stats.slow} · أطول {ms(stats.longestMs)} · {ms(stats.totalMs)}
              </span>
              <button type="button" className="sim-motion-lab__run" onClick={runDemoSheet}>
                شغّل
              </button>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="sheet-close">
            <div className="sim-motion-lab__row-info">
              <b>ح06 إغلاق الورقة + onClosed</b>
              <span className="sim-motion-lab__meta">المتوقع exit.lg {ms(MOTION.exit.lg)} بـexit — ثم الحدث (§3.4)</span>
              <span className="sim-motion-lab__meta" data-lab-on-closed={closedFired ? 'yes' : 'no'}>
                onClosed: {closedFired ? 'أُطلق بعد الحركة ✓' : 'لم يُطلق بعد'}
              </span>
            </div>
            <div className="sim-motion-lab__row-end">
              <span className="sim-motion-lab__stats" data-sim-frame-stats={stats.frames}>
                {stats.frames} إطارًا · بطيء {stats.slow} · أطول {ms(stats.longestMs)} · {ms(stats.totalMs)}
              </span>
              <button type="button" className="sim-motion-lab__run" onClick={runCloseDemo}>
                شغّل
              </button>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="sheet-drag">
            <div className="sim-motion-lab__row-info">
              <b>ح07 سحب الورقة</b>
              <span className="sim-motion-lab__meta">اسحب من المقبض لأسفل وأفلت — قاعدة الإفلات §3.5 (4.55 × المتبقي ÷ السرعة، 160–420)</span>
              <span className="sim-motion-lab__meta">30% أو 0.6px/ms تُغلق، وإلا ترجع — بمنحنى micro لا exit</span>
            </div>
            <div className="sim-motion-lab__row-end">
              <span className="sim-motion-lab__stats" data-sim-frame-stats={stats.frames}>
                {stats.frames} إطارًا · بطيء {stats.slow} · أطول {ms(stats.longestMs)} · {ms(stats.totalMs)}
              </span>
              <button type="button" className="sim-motion-lab__run" onClick={runDragDemo}>
                شغّل
              </button>
            </div>
          </div>
        </Surface>

        <Surface>
          <div className="sim-motion-lab__row" data-lab-motion="stagger">
            <div className="sim-motion-lab__row-info">
              <b>ح13 تتابع الأقسام</b>
              <span className="sim-motion-lab__meta">
                الأقسام من الأعلى opacity وtranslateY(8) في {ms(MOTION.stagger.duration)} ميكرو، التأخير ترتيب × {ms(MOTION.stagger.step)} بحد 5 — مرة في الجلسة لكل شاشة (ق2)
              </span>
              <StaggerDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="presence">
            <div className="sim-motion-lab__row-info">
              <b>ح14/ح15 دخول عنصر وخروجه</b>
              <span className="sim-motion-lab__meta">
                الجديد opacity في {ms(MOTION.presence.enter)} ميكرو بعد {ms(MOTION.presence['enter-delay'])}، والخارج {ms(MOTION.presence.leave)} exit ثم ما بعده FLIP {ms(MOTION.presence.reflow)} بلا height
              </span>
              <span className="sim-motion-lab__meta">
                الاحتياط بلا أحداث: enter {ms(PRESENCE_ENTER_TOTAL)} / leave {ms(PRESENCE_LEAVE_MS)} — والتراجع يعيد المكان نفسه
              </span>
              <PresenceListDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="swipe">
            <div className="sim-motion-lab__row-info">
              <b>ح38 السحب على صف الطلب (§6.1 مانج)</b>
              <span className="sim-motion-lab__meta">
                slop {MOTION.swipe.slop} ونسبة المحور {MOTION.swipe['axis-ratio']}، متابعة 1:1 حتى 96 ثم ×{MOTION.gesture['overdrag-factor']} بحد {MOTION.gesture['overdrag-max']}، الإفلات ≥ 48 أو {MOTION.swipe.velocity}px/ms بقاعدة §3.5 — صف واحد مفتوح
              </span>
              <span className="sim-motion-lab__meta">اسحب يمينًا بإصبعك ثم اضغط الزر المكشوف — والضغط على الصف المفتوح يغلقه</span>
              <SwipeRowDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="send-save">
            <div className="sim-motion-lab__row-info">
              <b>ح24 «يُرسل…» + ح25 «حُفظ» و✓</b>
              <span className="sim-motion-lab__meta">
                مهلة pending-delay {ms(MOTION['pending-delay'])}: أقل منها بلا «يُرسل…» أصلًا (انتقال مبكر)، وأكثر يظهرها عند 300 — والحفظ المتفائل مُلغى (§6.2-1)
              </span>
              <span className="sim-motion-lab__meta">✓ تُكشف check-draw {ms(MOTION['check-draw'])} — السائق يبقيها حتى أول تفاعل</span>
              <SaveStateDemo delay={0} />
              <SaveStateDemo delay={600} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="landed">
            <div className="sim-motion-lab__row-info">
              <b>ح26 «وصل هنا»</b>
              <span className="sim-motion-lab__meta">
                فريكونت ثبات {ms(MOTION.landed.frequent.hold)} + تلاشٍ {ms(MOTION.landed.frequent.fade)} · رير {ms(MOTION.landed.rare.hold)} + {ms(MOTION.landed.rare.fade)} — بلون brand-signal-tint (القرار 20، الأحدث)
              </span>
              <span className="sim-motion-lab__meta" data-lab-landed-end={landedEnd}>
                {landedEnd} — تبدأ بعد onSaveShown ثم onClosed (ت11 الجديد)
              </span>
              <button
                type="button"
                className="sim-motion-lab__run"
                data-lab-landed="frequent"
                onClick={() => {
                  setLandedEnd('…');
                  setLandedKind('frequent');
                }}
              >
                أضئ فريكونت
              </button>
              <button
                type="button"
                className="sim-motion-lab__run"
                data-lab-landed="rare"
                onClick={() => {
                  setLandedEnd('…');
                  setLandedKind('rare');
                }}
              >
                أضئ رير
              </button>
            </div>
            <div className="sim-motion-lab__row-end">
              <div className="sim-motion-lab__landed-row" data-sim-landed={landedKind ?? 'none'}>
                {/* ح26 بعد الحسم: الإضاءة من قواعد المكتبة (data-ds-landed)
                    — صنف mds-object-row--landed وقواعد sim-landed حُذفت من هنا */}
                <span className="mds-object-row sim-motion-lab__fake-row" data-ds-landed={landedKind ?? undefined}>
                  صف تجريبي يُضاء
                </span>
              </div>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="toast">
            <div className="sim-motion-lab__row-info">
              <b>ح27 Toast</b>
              <span className="sim-motion-lab__meta">
                دخول {ms(MOTION.toast.in)} ميكرو بانزياح {MOTION.toast.shift} وخروج {ms(MOTION.toast.out)} exit — البقاء {ms(MOTION.toast.ms)}؛ بعد الحفظ محذوف (§6.2-4)
              </span>
              <button
                type="button"
                className="sim-motion-lab__run"
                data-lab-toast-run="yes"
                onClick={() => setToastShown(true)}
              >
                أظهر
              </button>
              {toastShown ? <ToastDemo onGone={() => setToastShown(false)} /> : null}
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="skeleton-gate">
            <div className="sim-motion-lab__row-info">
              <b>ح28 التحميل</b>
              <span className="sim-motion-lab__meta">
                لا شيء قبل {ms(MOTION.skeleton['show-after'])} — بعده هيكل نبضه {ms(MOTION.skeleton.pulse)} يبقى {ms(MOTION.skeleton['min-visible'])} على الأقل، والمحتوى يحل محله {ms(MOTION.skeleton['to-content'])}
              </span>
              <SkeletonGateDemo delay={200} />
              <SkeletonGateDemo delay={400} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="error-static">
            <div className="sim-motion-lab__row-info">
              <b>ح29 الخطأ</b>
              <span className="sim-motion-lab__meta">بلا حركة: الحد والنص والأيقونة في الإطار نفسه (ق1: لا transition ولا animation)</span>
              <p className="sim-form-help sim-form-help--error" data-lab-error-line="yes">
                اكتب مبلغًا حتى 45 د.
              </p>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="unread-dot">
            <div className="sim-motion-lab__row-info">
              <b>ح31 نقاط غير المقروء</b>
              <span className="sim-motion-lab__meta">opacity فقط في dot {ms(MOTION.dot)} ميكرو — بلا نبض ولا transform (ق1)</span>
            </div>
            <div className="sim-motion-lab__row-end">
              <NotificationsButton value={3} label="الإشعارات، 3 غير مقروءة" onPress={() => undefined} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="chart">
            <div className="sim-motion-lab__row-info">
              <b>ح19 الظهور + ح20 تغيّر البيانات</b>
              <span className="sim-motion-lab__meta">
                الظهور opacity في {ms(MOTION.chart.appear)} بلا نمو (الممنوع)؛ التغيّر scaleY(القديم÷الجديد)→1 في {ms(MOTION.chart.morph)} move والأصل خط الصفر، والقيم بعد {ms(MOTION.chart.morph)}؛ عدد مختلف = تلاشٍ sm
              </span>
              <ChartDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="track-pay">
            <div className="sim-motion-lab__row-info">
              <b>ح21 المسار + ح22 نسبة الدفع</b>
              <span className="sim-motion-lab__meta">
                الامتلاء {ms(MOTION.track.fill)} من اليمين، النقطة {ms(MOTION.track.dot)} بعد {ms(MOTION.track['dot-delay'])}، النص {ms(MOTION.track.text)} بعد {ms(MOTION.track['text-delay'])} — والشريط {ms(MOTION.duration.md)} بأصل اليمين
              </span>
              <TrackDemo />
              <PayDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="expiry">
            <div className="sim-motion-lab__row-info">
              <b>ح23 الوقت الحي</b>
              <span className="sim-motion-lab__meta">
                فحص كل {ms(MOTION.time.tick)} محاذى لبداية الدقيقة + عند الظهور — الشارة xs والحالة xs والأزرار exit.sm — **بلا عدّاد**
              </span>
              <ExpiryDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="expand">
            <div className="sim-motion-lab__row-info">
              <b>ح39 التوسيع والطي في المكان (§6.1 مانج)</b>
              <span className="sim-motion-lab__meta">
                قصّ الحاوي inset بالاستدارة في {ms(MOTION.duration.md)} ميكرو (استثناء 3.7-1)، المحتوى {ms(MOTION.duration.sm)} بعد 80 والطي بعكسه، السهم 180 — **بلا height ولا تمرير تلقائي**
              </span>
              <ExpandDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="symbol">
            <div className="sim-motion-lab__row-info">
              <b>ح34 التجمّع — وفحص الرمز (§10.4)</b>
              <span className="sim-motion-lab__meta">
                الإزاحة 32→0 بتأخيرات left 0/top 60/bottom 120/right 200 في 440 ميكرو — الإجمالي 640 ثم onMotionEnd؛ الحدود 32 (نصف U=64) على الشبكة 192
              </span>
              <SymbolGridRow />
              <ThinkDemo />
              <ListenDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="arrival">
            <div className="sim-motion-lab__row-info">
              <b>ح32 أول فتح + ح33 كل فتح (ملحق 1.1 — الشعار العربي الكامل)</b>
              <span className="sim-motion-lab__meta">
                ح32: دخول أندرويد 120 ثم انفصال 240 والالتئام بتأخيرات 0/40/80/160 وخروج الاسم 120 بلا حركة والطيران 360 (42.35→24) إلى بلاطة Ask فonArrivalEnd عند 1000 (أندرويد 1120)؛ ح33: المرحلة ج وحدها 360 (أندرويد 480). ق1: الإطار 0 = توأم صورة البدء
              </span>
              <ArrivalDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="invite">
            <div className="sim-motion-lab__row-info">
              <b>ح41 الدعوة (ملحق 1.1 §3)</b>
              <span className="sim-motion-lab__meta">
                هدوء 3000 بلا pointerdown/scroll/keydown (أي تفاعل يعيد العدّ) ثم لفة −360 في 1200 move والوحدات تتباعد 24 ثم تلتئم (التراكوتا آخراً 1280) وonInviteEnd(true) عند 4280 من آخر تفاعل؛ بلا هدوء حتى 20000 فonInviteEnd(false). تقليل الحركة: خلفية البلاطة تتلوّن مرة
              </span>
              <InviteDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="answer">
            <div className="sim-motion-lab__row-info">
              <b>ح37 الجواب والمسودة</b>
              <span className="sim-motion-lab__meta">دخول sm 200 بانزياح 8 — النص ثابت بلا حركة (ق1)</span>
              <AnswerDemo />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="save-button">
            <div className="sim-motion-lab__row-info">
              <b>ح40 الحفظ داخل الزر (§6.1 مانج)</b>
              <span className="sim-motion-lab__meta">
                مهلة {ms(MOTION['pending-delay'])} ثم تسمية↔دوّار، و✓ بقصّ {ms(MOTION['check-draw'])} وثبات save-hold {ms(MOTION['save-hold'])} فـonSaveShown عند 500 من saved — **بلا Toast ولا «حُفظ» ظاهر**
              </span>
              <span className="sim-motion-lab__meta" data-lab-save-shown={saveShown}>
                onSaveShown: {saveShown}
              </span>
              <div className="sim-motion-lab__speed">
                <SegmentedControl
                  label="مدة الحفظ الوهمي"
                  leading={[
                    { value: '0', label: 'فوري' },
                    { value: '600', label: '600' },
                  ]}
                  value={saveDelay}
                  onChange={(v) => setSaveDelay(v as '0' | '600')}
                />
              </div>
              <SaveButton
                label="احفظ التجربة"
                save={() =>
                  saveDelay === '0'
                    ? Promise.resolve()
                    : new Promise<void>((resolve) => window.setTimeout(resolve, 600))
                }
                onSaveShown={() => setSaveShown('أُطلق بعد 500 من saved ✓')}
                resetOnShown
              />
            </div>
          </div>
        </Surface>

      <Surface>
        <div className="sim-motion-lab__row" data-lab-motion="scroll-restore">
          <div className="sim-motion-lab__row-info">
            <b>ت9 استعادة الموضع (قسم 9)</b>
            <span className="sim-motion-lab__meta">
              scrollTop في الذاكرة لكل مفتاح شاشة — يعاد في useLayoutEffect قبل أول رسم بـappear=false (وحدة جلسة، بلا تخزين على الجهاز؛ حالة الشاشة نفسها في المخزن)
            </span>
            <ScrollRestoreDemo />
          </div>
        </div>

        <div className="sim-motion-lab__row" data-lab-motion="focus-next">
          <div className="sim-motion-lab__row-info">
            <b>ت20 المراجِع — التركيز على التالي (قسم 9)</b>
            <span className="sim-motion-lab__meta">
              بعد onPresenceEnd لعنصر حُسم (leave {ms(MOTION.presence.leave)} exit) التركيز على الصف التالي — على المحركين (الحدث أو احتياط المؤقت)
            </span>
            <FocusNextDemo />
          </div>
        </div>
      </Surface>

      <Surface>
        <div className="sim-motion-lab__row" data-lab-motion="value-swap">
            <div className="sim-motion-lab__row-info">
              <b>ح17 تبدّل الرقم</b>
              <span className="sim-motion-lab__meta">القديم ±6 بـ120 exit والجديد بـ200 ميكرو بعد 60، والإضاءة 800 — الزيادة تصعد والنقص ينزل</span>
              <span className="sim-motion-lab__meta sim-value-swap-demo">
                <ValueSwap value={demoValue}>
                  {(v) => <Money value={String((v ?? 0) / 1000)} />}
                </ValueSwap>
              </span>
            </div>
            <div className="sim-motion-lab__row-end">
              <button type="button" className="sim-motion-lab__run" onClick={() => setDemoValue((v) => v + 5000)} data-lab-value="up">
                زد
              </button>
              <button type="button" className="sim-motion-lab__run" onClick={() => setDemoValue((v) => v - 5000)} data-lab-value="down">
                أنقص
              </button>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="amounts-visibility">
            <div className="sim-motion-lab__row-info">
              <b>ح18 إظهار المبالغ وإخفاؤها</b>
              <span className="sim-motion-lab__meta">تلاشٍ متقاطع xs 120 ميكرو (شيم 8.2: quick 160 تحل محلها xs 120) بلا انزياح ولا تغيير ارتفاع</span>
            </div>
            <div className="sim-motion-lab__row-end">
              <AmountVisibilityProvider hidden={rowHidden}>
                <span data-lab-visibility-money style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Money value={moneyNum(demoValue)} />
                  <Toggle label="إخفاء محلي" selected={rowHidden} onChange={setRowHidden} />
                </span>
              </AmountVisibilityProvider>
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="keyboard-offset">
            <div className="sim-motion-lab__row-info">
              <b>ح12 ActionBar فوق لوحة المفاتيح</b>
              <span className="sim-motion-lab__meta">translateY = −(النافذة − المنظور البصري − إزاحته) — المتوقع md {ms(MOTION.keyboard)} بـmicro</span>
              <span className="sim-motion-lab__meta" data-lab-kb-offset={kb.offsetPx}>
                الإزاحة الآن: {kb.offsetPx}px — الشريط التجريبي تحت هذا الصف
              </span>
            </div>
            <div className="sim-motion-lab__row-end">
              <Toggle label="لوحة مفاتيح وهمية" selected={kbOpen} onChange={toggleKb} />
            </div>
          </div>

          {/* ── A10 (القرار 43، F5.6.1): الحركات المنقولة نفسها من
              مكوّنات المكتبة الحقيقية — قياس الفحص 31 على كل نافذة. ── */}
          <div className="sim-motion-lab__row" data-lab-motion="a10-lib-track">
            <div className="sim-motion-lab__row-info">
              <b>A10 ح21 — مسار المكتبة (StatusTrack)</b>
              <span className="sim-motion-lab__meta">
                امتلاء المقطع scaleX من بداية السطر بـ{ms(MOTION.track.fill)} ميكرو، النقطة scale({MOTION.track['dot-from-scale']}→1) بعد {ms(MOTION.track['dot-delay'])}، التسمية بعد {ms(MOTION.track['text-delay'])} — الكل عند 440 (ق1)؛ الرجوع تلاشٍ متقاطع sm بلا امتلاء عكسي
              </span>
              <LibTrackDemo start={start} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="a10-lib-rows">
            <div className="sim-motion-lab__row-info">
              <b>A10 ح14/ح15/ح26 — صفوف المكتبة داخل Surface flip</b>
              <span className="sim-motion-lab__meta">
                الدخول presence.enter {ms(PRESENCE_ENTER_TOTAL)} بعد تأخير 80 والخروج presence.leave {ms(PRESENCE_LEAVE_MS)}، والانقلاب لما بعده presence.reflow 200 بقياس السطح؛ «وصل هنا» ثبات {ms(MOTION.landed.frequent.hold)} + تلاشٍ {ms(MOTION.landed.frequent.fade)}
              </span>
              <LibRowsDemo start={start} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="a10-lib-expand">
            <div className="sim-motion-lab__row-info">
              <b>A10 ح39 — توسيع بطاقة المكتبة في المكان (InsightCard)</b>
              <span className="sim-motion-lab__meta">
                قص inset مقيس بـ{ms(MOTION.duration.md)} ميكرو (استثناء 3.7(1)) والمحتوى يتلاشى دخولًا {ms(MOTION.duration.sm)} بعد 80 والسهم يدور — والرسم يُركب عند بدء التوسيع (ق3)
              </span>
              <LibExpandDemo start={start} />
            </div>
          </div>

          <div className="sim-motion-lab__row" data-lab-motion="a10-lib-swap">
            <div className="sim-motion-lab__row-info">
              <b>A10 ح17 — تبدّل رقم المكتبة (Money)</b>
              <span className="sim-motion-lab__meta">
                القديم ±6 بـ{ms(MOTION.value.out)} exit والجديد بـ{ms(MOTION.value.in)} ميكرو بعد {ms(MOTION.value.overlap)}، والإضاءة {ms(MOTION.value.flash)} — اضغط البطاقة نفسها للتوسيع (ح39) والزر للتبديل (ح17)
              </span>
              <LibSwapDemo start={start} />
            </div>
          </div>
        </Surface>

        <p className="sim-motion-lab__note">
          باقي صفوف ح13–ح16 وح38 (القوائم M8) و ح19–ح23 وح39 (البيانات M9) وح32–ح37 والرمز (M10) تُضاف مع وحداتها.
        </p>
      </div>

      {/* ح12 — الشريط التجريبي: ثابت أسفل المختبر، ويصعد بتحويل الخطاف. */}
      <div className="sim-motion-lab__kb-dock">
        <div className="sim-motion-lab__kb-bar" style={kb.style} data-lab-kb-bar={kbOpen ? 'up' : 'rest'}>
          شريط فوق لوحة المفاتيح — ح12
        </div>
      </div>

      {demoOpen ? (
        <Sheet
          label="ورقة التجربة"
          onDismiss={() => setDemoOpen(false)}
          // ح06 — الإشارة الحقيقية صارت من المكوّن نفسه (bfb3b71a):
          // onClosed يُطلق عند اكتمال الخروج في كل مسارات الإغلاق،
          // وbadge المختبر يقرأه مباشرة (لا جسر ولا transitionend).
          onClosed={() => setClosedFired(true)}
        >
          <p>ورقة حقيقية من المكتبة بحركة M4: الدخول lg 360 ميكرو، والإغلاق exit.lg 250، وonClosed بعد الحركة.</p>
          <p>اسحبها من المقبض أو رأسها لأسفل وأفلت بسرعة فترى قاعدة الإفلات تكمل بسرعة إصبعك.</p>
          <p>العدّاد فوق يسجّل إطارات الحركة الجارية.</p>
        </Sheet>
      ) : null}
    </div>
  );
}
