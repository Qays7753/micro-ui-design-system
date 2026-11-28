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

import { useEffect, useMemo, useState } from 'react';
import { AmountVisibilityProvider, ClearIcon, IconButton, Money, SegmentedControl, Sheet, Surface, Toggle } from '@micro/ds';
import { setMotionPrefs, useMotionPrefs } from '../motionPrefs';
import { SHEET_CLOSED_EVENT } from '../sheetMotionBridge';
import { setSimulatedReduced } from '../reducedSim';
import { fakeViewportSource, useKeyboardOffset } from '../useKeyboardOffset';
import { ValueSwap } from '../valueSwap';
import { MOTION } from '../tokens';
import { useFrameStats } from '../useFrameStats';

const SCALES = [1, 0.5, 0.25, 0.1] as const;

function moneyNum(v: number): string {
  return String(v / 1000);
}

function ms(n: number): string {
  return n === 0 ? '—' : `${Math.round(n)}ms`;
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
          باقي صفوف ح01–ح40 تُضاف مع وحداتها (M7 وما بعدها)، وفحص الرمز مع M10.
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
