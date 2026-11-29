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
  ClearIcon,
  IconButton,
  Money,
  NotificationsButton,
  SaveState,
  SegmentedControl,
  Sheet,
  Skeleton,
  Surface,
  Toast,
  Toggle,
} from '@micro/ds';
import { setMotionPrefs, useMotionPrefs } from '../motionPrefs';
import { landedTotalMs, useLandedTimer } from '../landed';
import { SaveButton } from '../saveButton';
import { SHEET_CLOSED_EVENT } from '../sheetMotionBridge';
import { useSkeletonGate } from '../skeletonGate';
import { setSimulatedReduced } from '../reducedSim';
import { fakeViewportSource, useKeyboardOffset } from '../useKeyboardOffset';
import { ValueSwap } from '../valueSwap';
import { useToastExit } from '../toastMotion';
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
        className={t.closing ? 'sim-toast--closing' : undefined}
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

  // ح06 — الإشارة الحقيقية: الجسر يطلق الحدث لحظة transitionend للوحة.
  useEffect(() => {
    const onClosed = () => setClosedFired(true);
    document.addEventListener(SHEET_CLOSED_EVENT, onClosed);
    return () => document.removeEventListener(SHEET_CLOSED_EVENT, onClosed);
  }, []);

  const runDemoSheet = () => {
    // نافذة القياس: مدة حركة الدخول (ح05: lg 360) + هامش.
    start(MOTION.duration.lg * prefs.labScale + 240);
    setClosedFired(false);
    setDemoOpen(true);
  };

  // ح06 — شغّل: يفتح الورقة ثم يغلقها بعد اكتمال دخولها، فيُقاس الخروج
  // (exit.lg 250) ويظهر badge onClosed لحظة transitionend الحقيقية.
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
                فريكونت ثبات {ms(MOTION.landed.frequent.hold)} + تلاشٍ {ms(MOTION.landed.frequent.fade)} · رير {ms(MOTION.landed.rare.hold)} + {ms(MOTION.landed.rare.fade)} — بلون brand-selected-pressed (تعارض 12)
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
                <span className={landedKind !== null ? 'mds-object-row mds-object-row--landed sim-motion-lab__fake-row' : 'mds-object-row sim-motion-lab__fake-row'}>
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
        <Sheet label="ورقة التجربة" onDismiss={() => setDemoOpen(false)}>
          <p>ورقة حقيقية من المكتبة بحركة M4: الدخول lg 360 ميكرو، والإغلاق exit.lg 250، وonClosed بعد الحركة.</p>
          <p>اسحبها من المقبض أو رأسها لأسفل وأفلت بسرعة فترى قاعدة الإفلات تكمل بسرعة إصبعك.</p>
          <p>العدّاد فوق يسجّل إطارات الحركة الجارية.</p>
        </Sheet>
      ) : null}
    </div>
  );
}
