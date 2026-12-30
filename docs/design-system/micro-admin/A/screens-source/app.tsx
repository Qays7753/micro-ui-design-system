import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as D from './index';
import { BUSY, CATS, DOCS, DocArt, ITEMS, PEOPLE, REASONS, SECS, type Item } from './__data';
const {
  AdminFrame, SplitView, ReviewQueueItem, Section, Surface, FilterChips, ActionBar, Sheet, ConfirmSheet, TextArea, ObjectRow, InlineBanner, Gallery, BeforeAfter,
  KeyValueList, Money, Radio, Checkbox, DatePicker, SegmentedControl, ContactBar, ActivityLog, EmptyState, ErrorState, Skeleton, Toast, Button, StatusBadge, EntityMark,
  SearchField, MicroLogo, RouteLine, ChartIcon, TasksIcon, AccountUserIcon, CategoryBusinessIcon, ProfileIcon, NavMarketIcon, NavDeliveryIcon, NavFinanceIcon, ToneProblemIcon,
  HistoryIcon, SettingsAppIcon, DeviceIcon, RowCaretIcon, SignOutIcon, ProhibitIcon, LockedIcon, SelectedIcon, CheckSelectIcon,
} = D as any;
const IMG = (n: string) => `${(window as any).ADM_IMG ?? 'img/'}${n}.webp`;
const M = ({ v }: { v: string }) => <Money value={v} size="md" />;
export type Mode = 'idle' | 'busy' | 'empty' | 'loading' | 'error' | 'offline' | 'partial';
export interface Start {
  page?: 'queue' | 'person' | 'soon' | 'phone'; mode?: Mode; item?: string; sheet?: string; query?: string; searching?: boolean; person?: 'owner' | 'driver' | 'admin'; pmode?: string;
  reason?: string; stale?: 'gone' | 'changed'; fail?: boolean; rejected?: number[]; docs?: Record<string, string>; dates?: Record<string, string>; docExpired?: boolean; shown?: boolean; toast?: string; confirm?: string; result?: string; blame?: string; viewer?: number; sec?: string; frozen?: boolean; menu?: boolean;
}

const Facts = (p: any) => <KeyValueList columns={useWide() ? 2 : 1} {...p} />;
/* ───────── البحث ───────── */
const FOUND = [
  { label: 'أشخاص', items: [
    { value: 'person:owner', label: 'سامر الحسن', caption: 'صاحب مشروع Zman Greens، ومورّد', key: 'سامر الحسن samer zman greens' },
    { value: 'person:driver', label: 'السائق 1042', caption: 'سائق، نشط', key: 'سائق 1042' } ] },
  { label: 'حجوزات', items: [
    { value: 'item:b20931', label: 'الحجز 20931', caption: 'Zman Greens، لدى الإدارة', key: '20931 zman greens' },
    { value: 'item:r20944', label: 'الحجز 20944', caption: 'Zman Greens، مكتمل', key: '20944 zman greens' } ] },
  { label: 'إعلانات', items: [
    { value: 'item:l4471', label: 'كراتين شحن مقوّاة', caption: 'الإعلان 4471، ينتظر قراراً', key: 'كراتين شحن 4471' },
    { value: 'item:l4480', label: 'أكواب ورقية بغطاء', caption: 'الإعلان 4480، ينتظر قراراً', key: 'أكواب ورقية 4480' } ] },
];
const KINDS: any = { 'أشخاص': <ProfileIcon />, 'حجوزات': <NavDeliveryIcon />, 'إعلانات': <NavMarketIcon /> };
function find(q: string, offline: boolean, busy: boolean) {
  const s = q.trim().toLowerCase();
  if (offline) return { groups: [], message: 'لا اتصال. البحث يعود مع الاتصال.' };
  if (!s) return { groups: [], message: 'اكتب اسماً، أو هاتفاً، أو بريداً، أو رقم حجز أو إعلان.' };
  if (busy) return { groups: [], message: 'جارٍ البحث…' };
  if (s.length < 3) return { groups: [], message: 'اكتب 3 أحرف على الأقل.' };
  const groups = FOUND.map((g) => ({ label: g.label, items: g.items.filter((i) => i.key.includes(s)).map((i) => ({ ...i, leading: KINDS[g.label] })) })).filter((g) => g.items.length);
  return groups.length ? { groups } : { groups: [], message: <>لا نتائج لـ«<bdi>{q.trim()}</bdi>».</> };
}

/* ───────── اللوحة ───────── */
export function Admin({ start = {} as Start }: { start?: Start }) {
  const [page, setPage] = useState<string>(start.page ?? 'queue');
  const [mode, setMode] = useState<Mode>(start.mode ?? 'idle');
  const [gone, setGone] = useState<string[]>((start as any).skip ?? []);
  const [open, setOpen] = useState<string | undefined>(start.item);
  const [sec, setSec] = useState(start.sec ?? 'all');
  const [toast, setToast] = useState(start.toast ?? '');
  const [query, setQuery] = useState(start.query ?? '');
  const [searching, setSearching] = useState(!!start.searching);
  const [person, setPerson] = useState<'owner' | 'driver' | 'admin'>(start.person ?? 'owner');
  const [soon, setSoon] = useState('');
  const [sheetSearch, setSheetSearch] = useState(false);
  const [first, setFirst] = useState(start);
  const [from, setFrom] = useState<string>('');
  (window as any).ADM_MODE = (m: Mode) => { setGone([]); setMode(m); };
  const wide = useWide();
  const src = mode === 'busy' ? BUSY : mode === 'empty' ? [] : (mode as string) === 'emptyapp' ? ITEMS.filter((i) => i.sec !== 'app') : mode === 'partial' ? ITEMS.filter((i) => i.sec !== 'delivery') : ITEMS;
  const live = src.filter((i) => !gone.includes(i.id));
  const shown = live.filter((i) => sec === 'all' || i.sec === sec);
  const deciding = live.filter((i) => i.cat < 4);
  const n = deciding.length;
  const count = mode === 'loading' || mode === 'error' ? undefined : n > 100 ? '100+' : n === 0 ? undefined : mode === 'partial' ? `${n}+` : String(n);
  // على اللابتوب يُفتح أول عنصر وحده؛ على الهاتف تبدأ القائمة.
  const current = shown.find((i) => i.id === open) ?? (wide && page === 'queue' ? shown[0] : undefined);
  const idx = current ? shown.indexOf(current) : -1;
  const go = (d: number) => { const t = shown[idx + d]; if (t) { setOpen(t.id); requestAnimationFrame(() => (document.querySelector('.mds-split-view-list .mds-object-row--current') as HTMLElement)?.scrollIntoView?.({ block: 'nearest' })); } };
  const decide = (item: Item, words: string) => {
    const rest = shown.filter((i) => i.id !== item.id && i.cat < 4);
    const next = shown.slice(shown.indexOf(item) + 1).find((i) => i.cat < 4) ?? rest[0];
    setGone((g) => [...g, item.id]); setFirst({}); setOpen(next?.id); setToast(words);
  };
  const nav = (v: string) => { setFirst({}); if (v === 'queue') { setPage('queue'); setOpen(undefined); } else { setSoon(v); setPage('soon'); } setSearching(false); };
  const pick = (v: string) => {
    const [k, id] = v.split(':'); setSearching(false); setSheetSearch(false); setQuery(''); setFirst({});
    (document.activeElement as HTMLElement | null)?.blur();
    if (k === 'person') { setFrom(''); setPerson(id as any); setPage('person'); } else { setSec('all'); setPage('queue'); setOpen(id); }
  };
  const openPerson = (p: 'owner' | 'driver') => { setFrom('queue'); setPerson(p); setPage('person'); };
  const res = find(query, mode === 'offline', !!start.frozen && query === '…');
  const results = { label: 'نتائج البحث', ...res, onSelect: pick, onDismiss: () => setSearching(false) };
  const groups = [
    [{ value: 'home', label: 'نظرة عامة', icon: <ChartIcon size={24} /> }, { value: 'queue', label: 'بانتظارك', icon: <TasksIcon size={24} />, count }],
    [{ value: 'people', label: 'الناس', icon: <ProfileIcon size={24} /> }, { value: 'projects', label: 'المشاريع', icon: <CategoryBusinessIcon size={24} /> }, { value: 'market', label: 'السوق', icon: <NavMarketIcon size={24} /> }, { value: 'delivery', label: 'التوصيل', icon: <NavDeliveryIcon size={24} /> }, { value: 'money', label: 'فلوس التوصيل', icon: <NavFinanceIcon size={24} /> }],
    [{ value: 'faults', label: 'الأعطال', icon: <ToneProblemIcon size={24} />, dot: mode === 'busy' }, { value: 'log', label: 'السجل', icon: <HistoryIcon size={24} /> }, { value: 'settings', label: 'الإعدادات', icon: <SettingsAppIcon size={24} /> }],
  ];
  // الإشعار فوق شريط القرار، فلا يغطي أزرار العنصر التالي.
  const [up, setUp] = useState(0);
  useLayoutEffect(() => { const h = (document.querySelector('.mds-action-bar--pane') as HTMLElement | null)?.offsetHeight ?? 0; if (h !== up) setUp(h); });
  const names: any = Object.fromEntries(groups.flat().map((g) => [g.value, g.label]));
  const phoneItem = page === 'queue' && !!shown.find((i) => i.id === open);
  const title = page === 'person' ? (person === 'admin' ? 'حسابك' : 'صفحة الشخص') : page === 'soon' ? names[soon] : phoneItem ? current!.type : 'بانتظارك';
  return (
    <>
      <AdminFrame
        label="إدارة مايكرو"
        brand={<><MicroLogo size={32} motion="still" /><span className="mds-type-title-card">إدارة مايكرو</span></>}
        groups={groups}
        value={page === 'person' ? (from === 'queue' ? 'queue' : 'people') : page === 'soon' ? soon : 'queue'}
        onChange={nav}
        title={title}
        back={phoneItem ? { label: 'رجوع إلى بانتظارك', onPress: () => { setOpen(undefined); setFirst({}); } } : page === 'person' && from ? { label: 'رجوع', onPress: () => setPage('queue') } : undefined}
        menuCount={count}
        onSearch={() => setSheetSearch(true)}
        searchLabel="ابحث في اللوحة"
        layout={page === 'queue' ? 'pane' : 'page'}
        end={<button type="button" className="adm-me mds-type-label" onClick={() => { setFrom(''); setPerson('admin'); setPage('person'); }}><EntityMark size="sm" value="قيس" />قيس</button>}
        search={<div onFocus={() => setSearching(true)}><SearchField label="ابحث في اللوحة" placeholder="ابحث: اسم، هاتف، رقم حجز أو إعلان" shortcut="/" value={query} onChange={(v: string) => { setQuery(v); setSearching(true); }} results={searching ? results : undefined} /></div>}
        banner={mode === 'offline' ? <InlineBanner tone="waiting" placement="pinned" label="لا اتصال. القرارات متوقفة حتى يعود الاتصال." /> : undefined}
      >
        {page === 'queue' ? (
          <SplitView
            listLabel="القائمة" detailLabel={current ? `${current.type}، ${current.label}` : 'العنصر'} detailKey={current?.id} open={phoneItem}
            onNext={() => go(1)} onPrevious={() => go(-1)}
            list={<List mode={mode} items={shown} all={live} sec={sec} setSec={setSec} current={current?.id} open={(id) => { setFirst({}); setOpen(id); }} retry={() => setMode('idle')} />}
            detail={mode === 'loading' ? <Loading /> : mode === 'error' ? null : current ? (
              <Detail key={current.id} item={current} start={start.item === current.id || (!start.item && first === start) ? first : {}} offline={mode === 'offline'} decide={(w) => decide(current, w)} openPerson={openPerson} next={() => decide(current, '')} />
            ) : null}
          />
        ) : page === 'person' ? (
          <Person key={person} who={person} start={start} goto={(id) => { setPage('queue'); setOpen(id); }} back={from ? () => setPage('queue') : undefined} say={setToast} offline={mode === 'offline'} />
        ) : (
          <div className="adm-soon"><EmptyState label={`«${names[soon]}» في دفعة قادمة. هذه الصفحة للتجربة وحدها.`} /></div>
        )}
      </AdminFrame>
      {sheetSearch || (start.sheet === 'search' && first === start) ? (
        <Sheet size="full" label="ابحث في اللوحة" onDismiss={() => { setSheetSearch(false); setFirst({}); }}>
          <AutoFocus on={!start.frozen}><SearchField label="ابحث في اللوحة" placeholder="اسم، هاتف، رقم حجز أو إعلان" value={query} onChange={setQuery} results={{ ...results, placement: 'inline', onDismiss: () => { setSheetSearch(false); setFirst({}); } }} /></AutoFocus>
        </Sheet>
      ) : null}
      {toast ? <Toast key={toast + gone.length} label={toast} style={{ bottom: `calc(${up}px + var(--mds-layout-toast-offset))` }} onDismiss={() => setToast('')} /> : null}
    </>
  );
}
function useWide() {
  const q = useMemo(() => window.matchMedia('(min-width: 64rem)'), []);
  const [w, set] = useState(q.matches);
  useEffect(() => { const f = () => set(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, [q]);
  return w;
}
function AutoFocus({ children, on = true, sel = 'input, textarea' }: { children: ReactNode; on?: boolean; sel?: string }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!on) return; const t = setTimeout(() => (r.current?.querySelector(sel) as HTMLElement)?.focus({ preventScroll: true }), 60); return () => clearTimeout(t); }, []);
  return <div ref={r} className="adm-stack">{children}</div>;
}

/* ───────── القائمة ───────── */
function List({ mode, items, all, sec, setSec, current, open, retry }: { mode: Mode; items: Item[]; all: Item[]; sec: string; setSec: (s: string) => void; current?: string; open: (id: string) => void; retry: () => void }) {
  const [more, setMore] = useState(50);
  const waiting = items.filter((i) => i.cat < 4).length;
  if (mode === 'loading') return <div className="adm-list" aria-busy="true"><h1 className="adm-list-title mds-type-title-section">بانتظارك</h1><Surface density="list">{[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="adm-skel"><Skeleton variant="body" /><Skeleton variant="caption" /></div>)}</Surface></div>;
  if (mode === 'error') return <div className="adm-list"><h1 className="adm-list-title mds-type-title-section">بانتظارك</h1><ErrorState label="لم تُحمَّل القائمة." onRetry={retry} /></div>;
  const cut = items.slice(0, more);
  return (
    <div className="adm-list">
      <div className="adm-list-head">
        <h1 className="adm-list-title mds-type-title-section">بانتظارك</h1>
        <FilterChips label="القسم" layout="links" leading={SECS} value={[sec]} onChange={(v: string[]) => setSec(v.find((x) => x !== sec) ?? sec)} />
      </div>
      {mode === 'partial' ? <InlineBanner placement="inline" tone="problem" label="لم تُحمَّل عناصر التوصيل. الباقي ظاهر هنا." actions={[{ label: 'حاول مرة أخرى', onPress: retry }]} /> : null}
      {items.length === 0 ? (
        <div className="adm-only-phone"><Nothing sec={sec} /></div>
      ) : (
        ([1, 2, 3, 4] as const).map((c) => {
          const rows = cut.filter((i) => i.cat === c);
          const total = items.filter((i) => i.cat === c).length;
          return rows.length ? (
            <section key={c} className="adm-group">
              <h2 className="adm-group-title mds-type-label-strong">{CATS[c]}<span className="mds-type-label"><bdi dir="ltr">{total > 100 ? '100+' : total}</bdi></span></h2>
              <Surface density="list">
                {rows.map((i) => <ReviewQueueItem key={i.id} label={i.label} caption={`${i.type}: ${i.line}`} age={i.age || undefined} ageTone={i.late ? 'problem' : 'neutral'} selected={i.id === current} onPress={() => open(i.id)} />)}
              </Surface>
            </section>
          ) : null;
        })
      )}
      {items.length > more ? <Button variant="secondary" onPress={() => setMore((m) => m + 50)}>حمّل المزيد</Button> : null}
      {items.length && !waiting ? <p className="adm-note mds-type-caption">لا قرار ينتظرك. بقيت المتابعة فقط.</p> : null}
    </div>
  );
}
const Nothing = ({ sec }: { sec: string }) => <EmptyState icon={<TasksIcon size={24} />} label={sec === 'all' ? 'لا شيء ينتظرك.' : `لا شيء ينتظرك في ${SECS.find((s) => s.value === sec)!.label}.`} />;
const Loading = () => <div className="adm-detail" aria-busy="true"><Skeleton variant="caption" /><Skeleton variant="body" /><Surface><div className="adm-skel"><Skeleton variant="body" /><Skeleton variant="body" /><Skeleton variant="caption" /></div></Surface><Surface><div className="adm-skel"><Skeleton variant="body" /><Skeleton variant="caption" /></div></Surface></div>;

/* ───────── العنصر ───────── */
interface DP { item: Item; start: Start; offline: boolean; decide: (words: string) => void; openPerson: (p: 'owner' | 'driver') => void; next: () => void }
interface Ask { title: string; button: string; reasons: string; done: string; effect: string; text?: string; problem?: boolean; optional?: boolean; extra?: 'steps' | 'close'; label?: string }
function Detail(p: DP) {
  const { item, start, offline, decide, next } = p;
  const [ask, setAsk] = useState<Ask | undefined>(() => (start.sheet ? ASKS(start)[start.sheet] : undefined));
  const [stale, setStale] = useState(start.stale);
  const [sending, setSending] = useState(false);
  const now = (words: string) => { setSending(true); setTimeout(() => { setSending(false); decide(words); }, 350); };
  const Body = item.kind === 'listing' ? Listing : item.kind === 'driver' ? Driver : item.kind === 'vendor' ? Vendor : item.kind === 'booking' ? Booking : PlainView;
  return (
    <>
      <div className="adm-pane">
        <div className="adm-detail">
          <header className="adm-head">
            <p className="adm-head-type mds-type-label"><span className="adm-only-laptop">{item.type}</span>{item.age ? <span className={item.late ? 'adm-late' : undefined}>منذ {item.age}</span> : null}</p>
            <h2 className="mds-type-title-screen adm-head-title">{item.label}</h2>
          </header>
          <Body {...p} ask={setAsk} now={now} sending={sending} blocked={offline || !!stale} stale={stale ? (
            <ActionBar placement="pane" choices={[]} label={stale === 'gone' ? 'افتح التالي' : 'راجعه من جديد'} leadingContent={<span className="mds-type-body-strong" role="status">{stale === 'gone' ? 'هذا العنصر لم يعد ينتظر قراراً.' : 'تغيّر الإعلان، راجعه من جديد.'}</span>} onPress={() => (stale === 'gone' ? next() : setStale(undefined))} />
          ) : null} />
        </div>
      </div>
      {ask ? <Reason ask={ask} start={start} offline={offline} onClose={() => setAsk(undefined)} onSent={() => { setAsk(undefined); decide(ask.done); }} /> : null}
    </>
  );
}
interface BP extends DP { ask: (a: Ask) => void; now: (w: string) => void; sending: boolean; blocked: boolean; stale: ReactNode }
const who = 'المورد';
function ASKS(s: Start): Record<string, Ask> {
  return {
    edit: { title: 'يحتاج تعديلاً', button: 'اطلب التعديل', reasons: 'edit', done: 'أُرسل طلب التعديل.', effect: `يصل السبب إلى ${who} كما كتبته. لا تراجع بعد الإرسال.` },
    photos: { title: 'يحتاج تعديلاً', button: 'اطلب التعديل', reasons: 'edit', done: 'أُرسل طلب التعديل.', effect: `يصل السبب إلى ${who} كما كتبته. لا تراجع بعد الإرسال.`, text: photoText(s.rejected ?? []) },
    reject: { title: 'ترفض الإعلان؟', button: 'ارفض الإعلان', reasons: 'reject', done: 'رُفض الإعلان.', effect: `لا يظهر الإعلان في السوق، ويصل السبب إلى ${who} كما كتبته. لا تراجع بعد الإرسال.`, problem: true },
    driver: { title: 'ترفض التقديم؟', button: 'ارفض التقديم', reasons: 'driver', done: 'رُفض التقديم.', effect: 'يصل السبب والخطوات إلى السائق، ويستطيع التقديم من جديد. لا تراجع بعد الإرسال.', problem: true, extra: 'steps' },
    vendor: { title: 'لا تقبل التوثيق؟', button: 'لا تقبل التوثيق', reasons: 'vendor', done: 'لم يُقبل التوثيق.', effect: `يصل السبب إلى ${who} كما كتبته. لا تراجع بعد الإرسال.`, problem: true },
    close: { title: 'أغلق الحجز 20931', button: 'أغلق الحجز', reasons: 'booking', done: 'أُغلق الحجز 20931.', effect: '', extra: 'close', label: 'ملاحظة للطرفين' },
  };
}
const photoText = (r: number[]) => (r.length === 1 ? `الصورة ${r[0]! + 1} لا تُقبل. ضع صورة للمنتج وحده.` : `الصور ${r.map((x) => x + 1).join(' و')} لا تُقبل. ضع صوراً للمنتج وحده.`);

function Reason({ ask, start, offline, onClose, onSent }: { ask: Ask; start: Start; offline: boolean; onClose: () => void; onSent: () => void }) {
  const [text, setText] = useState(start.reason ?? ask.text ?? '');
  const [fail, setFail] = useState(!!start.fail);
  const [sending, setSending] = useState(false);
  const [leave, setLeave] = useState(start.confirm === 'leave');
  const [result, setResult] = useState(start.result ?? '');
  const [blame, setBlame] = useState(start.blame ?? '');
  const [steps, setSteps] = useState<string[]>(ask.extra === 'steps' ? ['الوثائق'] : []);
  const dirty = text.trim() !== (ask.text ?? '') || !!result || !!blame;
  const ok = (ask.optional || text.trim().length >= 3) && (ask.extra !== 'close' || (result && blame));
  const send = () => { setFail(false); setSending(true); setTimeout(() => { setSending(false); if ((window as any).ADM_FAIL) { setFail(true); (window as any).ADM_FAIL = false; } else onSent(); }, 450); };
  const words: any = { done: 'مكتمل', not: 'لم يكتمل', driver: 'على السائق', project: 'على المشروع', none: 'لا أحد' };
  const effect = ask.extra === 'close' ? (result && blame ? `النتيجة «${words[result]}»، ${blame === 'none' ? 'ولا تُحتسب على أحد' : `وتُحتسب ${words[blame]}`}. تصل الملاحظة إلى الطرفين. لا تراجع بعد الإغلاق.` : 'اختر النتيجة وعلى من تُحتسب.') : ask.effect;
  return (
    <>
      <Sheet size="full" placement="side" label={ask.title} onDismiss={() => (dirty && !sending && !(window as any).ADM_SILENT ? setLeave(true) : onClose())}>
        <div className="adm-stack">
          {fail ? <InlineBanner placement="inline" tone="problem" label="لم يُحفظ القرار. حاول مرة أخرى." /> : null}
          {ask.extra === 'close' ? (
            <>
              <Radio label="النتيجة" value={result} onChange={setResult} items={[{ value: 'done', label: 'مكتمل' }, { value: 'not', label: 'لم يكتمل' }]} />
              <Radio label="على من يُحتسب؟" value={blame} onChange={setBlame} items={[{ value: 'driver', label: 'على السائق' }, { value: 'project', label: 'على المشروع' }, { value: 'none', label: 'لا أحد' }]} />
              {blame === 'driver' ? <p className="adm-note mds-type-caption">يمكن لصاحب المشروع تقييم السائق.</p> : null}
            </>
          ) : null}
          {ask.extra === 'steps' ? (
            <fieldset className="adm-steps"><legend className="mds-type-label">ما الذي يصحّحه؟</legend>
              {['المعلومات', 'الصورة', 'الوثائق'].map((s) => <Checkbox key={s} label={s} selected={steps.includes(s)} onChange={(v: boolean) => setSteps((x) => (v ? [...x, s] : x.filter((y) => y !== s)))} />)}
            </fieldset>
          ) : null}
          <div>
            <p className="adm-sub mds-type-label">أسباب جاهزة</p>
            <Surface density="list">{REASONS[ask.reasons]!.map((r) => <ObjectRow key={r.label} leading={false} className="adm-reason" label={r.label} selected={text === r.text} trailing={text === r.text ? <CheckSelectIcon size={20} /> : undefined} onPress={() => setText(r.text)} />)}</Surface>
          </div>
          <TextArea label={ask.label ?? 'السبب'} value={text} onChange={setText} rows={4} maxLength={300} optional={ask.optional} caption="من 3 إلى 300 حرف" />
          <p className="adm-note mds-type-caption" aria-live="polite">{effect}</p>
        </div>
        <ActionBar label={ask.button} loading={sending} disabled={!ok || offline} onPress={send} />
      </Sheet>
      {leave ? <ConfirmSheet placement="center" label="تترك ما كتبته؟" caption="لم يُرسل القرار، وما كتبته لا يُحفظ." value="اتركه" dismissLabel="تابع الكتابة" onPress={onClose} onDismiss={() => setLeave(false)} /> : null}
    </>
  );
}

function PersonRow({ label, caption, onPress }: any) { return <Surface density="list"><ObjectRow leading={<EntityMark size="md" value={label} />} label={label} caption={caption} trailing={<RowCaretIcon size={20} />} onPress={onPress} /></Surface>; }

/* إعلان معدّل */
function Listing({ start, ask, now, sending, blocked, stale, openPerson }: BP) {
  const files = ['20931-1', '20931-2', '20931-3', '20955-1', '20931-4', '20956-1'];
  const [rej, setRej] = useState<number[]>(start.rejected ?? []);
  const [view, setView] = useState<number | undefined>(start.viewer);
  const photos = files.map((f, i) => ({ value: IMG(f), caption: 'كراتين شحن', fresh: i > 3, rejected: rej.includes(i) }));
  const a = ASKS({ rejected: rej });
  return (
    <>
      <InlineBanner placement="inline" tone="waiting" label="طلبت من هذا المورد تعديل إعلانين خلال 30 يوماً." />
      <Surface>
        <BeforeAfter heading="ما تغيّر" items={[
          { label: 'السعر للكرتونة', now: '0.350', after: '0.420' },
          { label: 'العنوان', now: { text: 'كراتين شحن' }, after: { text: 'كراتين شحن مقوّاة' } },
          { label: 'الوصف', now: { text: 'كراتين للشحن بمقاسات مختلفة.' }, after: { text: 'كراتين شحن بطبقتين، تتحمل حتى 20 كغ. تصل مطوية، ويمكن طلب مقاس خاص.' } },
        ]} />
      </Surface>
      <Section label="الصور" caption={6}>
        <Gallery mode="review" items={photos} onOpen={setView} onReject={(i: number, r: boolean) => setRej((x) => (r ? [...x, i].sort((p, q) => p - q) : x.filter((y) => y !== i)))} />
      </Section>
      <Section label="باقي الإعلان">
        <Surface><Facts items={[{ label: 'رقم الإعلان', value: '4471' }, { label: 'القسم', value: 'التغليف' }, { label: 'المدينة', value: 'عمّان' }, { label: 'أقل كمية', value: '50 كرتونة' }, { label: 'التوفر', value: 'متوفر' }]} /></Surface>
      </Section>
      <Section label="المورد"><PersonRow label="سامر الحسن" caption="موثّق، و8 إعلانات منشورة" onPress={() => openPerson('owner')} /></Section>
      {stale ?? (rej.length ? (
        <ActionBar placement="pane" guardKey="l4471" label="اطلب التعديل" loading={sending} disabled={blocked} leadingContent={<span className="mds-type-label">{rej.length === 1 ? 'صورة مرفوضة' : rej.length === 2 ? 'صورتان مرفوضتان' : `${rej.length} صور مرفوضة`}</span>} onPress={() => ask(a.photos!)} choices={[{ label: 'ارفض الإعلان', tone: 'problem', disabled: blocked, onPress: () => ask(a.reject!) }]} />
      ) : (
        <ActionBar placement="pane" guardKey="l4471" label="اقبل الإعلان" loading={sending} disabled={blocked} onPress={() => now('قُبل الإعلان.')} choices={[{ label: 'يحتاج تعديلاً', disabled: blocked, onPress: () => ask(a.edit!) }, { label: 'ارفض الإعلان', tone: 'problem', disabled: blocked, onPress: () => ask(a.reject!) }]} />
      ))}
      {view !== undefined ? <Gallery mode="viewer" items={photos} value={view} onChange={setView} onDismiss={() => setView(undefined)} /> : null}
    </>
  );
}

/* وثيقة */
function Doc({ name, lines, expired, photo }: { name: string; lines: number; expired?: boolean; photo?: boolean }) {
  const [dead, setDead] = useState(!!expired);
  return dead ? (
    <div className="adm-doc adm-doc--dead"><LockedIcon size={24} /><p className="mds-type-body">انتهى وقت عرض هذه الوثيقة.</p><Button variant="secondary" onPress={() => setDead(false)}>افتحها من جديد</Button></div>
  ) : <div className="adm-doc" role="img" aria-label={`صورة ${name}`}><DocArt lines={lines} photo={photo} /></div>;
}

/* تقديم سائق */
function Driver({ start, ask, now, sending, blocked, stale }: BP) {
  const [ok, setOk] = useState<Record<string, string>>(start.docs ?? {});
  const [date, setDate] = useState<Record<string, string | undefined>>(start.dates ?? {});
  const bad = DOCS.filter((d) => ok[d.id] === 'no');
  const left = DOCS.filter((d) => !ok[d.id]);
  const noDate = DOCS.filter((d) => ok[d.id] === 'yes' && !date[d.id]);
  const ready = !bad.length && !left.length && !noDate.length;
  const words = left.length ? (left.length === 1 ? `بقيت وثيقة: ${left[0]!.name}` : left.length === 2 ? 'بقيت وثيقتان بلا قرار' : 'بقيت 3 وثائق بلا قرار') : noDate.length ? `بقي تاريخ انتهاء: ${noDate[0]!.name}` : '';
  const no = ASKS({}).driver!;
  return (
    <>
      <InlineBanner placement="inline" tone="problem" label="رقم المركبة مسجّل على سائق آخر: السائق 1055." />
      <Section label="المعلومات">
        <Surface><Facts items={[{ label: 'الاسم', value: 'مهند الخطيب' }, { label: 'المركبة', value: 'بكب صغير' }, { label: 'المحافظات', value: 'عمّان، والزرقاء، والبلقاء' }, { label: 'الأيام', value: 'من السبت إلى الخميس' }, { label: 'قدّم في', value: '30/12/2026 4:40 م' }]} /></Surface>
      </Section>
      <Section label="الوثائق" caption={3}>
        <div className="adm-docs">
          {DOCS.map((d, i) => (
            <Surface key={d.id}>
              <div className="adm-doc-card">
                <h3 className="mds-type-title-card adm-h3">{d.name}</h3>
                <Doc name={d.name} lines={d.lines} expired={start.docExpired && i === 1} photo={i < 2} />
                <SegmentedControl label={`قرار ${d.name}`} equal value={ok[d.id] ?? ''} onChange={(v: string) => setOk((x) => ({ ...x, [d.id]: v }))} leading={[{ value: 'yes', label: 'مقبولة' }, { value: 'no', label: 'مرفوضة' }]} />
                {ok[d.id] === 'no' ? null : <DatePicker typed label="تاريخ الانتهاء" min="01/01/2027" value={date[d.id]} onChange={(v?: string) => setDate((x) => ({ ...x, [d.id]: v }))} />}
              </div>
            </Surface>
          ))}
        </div>
      </Section>
      <Section label="التواصل"><Surface><ContactBar value="0790000000" label="مهند الخطيب" showNumber={false} /></Surface></Section>
      {stale ?? (bad.length ? (
        <ActionBar placement="pane" guardKey="d1071" choices={[]} label="ارفض التقديم" loading={sending} disabled={blocked} leadingContent={<span className="mds-type-label">{bad.length === 1 ? 'وثيقة مرفوضة' : bad.length === 2 ? 'وثيقتان مرفوضتان' : '3 وثائق مرفوضة'}</span>} onPress={() => ask({ ...no, text: `${bad.map((b) => b.name).join(' و')}: لا تُقبل. صوّرها من جديد في ضوء جيد.` })} />
      ) : (
        <ActionBar placement="pane" guardKey="d1071" label="اقبل السائق" loading={sending} disabled={blocked || !ready} leadingContent={words ? <span className="mds-type-label adm-quiet" role="status">{words}</span> : undefined} onPress={() => now('قُبل السائق.')} choices={[{ label: 'ارفض التقديم', tone: 'problem', disabled: blocked, onPress: () => ask(no) }]} />
      ))}
    </>
  );
}

/* توثيق مورد */
function Vendor({ start, ask, now, sending, blocked, stale, openPerson }: BP) {
  const [shown, setShown] = useState(!!start.shown);
  return (
    <>
      <Section label="قارن الاسمين">
        <Surface>
          <div className="adm-doc-card">
            <Facts items={[{ label: 'اسم النشاط في الحساب', value: 'مطبعة الندى' }, { label: 'نوع الوثيقة', value: 'السجل التجاري' }, { label: 'أُرسلت في', value: '30/12/2026 6:20 م' }]} />
            {shown ? <Doc name="السجل التجاري" lines={6} photo={false} expired={start.docExpired} /> : (
              <div className="adm-doc adm-doc--dead"><LockedIcon size={24} /><p className="mds-type-body">الوثيقة مخفية حتى تطلبها.</p><Button variant="secondary" onPress={() => setShown(true)}>اعرض الوثيقة</Button></div>
            )}
          </div>
        </Surface>
      </Section>
      <Section label="المورد"><PersonRow label="سامر الحسن" caption="صاحب الحساب، و8 إعلانات منشورة" onPress={() => openPerson('owner')} /></Section>
      {stale ?? <ActionBar placement="pane" guardKey="v318" label="وثّق المورد" loading={sending} disabled={blocked || !shown} leadingContent={shown ? undefined : <span className="mds-type-label adm-quiet">اعرض الوثيقة أولاً</span>} onPress={() => now('وُثّق المورد.')} choices={[{ label: 'لا تقبل التوثيق', tone: 'problem', disabled: blocked, onPress: () => ask(ASKS({}).vendor!) }]} />}
    </>
  );
}

/* حجز عليه خلاف */
const LOG = [
  { text: 'أُرسل الطلب. Zman Greens', time: '9:14 ص', day: '28/12/2026' },
  { text: 'اتُّفق على الأجرة. السائق 1042', time: '9:40 ص', day: '28/12/2026' },
  { text: 'استلم السائق الغرض', time: '11:05 ص', day: '29/12/2026' },
  { text: 'وصل الغرض، وسجّل السائق أنه استلم 24.750 د', time: '2:10 م', day: '29/12/2026' },
  { text: 'سجّل صاحب المشروع «هناك مشكلة»: المبلغ المستلم غير صحيح', time: '5:42 م', day: '29/12/2026' },
].reverse();
function Booking({ ask, sending, blocked, stale, openPerson }: BP) {
  const [told, setTold] = useState<string[]>([]);
  const Party = ({ role, name, line, id }: any) => (
    <Surface>
      <div className="adm-doc-card">
        <p className="adm-sub mds-type-label">{role}</p>
        <ObjectRow leading={<EntityMark size="md" value={name} />} label={name} caption={line} trailing={<RowCaretIcon size={20} />} onPress={() => openPerson(id)} className="adm-flush" />
        <ContactBar value="0790000000" label={name} showNumber={false} />
        <Button variant="text" disabled={told.includes(id)} onPress={() => setTold((t) => [...t, id])}>{told.includes(id) ? 'أُرسل التنبيه' : `نبّه ${role}`}</Button>
      </div>
    </Surface>
  );
  return (
    <>
      <Surface focus>
        <div className="adm-doc-card">
          <h3 className="mds-type-title-card adm-h3">سجّل صاحب المشروع «هناك مشكلة»: المبلغ المستلم غير صحيح.</h3>
          <p className="mds-type-body adm-p">«دفع الزبون 25 ديناراً كاملة.»</p>
        </div>
      </Surface>
      <InlineBanner placement="inline" tone="info" label={<>فلوس هذا الحجز ما زالت مفتوحة: <Money value="20.750" size="md" />. إغلاق الحجز لا يسوّيها.</>} />
      <div className="adm-two"><Party role="المشروع" name="Zman Greens" line="سامر الحسن" id="owner" /><Party role="السائق" name="السائق 1042" line="3 إشارات من 41 حجزاً" id="driver" /></div>
      <Section label="المبالغ">
        <Surface><dl className="adm-ledger">{([['المطلوب من الزبون', '25.000'], ['المستلم من الزبون', '24.750', 'أقل بـ0.250 د'], ['الأجرة المتفق عليها', '4.000', 'يخصمها السائق'], ['الصافي للمشروع', '20.750']] as const).map(([l, v, c]) => <div key={l}><dt className="mds-type-body">{l}{c ? <span className="mds-type-caption">{c}</span> : null}</dt><dd><M v={v} /></dd></div>)}</dl></Surface>
      </Section>
      <Section label="الحجز">
        <Surface><div className="adm-doc-card"><RouteLine from={{ title: 'عمّان، ماركا' }} to={{ title: 'الزرقاء، الجديدة' }} progress="delivered" /><Facts items={[{ label: 'الوصول', value: '29/12/2026 2:10 م' }, { label: 'الحمولة', value: '3 كراتين نباتات' }]} /></div></Surface>
      </Section>
      <Section label="ما حدث"><Surface><ActivityLog items={LOG} /></Surface></Section>
      {stale ?? <ActionBar placement="pane" guardKey="b20931" label="أغلق الحجز" loading={sending} disabled={blocked} onPress={() => ask(ASKS({}).close!)} choices={[]} />}
    </>
  );
}
function PlainView({ item, ask, now, sending, blocked, stale }: BP) {
  const p = item.plain!;
  const needs = (l: string, done: string, tone?: 'problem'): Ask => ({ title: l, button: l, reasons: 'plain', done, effect: 'لا تراجع بعد الإرسال.', problem: tone === 'problem' });
  return (
    <>
      <Surface><Facts items={p.facts.map(([label, value]) => ({ label, value }))} /></Surface>
      <p className="adm-note mds-type-caption">{p.note ?? 'هذا العنصر مختصر هنا. الأمثلة الأربعة المطلوبة مرسومة كاملة.'}</p>
      {p.yes ? stale ?? <ActionBar placement="pane" guardKey={item.id} label={p.yes} loading={sending} disabled={blocked} onPress={() => (item.type === 'بلاغ حجز' ? ask({ ...needs(p.yes, p.done), label: 'ماذا فعلت؟', effect: 'لا تصل هذه الملاحظة إلى أحد.' }) : now(p.done))} choices={(p.others ?? []).map((o) => ({ label: o.label, tone: o.tone, disabled: blocked, onPress: () => ask(needs(o.label, o.done, o.tone)) }))} /> : null}
    </>
  );
}

/* ───────── صفحة الشخص ───────── */
const LINE: Record<string, any[]> = {
  owner: [
    { text: 'أُرسل إعلان معدّل: كراتين شحن مقوّاة', time: '10:20 م', day: '30/12/2026' },
    { text: 'تسجيل دخول من جهاز جديد', time: '9:40 ص', day: '02/12/2026' },
    { text: 'قرار المدير: طُلب تعديل إعلان. السعر غير واضح', time: '1:15 م', day: '28/11/2026' },
    { text: 'أول حجز توصيل', time: '11:02 ص', day: '11/10/2026' },
    { text: 'أُنشئ مشروع Zman Greens', time: '6:33 م', day: '14/09/2026' },
    { text: 'سجّل حساباً', time: '6:30 م', day: '14/09/2026' },
  ],
  driver: [
    { text: 'سجّل أنه سلّم مبلغ الحجز 20931', time: '6:00 م', day: '29/12/2026' },
    { text: 'قرار المدير: قُبل السائق', time: '10:12 ص', day: '05/08/2026' },
    { text: 'قدّم ليكون سائقاً', time: '7:48 م', day: '03/08/2026' },
  ],
};
type Stop = { what: string; back: string; ask: string; askBack: string; done: string; undone: string; impact: [string, string][]; effect: string };
const STOPS: Record<string, Stop> = {
  account: { what: 'أوقف الحساب', back: 'أعد الحساب', ask: 'توقف الحساب؟', askBack: 'تعيد الحساب؟', done: 'أُوقف الحساب.', undone: 'أُعيد الحساب.', impact: [['إعلانات تختفي من السوق', '8'], ['حجوزات توصيل جارية تستمر', '1'], ['أجهزة تخرج من الحساب', '2']], effect: 'لا يستطيع الدخول حتى تعيده.' },
  market: { what: 'أوقفه في السوق', back: 'أعده إلى السوق', ask: 'توقفه في السوق؟', askBack: 'تعيده إلى السوق؟', done: 'أُوقف في السوق.', undone: 'أُعيد إلى السوق.', impact: [['إعلانات تختفي من السوق', '8'], ['إعلانات تنتظر قراراً', '1']], effect: 'يبقى حسابه يعمل خارج السوق.' },
  driver: { what: 'أوقف السائق', back: 'أعد السائق', ask: 'توقف السائق؟', askBack: 'تعيد السائق؟', done: 'أُوقف السائق.', undone: 'أُعيد السائق.', impact: [['أغراض معه الآن', '1'], ['حجوزات تُلغى', '2'], ['حجوزات تستمر', '1']], effect: 'لا يستقبل حجوزات جديدة حتى تعيده.' },
};
function Person({ who: w, start, goto, back, say, offline }: { who: 'owner' | 'driver' | 'admin'; start: Start; goto: (id: string) => void; back?: () => void; say: (s: string) => void; offline: boolean }) {
  const [state, setState] = useState(start.pmode ?? 'idle');
  const [stop, setStop] = useState<string | undefined>(start.sheet?.startsWith('stop-') ? start.sheet.slice(5) : undefined);
  const [stopped, setStopped] = useState<string[]>(start.pmode === 'stopped' ? ['account'] : []);
  const [out, setOut] = useState(start.confirm === 'devices');
  const [gone, setGone] = useState(false);
  const Back = () => (back ? <div className="adm-only-laptop"><Button variant="text" onPress={back}>رجوع إلى بانتظارك</Button></div> : null);
  if (w === 'admin') return <div className="adm-page adm-page--narrow"><div className="adm-who"><EntityMark size="lg" value="قيس" /><div><h1 className="mds-type-title-screen adm-head-title">قيس</h1><p className="mds-type-body adm-p adm-quiet">مدير</p></div></div><Surface density="list"><ObjectRow leading={<SignOutIcon size={24} />} label="سجّل الخروج" onPress={() => say('هذه صفحة تجربة.')} /></Surface></div>;
  if (state === 'loading') return <div className="adm-page" aria-busy="true"><Loading /></div>;
  if (state === 'error') return <div className="adm-page"><ErrorState label="لم تُحمَّل صفحة الشخص." onRetry={() => setState('idle')} /></div>;
  if (state === 'gone') return <div className="adm-page"><EmptyState icon={<AccountUserIcon size={24} />} label="حُذف هذا الحساب في 12/12/2026. لا تبقى معلوماته." /></div>;
  const p = PEOPLE[w];
  const scopes = w === 'owner' ? ['account', 'market'] : ['account', 'driver'];
  const isStopped = stopped.includes('account');
  return (
    <div className="adm-page">
      <Back />
      <div className="adm-who">
        <EntityMark size="lg" value={p.name} />
        <div className="adm-who-text">
          <h1 className="mds-type-title-screen adm-head-title">{p.name}</h1>
          <StatusBadge tone={isStopped ? 'problem' : 'done'} label={isStopped ? 'موقوف' : 'نشط'} />
        </div>
      </div>
      {isStopped ? <InlineBanner placement="inline" tone="problem" label="الحساب موقوف منذ 29/12/2026. السبب: أوقفنا الحساب بعد بلاغات متكررة." actions={[{ label: 'أعد الحساب', onPress: () => setStop('account') }]} /> : null}
      <div className="adm-cols">
        <div className="adm-col">
          <Surface><div className="adm-doc-card"><Facts items={[{ label: 'البريد', value: <bdi dir="ltr" className="adm-any">{p.mail}</bdi> }, { label: 'سجّل في', value: p.since }, { label: 'آخر تسجيل دخول', value: p.login }]} /><ContactBar value="0790000000" label={p.name} showNumber={false} /></div></Surface>
          <Section label="أدواره">
            <Surface density="list">
              {w === 'owner' ? (
                <>
                  <ObjectRow leading={<CategoryBusinessIcon size={24} />} label="Zman Greens" caption="مشروع، والتوصيل يعمل" trailing={<RowCaretIcon size={20} />} onPress={() => say('صفحة المشروع في الدفعة ب.')} />
                  <ObjectRow leading={<NavMarketIcon size={24} />} label="مورّد في السوق" caption={stopped.includes('market') ? 'موقوف في السوق' : 'موثّق، و8 إعلانات منشورة'} trailing={<RowCaretIcon size={20} />} onPress={() => say('إعلاناته في الدفعة ب.')} />
                  <ObjectRow leading={<TasksIcon size={24} />} label="ينتظر قرارك" caption="إعلان معدّل: كراتين شحن مقوّاة" trailing={<RowCaretIcon size={20} />} onPress={() => goto('l4471')} />
                </>
              ) : (
                <>
                  <ObjectRow leading={<NavDeliveryIcon size={24} />} label="السائق 1042" caption={stopped.includes('driver') ? 'موقوف' : 'يستقبل الطلبات، و41 حجزاً'} trailing={<RowCaretIcon size={20} />} onPress={() => say('سجل السائق في الدفعة د.')} />
                  <ObjectRow leading={<TasksIcon size={24} />} label="ينتظر قرارك" caption="حجز لدى الإدارة: 20931" trailing={<RowCaretIcon size={20} />} onPress={() => goto('b20931')} />
                </>
              )}
            </Surface>
          </Section>
          <Section label="الخط الزمني"><Surface>{state === 'fresh' ? <p className="mds-type-body adm-p adm-quiet">سجّل اليوم. لا شيء بعد.</p> : <ActivityLog items={LINE[w]} />}</Surface></Section>
        </div>
        <div className="adm-col">
          <Section label="الأجهزة" caption={gone ? 0 : p.devices.length}>
            {gone ? <Surface><p className="mds-type-body adm-p adm-quiet">لا أجهزة داخل الحساب.</p></Surface> : (
              <Surface density="list">
                {p.devices.map(([d, t]) => <ObjectRow key={d} leading={<DeviceIcon size={24} />} label={d} caption={`دخل في ${t}`} />)}
                <ObjectRow leading={<SignOutIcon size={24} />} label="أخرجه من كل الأجهزة" disabled={offline} onPress={() => setOut(true)} />
              </Surface>
            )}
          </Section>
          <Section label="الإيقاف">
            <Surface density="list">
              {scopes.map((s) => { const t = STOPS[s]!; const off = stopped.includes(s); return <ObjectRow key={s} leading={<ProhibitIcon size={24} />} danger={!off} label={off ? t.back : t.what} caption={off ? 'موقوف الآن' : t.effect} disabled={offline} onPress={() => setStop(s)} />; })}
            </Surface>
          </Section>
        </div>
      </div>
      {stop ? <StopSheet stop={STOPS[stop]!} undo={stopped.includes(stop)} start={start} onClose={() => setStop(undefined)} onDone={() => { const t = STOPS[stop]!; const off = stopped.includes(stop); setStopped((x) => (off ? x.filter((y) => y !== stop) : [...x, stop])); setStop(undefined); say(off ? t.undone : t.done); }} /> : null}
      {out ? <ConfirmSheet placement="center" label="تخرجه من كل الأجهزة؟" caption="يخرج من جهازين الآن، ويستطيع تسجيل الدخول من جديد." value="أخرجه" onPress={() => { setOut(false); setGone(true); say('خرج من كل الأجهزة.'); }} onDismiss={() => setOut(false)} /> : null}
    </div>
  );
}
function StopSheet({ stop, undo, start, onClose, onDone }: { stop: Stop; undo: boolean; start: Start; onClose: () => void; onDone: () => void }) {
  const [text, setText] = useState(start.reason ?? '');
  return (
    <Sheet size="full" placement="side" label={undo ? stop.askBack : stop.ask} onDismiss={onClose}>
      <div className="adm-stack">
        {undo ? null : <Surface><div className="adm-doc-card"><p className="adm-sub mds-type-label">ما سيتأثر الآن</p><Facts items={stop.impact.map(([label, value]) => ({ label, value }))} /></div></Surface>}
        {undo ? null : <div><p className="adm-sub mds-type-label">أسباب جاهزة</p><Surface density="list">{REASONS.stop!.map((r) => <ObjectRow key={r.label} leading={false} className="adm-reason" label={r.label} selected={text === r.text} trailing={text === r.text ? <CheckSelectIcon size={20} /> : undefined} onPress={() => setText(r.text)} />)}</Surface></div>}
        <TextArea label="السبب" value={text} onChange={setText} rows={4} maxLength={300} caption="من 3 إلى 300 حرف" />
        <p className="adm-note mds-type-caption">{undo ? 'يصله السبب كما كتبته.' : `${stop.effect} يصله السبب كما كتبته. تستطيع إعادته في أي وقت.`}</p>
      </div>
      <ActionBar label={undo ? stop.back : stop.what} disabled={text.trim().length < 3} onPress={onDone} />
    </Sheet>
  );
}
