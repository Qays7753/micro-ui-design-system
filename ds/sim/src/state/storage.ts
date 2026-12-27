/**
 * On-device persistence (owner decision 2): what the experimenter records is
 * saved on the device in localStorage under a key that CARRIES THE DATA
 * VERSION. A snapshot from a different (older) version walks the migration
 * chain; part A ships version 1 with an empty chain, so any foreign snapshot
 * starts fresh (the trial data is the original; nothing of the product is
 * lost). «ابدأ من جديد» clears the storage completely.
 */
import { initialState } from './initial';
import type { MarketNextStack, SimState } from './types';

/** The trial data version — bump when the §5.2 data shape changes.
 *  v2 (MC2): صندوقان «نقد»/«حساب»، حالات الطلب الخمس، أنواع العمليات،
 *  أنواع الرصيد السبعة وعمرها، وطلبات ببنود. لا سلسلة ترحيل من v1 —
 *  أي لقطة قديمة تبدأ من بيانات التجربة الجديدة (السلوك الموثق تحت).
 *  v3 (القرار 75ج، 19/12/2026): ثلاثة صناديق §5.2.2 — درج الكاش والحساب
 *  والمحفظة (ح8/ح9 صارتا على المحفظة، فأرصدة اللقطات القديمة لا تصح) —
 *  بلا ترحيل كذلك: أي لقطة v2 تبدأ من البذرة الجديدة.
 *  v4 (قرار المالك 24/12/2026): صندوقان فقط — حُذفت «المحفظة». أول
 *  ترحيل حقيقي: حركات المحفظة في لقطة v3 القديمة تُقرأ حساباً عند
 *  الفتح (المال في المحفظة كان في الحساب بمصطلحات الصندوقين) فلا
 *  يضيع من بيانات المالك المحفوظة شيء — التحويل الذي صار من الحساب
 *  إلى الحساب يبقى في السجل وأثره على الأرصدة صفر (الانتقال داخل
 *  الصندوق الواحد)، وجلسة مطابقة قيد التقدم مسّت المحفظة تُلغى
 *  (عابرة قابلة للإعادة لا بيانات مالك).
 *  v5 (القرار 92، 26/12/2026): بيانات Zman Greens تحل محل ورشة
 *  الياسمين — لا ترحيل من v4 (نمط v2 نفسه): عالم البيانات تغيّر كله
 *  (مشروع ومنتجات وموردون وأرقام) فأي لقطة قديمة تبدأ من البذرة
 *  الجديدة، وتفتح النسخة المحفوظة القديمة على الهاتف بلا كسر وتُظهر
 *  البيانات الجديدة. */
export const DATA_VERSION = 5;

const PREFIX = 'micro-sim';

const keyFor = (version: number): string => `${PREFIX}:v${version}`;

/** One migration step: lift a snapshot of `from` version to `from + 1`. */
type Migration = (snapshot: unknown) => unknown;

/**
 * The migration chain. Empty in part A (version 1 is the first shape);
 * part B appends steps when the data version moves.
 *
 * v3 → v4 (قرار المالك 24/12/2026 — حذف المحفظة): كل حركة على
 * «المحفظة» تصير على «الحساب» — fund ومنه/إليه في التحويل. التحويل
 * الذي صار من الحساب إلى نفسه يبقى كما هو في السجل (أثره صفر على
 * الأرصدة والانتقال داخل الصندوق الواحد) فلا تضيع حركة. (جلسة
 * المطابقة عابرة في ui لا تُحفظ أصلاً — saveState تسقطها — فلا
 * شأن للترحيل بها.)
 */
const MIGRATIONS: Record<number, Migration> = {
  3: (snapshot) => {
    const s = (snapshot ?? {}) as Record<string, unknown>;
    const liftFund = (v: unknown): unknown => (v === 'wallet' ? 'account' : v);
    if (Array.isArray(s.movements)) {
      s.movements = s.movements.map((m) => {
        const row = { ...(m as Record<string, unknown>) };
        if ('fund' in row) row.fund = liftFund(row.fund);
        if ('from' in row) row.from = liftFund(row.from);
        if ('to' in row) row.to = liftFund(row.to);
        return row;
      });
    }
    return s;
  },
};

interface Snapshot {
  version: number;
  state?: unknown;
}

/** بذرة جولة السوق القادمة — الرئيسية وحدها (نفس بذرة initial.ts). */
const JOURNEY_HOME: MarketNextStack = { views: [{ name: 'home' }], forward: true };

/** The stored envelope: { version, state } with the ephemeral slices stripped. */
export function saveState(state: SimState): void {
  const { version: _version, role: _role, buyer: _buyer, ui: _ui, tasks: _tasks, ...rest } = state;
  // أدواتي-1 (5.7): من شريحة التسعير يُخزن المحفوظ وحده — المسودة
  //  الجارية ووسمها وسؤال الخروج عابرة للجلسة (وتُقرأ محفوظات النسخ
  //  السابقة بلا هذه الحقول بلا شرط).
  const pricingSaved = state.pricing?.saved ?? [];
  // م4 — شريط المطوّر أداة وليس جزءًا التجربة: لا يُحفظ — يبدأ مخفيًا عند
  // كل فتح ويظهر فقط بمفتاح لوحة المحاكاة.
  const toggles = { ...rest.toggles, devBar: false };
  /* السوق 2.0: سلسلة الجولة القادمة (market.next) تمرير جلسة لا
   * بيانات مالك — كui لا تُخزن: فتح الجهاز بعد جلسة توقفت أثناء
   * القسم يبدأ الجولة من رئيسيتها («الرئيسية أصل السلسلة دائماً» —
   * types.ts)، ولا تسرب لقطة جلسة إلى جلسة تليها (سبب عيبة
   * الاختبار تحت الحمل 26/12). اللقطة تحمل البذرة كاملة الشكل. */
  const market = rest.market ? { ...rest.market, next: JOURNEY_HOME } : rest.market;
  const snap: Snapshot = { version: DATA_VERSION, state: { ...rest, market, toggles, pricing: { saved: pricingSaved, openSavedId: null, draft: null, dirty: false, exitAsk: false, saveFailed: false, deletedNotice: false, rollback: null } } };
  window.localStorage.setItem(keyFor(DATA_VERSION), JSON.stringify(snap));
}

/** Every stored micro-sim key with its version (old versions included). */
export function storedVersions(): number[] {
  const found: number[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k) continue;
    const m = k.match(new RegExp(`^${PREFIX}:v(\\d+)$`));
    if (m) found.push(Number.parseInt(m[1], 10));
  }
  return found.sort((a, b) => a - b);
}

/** Hydrate a parsed snapshot into a full state: the recorded data returns,
 *  the ephemeral slices (role, buyer, ui, tasks) start fresh — the role
 *  screen opens at EVERY app open (§5.8) — and any missing field is filled. */
function hydrate(state: unknown): SimState {
  const base = initialState();
  const s = (state ?? {}) as Partial<SimState>;
  return {
    ...base,
    ...s,
    role: null,
    buyer: false,
    ui: base.ui,
    tasks: base.tasks,
    /* السوق 2.0: الجولة القادمة تمرير لا بيانات — بذرة الرئيسية
     * دائماً حتى لو حملت لقطة قديمة سلسلة من جلسة سابقة. */
    market: { ...base.market, ...(s.market ?? {}), next: base.market.next },
    toggles: { ...base.toggles, ...(s.toggles ?? {}) },
    identity: { ...base.identity, ...(s.identity ?? {}) },
    // أدواتي-1: اللقطات القديمة قد تنقص حقول التسعير العابرة الجديدة —
    // تُدمج على الافتراضي كي تبقى المحفوظات القديمة مقروءة (معيار 33).
    pricing: { ...base.pricing, ...(s.pricing ?? {}) },
  };
}

/**
 * Load the persisted state. The migration chain walks any older snapshot up
 * to the current version; a snapshot from an unknown future version (or a
 * broken one) is ignored → the caller starts from the trial data.
 */
export function loadState(): SimState | null {
  const versions = storedVersions();
  if (versions.length === 0) return null;
  const usable = versions.filter((v) => v <= DATA_VERSION);
  if (usable.length === 0) return null;
  const from = usable[usable.length - 1];
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(keyFor(from));
  } catch {
    return null;
  }
  if (!raw) return null;
  let snap: Snapshot;
  try {
    snap = JSON.parse(raw) as Snapshot;
  } catch {
    return null;
  }
  if (typeof snap.version !== 'number' || snap.version !== from) return null;
  let value: unknown = snap.state;
  for (let v = from; v < DATA_VERSION; v++) {
    const step = MIGRATIONS[v];
    if (!step) return null; // no chain for this jump → fresh
    try {
      value = step(value);
    } catch {
      return null;
    }
  }
  return hydrate(value);
}

/** «ابدأ من جديد»: every stored micro-sim key goes, the state is the original. */
export function resetStorage(): SimState {
  for (const v of storedVersions()) {
    window.localStorage.removeItem(keyFor(v));
  }
  return initialState();
}
