/**
 * MICRO-R8 (البند 2 — الأشكال التسعة): يجوب سؤالاً من الـ84 بجوابه
 * (Answer84) بأشكال المكتبة، بترتيب الجواب المعتمد: جملة مايكرو (تركب
 * في AskAnswer مع الشعار)، فالرقم الكبير مع «كيف حُسبت؟» وسطر مصدره،
 * فتفصيل الشكل، ثم صف الاقتراحات (خارج هذا المكوّن).
 *
 * الأشكال: رقم (AskComputedResult وحده) · رقم وتفصيل (ChartStacked أو
 * صفوف ObjectRow) · قائمة (SegmentedControl + الأول في بطاقة + صفوف) ·
 * مقارنة (الفرق رقماً، صندوقا Well للفترتين، ChartRanked لما غيّره) ·
 * زمن (ChartBars) · مواعيد (مجموعات ObjectRow) · نص (كلمة بمقاس الرقم
 * مع فعلها) · ملخص (أسطر كل سطر يفتح شاشته) · تجربة (AskTrial).
 *
 * القواعد الثماني (1-answers/README): لا فلوس تُحفظ بضغطة — «دفعتها» و
 * «سجّل تحصيل» و«سدّد» و«رجّع المبلغ» تفتح بطاقة المراجعة من التطبيق
 * (onReview) ولا تنفّذ شيئاً هنا؛ الأقدم أولاً والأكبر بمفتاح؛ المبالغ
 * في Money/الرسوم فتُخفى مع «إخفاء المبالغ» (Money بسياق الإخفاء،
 * والجملة التي فيها مبلغ تسقط من العارض أعلاه).
 */
import { useMemo, useState, type ReactNode } from 'react';
import {
  AskComputedResult,
  AskTrial,
  Button,
  ChartBars,
  ChartRanked,
  ChartStacked,
  Money,
  ObjectRow,
  SegmentedControl,
  Surface,
  Well,
} from '@micro/ds';
import { PRODUCTS, productUnitCost } from '../data';
import { moneyText } from '../screens/parts';
import type { Answer84, Row84 } from './q84/shared';

export interface Answer84ViewProps {
  answer: Answer84;
  /** المبالغ مخفية: القيم «—»/الرسوم بلا أرقام (Money يخفيها بسياقه). */
  hidden: boolean;
  /** فتح هدف: طلب أو دين أو منتج أو شاشة (screen:…). */
  onOpen: (target: string) => void;
  /** فعل مالي — بطاقة المراجعة في الشاشة (قاعدة 2)، لا حفظ هنا. */
  onReview: (label: string, target: string) => void;
}

type Dir = 'in' | 'out' | 'loss';

const isMoneyAction = (target: string): boolean =>
  /^(collect|pay|debt|ps-|occ-)/.test(target) || /^[^:]+:\d{4}-\d{2}-\d{2}$/.test(target);
const navigable = (target: string | undefined): target is string =>
  target !== undefined && target !== '' && !target.startsWith('line:') && !target.includes(':');

function moneyNode(fils: number, direction?: Dir): ReactNode {
  return <Money value={moneyText(fils)} direction={direction} />;
}

/** قيمة رسم (ChartStacked/ChartRanked/ChartBars): الدينار رقماً كما في
 *  لوحة المؤشرات — الرسوم تعرض قيمتها بـMoney مباشرة، فالفلس الخام يظهر
 *  مضروباً بألف («1,379,000.000»). الهندسة (الأطوال والنسب) من الرقم نفسه. */
const dinars = (fils: number): number => fils / 1000;

/** صف واحد: الاسم كما كتبه المستخدم، وسطره الثانوي، وقيمته (المبلغ بمعناه). */
function rowOf(r: Row84, key: string, onOpen: (t: string) => void, direction?: Dir): ReactNode {
  const target = r.target;
  return (
    <ObjectRow
      key={key}
      leading={false}
      label={r.label}
      caption={r.caption}
      value={r.amount === null ? undefined : moneyNode(r.amount, direction)}
      onPress={navigable(target) ? () => onOpen(target) : undefined}
    />
  );
}

/** الرقم الكبير — مبلغ، أو كلمة بمقاس الرقم (مع فعلها)، أو كسر عشري. */
function Head({ x, hidden, onOpen }: { x: Answer84; hidden: boolean; onOpen: (t: string) => void }): ReactNode {
  const v = x.value;
  if (v === null) return null;
  const act = x.action;
  const action = act === undefined ? undefined : { label: act.label, onPress: () => (isMoneyAction(act.target) ? undefined : onOpen(act.target)) };
  if ('word' in v) return <AskComputedResult label="النتيجة" word={hidden && /\d/.test(v.word) ? '—' : v.word} items={{ caption: x.source, rows: [] }} action={action} />;
  if ('decimal' in v) {
    return <AskComputedResult label="النتيجة" value={hidden ? '—' : String(v.decimal)} items={{ caption: x.source, rows: [] }} />;
  }
  return (
    <AskComputedResult
      label="النتيجة"
      value={hidden ? '—' : moneyText(v.fils)}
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

/** الفعل: صفوف قائمة أو تفصيل أو أسماء — مع وقع أعمار الديون (الأقدم أولاً). */
function rowsOf(rows: readonly Row84[], onOpen: (t: string) => void, direction?: Dir): ReactNode {
  return <Surface density="list">{rows.map((r, i) => rowOf(r, `${r.id ?? r.label}-${i}`, onOpen, direction))}</Surface>;
}

/** التجربة (901): السؤالان 67 و68 — القيم من المستخدم، والحساب هنا، ولا يُحفظ شيء. */
function Trial({ kind, hidden }: { kind: 'markup' | 'margin'; hidden: boolean }): ReactNode {
  const known = useMemo(() => PRODUCTS.filter((p) => !p.archived && productUnitCost(p) !== null), []);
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
        result={{ label: 'بيع بـ', value: null }}
        action={{ label: 'أضف التكلفة', onPress: () => undefined }}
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
        input={{ kind: 'amount', label: 'السعر الجديد للمكوّن', value: priceText, onChange: setPriceText }}
        result={{
          label: 'يصير ربحك',
          value: hidden || profit === null ? null : moneyText(profit),
          loss: profit !== null && profit < 0,
          line: hidden ? 'المبالغ مخفية.' : `تكلفة «${product.name}» الآن ${moneyText(cost)} د، وربحك ${moneyText(product.unitPrice - cost)} د.`,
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
        line: hidden ? 'المبالغ مخفية.' : `التكلفة ${moneyText(cost)} د، وربحك ${moneyText(rounded - cost)} د.`,
      }}
    />
  );
}

/** الشكل بحسب جدوله — تفصيل الجواب تحت الرقم. */
function Detail({ x, hidden, onOpen, onReview }: Omit<Answer84ViewProps, 'answer'> & { x: Answer84 }): ReactNode {
  const { list, compare, time, schedule, summary, trial } = x;
  /* قاعدة 2: الترتيب الأقدم أولاً، والأكبر بمفتاح (320) — من بيانات الجواب وحده. */
  const [order, setOrder] = useState(list?.sort ?? 'oldest');
  if (trial !== undefined) {
    return (
      <>
        <Trial kind={trial.kind} hidden={hidden} />
        {/* 901: السطر تحت النتيجة — التجربة لا تُحفظ أبداً */}
        <p className="sim-a84-note">للتجربة فقط. لا يُحفظ شيء.</p>
      </>
    );
  }
  if (summary !== undefined) {
    // ملخص: كل سطر يفتح شاشته (دعوة لا فعل) — والتنبيه الفائت بلون status-waiting-fg.
    return (
      <Surface density="list">
        {summary.lines.map((l, i) => (
          <ObjectRow
            key={`${l.label}-${i}`}
            leading={false}
            label={l.label}
            value={l.amount === null ? undefined : moneyNode(l.amount, l.tone === 'good' ? 'in' : l.tone === 'bad' ? 'loss' : undefined)}
            onPress={l.target.startsWith('screen:') || navigable(l.target) ? () => onOpen(l.target) : undefined}
          />
        ))}
      </Surface>
    );
  }
  if (time !== undefined) {
    const best = time.bars.reduce((m, b, i) => (b.value > time.bars[m]!.value ? i : m), 0);
    return (
      <>
        <ChartBars items={time.bars.map((b) => ({ label: b.label, value: dinars(b.value) }))} best={time.bars.length > 1 ? best : undefined} hidden={hidden} />
        {time.bars.some((b) => b.current) ? <p className="sim-a84-note">اضغط أي عمود لترى قيمته. هذا الشهر لم ينتهِ.</p> : null}
      </>
    );
  }
  if (compare !== undefined) {
    const verb = (delta: number): string => (delta > 0 ? 'زادت' : delta < 0 ? 'نقصت' : 'كما كانت');
    return (
      <>
        <div className="sim-a84-wells">
          <Well>
            <p className="sim-a84-well-label">{compare.a.label}</p>
            <Money value={moneyText(compare.a.amount)} />
          </Well>
          <Well>
            <p className="sim-a84-well-label">{compare.b.label}</p>
            <Money value={moneyText(compare.b.amount)} />
          </Well>
        </div>
        {compare.changes !== undefined && compare.changes.length > 0 ? (
          <>
            <p className="sim-a84-heading">ما الذي غيّره؟</p>
            <ChartRanked
              items={compare.changes.map((ch) => ({ label: `${ch.label} ${verb(ch.delta)}`, value: dinars(Math.abs(ch.delta)), direction: ch.delta >= 0 ? 'in' : 'out' }))}
              hidden={hidden}
            />
          </>
        ) : null}
      </>
    );
  }
  if (schedule !== undefined) {
    return (
      <>
        {schedule.groups.map((g) => (
          <div key={g.label} className="sim-a84-group">
            <p className="sim-a84-heading">{g.label}</p>
            <Surface density="list">{g.rows.map((r, i) => rowOf(r, `${g.label}-${i}`, onOpen))}</Surface>
          </div>
        ))}
        <ActionButton x={x} onOpen={onOpen} onReview={onReview} />
      </>
    );
  }
  if (list !== undefined) {
    const ordered = order === 'largest' ? [...list.rows].sort((a, b) => (b.amount ?? 0) - (a.amount ?? 0)) : list.rows;
    const rows = ordered.slice(0, 5);
    // شريط الحصص (201) للتفصيل بلا أهداف — صناديق وأنواع؛ والأسماء والطلبات صفوف تُفتح
    const stackable = list.first === undefined && rows.length >= 2 && rows.length <= 4 && rows.every((r) => r.amount !== null && r.amount >= 0 && r.target === undefined && r.id === undefined);
    const stack = stackable ? rows.map((r) => ({ label: r.label, value: dinars(r.amount ?? 0), percent: Math.round(((r.amount ?? 0) / Math.max(sumRows(rows), 1)) * 100) })) : [];
    return (
      <>
        {stackable ? (
          <>
            <ChartStacked items={stack} hidden={hidden} />
          </>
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
                value={order}
                onChange={(v) => setOrder(v === 'largest' ? 'largest' : 'oldest')}
              />
            ) : null}
            {list.first !== undefined ? (
              <Surface>{rowOf(list.first, 'first', onOpen, 'in')}</Surface>
            ) : null}
            {rows.length > 0 ? rowsOf(rows, onOpen) : null}
          </>
        )}
        <ActionButton x={x} onOpen={onOpen} onReview={onReview} />
        {list.more !== undefined ? (
          <Button variant="secondary" onPress={() => onOpen(`all:${list.more!.label}`)}>
            {list.more.label}
          </Button>
        ) : null}
      </>
    );
  }
  // نص بلا قوائم أو تفصيل بلا صفوف: الرقم وحده (وفعله إن كان).
  return <ActionButton x={x} onOpen={onOpen} onReview={onReview} />;
}

function sumRows(rows: readonly Row84[]): number {
  return rows.reduce((t, r) => t + (r.amount ?? 0), 0);
}

export function Answer84View(props: Answer84ViewProps): ReactNode {
  const { answer, hidden, onOpen, onReview } = props;
  if (answer.shape === 'number') return <Head x={answer} hidden={hidden} onOpen={onOpen} />;
  return (
    <div className="sim-a84" data-sim-a84-shape={answer.shape}>
      <Head x={answer} hidden={hidden} onOpen={onOpen} />
      <Detail x={answer} hidden={hidden} onOpen={onOpen} onReview={onReview} />
    </div>
  );
}
