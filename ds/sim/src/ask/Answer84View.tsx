/**
 * MICRO-R8 (البند 2 — الأشكال التسعة): يجوب سؤالاً من الـ84 بجوابه
 * (Answer84) بأشكال المكتبة، بترتيب الجواب المعتمد: جملة مايكرو (تركب
 * في AskAnswer مع الشعار)، فالرقم الكبير مع «كيف حُسبت؟» وسطر مصدره،
 * فتفصيل الشكل، ثم صف الاقتراحات (خارج هذا المكوّن).
 *
 * الأشكال: رقم (AskComputedResult وحده) · رقم وتفصيل (ChartStacked أو
 * صفوف ObjectRow) · قائمة (SegmentedControl + الأول في بطاقة مع فعله + صفوف
 * بلا تكرار) · مقارنة (الفرق رقماً، صندوقا Well للفترتين، ChartRanked لما
 * غيّره) · زمن (ChartBars) · مواعيد (مجموعات ObjectRow وزر «دفعتها» عند كل
 * دفعة) · نص (كلمة بمقاس الرقم مع فعلها، والصفوف تحتها) · ملخص (أسطر
 * بأيقوناتها، كل سطر يفتح شاشته، بلا رقم كبير) · تجربة (AskTrial).
 *
 * فحص المنسق (31/12): التفصيل بعرض المحادثة كاملاً (prop «detail» في
 * AskAnswer من الشاشة)، والمبالغ في الصفوف بفلسها الصغير، و«عليك» بلا
 * إشارة سالب وبلا أحمر (القرار 85: السالب والأحمر لما تحت الصفر وحده).
 *
 * القواعد الثماني (1-answers/README): لا فلوس تُحفظ بضغطة — «دفعتها» و
 * «سجّل تحصيل» و«سدّد» و«رجّع المبلغ» تفتح بطاقة المراجعة من التطبيق
 * (onReview) ولا تنفّذ شيئاً هنا؛ الأقدم أولاً والأكبر بمفتاح؛ المبالغ
 * في Money/الرسوم فتُخفى مع «إخفاء المبالغ» (Money بسياق الإخفاء، والجملة
 * التي فيها مبلغ تسقط من العارض أعلاه).
 */
import { useMemo, useState, type ReactNode } from 'react';
import { AskComputedResult, AskTrial, Button, ChartBars, ChartRanked, ChartStacked, ChartIcon, ClockIcon, FundWalletIcon, Money, NoteIcon, moneyIconFor, type MoneyIconMeaning, ObjectRow, OrderIcon, TrayInboxIcon, SegmentedControl, Surface, TasksIcon, Well, AskReplies } from '@micro/ds';
import { PRODUCTS, productUnitCost } from '../data';
import { moneyText } from '../screens/parts';
import type { Answer84, Dir84, Icon84, Row84 } from './q84/shared';

export type ListOrder84 = 'oldest' | 'largest';

export interface Answer84ViewProps {
  answer: Answer84;
  /** المبالغ مخفية (قاعدة 6): الرسوم لا تظهر (طولها يكشف المبلغ) وتحل محلها
   *  الأسطر؛ والمبالغ «••••» من سياق المكتبة (AmountVisibilityProvider). */
  hidden: boolean;
  /** فتح هدف: طلب أو دين أو منتج أو شاشة (screen:…). */
  onOpen: (target: string) => void;
  /** فعل مالي — بطاقة المراجعة في الشاشة (قاعدة 2)، لا حفظ هنا. */
  onReview: (label: string, target: string) => void;
  /** ترتيب القائمة (الأقدم/الأكبر) — تملكه الشاشة لتتغير الجملة معه (قاعدة 2). */
  order?: ListOrder84;
  onOrder?: (order: ListOrder84) => void;
}

const isMoneyAction = (target: string): boolean =>
  /^(collect|pay|debt|ps-|occ-)/.test(target) || /^[^:]+:\d{4}-\d{2}-\d{2}$/.test(target);
const navigable = (target: string | undefined): target is string =>
  target !== undefined && target !== '' && !target.startsWith('line:') && !target.includes(':');

/** أيقونة سطر الملخص — من مكتبة الأيقونات، 20 كما في الصور (801، 805، 807). */
const moneyIcon = (meaning: MoneyIconMeaning): ReactNode => {
  const Icon = moneyIconFor(meaning);
  return <Icon size={20} />;
};

const ICON84: Readonly<Record<Icon84, ReactNode>> = {
  wallet: <FundWalletIcon size={20} />,
  // D2 من المصدر الواحد للمكتبة (lib/money-icons، a377df2e): السهم للمتحرك
  // واليد للمستحق — لا أيقونة مال تُختار هنا بجوار المصدر الواحد.
  in: moneyIcon('in'),
  out: moneyIcon('out'),
  'owed-in': moneyIcon('forYou'),
  'owed-out': moneyIcon('againstYou'),
  chart: <ChartIcon size={20} />,
  clock: <ClockIcon size={20} />,
  order: <OrderIcon size={20} />,
  // D2: تحصيل دين (لم يتحرّك بعد) — اليد بسهم لأسفل بدل يد العملات
  debt: moneyIcon('forYou'),
  product: <TrayInboxIcon size={20} />,
  note: <NoteIcon size={20} />,
  tasks: <TasksIcon size={20} />,
};

function moneyNode(fils: number, direction?: Dir84): ReactNode {
  // الفلس صغير كما في كل صفوف الصور (mds-money--fils-small)؛ والسالب وحده
  // يحمل إشارته وحمرته (القرار 85) — «عليك» يمرّ موجباً بلون الخارج.
  // D4 (قرار المالك 31/12/2026): الخسارة كلمة «خسارة» ورقم بلا إشارة —
  // Money يرفض سالفاً مع اتجاه (القرار 85: القيمة ≥ 0)، فتُمرَّر قيمته
  // المطلقة باتجاه loss. الإشارة «−» لباقٍ تحت الصفر بلا `loss` فقط.
  if (direction === 'loss') return <Money value={moneyText(Math.abs(fils))} direction="loss" fils="small" />;
  return <Money value={moneyText(fils)} direction={direction} fils="small" />;
}

/** قيمة الرسم (ChartStacked/ChartRanked/ChartBars): الدينار رقماً كما في
 *  لوحة المؤشرات — الرسوم تعرض قيمتها بـMoney مباشرة، فالفلس الخام يظهر
 *  مضروباً بألف («1,379,000.000»). الهندسة (الأطوال والنسب) من الرقم نفسه. */
const dinars = (fils: number): number => fils / 1000;

interface RowProps {
  r: Row84;
  onOpen: (t: string) => void;
  onReview: (label: string, t: string) => void;
}

/** صف واحد: الاسم كما كتبه المستخدم، وسطره الثانوي، وقيمته (المبلغ بمعناه
 *  أو نص كوقت الطلب)، وزر «دفعتها» عند كل دفعة (قاعدة 1: بطاقة مراجعة). */
function Row({ r, onOpen, onReview }: RowProps): ReactNode {
  const target = r.target;
  const pay = r.pay === true && target !== undefined ? { label: 'دفعتها', target } : undefined;
  const value: ReactNode = r.text !== undefined ? (
    <span className={r.late === true ? 'sim-ask-late' : undefined}>{timeNode(r.text)}</span>
  ) : r.amount === undefined ? undefined : r.amount === null ? (
    // المفقود «—» (قاعدة الأرقام الصادقة 6) — كالرصيد غير المعروف في 803
    <Money value={null} fils="small" />
  ) : (
    moneyNode(r.amount, r.direction)
  );
  return (
    <ObjectRow
      label={r.label}
      caption={r.caption}
      labelEnd={r.labelEnd}
      value={value}
      trailing={
        pay === undefined ? undefined : (
          <Button variant="secondary" size="sm" onPress={() => onReview(pay.label, pay.target)}>
            {pay.label}
          </Button>
        )
      }
      onPress={navigable(target) ? () => onOpen(target) : pay !== undefined ? () => onOpen('screen:moneyReview') : undefined}
    />
  );
}

/** وقت الطلب في عمود النهاية (606): الأرقام في عزل LTR والص/م خارجه — «9:00 ص». */
function timeNode(text: string): ReactNode {
  const m = text.match(/^(\d{1,2}:\d{2})\s*(ص|م)$/u);
  return m ? (
    <>
      <bdi className="mds-isolated-value" dir="ltr">{m[1]}</bdi> {m[2]}
    </>
  ) : (
    text
  );
}

/** صفوف في سطح القائمة. */
function rowsOf(rows: readonly Row84[], onOpen: (t: string) => void, onReview: (l: string, t: string) => void): ReactNode {
  return <Surface density="list">{rows.map((r, i) => <Row key={r.id ?? `${r.label}-${i}`} r={r} onOpen={onOpen} onReview={onReview} />)}</Surface>;
}

/** الرقم الكبير — مبلغ، أو كلمة بمقاس الرقم (مع فعلها)، أو كسر عشري. */
function Head({ x, hidden, onOpen }: { x: Answer84; hidden: boolean; onOpen: (t: string) => void }): ReactNode {
  const v = x.value;
  // قاعدة 6 (404، 504): المقارنة والزمن مخفيي المبالغ بلا رقم كبير — الأسطر وحدها
  if (v === null || (hidden && (x.shape === 'compare' || x.shape === 'time'))) return null;
  const act = x.action;
  const action = act === undefined ? undefined : { label: act.label, onPress: () => (isMoneyAction(act.target) ? undefined : onOpen(act.target)) };
  // قاعدة 6: المبلغ المخفي «••••» — الرقم الكبير نص لا Money، فيُخفى هنا كما في الصور (103، 204)
  if ('word' in v) return <AskComputedResult label="النتيجة" word={v.word} items={{ caption: x.source, rows: [] }} action={action} />;
  if ('decimal' in v) {
    return <AskComputedResult label="النتيجة" value={hidden ? '••••' : String(v.decimal)} items={{ caption: x.source, rows: [] }} />;
  }
  return (
    <AskComputedResult
      label="النتيجة"
      value={hidden ? '••••' : moneyText(v.fils)}
      direction={v.fils < 0 ? 'loss' : undefined}
      trailing="د"
      items={{ caption: x.source, rows: [] }}
    />
  );
}

/** زر الفعل تحت الشكل — الماليّ منه بطاقة مراجعة، والباقي فتح. */
function ActionButton({ x, onOpen, onReview }: { x: Answer84; onOpen: (t: string) => void; onReview: (l: string, t: string) => void }): ReactNode {
  const act = x.action;
  if (act === undefined) return null;
  const money = isMoneyAction(act.target);
  return (
    <Button variant={money ? 'primary' : 'secondary'} onPress={() => (money ? onReview(act.label, act.target) : onOpen(act.target))}>
      {act.label}
    </Button>
  );
}

/** التجربة (901): السؤالان 67 و68 — القيم من المستخدم، والحساب هنا، ولا يُحفظ شيء. */
function Trial({ kind, hidden, onOpen }: { kind: 'markup' | 'margin'; hidden: boolean; onOpen: (t: string) => void }): ReactNode {
  // 903: المنتج بلا تكلفة يُختار أيضاً — جوابه «لا أعرف تكلفته.» وزر «أضف التكلفة» يفتحه
  const known = useMemo(() => PRODUCTS.filter((p) => !p.archived), []);
  const [productId, setProductId] = useState(known[0]?.id ?? '');
  const product = known.find((p) => p.id === productId) ?? known[0];
  const cost = product === undefined ? null : productUnitCost(product);
  const components = useMemo(() => (product === undefined ? [] : [...product.components].sort((a, b) => b.cost - a.cost)), [product]);
  const [componentIndex, setComponentIndex] = useState(0);
  const [ratio, setRatio] = useState(30);
  const [basis, setBasis] = useState('markup');
  const [priceText, setPriceText] = useState('');
  if (product === undefined || cost === null) {
    return (
      <AskTrial
        label="تجربة السعر"
        pick={{ label: 'المنتج', value: 'بلا منتج معروف التكلفة', onPress: () => undefined }}
        input={{ kind: 'percent', label: 'النسبة', value: ratio, onChange: setRatio, min: 5, max: 300, step: 5 }}
        result={{ label: 'بيع بـ', value: null, line: 'لا أعرف تكلفته.' }}
        action={{ label: 'أضف التكلفة', onPress: () => onOpen(`product:${product.id}`) }}
      />
    );
  }
  if (kind === 'markup') {
    // «لو غلي مكوّن، كم بصير ربحي؟»: سعر المكوّن الجديد مبلغ يكتبه المستخدم.
    const component = components[componentIndex % Math.max(components.length, 1)] ?? product.components[0]!;
    const parsed = Math.round(Number.parseFloat(priceText) * 1000);
    const newCost = Number.isFinite(parsed) && priceText.trim() !== '' ? parsed : null;
    const others = cost - component.cost;
    const profit = newCost === null ? null : product.unitPrice - others - newCost;
    return (
      <AskTrial
        label="تجربة مكوّن أغلى"
        pick={{ label: 'المكوّن', value: component.name, onPress: () => setComponentIndex((i) => (i + 1) % Math.max(components.length, 1)) }}
        input={{ kind: 'amount', label: 'سعره الجديد', value: priceText, onChange: setPriceText }}
        result={{
          // D4 (قرار المالك 31/12/2026): الخسارة كلمة «خسارتك» (MICRO-MONEY-3.0
          // §1: «ربحك ← خسارتك») ورقم بلا إشارة — المكوّن يسقط الإشارة وحده.
          label: profit !== null && profit < 0 ? 'خسارتك' : 'يصير ربحك',
          value: hidden || profit === null ? null : moneyText(profit),
          loss: profit !== null && profit < 0,
          line: (
            <>
              {'تكلفة «'}
              {product.name}
              {'» الآن '}
              <Money value={moneyText(cost)} fils="small" />
              {'، وربحك '}
              <Money value={moneyText(product.unitPrice - cost)} fils="small" />
              {'.'}
            </>
          ),
        }}
      />
    );
  }
  const price = basis === 'markup' ? cost * (1 + ratio / 100) : cost / (1 - ratio / 100);
  const rounded = Math.round(price);
  return (
    <AskTrial
      label="بكم أبيع"
      pick={{ label: 'المنتج', value: product.name, onPress: () => setProductId(known[(known.findIndex((p) => p.id === productId) + 1) % known.length]!.id!) }}
      input={{ kind: 'percent', label: 'النسبة', value: ratio, onChange: setRatio, min: 5, max: basis === 'markup' ? 300 : 90, step: 5 }}
      basis={{
        label: 'طريقة الحساب',
        options: [
          { value: 'markup', label: 'فوق التكلفة' },
          { value: 'margin', label: 'من سعر البيع' },
        ],
        value: basis,
        onChange: setBasis,
      }}
      result={{
        label: 'بيع بـ',
        value: hidden ? null : moneyText(rounded),
        line: (
          <>
            {'التكلفة '}
            <Money value={moneyText(cost)} fils="small" />
            {'، وربحك في الحبة '}
            <Money value={moneyText(rounded - cost)} fils="small" />
            {'.'}
          </>
        ),
      }}
    />
  );
}

/** الشكل بحسب جدوله — تفصيل الجواب تحت الرقم. */
function Detail({ x, hidden, onOpen, onReview, order, onOrder }: Omit<Answer84ViewProps, 'answer'> & { x: Answer84 }): ReactNode {
  const { list, compare, time, schedule, summary, trial, pairs, clarify } = x;
  /* قاعدة 2: الترتيب الأقدم أولاً، والأكبر بمفتاح (302) — من بيانات الجواب
   * وحده؛ والبطاقة الأولى تتبع الترتيب نفسه، والجملة تتبعه من الشاشة. */
  const [localOrder, setLocalOrder] = useState<ListOrder84>(list?.sort ?? 'oldest');
  const current: ListOrder84 = order ?? localOrder;
  const setOrder = (o: ListOrder84): void => {
    setLocalOrder(o);
    onOrder?.(o);
  };
  if (trial !== undefined) {
    return (
      <>
        <Trial kind={trial.kind} hidden={hidden} onOpen={onOpen} />
        {/* 901: السطر تحت النتيجة — التجربة لا تُحفظ أبداً */}
        <p className="sim-ask-hint">للتجربة فقط. لا يُحفظ شيء.</p>
      </>
    );
  }
  if (summary !== undefined) {
    // ملخص (801–807): بلا رقم كبير؛ كل سطر بأيقونته ويفتح شاشته (دعوة لا فعل)
    // — والأول في بطاقة مع فعله حين يكون (805). «عليك» موجب بلون الخارج.
    const first = summary.first;
    const firstMoney = first?.action !== undefined && isMoneyAction(first.action.target);
    return (
      <>
        {first !== undefined ? (
          <div className="sim-ask-first">
            <Row r={first.row} onOpen={onOpen} onReview={onReview} />
            {first.action !== undefined ? (
              <Button variant="primary" onPress={() => (firstMoney ? onReview(first.action!.label, first.action!.target) : onOpen(first.action!.target))}>
                {first.action.label}
              </Button>
            ) : null}
          </div>
        ) : null}
        {summary.lines.length > 0 ? (
          <Surface density="list">
            {summary.lines.map((l, i) => (
              <ObjectRow
                key={`${l.label}-${i}`}
                leading={ICON84[l.icon]}
                label={l.label}
                caption={l.caption}
                value={
                  l.text !== undefined ? (
                    <span className={l.late === true ? 'sim-ask-late' : undefined}>{l.text}</span>
                  ) : l.amount === null ? (
                    <Money value={null} fils="small" />
                  ) : (
                    <Money value={moneyText(l.amount)} direction={l.direction} fils="small" />
                  )
                }
                onPress={() => onOpen(l.target)}
              />
            ))}
          </Surface>
        ) : null}
      </>
    );
  }
  if (time !== undefined) {
    const bars = time.bars;
    const best = bars.reduce((m, b, i) => (b.value > bars[m]!.value ? i : m), 0);
    return (
      <>
        {hidden ? null : (
        <>
          <ChartBars
            items={bars.map((b) => ({ label: b.label, shortLabel: b.shortLabel, value: time.counts === true ? b.value : dinars(b.value) }))}
            best={bars.length > 1 ? best : undefined}
            hidden={time.counts === true}
          />
          {time.hint !== undefined ? <p className="sim-ask-hint">{time.hint}</p> : null}
        </>
      )}
      </>
    );
  }
  const well = (w: { label: string; amount: number }, now: boolean): ReactNode => (
      <Well className={now ? 'sim-ask-pair-now' : undefined}>
        <span className="mds-type-caption">{w.label}</span>
        <Money value={moneyText(w.amount)} size="lg" fils="small" direction={w.amount < 0 ? 'loss' : undefined} />
      </Well>
    );
  if (pairs !== undefined) {
    // 405: «الإعلانات زادت مبيعاتي؟» — عنوان ثم صندوقا الفترتين، بلا رقم كبير
    return (
      <>
        {pairs.map((p) => (
          <div key={p.title} className="sim-ask-why">
            <h3 className="mds-type-label-strong">{p.title}</h3>
            <div className="sim-ask-pair">
              {well(p.b, false)}
              {well(p.a, true)}
            </div>
          </div>
        ))}
      </>
    );
  }
  if (compare !== undefined && hidden) {
    // 404: المبالغ مخفية — لا صناديق ولا رسم (طوله يكشف المبلغ)؛ الأسطر بأسمائها واتجاهها كلمة
    const word = (delta: number): string => (delta > 0 ? 'زادت' : delta < 0 ? 'نقصت' : 'كما كانت');
    return compare.changes !== undefined && compare.changes.length > 0 ? (
      <Surface density="list">{rowsOf(compare.changes.map((ch) => ({ id: ch.label, label: ch.label, text: word(ch.delta) })), onOpen, onReview)}</Surface>
    ) : null;
  }
  if (compare !== undefined) {
    const verb = (delta: number): string => (delta > 0 ? 'زادت' : delta < 0 ? 'نقصت' : 'كما كانت');
    return (
      <>
        {/* المقارنة (401): الشهر الماضي، ثم هذا الشهر بلونه المعتمد. */}
        <div className="sim-ask-pair">
          {well(compare.b, false)}
          {well(compare.a, true)}
        </div>
        {compare.changes !== undefined && compare.changes.length > 0 ? (
          <div className="sim-ask-why">
            <h3 className="mds-type-label-strong">ما الذي غيّره؟</h3>
            <ChartRanked
              items={compare.changes.map((ch) => ({ label: `${ch.label} ${verb(ch.delta)}`, value: dinars(Math.abs(ch.delta)), direction: ch.delta === 0 ? undefined : ch.direction }))}
              hidden={hidden}
            />
          </div>
        ) : null}
      </>
    );
  }
  if (schedule !== undefined) {
    // مواعيد (601–606): مجموعات بعناوينها («فات موعدها» بلون التنبيه)، وكل
    // دفعة وزر «دفعتها» في نهايتها (بطاقة المراجعة، قاعدة 1).
    return (
      <>
        {schedule.groups.map((g) => (
          <div key={g.label} className="sim-ask-group">
            <h3 className={`mds-type-label-strong${g.late === true ? ' sim-ask-late' : ''}`}>{g.label}</h3>
            <Surface density="list">{g.rows.map((r, i) => <Row key={r.id ?? `${g.label}-${i}`} r={r} onOpen={onOpen} onReview={onReview} />)}</Surface>
          </div>
        ))}
      </>
    );
  }
  // 703: أكثر من اسم — أزرار الأسماء، وكل زر يسأل سؤاله الكامل
  if (clarify !== undefined) {
    return (
      <AskReplies
        options={clarify.options.map((o) => ({ label: o.label, caption: o.caption }))}
        onPress={(label) => {
          const option = clarify.options.find((o) => o.label === label);
          if (option !== undefined) onOpen(`ask:${option.question}`);
        }}
      />
    );
  }
  // نص (701): كلمة بفعلها في الرقم، والصفوف (الطلب والمدفوع والباقي) تحتها —
  // بلا ترتيب ولا بطاقة ولا زر ثانٍ. (704: بلا صفوف — زر «ابحث في الطلبات».)
  if (x.shape === 'text' && list !== undefined) {
    return (
      <>
        {list.rows.length > 0 ? rowsOf(list.rows, onOpen, onReview) : null}
        {list.rows.length === 0 ? <ActionButton x={x} onOpen={onOpen} onReview={onReview} /> : null}
      </>
    );
  }
  if (list !== undefined) {
    // قائمة (301–307): الأول في بطاقة وحده (ولا يتكرر تحتها)، ثم خمسة على الأكثر،
    // ثم «كل المنتجات (N)» داخل السطح.
    const sorted = current === 'largest' ? [...list.rows].sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0)) : list.rows;
    const sameAs = (r: Row84, f: Row84 | undefined): boolean => f !== undefined && (f.id !== undefined ? r.id === f.id : r.label === f.label && r.amount === f.amount);
    // البطاقة الأولى تتبع الترتيب: الأقدم (كما جاء) أو الأكبر (أول المرتّب).
    const first = list.first === undefined ? undefined : current === 'largest' ? (sorted[0] ?? list.first) : list.first;
    const rest = sorted.filter((r) => !sameAs(r, first)).slice(0, 5);
    // شريط الحصص (201) للتفصيل بلا أهداف — صناديق وأنواع؛ والأسماء والطلبات صفوف تُفتح
    // 203: الشهر الخاسر لا يُرسم حصصاً (السالب ليس حصة) — أسطر عادية
    const nonNegative = x.value === null || typeof x.value !== 'object' || !('fils' in x.value) || x.value.fils >= 0;
    const stackable = !hidden && nonNegative && first === undefined && rest.length >= 2 && rest.length <= 4 && rest.every((r) => r.amount !== null && r.amount !== undefined && r.amount >= 0 && r.target === undefined && r.id === undefined);
    // 201: الأكبر أولاً في الشريط والمفتاح
    const stackRows = [...rest].sort((p2, q) => (q.amount ?? 0) - (p2.amount ?? 0));
    const stack = stackable ? stackRows.map((r) => ({ label: r.label, value: dinars(r.amount ?? 0), percent: Math.round(((r.amount ?? 0) / Math.max(sumRows(rest), 1)) * 100) })) : [];
    return (
      <>
        {stackable ? (
          <ChartStacked items={stack} hidden={hidden} />
        ) : (
          <>
            {list.sort !== undefined ? (
              <SegmentedControl
                label="ترتيب القائمة"
                equal
                leading={[
                  { value: 'oldest', label: 'الأقدم' },
                  { value: 'largest', label: 'الأكبر' },
                ]}
                value={current}
                onChange={(v) => setOrder(v === 'largest' ? 'largest' : 'oldest')}
              />
            ) : null}
            {first !== undefined ? (
              <div className="sim-ask-first">
                <Row r={first} onOpen={onOpen} onReview={onReview} />
                {x.action !== undefined ? (
                  <Button variant="primary" onPress={() => (isMoneyAction(x.action!.target) ? onReview(x.action!.label, x.action!.target) : onOpen(x.action!.target))}>
                    {x.action.label}
                  </Button>
                ) : null}
              </div>
            ) : null}
            {rest.length > 0 || list.more !== undefined ? (
              <Surface density="list">
                {rest.map((r, i) => (
                  <Row key={r.id ?? `${r.label}-${i}`} r={r} onOpen={onOpen} onReview={onReview} />
                ))}
                {list.more !== undefined ? (
                  <Button variant="text" onPress={() => onOpen(`all:${list.more!.label}`)}>
                    {list.more.label}
                  </Button>
                ) : null}
              </Surface>
            ) : null}
          </>
        )}
        {/* بلا بطاقة أولى (305: أسماء بلا أفعال، أو قائمة أفعالها للجميع): الفعل تحت القائمة. */}
        {first === undefined ? <ActionButton x={x} onOpen={onOpen} onReview={onReview} /> : null}
      </>
    );
  }
  // نص (701): كلمة بفعلها في الرقم، والصفوف (الطلب والمدفوع والباقي) تحتها —
  // بلا زر ثانٍ. ورقم وتفصيل: الصفوف ثم الفعل.
  const rows = listRowsOf(x);
  return (
    <>
      {rows.length > 0 ? rowsOf(rows, onOpen, onReview) : null}
      {/* نص بلا صفوف (704): زر الفعل وحده؛ النص بصفوف (701) فعله في الرقم. */}
      {x.shape === 'text' && rows.length > 0 ? null : <ActionButton x={x} onOpen={onOpen} onReview={onReview} />}
    </>
  );
}

/** صفوف «نص» و«رقم وتفصيل» التي لا تُفتح كقائمة: بياناتها في answer.list. */
function listRowsOf(x: Answer84): Row84[] {
  return x.list?.rows ?? [];
}

function sumRows(rows: readonly Row84[]): number {
  return rows.reduce((t, r) => t + (r.amount ?? 0), 0);
}

export function Answer84View(props: Answer84ViewProps): ReactNode {
  const { answer, hidden, onOpen, onReview, order, onOrder } = props;
  // الملخص بلا رقم كبير (801–807): الجملة ثم الأسطر.
  if (answer.shape === 'summary')
    return (
      <div className="sim-a84" data-sim-a84-shape={answer.shape}>
        <Detail x={answer} hidden={hidden} onOpen={onOpen} onReview={onReview} order={order} onOrder={onOrder} />
      </div>
    );
  // رقم بفعل (105: «أكمل التكلفة»): الرقم ثم الفعل تحته؛ والكلمة تأخذ فعلها مكان
  // «كيف حُسبت؟» (106: «اعرض المتأخر»).
  if (answer.shape === 'number')
    return (
      <div className="sim-a84" data-sim-a84-shape={answer.shape}>
        <Head x={answer} hidden={hidden} onOpen={onOpen} />
        {/* بلا رقم (102: لا طلب له سعر) الزر وحده تحت الجملة كما في التصميم. */}
        {answer.value !== null && 'word' in answer.value ? null : <ActionButton x={answer} onOpen={onOpen} onReview={onReview} />}
      </div>
    );
  return (
    <div className="sim-a84" data-sim-a84-shape={answer.shape}>
      <Head x={answer} hidden={hidden} onOpen={onOpen} />
      <Detail x={answer} hidden={hidden} onOpen={onOpen} onReview={onReview} order={order} onOrder={onOrder} />
    </div>
  );
}
