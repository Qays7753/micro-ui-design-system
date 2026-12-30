/**
 * ProjectDataSheets.tsx — بيانات المشروع المفتوح في القائمة الجديدة
 * (أمر الجولة 4، البندان 2 و3): «نزّل نسخة من بيانات مشروعك» آخر بنود
 * «إعدادات المشروع» (K08) وتحتها «للاحتفاظ فقط. لا يمكن استعادتها
 * داخل مايكرو حالياً.»، و«ابدأ من جديد» قسماً منفصلاً بعده يفتح ورقة
 * المسح الكاملة (شاشة كتابة size=full — 12-sheet-or-page: ✕ فوق كتابة
 * غير محفوظة يسأل أولاً W07).
 *
 * النسخة ملف JSON حقيقي من بيانات المشروع المفتوح وحده (عرض
 * projectView نفسه: طلباته وحركاته وديونه وتوصيلاته) — للاحتفاظ فقط:
 * لا استيراد ولا استعادة داخل مايكرو حالياً، فلا زر استيراد البتة.
 *
 * دورة التنزيل (نمط دورة الحفظ الحقيقية U10): «يجهّز» ثم «نجح» أو
 * «فشل» مع «حاول مرة ثانية» — والفشل بمفتاح «بلا اتصال» في لوحة
 * المحاكاة (قراءة النسخة من خادم مايكرو في التطبيق الحقيقي). وفشل أي
 * خطوة في «ابدأ من جديد» يوقف العملية ولا يمسح شيئاً — والمسح نفسه
 * يفشل بمفتاح «خطأ في الحفظ» كما كل حفظ.
 */
import {
  ActionBar,
  Button,
  ConfirmSheet,
  KeyValueList,
  Sheet,
  TextField,
  TrayInboxIcon,
  ToneDoneIcon,
} from '@micro/ds';
import { useEffect, useRef, useState } from 'react';
import { useSim, useSimDispatch } from '../../state/store';
import { PROJECTS, SIM_TODAY } from '../../data';
import { projectView } from '../parts';
import type { SimState } from '../../state/types';

/** ملاحظة النسخة تحت عنوانها — نص الأمر حرفياً. */
const KEEP_NOTE = 'للاحتفاظ فقط. لا يمكن استعادتها داخل مايكرو حالياً.';

/** الملف الذي يُنزَّل: JSON من بيانات المشروع المفتوح وحده. */
export function projectDataFile(state: SimState): { filename: string; json: string } {
  const view = projectView(state);
  const project = PROJECTS.find((p) => p.id === state.project) ?? PROJECTS[0]!;
  const name = state.ui.settingsEdits.nameOverrides[project.id] ?? project.name;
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

/** «نزّل نسخة من بيانات مشروعك» — آخر بنود «إعدادات المشروع» (K08):
 *  الصف نفسه زر التنزيل، والملاحظة تحت عنوانه دائمة، وحالاته: يجهّز،
 *  ونجح، وفشل مع «حاول مرة ثانية» — ولا زر استيراد في أي حال. */
export function DownloadDataRow() {
  const state = useSim();
  const { phase, start } = useProjectDataDownload(state);
  const stateLine =
    phase === 'preparing'
      ? 'يجهّز النسخة…'
      : phase === 'done'
        ? 'نجح — نُزّلت النسخة إلى جهازك.'
        : phase === 'failed'
          ? 'لم يُنزَّل الملف.'
          : null;
  const stateClass =
    phase === 'done' ? ' sim-ppage-dl-state--done' : phase === 'failed' ? ' sim-ppage-dl-state--failed' : '';
  const body = (
    <>
      <span className="sim-apanel-row-icon sim-ppage-row-ic-wrap" aria-hidden="true">
        <TrayInboxIcon size={24} className="sim-ppage-row-ic" />
      </span>
      <span className="sim-apanel-row-text">
        <span className="sim-apanel-row-title">نزّل نسخة من بيانات مشروعك</span>
        {stateLine ? (
          <span className={'sim-apanel-row-line sim-ppage-dl-state' + stateClass}>{stateLine}</span>
        ) : null}
        <span className="sim-apanel-row-line">{KEEP_NOTE}</span>
      </span>
      {phase === 'failed' ? (
        <button type="button" className="sim-ppage-textbtn sim-ppage-retry" onClick={start}>
          حاول مرة ثانية
        </button>
      ) : phase === 'done' ? (
        <span className="sim-ppage-dl-done" aria-hidden="true">
          <ToneDoneIcon size={20} />
        </span>
      ) : null}
    </>
  );
  /* الفشل وحده الصف div — لئلا يتداخل زر «حاول مرة ثانية» داخل زر
     الصف؛ وباقي الحالات الصف زر (الضغط ينزّل النسخة). */
  if (phase === 'failed') {
    return <div className="sim-apanel-row sim-ppage-row sim-ppage-dl">{body}</div>;
  }
  return (
    <button
      type="button"
      className="sim-apanel-row sim-ppage-row sim-ppage-dl"
      onClick={start}
      disabled={phase === 'preparing'}
    >
      {body}
    </button>
  );
}

/* ── «ابدأ من جديد»: ورقة المسح الكاملة (البند 3) ─────────────────── */

/** ما يُمسح لكل مشروع — يطابق فعل project/wipe في المخفّض حرفياً. */
function erasedTextFor(project: SimState['project']): string {
  return project === 'reef'
    ? 'كل طلبات هذا المشروع وحركاته.'
    : 'كل طلبات هذا المشروع وحركاته وديونه وتوصيلاته وحجوزاته ومواعيد دفعه.';
}
const STAYS_TEXT =
  'مشاريعك الأخرى بحالها، وحسابك (اسمك وصورتك وحساب Google)، وإعدادات التطبيق.';

export function StartFreshSheet({ onDismiss }: { onDismiss: () => void }) {
  const state = useSim();
  const dispatch = useSimDispatch();
  const dl = useProjectDataDownload(state);
  const [typed, setTyped] = useState('');
  const [erase, setErase] = useState<'idle' | 'erasing' | 'erased' | 'failed'>('idle');
  const [exitAsk, setExitAsk] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  /* ✕ فوق كتابة غير محفوظة يسأل أولاً (W07) — النسخة المنزّلة والنص
     المكتوب كتابة غير محفوظة، والحفظ الناجح (المسح) لا يسأل. */
  const dirty = typed.trim() !== '' || dl.phase === 'done';
  const askClose = () => (dirty ? setExitAsk(true) : onDismiss());

  const typedOk = typed.trim() === 'ابدأ من جديد';
  /* سبب تعطيل زر المسح ظاهر تحته دائماً حتى تكتمل الخطوات. */
  const blockedReason =
    dl.phase !== 'done'
      ? 'نزّل نسخة بيانات المشروع أولاً — الخطوة إلزامية.'
      : !typedOk
        ? 'اكتب «ابدأ من جديد» في الحقل للتأكيد.'
        : null;
  const ready = dl.phase === 'done' && typedOk && erase !== 'erasing' && erase !== 'erased';

  const doErase = () => {
    if (!ready) return;
    setErase('erasing');
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (state.toggles.offline || state.toggles.saveError) {
        /* فشل خطوة المسح: العملية تتوقف ولا يُمسح شيء. */
        setErase('failed');
        return;
      }
      dispatch({ type: 'project/wipe' });
      setErase('erased');
    }, 600);
  };

  const dlStateLine =
    dl.phase === 'preparing'
      ? 'يجهّز النسخة…'
      : dl.phase === 'failed'
        ? 'لم يُنزَّل الملف.'
        : dl.phase === 'done'
          ? 'نجح — النسخة في جهازك.'
          : null;

  return (
    <Sheet label="ابدأ من جديد" size="full" onDismiss={askClose}>
      <div className="sim-sheet__body">
        <p className="sim-form-section__caption">
          يمسح بيانات هذا المشروع وحده — المشاريع الأخرى والحساب لا يتغيران.
        </p>
        {/* ما يُمسح وما يبقى أولاً. */}
        <KeyValueList
          items={[
            { label: 'يُمسح', value: erasedTextFor(state.project) },
            { label: 'يبقى', value: STAYS_TEXT },
          ]}
        />
        {/* ثم تنزيل النسخة — إلزامي. */}
        <p className="sim-form-section__caption">تنزيل النسخة إلزامي قبل المسح.</p>
        <div className="sim-ppage-dl-step">
          <Button
            variant="secondary"
            onPress={dl.start}
            loading={dl.phase === 'preparing'}
            disabled={dl.phase === 'preparing'}
            saveState={dl.phase === 'done' ? 'saved' : dl.phase === 'failed' ? 'failed' : 'idle'}
          >
            {dl.phase === 'done'
              ? 'نُزّلت النسخة'
              : dl.phase === 'failed'
                ? 'حاول مرة ثانية'
                : 'نزّل نسخة بيانات المشروع'}
          </Button>
        </div>
        {dlStateLine ? <p className="sim-form-help">{dlStateLine}</p> : null}
        {/* ثم كتابة «ابدأ من جديد» حرفياً. */}
        <TextField
          label="اكتب «ابدأ من جديد»"
          value={typed}
          onChange={setTyped}
          state={typed.trim() !== '' && !typedOk ? 'error' : 'idle'}
          caption={
            typed.trim() !== '' && !typedOk
              ? 'اكتب العبارة نفسها حرفياً.'
              : 'التأكيد الحرفي قبل المسح.'
          }
        />
      </div>
      {/* زر المسح — معطّل وسببه ظاهر حتى إكمال الخطوات، وفشله لا يمسح
          شيئاً و«حاول مرة ثانية» تحته، ونجاحه ✓ ثم تُغلق الورقة. */}
      <ActionBar
        label="امسح بيانات المشروع"
        onPress={doErase}
        disabled={!ready}
        caption={erase === 'failed' ? 'لم يُمسح شيء — حاول مرة ثانية' : blockedReason ?? undefined}
        onRetry={erase === 'failed' ? doErase : undefined}
        saveState={
          erase === 'erasing' ? 'sending' : erase === 'erased' ? 'saved' : erase === 'failed' ? 'failed' : 'idle'
        }
        onSaveShown={onDismiss}
      />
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
