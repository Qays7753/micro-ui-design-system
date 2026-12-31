/**
 * ProjectDataSheets.tsx — بيانات المشروع المفتوح في القائمة الجديدة
 * (أمر الجولة 4، البندان 2 و3 — ثم MICRO-R8 §5): «نزّل نسخة من بيانات
 * مشروعك» آخر بنود «إعدادات المشروع» (K08) وتحتها «للاحتفاظ فقط. لا
 * يمكن استعادتها داخل مايكرو حالياً.»، و«امسح بيانات المشروع» قسماً
 * منفصلاً بعده (W01) يفتح ورقة المسح الكاملة (شاشة كتابة size=full —
 * 12-sheet-or-page: ✕ فوق كتابة غير محفوظة يسأل أولاً).
 *
 * النسخة ملف JSON حقيقي من بيانات المشروع المفتوح وحده (عرض
 * projectView نفسه: طلباته وحركاته وديونه وتوصيلاته) — للاحتفاظ فقط:
 * لا استيراد ولا استعادة داخل مايكرو حالياً، فلا زر استيراد البتة.
 *
 * دورة التنزيل (نمط دورة الحفظ الحقيقية U10): «يجهّز» ثم «نجح» أو
 * «فشل» مع «حاول مرة ثانية» — والفشل بمفتاح «بلا اتصال» في لوحة
 * المحاكاة (قراءة النسخة من خادم مايكرو في التطبيق الحقيقي).
 *
 * المسح (MICRO-R8 §5، النموذج 5-settings W02–W14): ترتيب ثابت بثلاث
 * خطوات في StepList tasks — نسخة، ثم اسم المشروع ومعه «التالي»، ثم
 * الزر الأحمر — خطوة واحدة مفتوحة، والزر الأحمر لا يوجد في الصفحة
 * قبل دوره. فشل أي خطوة يوقف كل شيء ولا يمسح شيئاً («لم يُمسح شيء»)،
 * والخطوة تبقى مفتوحة. الأعداد من بيانات المشروع نفسها وما عدده صفر
 * لا يظهر. بعد النجاح يُغلق اللوح ويفتح «مشروعي الآن» بشاشة البداية.
 */
import {
  Button,
  ConfirmSheet,
  InlineBanner,
  ObjectRow,
  Sheet,
  StepList,
  Surface,
  TextField,
  ToneDoneIcon,
  TrayInboxIcon,
} from '@micro/ds';
import { useEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { PROJECTS, SIM_TODAY } from '../../data';
import { projectView } from '../parts';
import { time12 } from '../../format';
import type { ArabicCountNoun } from '../../lib/arabicCount';
import type { SimState } from '../../state/types';

/** ملاحظة النسخة تحت عنوانها — نص الأمر حرفياً. */
const KEEP_NOTE = 'للاحتفاظ فقط. لا يمكن استعادتها داخل مايكرو حالياً.';

/** اسم المشروع المفتوح كما يُعرض (التحرير المحفوظ أولاً). */
function projectName(state: SimState): string {
  const project = PROJECTS.find((p) => p.id === state.project) ?? PROJECTS[0]!;
  return state.ui.settingsEdits.nameOverrides[project.id] ?? project.name;
}

/** الملف الذي يُنزَّل: JSON من بيانات المشروع المفتوح وحده. */
export function projectDataFile(state: SimState): { filename: string; json: string } {
  const view = projectView(state);
  const project = PROJECTS.find((p) => p.id === state.project) ?? PROJECTS[0]!;
  const name = projectName(state);
  const payload = {
    format: 'micro-project-data',
    version: 1,
    date: SIM_TODAY,
    project: { id: project.id, name },
    counts: {
      orders: view.orders.length,
      movements: view.movements.length,
      debts: view.debts.length,
      deliveries: view.deliveries.length,
    },
    orders: view.orders,
    movements: view.movements,
    debts: view.debts,
    deliveries: view.deliveries,
  };
  return {
    filename: `micro-${project.id}-data-${SIM_TODAY}.json`,
    json: JSON.stringify(payload, null, 2),
  };
}

/** تفعيل تنزيل المتصفح الحقيقي (blob ورابط تنزيل مؤقت). */
function triggerProjectDataDownload(filename: string, json: string): boolean {
  try {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2_000);
    return true;
  } catch {
    return false;
  }
}

/** حالات دورة التنزيل: يجهّز ← نجح / فشل (مع «حاول مرة ثانية»). */
export type DownloadPhase = 'idle' | 'preparing' | 'done' | 'failed';

/** دورة التنزيل الحية — الفشل بمفتاح «بلا اتصال» (قراءة من الخادم). */
export function useProjectDataDownload(state: SimState): { phase: DownloadPhase; start: () => void } {
  const [phase, setPhase] = useState<DownloadPhase>('idle');
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );
  const start = () => {
    if (phase === 'preparing') return;
    setPhase('preparing');
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (state.toggles.offline) {
        setPhase('failed');
        return;
      }
      const { filename, json } = projectDataFile(state);
      setPhase(triggerProjectDataDownload(filename, json) ? 'done' : 'failed');
    }, 600);
  };
  return { phase, start };
}

/** سطر حالة التنزيل — نصوص الجولة 4 كما هي. */
function downloadStateLine(phase: DownloadPhase): string | null {
  return phase === 'preparing'
    ? 'يجهّز النسخة…'
    : phase === 'done'
      ? 'نجح — نُزّلت النسخة إلى جهازك.'
      : phase === 'failed'
        ? 'لم يُنزَّل الملف.'
        : null;
}

/** «نزّل نسخة من بيانات مشروعك» — آخر بنود «إعدادات المشروع» (K08):
 *  الصف نفسه زر التنزيل (نموذج MICRO-R8 W01: Surface وObjectRow من
 *  المكتبة)، والملاحظة تحت عنوانه دائمة، وحالاته: يجهّز، ونجح، وفشل
 *  مع «حاول مرة ثانية» — ولا زر استيراد في أي حال. */
export function DownloadDataRow() {
  const state = useSim();
  const { phase, start } = useProjectDataDownload(state);
  const line = downloadStateLine(phase);
  return (
    <Surface density="list">
      <ObjectRow
        className="sim-ppage-dl"
        label="نزّل نسخة من بيانات مشروعك"
        caption={line ? `${line} ${KEEP_NOTE}` : KEEP_NOTE}
        leading={<TrayInboxIcon size={24} />}
        disabled={phase === 'preparing'}
        onPress={phase === 'failed' ? undefined : start}
        trailing={
          phase === 'failed' ? (
            <Button variant="text" size="sm" onPress={start}>
              حاول مرة ثانية
            </Button>
          ) : phase === 'done' ? (
            <span className="sim-ppage-dl-done" aria-hidden="true">
              <ToneDoneIcon size={20} />
            </span>
          ) : null
        }
      />
    </Surface>
  );
}

/* ── «امسح بيانات المشروع»: ورقة المسح الكاملة (MICRO-R8 §5) ─────────── */

/* أمر المالك (جولة المكوّنات، 31/12): المسح لا يشمل السوق ولا التوصيل —
   التوصيلات لا تُعدّ في «سيُمسح» (ولها تُحذف من هنا لا أن تُضاف جملة:
   النص الجديد ينتظر التصميم). */
type WipeKey = 'orders' | 'movements' | 'debts';

/** أسماء العدد لما يُمسح — صيغة الاسم وحدها تحت الرقم (W02). */
const COUNT_NOUNS: Record<WipeKey, ArabicCountNoun> = {
  orders: { one: 'طلب', two: 'طلبين', few: 'طلبات', many: 'طلباً' },
  movements: { one: 'حركة', two: 'حركتين', few: 'حركات', many: 'حركة' },
  debts: { one: 'دين', two: 'دينين', few: 'ديون', many: 'ديناً' },
};
const COUNT_ORDER: readonly WipeKey[] = ['orders', 'movements', 'debts'];

/** اسم العدد وحده: «طلباً» لـ37، و«ديون» لـ6، و«طلبات» لـ3 (W11). */
function countNoun(n: number, noun: ArabicCountNoun): string {
  if (n === 1) return noun.one;
  if (n === 2) return noun.two;
  if (n <= 10) return noun.few;
  return noun.many;
}

/** ما سيُمسح من بيانات المشروع نفسها — العدد وصيغة اسمه، وما عدده صفر
 *  لا يظهر (W11: «3 طلبات» وحدها). */
export function wipeCounts(state: SimState): Array<{ n: number; word: string }> {
  const view = projectView(state);
  const out: Array<{ n: number; word: string }> = [];
  for (const key of COUNT_ORDER) {
    const n = view[key].length;
    if (n > 0) out.push({ n, word: countNoun(n, COUNT_NOUNS[key]) });
  }
  return out;
}

/** «اليوم 11:20 ص» — وقت التنزيل (W05) بصيغة ص/م ككل أوقات التطبيق. */
export function downloadedAtText(d: Date): string {
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `اليوم ${time12(`${hh}:${mm}`) ?? ''}`;
}

export type WipeSheetVariant = 'versionOld' | 'cleanup' | 'interrupted' | 'refused';

export function WipeProjectSheet({
  onDismiss,
  onWiped,
  measureName,
  variant,
}: {
  onDismiss: () => void;
  /** بعد نجاح المسح وتنظيف الهاتف: يُغلق اللوح وتُفتح «مشروعي الآن» بشاشة البداية. */
  onWiped: () => void;
  measureName?: string;
  /** MICRO-R8/3 ‏5-wipe: حالة البدء — ‏`versionOld` (W15: نسخة قديمة ترجع
   *  إلى الخطوة 1 والاسم يبقى؛ وبعد النسخة الجديدة إلى الخطوة 3 مباشرة —
   *  W16)، و`cleanup` (W17/W18: مُسحت وبقي تنظيف هذا الهاتف — الخطوة 4،
   *  وفي الحي حين ‏ui.phoneCleanupPending)، و`interrupted` (W21: انقطع
   *  الاتصال أثناء المسح — «لا أعرف هل اكتمل» و«تحقّق الآن»)، و`refused`
   *  (W10: السيرفر رفض ولم يمسح شيئاً). */
  variant?: WipeSheetVariant;
}) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const dl = useProjectDataDownload(state);
  const name = measureName ?? projectName(state);
  /* الخطوة المفتوحة: 0 نسخة، 1 الاسم، 2 المسح، 3 تنظيف هذا الهاتف (W17 —
   * حين يفشل التنظيف فقط) — خطوة واحدة فقط. */
  const [step, setStep] = useState<0 | 1 | 2 | 3>(variant === 'cleanup' ? 3 : variant === 'refused' || variant === 'interrupted' ? 2 : 0);
  const [typed, setTyped] = useState(variant === 'versionOld' ? name : '');
  /* W15: النسخة قديمة — سُجّل شيء جديد بعد النسخة السابقة، فيرجع إلى
   * الخطوة 1 والاسم يبقى ✓ (الاسم يؤكد أي مشروع). */
  const [versionOld] = useState(variant === 'versionOld');
  const [refused, setRefused] = useState(variant === 'refused');
  /* W21: انقطع الاتصال أثناء المسح — لا نقول «مُسحت» ولا «لم يُمسح شيء». */
  const [interrupted, setInterrupted] = useState(variant === 'interrupted');
  const [checking, setChecking] = useState(false);
  const [erasing, setErasing] = useState(false);
  const [erased, setErased] = useState(false);
  const [downloadedAt, setDownloadedAt] = useState<Date | null>(variant === 'cleanup' || variant === 'interrupted' || variant === 'refused' ? new Date() : null);
  const [exitAsk, setExitAsk] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  /* نتيجة التنزيل تفتح الخطوة التالية (نجح) أو توقف كل شيء (فشل) —
   * وبعد نسخة جديدة (W16) إلى الخطوة 3 مباشرة: الزر الأحمر يُضغط من
   * جديد دائماً، ولا يُمسح شيء تلقائياً. */
  const [prevPhase, setPrevPhase] = useState<DownloadPhase>(dl.phase);
  if (prevPhase !== dl.phase) {
    setPrevPhase(dl.phase);
    if (dl.phase === 'done') {
      setDownloadedAt(new Date());
      setStep((s) => (versionOld ? 2 : s === 0 ? 1 : s));
    }
  }
  const downloadFailed = dl.phase === 'failed';

  /* ✕ فوق كتابة غير محفوظة يسأل أولاً — النص المكتوب والنسخة المنزّلة
   * كتابة غير محفوظة (نموذج W02). بعد المسح لا سؤال: الخطوة 4 تُترك
   * ويبقى تنظيف هذا الهاتف معلقاً (W19/W20). */
  const dirty = typed.trim() !== '' || dl.phase === 'done';
  const askClose = () => (!erased && step !== 3 && dirty ? setExitAsk(true) : onDismiss());

  /* الخطوة 2: الاسم يُقارن بعد حذف الفراغ من طرفيه، حرفاً بحرف؛ واللصق
   * ممنوع (نموذج W06). */
  const typedName = typed.trim();
  const nameOk = typedName === name.trim();
  const nameError = typedName !== '' && !nameOk;

  const startDownload = () => dl.start();

  /* بعد مسح ناجح: تنظيف هذا الهاتف (النسخة القديمة فيه). في المحاكاة
   * يفشل التنظيف وحده حين يكون مفتاح «خطأ الحفظ» مفتوحاً — فالخطوة 4
   * تفتح (W17) ويبقى «بقي تنظيف هذا الهاتف» معلقاً للبداية والإعدادات
   * (W19/W20). */
  const finishWipe = () => {
    setErased(true);
    dispatch({ type: 'project/wipe' });
    if (state.toggles.saveError) {
      dispatch({ type: 'ui/phoneCleanupPending', pending: true });
      setStep(3);
      return;
    }
    dispatch({ type: 'ui/phoneCleanupPending', pending: false });
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onWiped, 900);
  };

  const doErase = () => {
    if (erasing || erased) return;
    setRefused(false);
    setInterrupted(false);
    setErasing(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setErasing(false);
      /* W21: انقطع الاتصال أثناء المسح — لا نقول شيئاً عن النتيجة. */
      if (state.toggles.offline) {
        setInterrupted(true);
        return;
      }
      finishWipe();
    }, 600);
  };

  /* W21 «تحقّق الآن»: تسأل السيرفر — لا اتصال بعد: تبقى الحالة؛ اكتمل:
   * تنظيف الهاتف ثم البداية؛ لم يكتمل: الخطوة 3 مع «لم يُمسح شيء». في
   * المحاكاة: إن عاد الاتصال فالمسح اكتمل. */
  const recheck = () => {
    if (checking) return;
    setChecking(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setChecking(false);
      if (state.toggles.offline) return;
      finishWipe();
    }, 600);
  };

  /* الخطوة 4 «أعد المحاولة»: تنظّف الهاتف فقط — لا ترسل المسح مرة ثانية. */
  const cleanPhone = () => {
    dispatch({ type: 'ui/phoneCleanupPending', pending: false });
    onWiped();
  };

  const stateOf = (i: 0 | 1 | 2 | 3): 'done' | 'now' | 'next' =>
    i < step ? 'done' : i === step ? 'now' : 'next';
  /* W15: الخطوة 1 هي الحالية والاسم ✓ معها. */
  const nameState = versionOld && nameOk ? 'done' : stateOf(1);
  const atCleanup = step === 3;
  const deliveries = projectView(state).deliveries.length;
  const keepText = deliveries
    ? `توصيلاتك (${deliveries})، وما نشرته في السوق، واسم المشروع، ومشاريعك الأخرى، وحسابك.`
    : 'ما نشرته في السوق، واسم المشروع، ومشاريعك الأخرى، وحسابك.';

  return (
    <Sheet label={atCleanup ? 'نظّف هذا الهاتف' : 'امسح بيانات المشروع'} size="full" onDismiss={askClose}>
      <div className="sim-sheet__body sim-wipe">
        {/* W17: الخطوات الثلاث ✓ والبطاقة الحمراء تختفي — «يبقى كما هو» تبقى. */}
        {atCleanup ? null : (
          <section className="sim-wipe-what">
            <h3 className="mds-type-label-strong">سيُمسح من «{name}»</h3>
            <div className="sim-wipe-counts">
              {wipeCounts(state).map((c) => (
                <span key={c.word} className="sim-wipe-count">
                  <b>{c.n}</b>
                  <span>{c.word}</span>
                </span>
              ))}
            </div>
            <p className="mds-type-caption">لا يمكن إرجاعها داخل مايكرو.</p>
          </section>
        )}
        {/* MICRO-R8/3: ما لا يلمسه المسح — دائماً، وبلا لون (ليس تحذيراً). */}
        <section className="sim-wipe-keep">
          <h3 className="mds-type-label-strong">يبقى كما هو</h3>
          <p className="mds-type-caption">{keepText}</p>
        </section>
        <StepList
          tasks
          label="خطوات المسح"
          items={[
            {
              label: step > 0 ? 'النسخة في هاتفك' : versionOld ? 'نزّل نسخة جديدة' : 'نزّل نسخة',
              line: step > 0
                ? downloadedAtText(downloadedAt ?? new Date())
                : versionOld
                  ? 'سُجّل شيء جديد بعد النسخة السابقة، فلم يُمسح شيء.'
                  : 'ملف تحتفظ به. لا يُمسح شيء قبله.',
              state: stateOf(0),
              content: (
                <>
                  {downloadFailed ? <InlineBanner tone="problem" label="لم تُنزَّل النسخة. لم يُمسح شيء." /> : null}
                  <Button
                    onPress={startDownload}
                    /* التحميل وحده يعطّل الضغط (busy) ويُبقي لون الزر — نموذج W03. */
                    loading={dl.phase === 'preparing'}
                    saveState={downloadFailed ? 'failed' : 'idle'}
                  >
                    {downloadFailed ? 'أعد المحاولة' : versionOld ? 'نزّل النسخة الجديدة' : 'نزّل النسخة'}
                  </Button>
                </>
              ),
            },
            {
              label: step > 1 || (versionOld && nameOk) ? 'كتبت اسم المشروع' : 'اكتب اسم المشروع',
              line: step > 1 || (versionOld && nameOk) ? name : undefined,
              state: nameState,
              content: (
                <>
                  <TextField
                    label={`اكتب: ${name}`}
                    value={typed}
                    onChange={setTyped}
                    state={nameError ? 'error' : 'idle'}
                    caption={nameError ? 'الاسم مختلف. اكتبه كما هو فوق.' : undefined}
                  />
                  <Button disabled={!nameOk} onPress={() => setStep(2)}>
                    التالي
                  </Button>
                </>
              ),
            },
            {
              label: atCleanup ? 'مُسحت بيانات المشروع' : 'امسح',
              state: atCleanup ? 'done' : stateOf(2),
              content: atCleanup ? null : (
                <>
                  {interrupted ? (
                    /* W21: لا نقول «مُسحت» ولا «لم يُمسح شيء». */
                    <>
                      <InlineBanner tone="waiting" label="انقطع الاتصال، ولا أعرف هل اكتمل المسح." />
                      <Button onPress={recheck} loading={checking}>
                        تحقّق الآن
                      </Button>
                    </>
                  ) : (
                    <>
                      {refused ? (
                        <InlineBanner tone="problem" label="لم يُمسح شيء. أعد المحاولة." />
                      ) : (
                        <span className="mds-type-label">لا يوجد تراجع بعد هذا الزر.</span>
                      )}
                      <Button
                        variant="danger"
                        tone="filled"
                        onPress={doErase}
                        loading={erasing}
                        saveState={erased ? 'saved' : refused ? 'failed' : 'idle'}
                      >
                        امسح بيانات المشروع
                      </Button>
                    </>
                  )}
                </>
              ),
            },
            /* الخطوة الرابعة تظهر حين يفشل التنظيف فقط (W17) — قبلها الخطوات ثلاث. */
            ...(atCleanup
              ? [
                  {
                    label: 'نظّف هذا الهاتف',
                    state: 'now' as const,
                    content: (
                      <>
                        <InlineBanner tone="waiting" label="مُسحت بيانات المشروع، وبقي تنظيف هذا الهاتف." />
                        <Button onPress={cleanPhone}>أعد المحاولة</Button>
                      </>
                    ),
                  },
                ]
              : []),
          ]}
        />
      </div>
      {exitAsk ? (
        <ConfirmSheet
          label="تترك ما كتبته؟"
          caption="لم يُحفظ بعد."
          value="اتركه"
          dismissLabel="أكمل الكتابة"
          destructive={false}
          onPress={onDismiss}
          onDismiss={() => setExitAsk(false)}
        />
      ) : null}
    </Sheet>
  );
}
