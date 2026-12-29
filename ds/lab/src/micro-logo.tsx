/**
 * micro-logo.tsx — R6 (micro-r6، القرار 93، 25/12/2026): صفحة حركة شعار
 * مايكرو في المختبر. ثلاثة أدوار في ملف واحد:
 *
 * 1) R6Scene — تركيبة واحدة من تركيبات صفحة التجربة MICRO-R6-demo.html
 *    (?scene=...&bare=1) بنفس المواضع المقيسة على 390×844: زر الشريط
 *    48×48 عند (8,8) والرمز 40 داخله عند (12,12)، ورمز المحادثة 64 عند
 *    (163,144)، ورمز الرسالة 40 عند (336,130)، وخط الجواب عند (152,137).
 *    المقارنة البصرية (الفرق أقل من بكسل) تعمل عليها.
 * 2) MicroLogoBareStage — وضع المقارنة: ?r6scene=<scene>&r6at=<ms>
 *    [&r6reduced=1][&r6splash=1][&r6unread=1] يعرض المسرح وحده يملأ
 *    الشاشة؛ لا يظهر إلا بوجود r6scene فلا تمسّ فهرس المختبر ولا
 *    بواباته.
 * 3) MicroLogoSection — صفحة المختبر: كل حركة وكل حالة، ومعها at
 *    للتثبيت، وتقليل الحركة، وunread (أمر المالك 25/12)، وساكن الرمز
 *    واللوحة كما في الملف.
 * 4) LogoFirstSection — MICRO-R7 (4/01-logo-first): حركة الشعار في أول
 *    دخول بعد التثبيت، كل حالات §8، والحركة الحية، وتقليل الحركة وصورة
 *    البدء.
 *
 * الصوت المقلّد في «يستمع» هو نفسه صوت صفحة التجربة حرفياً (من حزمتها)
 * كي يتطابق التثبيت عند كل لحظة.
 */
import { useRef, useState } from 'react';
import { MicroLogo, MicroLogoFirst, MicroLogoTip, MicroLogoWrite, t } from '@micro/ds';
import type { MicroLogoMotion, MicroLogoOpeningMotion, MicroLogoSymbolMotion } from '@micro/ds';

export type R6Scene =
  | 'first'
  | 'daily'
  | 'back'
  | 'btn'
  | 'tip'
  | 'start'
  | 'press'
  | 'arm'
  | 'hear'
  | 'think'
  | 'answer'
  | 'confirm'
  | 'saved';

/** مواضع صفحة التجربة المقيسة (المسرح 390×844): */
const CHAT = { left: 163, top: 144, size: 64 } as const;
const MSG = { left: 336, top: 130, size: 40 } as const;
const WRITE = { left: 152, top: 137, width: 174 } as const;

/** صوت صفحة التجربة المقلّد نفسه: نبضة كل 640 بالمستويات
 * [.8, 1, .62, .92, .7] لأول 2880 ثم سكوت، والدورة 5200 — به وحده
 * يتطابق تثبيت «يستمع» (at) مع اللقطات. */
const demoVoice = (ms: number): number => {
  const e = ms % 5200;
  return e < 2880 ? [0.8, 1, 0.62, 0.92, 0.7][Math.floor(e / 640)] ?? 0 : 0;
};

const OPENING_OF: Partial<Record<R6Scene, MicroLogoOpeningMotion>> = {
  first: 'open-first',
  daily: 'open-daily',
  back: 'open-return',
};

export interface R6SceneProps {
  scene: R6Scene;
  at?: number;
  reduced?: boolean;
  splash?: boolean;
  unread?: boolean;
  run?: number;
  /** ضغطة الإصبع الحية على زر الشريط (المختبر وحده): تحرك press. */
  pressing?: boolean;
  /** مفتاح البطاقة تحت الزر (المختبر وحده). */
  tipOpen?: boolean;
  onTipDismiss?: () => void;
  /** ضغطة زر الشريط في صفحة المختبر: تعيد تشغيل المشهد (سلوك حيّ — لا
   * زر صامت في المختبر)؛ مسرح المقارنة وحده يستغني عنه. */
  onBarPress?: () => void;
}

/** تركيبة واحدة كما في صفحة التجربة — انظر الرأس. */
export function R6Scene({ scene, at, reduced, splash, unread, run, pressing, tipOpen = true, onTipDismiss, onBarPress }: R6SceneProps) {
  const barRef = useRef<HTMLSpanElement | null>(null);
  const opening = OPENING_OF[scene];
  const fromBar = scene === 'start' || scene === 'arm';
  const chat = fromBar || scene === 'hear';
  const message = scene === 'think' || scene === 'answer' || scene === 'confirm' || scene === 'saved';
  const barMotion: MicroLogoSymbolMotion =
    pressing === true
      ? 'press'
      : scene === 'btn' || scene === 'tip'
        ? 'invite'
        : scene === 'press'
          ? 'press'
          : 'none';
  return (
    <>
      <button
        type="button"
        className="r6-bar-btn"
        style={{ left: 8, top: 8, width: 48, height: 48 }}
        aria-label={t('microLogo.askButton')}
        data-ds-exempt=""
        onClick={() => onBarPress?.()}
      >
        <MicroLogo
          ref={barRef}
          size={40}
          motion={barMotion}
          at={at}
          reduced={reduced}
          unread={unread}
          run={run}
        />
      </button>
      {opening ? (
        <MicroLogo
          shape="lockup"
          motion={opening}
          to={barRef}
          at={at}
          reduced={reduced}
          splash={splash}
          run={run}
        />
      ) : null}
      {chat ? (
        <span className="r6-spot" style={{ left: CHAT.left, top: CHAT.top }}>
          <MicroLogo
            size={CHAT.size}
            motion={fromBar ? (scene as MicroLogoSymbolMotion) : 'listen'}
            level={scene === 'hear' ? demoVoice : 0}
            from={fromBar ? barRef : undefined}
            at={at}
            reduced={reduced}
            run={run}
          />
        </span>
      ) : null}
      {message ? (
        <>
          <span className="r6-spot" style={{ left: MSG.left, top: MSG.top }}>
            <MicroLogo
              size={MSG.size}
              motion={scene === 'confirm' ? 'wait' : scene === 'saved' ? 'saved' : (scene as MicroLogoSymbolMotion)}
              at={at}
              reduced={reduced}
              run={run}
            />
          </span>
          {scene === 'answer' ? (
            <span className="r6-write" style={{ left: WRITE.left, top: WRITE.top, width: WRITE.width }}>
              <MicroLogoWrite play reduced={reduced} at={at}>
                بعت 12.500 د من 4 طلبات. أكثر من أمس بـ 3.000 د.
              </MicroLogoWrite>
            </span>
          ) : null}
        </>
      ) : null}
      {scene === 'tip' ? (
        <MicroLogoTip
          open={tipOpen}
          anchor={barRef}
          at={at}
          reduced={reduced}
          title="اسأل مايكرو عن مشروعك"
          onDismiss={() => onTipDismiss?.()}
        >
          اضغط للكتابة، واضغط مطولاً للكلام.
        </MicroLogoTip>
      ) : null}
    </>
  );
}

/* ── وضع المقارنة (?r6scene=...) ─────────────────────────────────────── */

export interface MicroLogoBareParams {
  scene: R6Scene;
  at?: number;
  reduced?: boolean;
  splash?: boolean;
  unread?: boolean;
}

/** قراءة معالم المقارنة من عنوان الصفحة — null بلا r6scene (المختبر
 * العادي لا يتغير إطلاقاً). */
export function microLogoBareParams(): MicroLogoBareParams | null {
  if (typeof window === 'undefined' || !window.location) return null;
  const q = new URLSearchParams(window.location.search);
  const scene = q.get('r6scene');
  if (!scene) return null;
  const atRaw = q.get('r6at');
  return {
    scene: scene as R6Scene,
    at: atRaw !== null && atRaw !== '' ? Number(atRaw) : undefined,
    reduced: q.get('r6reduced') === '1',
    splash: q.get('r6splash') === '1',
    unread: q.get('r6unread') === '1',
  };
}

export function MicroLogoBareStage(props: MicroLogoBareParams) {
  return (
    <div className="r6-stage r6-stage--bare" data-mds-micro-logo-stage>
      <R6Scene {...props} />
    </div>
  );
}

/* ── صفحة المختبر ───────────────────────────────────────────────────── */

const SCENES: { scene: R6Scene; motion: MicroLogoMotion; label: string; hint: string }[] = [
  { scene: 'first', motion: 'open-first', label: 'أول مرة', hint: '«البداية الصغيرة»: مربع يكبر وتولد منه القطع، ثم الاسم يخرج من ورائها.' },
  { scene: 'daily', motion: 'open-daily', label: 'كل يوم', hint: 'قصيرة نحو نصف ثانية: الشعار كاملاً ثم يذهب الرمز إلى الشريط.' },
  { scene: 'back', motion: 'open-return', label: 'بعد غياب', hint: '«باب المحل»: القطع تنفتح والاسم يخرج من ورائها.' },
  { scene: 'btn', motion: 'invite', label: 'زر اسأل', hint: 'مرة أو مرتين في اليوم، ثم يسكن.' },
  { scene: 'tip', motion: 'invite', label: 'البطاقة تحت الزر', hint: 'في أول يومين: أي ضغطة تخفيها، والضغطة تصل إلى هدفها.' },
  { scene: 'start', motion: 'start', label: 'بداية قصيرة', hint: 'ينتبه لك فوراً، ثم ينظر إلى مكان الكتابة.' },
  { scene: 'press', motion: 'press', label: 'الإصبع على الزر', hint: 'يضمّ ويبقى حتى يقرر التطبيق.' },
  { scene: 'arm', motion: 'arm', label: 'الميكروفون يتجهز', hint: 'الميكروفون يتجهز. لا نبض بعد.' },
  { scene: 'hear', motion: 'listen', label: 'يستمع', hint: 'ينبض مع صوتك. تسكت، فيبقى مفتوحاً ينتظرك.' },
  { scene: 'think', motion: 'think', label: 'يفكر', hint: 'اللفة في حجم القطع. الشعار لا يدور.' },
  { scene: 'answer', motion: 'answer', label: 'وصل الجواب', hint: 'الخط يكتب الجواب، والشعار يهدأ.' },
  { scene: 'confirm', motion: 'wait', label: 'ينتظر التأكيد', hint: 'مفتوح وواقف حتى قرارك.' },
  { scene: 'saved', motion: 'saved', label: 'تم الحفظ', hint: 'ضمّة واحدة، بلا احتفال.' },
];

/** صفحة المختبر: كل حركة وكل حالة مع أدوات at والتقليل وunread. */
export function MicroLogoSection() {
  const [scene, setScene] = useState<R6Scene>('btn');
  const [at, setAt] = useState<number | undefined>(300);
  const [reduced, setReduced] = useState(false);
  const [unread, setUnread] = useState(false);
  const [splash, setSplash] = useState(false);
  const [run, setRun] = useState(1);
  const [pressing, setPressing] = useState(false);
  const [holds, setHolds] = useState(0);
  const [tipOpen, setTipOpen] = useState(true);
  const tipKey = useRef(0);

  const replay = () => {
    setRun((v) => v + 1);
    setTipOpen(true);
    tipKey.current += 1;
  };
  const pickScene = (next: R6Scene) => {
    setScene(next);
    setPressing(false);
    setTipOpen(true);
    setRun((v) => v + 1);
    setAt(undefined);
  };

  return (
    <section className="lab-section" id="micro-logo">
      <h2 className="lab-title">
        {t('lab.h.microLogo')}
        <span className="lab-tech">{t('title.microLogo')}</span>
      </h2>
      <p className="lab-note">
        كل حركة من القرار 93 كما في صفحة التجربة، والمسرح أدناه تركيبته نفسها على 390. ثبّت لحظة بـ«اللحظة
        بالميلي ثانية»، أو حرّرها ليعمل الشعار حياً، وزر الشريط فيه يُضغط فعلاً.
      </p>
      <div className="lab-row lab-row--full r6-controls">
        {SCENES.map((s) => (
          <button
            key={s.scene}
            type="button"
            className={scene === s.scene ? 'lab-key lab-key--on' : 'lab-key'}
            aria-pressed={scene === s.scene}
            onClick={() => pickScene(s.scene)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-row lab-row--full r6-controls">
        <label className="r6-at">
          <span>{t('microLogo.atLabel')}</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step={10}
            value={at ?? ''}
            onChange={(e) => setAt(e.target.value === '' ? undefined : Math.max(0, Number(e.target.value)))}
          />
        </label>
        <button
          type="button"
          className={at === undefined ? 'lab-key lab-key--on' : 'lab-key'}
          onClick={() => setAt(at === undefined ? 300 : undefined)}
        >
          {at === undefined ? t('microLogo.pinned') : t('microLogo.playLive')}
        </button>
        <button type="button" className={reduced ? 'lab-key lab-key--on' : 'lab-key'} aria-pressed={reduced} onClick={() => setReduced((v) => !v)}>
          {t('microLogo.reduced')}
        </button>
        <button type="button" className={unread ? 'lab-key lab-key--on' : 'lab-key'} aria-pressed={unread} onClick={() => setUnread((v) => !v)}>
          {t('microLogo.unread')}
        </button>
        <button type="button" className={splash ? 'lab-key lab-key--on' : 'lab-key'} aria-pressed={splash} onClick={() => setSplash((v) => !v)}>
          {t('microLogo.splash')}
        </button>
        {/* قانون المختبر الحي (ds-lab-live): الضغطة تترك أثراً مرئياً —
            عدّاد الإعادة بجانب الكلمة كما تُريه حدائق المكوّنات الأخرى. */}
        <button type="button" className="lab-key" onClick={replay}>
          {`${t('microLogo.replay')} · ${run}`}
        </button>
      </div>
      <div className="lab-row lab-row--full">
        <span className="lab-label">{SCENES.find((s) => s.scene === scene)?.hint}</span>
      </div>
      <div className="lab-row lab-row--full r6-stage-row">
        <div className="r6-stage-frame">
          <div className="r6-stage" data-mds-micro-logo-stage>
            <R6Scene
              key={`${scene}-${tipKey.current}`}
              scene={scene}
              at={at}
              reduced={reduced}
              unread={unread}
              splash={splash}
              run={run}
              pressing={pressing}
              tipOpen={tipOpen}
              onTipDismiss={() => setTipOpen(false)}
              onBarPress={replay}
            />
          </div>
        </div>
      </div>

      {/* الساكن كما في الملف: الرمز واللوحة ونقطة «غير مقروء» — لكل
          الأماكن التي لم يُتفق على حركة لها. */}
      <div className="lab-row">
        <span className="lab-label">{t('microLogo.restLockup')}</span>
        <MicroLogo shape="lockup" label="مايكرو" />
      </div>
      <div className="lab-row">
        <span className="lab-label">{t('microLogo.restSymbol')}</span>
        <MicroLogo />
      </div>
      <div className="lab-row">
        <span className="lab-label">{t('microLogo.restUnread')}</span>
        <MicroLogo unread />
      </div>

      {/* لمس حقيقي على زر الشريط داخل المسرح: ضغطة قصيرة تحرّك press ثم
          تعود للسكون — الشعار لا يمسك اللمس فالضغطة تصل إلى زرّه. */}
      <div className="lab-row lab-row--full">
        <span className="lab-label">{t('microLogo.pressHint')}</span>
        <button
          type="button"
          className="lab-key"
          onPointerDown={() => setPressing(true)}
          onPointerUp={() => { setPressing(false); setHolds((n) => n + 1); }}
          onPointerLeave={() => setPressing(false)}
        >
          {`${t('microLogo.pressAndHold')} · ${holds}`}
        </button>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────
 * MICRO-R7 (micro-r7/4/01-logo-first، موافقة 27/12 وقرارها الثالث):
 * حركة الشعار في أول دخول بعد التثبيت. الرمز ثابت في وسط المسرح يتركب
 * ثم يصغر، والإنجليزي يخرج يميناً ويعود، ثم العربي يساراً ويعود (القرار
 * 3 في APPROVAL.md: الإنجليزي أولاً ثم العربي)، ثم ينبض مرتين ويطير إلى
 * شعار الشاشة الأولى فينكشف الاسم فيه. كل الحالات الاثنتي عشرة من جدول
 * §8 بـat، والحركة الحية بـrate الحقيقي، وتقليل الحركة (F16: الطبقة
 * تختفي في 160 والشاشة الأولى كاملة)، وصورة البدء (F15: iPhone).
 *
 * المسرح حاوية بمتحوّل تَحصر الطبقة الثابتة (position: fixed يصير نسبياً
 * لأي سلف له transform) فتبقى الحركة داخل المسرح ولا تغطي صفحة المختبر.
 * ──────────────────────────────────────────────────────────────────────── */

/** لحظات §8 كلها: الصورة، اسمها، ومعناها. */
const FIRST_STATES: ReadonlyArray<{ at: number; label: string }> = [
  { at: 120, label: 'F01 أول قطعة' },
  { at: 480, label: 'F02 القطع تتركب' },
  { at: 800, label: 'F03 الرمز كاملاً كبيراً' },
  { at: 980, label: 'F04 يصغر والإنجليزي يخرج' },
  { at: 1300, label: 'F05 الإنجليزي كاملاً' },
  { at: 1460, label: 'F06 الإنجليزي يعود' },
  { at: 1740, label: 'F07 العربي يخرج' },
  { at: 2100, label: 'F08 العربي كاملاً' },
  { at: 2560, label: 'F09 يكبر وينبض' },
  { at: 2690, label: 'F10 النبضة الثانية' },
  { at: 3180, label: 'F11 يطير' },
  { at: 3360, label: 'F12 وصل والاسم ينكشف' },
];

export function LogoFirstSection() {
  const logo = useRef<HTMLDivElement | null>(null);
  /** live: تعمل الآن. at: مثبّتة على لحظة. off: لا طبقة. */
  const [mode, setMode] = useState<'off' | 'live' | 'at'>('off');
  const [at, setAt] = useState(1300);
  const [reduced, setReduced] = useState(false);
  const [splash, setSplash] = useState(false);
  const [run, setRun] = useState(0);
  const [plays, setPlays] = useState(0);
  const [ends, setEnds] = useState(0);

  const play = () => {
    setMode('live');
    setRun((v) => v + 1);
    setPlays((v) => v + 1);
  };

  return (
    <section className="lab-section" id="micro-logo-first">
      <h2 className="lab-title">
        {t('lab.h.logoFirst')}
        <span className="lab-tech">{t('title.logoFirst')}</span>
      </h2>
      <p className="lab-note">
        أول فتح بعد التثبيت فقط: الرمز يتركب في الوسط ثم يصغر، والإنجليزي يخرج يميناً ويعود، ثم العربي
        يساراً ويعود، ثم ينبض ويطير إلى شعار الشاشة الأولى فينكشف اسمه. أي لمسة على المسرح أو أي مفتاح
        ينهيها فوراً. ثبّت أي لحظة من §8، أو حرّرها لتعمل حية.
      </p>
      <div className="lab-row lab-row--full r6-controls">
        <button type="button" className="lab-key" onClick={play}>
          شغّلها حية
        </button>
        <button
          type="button"
          className={reduced ? 'lab-key lab-key--on' : 'lab-key'}
          aria-pressed={reduced}
          onClick={() => setReduced((v) => !v)}
        >
          {t('microLogo.reduced')}
        </button>
        <button
          type="button"
          className={splash ? 'lab-key lab-key--on' : 'lab-key'}
          aria-pressed={splash}
          onClick={() => setSplash((v) => !v)}
        >
          {t('microLogo.splash')}
        </button>
        <button
          type="button"
          className={mode === 'at' ? 'lab-key lab-key--on' : 'lab-key'}
          aria-pressed={mode === 'at'}
          onClick={() => setMode((m) => (m === 'at' ? 'off' : 'at'))}
        >
          {mode === 'at' ? 'أزل التثبيت' : 'ثبّت لحظة'}
        </button>
        <label className="r6-at">
          <span>{t('microLogo.atLabel')}</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={3700}
            step={10}
            value={at}
            onChange={(e) => {
              setAt(Math.max(0, Number(e.target.value) || 0));
              setMode('at');
            }}
          />
        </label>
      </div>
      <div className="lab-row lab-row--full r6-controls">
        {FIRST_STATES.map((s) => (
          <button
            key={s.at}
            type="button"
            className={mode === 'at' && at === s.at ? 'lab-key lab-key--on' : 'lab-key'}
            aria-pressed={mode === 'at' && at === s.at}
            onClick={() => {
              setAt(s.at);
              setMode('at');
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-row lab-row--full" role="status">
        <span className="lab-label">شُغّلت {plays}، انتهت {ends}، والوضع {mode === 'live' ? 'حية' : mode === 'at' ? `مثبّتة عند ${at}` : 'بلا طبقة'}</span>
      </div>
      <div className="lab-row lab-row--full">
        <div className="first-stage" data-ds-check="logo-first">
          {/* الشاشة الأولى المصغّرة: شعارها الهدف 120×28 كما في المحاكاة
              (لوحة 144 مزاحة 12 و9)، وتحته سطرا العنوان والوصف. */}
          <div className="first-screen">
            <div className="first-logo" ref={logo}>
              <span className="first-logo-art">
                <MicroLogo shape="lockup" size={144} motion="none" label="مايكرو" />
              </span>
            </div>
            <p className="mds-type-title-card first-line">مشروعك أوضح من أول يوم</p>
            <p className="mds-type-body first-line">فلوسك، وطلباتك، وتوصيلك، ومورّدينك، في تطبيق واحد.</p>
          </div>
          {mode !== 'off' ? (
            <MicroLogoFirst
              key={run}
              to={logo}
              onEnd={() => {
                setMode('off');
                setEnds((v) => v + 1);
              }}
              splash={splash}
              reduced={reduced}
              at={mode === 'at' ? at : undefined}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
