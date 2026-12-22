/**
 * tools/PricingSheets.tsx — أوراق أداة «التكلفة والسعر» (MICRO-TOOLS-1.0
 * §5.3 طرق التكلفة والمكونات، §5.4 ورقة المنتج وصفوفه، §5.5 صفوف «عند
 * الحاجة» وأوراقها، §5.6 مساعدة السعر). القرارات التي تتقدم على
 * المواصفة: «إيرادات أخرى» و«مصاريف أخرى» أكثر من سطر (المبلغ لازم
 * والوصف اختياري)، ووقت العمل «دقائق العمل للكمية كلها» مرة واحدة
 * للحساب كله والصف يبقى في «عند الحاجة».
 */
import { useState } from 'react';
import {
  ActionBar,
  AmountField,
  Button,
  ChoiceGrid,
  Money,
  ObjectRow,
  Radio,
  Sheet,
  StatusBadge,
  Surface,
  TextField,
} from '@micro/ds';
import { moneyText } from '../parts';
import {
  suggestSellingPrice,
  unitCostOf,
  type CostMethod,
  type MoneyLine,
  type PricingComponent,
  type PricingExtras,
  type PricingInput,
  type PricingProduct,
  type WorkTime,
} from '../../tools/pricing';

const m = (fils: number) => moneyText(fils);
const filsOf = (raw: string): number | null => (raw === '' ? null : Math.round(Number(raw) * 1000));
const dinarsOf = (fils: number | null): string => (fils != null ? String(fils / 1000) : '');

/* ── 5.3: طريقة التكلفة ─────────────────────────────────────────── */

export function CostMethodSheet({ open, method, onApply, onClose }: {
  open: boolean; method: CostMethod; onApply: (m: CostMethod) => void; onClose: () => void;
}) {
  if (!open) return null;
  return (
    <Sheet label="طريقة التكلفة" onDismiss={onClose}>
      <div className="sim-sheet__body">
        <Radio
          label="طريقة التكلفة"
          items={[
            { value: 'direct', label: 'أدخل التكلفة', caption: 'تعرف تكلفة الوحدة الواحدة' },
            { value: 'components', label: 'احسبها من المكونات', caption: 'خشب، وتغليف، وكل ما يدخل فيها' },
            { value: 'total', label: 'التكلفة للكمية كاملة', caption: 'دفعت مبلغاً واحداً لكل العدد' },
          ]}
          value={method ?? undefined}
          onChange={(v) => onApply(v as CostMethod)}
        />
      </div>
    </Sheet>
  );
}

/** قائمة مكونات الوحدة في الشاشة (5.3) — والمجموع أو «مجموع جزئي». */
export function ComponentList({ product, onEdit, onAdd }: {
  product: PricingProduct;
  onEdit: (id: string) => void;
  onAdd: () => void;
}) {
  const info = unitCostOf(product);
  const partial = info.unitCost == null && info.missingNames.length > 0;
  return (
    <div className="sim-pricing__components" data-sim-pricing-components="">
      <p className="sim-pricing__field-label">مكونات الوحدة</p>
      <Surface>
        {product.components.length === 0 ? (
          <p className="sim-pricing__components-empty">لا مكوّنات بعد — أضف أول مكوّن.</p>
        ) : product.components.map((c) => {
          const complete = c.qty != null && c.unitCost != null;
          return (
            <ObjectRow
              key={c.id}
              leading={false}
              label={c.name || 'مكوّن'}
              caption={complete
                ? `${c.qty} ${c.unit ? `${c.unit} ` : ''}× ${m(c.unitCost!)} د`
                : c.qty == null ? 'أدخل الكمية' : 'أدخل التكلفة'}
              value={complete ? `${m(Math.round((c.qty ?? 0) * (c.unitCost ?? 0)))} د` : <StatusBadge tone="waiting" label="ناقص" />}
              onPress={() => onEdit(c.id)}
            />
          );
        })}
      </Surface>
      <div className="sim-pricing__components-foot">
        <Button variant="text" mode="canvas" onPress={onAdd}>أضف مكوّناً</Button>
        <span className="sim-pricing__components-sum">
          {info.unitCost != null ? `تكلفة الوحدة ${m(info.unitCost)} د`
            : partial ? `مجموع جزئي ${m(info.partial)} د` : ''}
        </span>
      </div>
    </div>
  );
}

/** ورقة المكوّن (5.3): إضافة وتعديل — وأربعة مكونات بفتح واحد. */
export function ComponentSheet({ open, initial, onApply, onClose }: {
  open: boolean;
  initial: PricingComponent | null;
  /** null = احذف المكوّن (عند التعديل وحده). */
  onApply: (c: PricingComponent | null) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [qty, setQty] = useState(initial?.qty != null ? String(initial.qty) : '');
  const [unit, setUnit] = useState(initial?.unit ?? '');
  const [cost, setCost] = useState(dinarsOf(initial?.unitCost ?? null));
  if (!open) return null;
  const sum = qty !== '' && cost !== '' ? Math.round(Number(qty) * Number(cost) * 1000) : null;
  const save = () => {
    onApply({
      id: initial?.id ?? `c-${new Date().getTime()}`,
      name,
      qty: qty === '' ? null : Number(qty),
      unit,
      unitCost: filsOf(cost),
    });
  };
  return (
    <Sheet label={initial ? 'عدّل المكوّن' : 'أضف مكوّناً'} variant="form" onDismiss={onClose}>
      <div className="sim-sheet__body">
        <TextField label="الاسم" value={name} onChange={setName} />
        <TextField label="الكمية للوحدة الواحدة" dir="ltr" inputMode="decimal" value={qty} onChange={setQty} />
        <TextField label="وحدة القياس" optional dir="rtl" placeholder="قطعة، كغ، متر" value={unit} onChange={setUnit} />
        <AmountField label="تكلفة الواحدة" allowZero value={cost} onChange={setCost} />
        {initial ? (
          <Button variant="text" className="sim-pricing__danger" onPress={() => onApply(null)}>احذف المكوّن</Button>
        ) : (
          /* فتح واحد للورقة يضيف أربعة مكونات: يضيف الحالي ويفرّغ وهي مفتوحة. */
          <Button variant="text" onPress={() => { save(); setName(''); setQty(''); setUnit(''); setCost(''); }}>أضف مكوّناً آخر</Button>
        )}
      </div>
      <ActionBar
        label={initial ? 'احفظ المكوّن' : 'أضف المكوّن'}
        onPress={save}
        leadingContent={sum != null ? (
          <div className="sim-pricing__live">
            <p className="sim-pricing__live-caption">المجموع</p>
            <Money value={sum / 1000} size="lg" />
          </div>
        ) : undefined}
      />
    </Sheet>
  );
}

/* ── 5.4: أكثر من منتج ──────────────────────────────────────────── */

export function ProductList({ products, onOpen, onAdd }: {
  products: PricingProduct[];
  onOpen: (id: string) => void;
  onAdd: () => void;
}) {
  return (
    <div className="sim-pricing__products" data-sim-pricing-products="">
      <p className="sim-pricing__field-label">المنتجات والخدمات</p>
      <Surface>
        {products.map((p, i) => {
          const u = unitCostOf(p);
          const complete = p.price != null && u.unitCost != null;
          return (
            <ObjectRow
              key={p.id}
              leading={false}
              label={p.name || (p.kind === 'service' ? `الخدمة ${i + 1}` : `المنتج ${i + 1}`)}
              caption={complete ? `${p.qty} × ${m(p.price!)} د · التكلفة ${m(u.unitCost!)} د` : 'أدخل السعر'}
              value={complete ? <Money value={(p.qty * p.price!) / 1000} /> : <StatusBadge tone="waiting" label="ناقص" />}
              onPress={() => onOpen(p.id)}
            />
          );
        })}
      </Surface>
      <Button variant="text" mode="canvas" onPress={onAdd}>أضف منتجاً أو خدمة</Button>
    </div>
  );
}

/** ورقة المنتج (5.4): الحقول نفسها ثم حفظ. */
export function ProductEditor({ mode, editId, draft, onApply, onClose }: {
  mode: null | 'new' | 'copy';
  editId: string | null;
  draft: PricingInput;
  onApply: (products: PricingProduct[]) => void;
  onClose: () => void;
}) {
  const base = editId && editId !== 'new' && editId !== 'more' && !editId.startsWith('c:')
    ? draft.products.find((p) => p.id === editId)
    : null;
  const source = mode === 'copy' ? draft.products[0] : base;
  const [p, setP] = useState<PricingProduct>(
    source ?? { id: 'p-new', name: '', kind: 'product', qty: 1,
      costMethod: 'direct', directCost: null, totalCost: null, components: [], price: null },
  );
  // المعرف عند الإضافة يولد عند الضغط (بلا دالة غير نقية في الرسم).
  const persistId = () => (p.id === 'p-new' ? `p-${Date.now()}` : p.id);
  if ((mode == null && editId == null) || (editId && (editId === 'more' || editId.startsWith('c:')))) {
    // ورقة المكوّن تُفتح فوق ورقة المنتج (F12) — تُدار من PricingScreen.
    if (editId && editId.startsWith('c:')) return null;
    if (editId === 'more') return null;
    if (mode == null && editId == null) return null;
  }
  const open = mode != null || (editId != null && !editId.startsWith('c:') && editId !== 'more' && editId !== 'new');
  if (!open) return null;
  const u = unitCostOf(p);
  return (
    <Sheet label={base || mode === 'copy' ? 'عدّل المنتج' : p.kind === 'service' ? 'أضف خدمة' : 'أضف منتجاً'} variant="form" onDismiss={onClose}>
      <div className="sim-sheet__body">
        <AmountField
          label={p.costMethod === 'direct' ? 'تكلفة الوحدة' : p.costMethod === 'total' ? 'تكلفة الكمية كاملة' : 'تكلفة الوحدة'}
          value={dinarsOf(p.costMethod === 'direct' ? p.directCost : p.totalCost)}
          onChange={(v) => setP({ ...p, directCost: p.costMethod === 'direct' ? filsOf(v) : p.directCost, totalCost: p.costMethod === 'total' ? filsOf(v) : p.totalCost })}
          caption={p.costMethod === 'total' && p.totalCost != null && u.unitCost != null ? `للوحدة ${m(u.unitCost)} د.` : undefined}
        />
        <AmountField label="سعر بيع الوحدة" value={dinarsOf(p.price)} onChange={(v) => setP({ ...p, price: filsOf(v) })} />
        <QuantityRow value={p.qty} onChange={(q) => setP({ ...p, qty: q })} />
        <TextField label="الاسم" optional dir="auto" value={p.name} onChange={(v) => setP({ ...p, name: v })} />
        <ChoiceGrid
          label="النوع"
          items={[{ value: 'product', label: 'منتج' }, { value: 'service', label: 'خدمة' }]}
          value={p.kind}
          onChange={(v) => setP({ ...p, kind: v as 'product' | 'service' })}
        />
      </div>
      <ActionBar
        label={base ? 'احفظ المنتج' : 'أضف المنتج'}
        onPress={() => onApply(base ? draft.products.map((x) => (x.id === base.id ? p : x)) : [...draft.products, { ...p, id: persistId() }])}
        leadingContent={p.price != null && u.unitCost != null ? (
          <div className="sim-pricing__live">
            <p className="sim-pricing__live-caption">البيع</p>
            <Money value={(p.qty * p.price) / 1000} size="lg" />
          </div>
        ) : undefined}
      />
    </Sheet>
  );
}

function QuantityRow({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="sim-pricing__qty">
      <button type="button" aria-label="أنقص" onClick={() => onChange(Math.max(1, value - 1))}>−</button>
      <span>{value}</span>
      <button type="button" aria-label="زد" onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

/* ── 5.5: صفوف «عند الحاجة» وأوراقها ───────────────────────────── */

type DemandKind = 'work' | 'costs' | 'revenues' | 'experiment' | 'title';

export function DemandSheet({ kind, draft, onWork, onExtras, onApply, onClose }: {
  kind: DemandKind | null;
  draft: PricingInput;
  onWork: (patch: Partial<WorkTime>) => void;
  onExtras: (patch: Partial<PricingExtras>) => void;
  onApply: () => void;
  onClose: () => void;
}) {
  if (kind == null) return null;
  const titles: Record<DemandKind, string> = {
    work: 'وقت العمل',
    costs: 'تكاليف على الحساب كله',
    revenues: 'إيرادات أخرى',
    experiment: 'تجربة السعر',
    title: 'عنوان الحساب',
  };
  return (
    <Sheet label={titles[kind]} variant="form" onDismiss={onClose}>
      <div className="sim-sheet__body">
        {kind === 'work' ? (
          <>
            {/* قرار المالك (البند 11): «دقائق العمل للكمية كلها» — مرة
                واحدة للحساب كله، والصف يبقى في «عند الحاجة». */}
            <TextField label="دقائق العمل للكمية كلها" dir="ltr" inputMode="numeric" value={draft.workTime.minutes != null ? String(draft.workTime.minutes) : ''} onChange={(v) => onWork({ minutes: v === '' ? null : Number(v) })} />
            <AmountField label="أجر الساعة" allowZero value={dinarsOf(draft.workTime.hourlyRate)} onChange={(v) => onWork({ hourlyRate: filsOf(v) })} />
            <ChoiceGrid
              label="الرقم"
              items={[{ value: 'confirmed', label: 'مؤكد' }, { value: 'estimate', label: 'تقديري' }]}
              value={draft.workTime.certainty}
              onChange={(v) => onWork({ certainty: v as 'confirmed' | 'estimate' })}
            />
          </>
        ) : null}
        {kind === 'costs' ? (
          <>
            <AmountField label="توصيل" allowZero value={dinarsOf(draft.extras.delivery)} onChange={(v) => onExtras({ delivery: filsOf(v) })} />
            <AmountField label="تغليف" allowZero value={dinarsOf(draft.extras.packaging)} onChange={(v) => onExtras({ packaging: filsOf(v) })} />
            <AmountField label="هدر متوقع" allowZero value={dinarsOf(draft.extras.waste)} onChange={(v) => onExtras({ waste: filsOf(v) })} />
            <LinesEditor
              label="مصاريف أخرى"
              lines={draft.extras.otherExpenses}
              onChange={(lines) => onExtras({ otherExpenses: lines })}
            />
          </>
        ) : null}
        {kind === 'revenues' ? (
          <LinesEditor
            label="إيرادات أخرى"
            lines={draft.extras.otherRevenues}
            onChange={(lines) => onExtras({ otherRevenues: lines })}
          />
        ) : null}
        {kind === 'experiment' ? <ExperimentEditor extras={draft.extras} onExtras={onExtras} /> : null}
        {kind === 'title' ? (
          <TextField label="العنوان" value={draft.extras.title ?? ''} onChange={(v) => onExtras({ title: v === '' ? null : v })} />
        ) : null}
      </div>
      <ActionBar label="طبّق على الحساب" onPress={onApply} />
    </Sheet>
  );
}

/** أسطر متعددة (تصحيح المنسّق): المبلغ لازم والوصف اختياري. */
function LinesEditor({ label, lines, onChange }: {
  label: string;
  lines: MoneyLine[];
  onChange: (lines: MoneyLine[]) => void;
}) {
  return (
    <div className="sim-pricing__lines" data-sim-pricing-lines={label}>
      <p className="sim-pricing__field-label">{label}</p>
      {lines.map((l, i) => (
        <div key={i} className="sim-pricing__line">
          <AmountField label="المبلغ" allowZero value={dinarsOf(l.amount)} onChange={(v) => onChange(lines.map((x, j) => (j === i ? { ...x, amount: filsOf(v) } : x)))} />
          <TextField label="الوصف" optional value={l.description} onChange={(v) => onChange(lines.map((x, j) => (j === i ? { ...x, description: v } : x)))} />
        </div>
      ))}
      <Button variant="text" mode="canvas" onPress={() => onChange([...lines, { amount: null, description: '' }])}>أضف سطراً</Button>
    </div>
  );
}

function ExperimentEditor({ extras, onExtras }: {
  extras: PricingExtras;
  onExtras: (patch: Partial<PricingExtras>) => void;
}) {
  const exp = extras.experiment;
  const patch = (next: Partial<PricingExtras['experiment']>) =>
    onExtras({ experiment: { ...exp, ...next } });
  return (
    <>
      <p className="sim-pricing__field-label">الخصم</p>
      <ChoiceGrid
        label="الخصم"
        items={[{ value: 'amount', label: 'مبلغ' }, { value: 'percent', label: 'نسبة' }]}
        value={exp.discountKind}
        onChange={(v) => patch({ discountKind: v as 'amount' | 'percent', discountValue: null })}
      />
      {exp.discountKind === 'amount' ? (
        <AmountField label="مبلغ الخصم" allowZero value={dinarsOf(exp.discountValue)} onChange={(v) => patch({ discountValue: filsOf(v) })} />
      ) : null}
      {exp.discountKind === 'percent' ? (
        <TextField label="نسبة الخصم (%)" dir="ltr" inputMode="decimal" value={exp.discountValue != null ? String(exp.discountValue) : ''} onChange={(v) => patch({ discountValue: v === '' ? null : Number(v) })} />
      ) : null}
      <p className="sim-pricing__field-label">العمولة</p>
      <ChoiceGrid
        label="العمولة"
        items={[{ value: 'amount', label: 'مبلغ' }, { value: 'percent', label: 'نسبة' }]}
        value={exp.commissionKind}
        onChange={(v) => patch({ commissionKind: v as 'amount' | 'percent', commissionValue: null, commissionBasis: null })}
      />
      {exp.commissionKind === 'amount' ? (
        <AmountField label="مبلغ العمولة" allowZero value={dinarsOf(exp.commissionValue)} onChange={(v) => patch({ commissionValue: filsOf(v) })} />
      ) : null}
      {exp.commissionKind === 'percent' ? (
        <>
          <TextField label="نسبة العمولة (%)" dir="ltr" inputMode="decimal" value={exp.commissionValue != null ? String(exp.commissionValue) : ''} onChange={(v) => patch({ commissionValue: v === '' ? null : Number(v) })} />
          <Radio
            label="أساس النسبة"
            items={[
              { value: 'afterDiscount', label: 'المنتجات بعد الخصم' },
              { value: 'total', label: 'إجمالي الحساب' },
            ]}
            value={exp.commissionBasis ?? undefined}
            onChange={(v) => patch({ commissionBasis: v as 'afterDiscount' | 'total' })}
          />
        </>
      ) : null}
    </>
  );
}

/* ── 5.6: مساعدة السعر ──────────────────────────────────────────── */

export function PriceHelpSheet({ open, unitCost, onClose, onUse }: {
  open: boolean;
  unitCost: number | null;
  onClose: () => void;
  onUse: (price: number) => void;
}) {
  const [method, setMethod] = useState<null | 'amount' | 'margin' | 'markup'>(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  // بلا تكلفة مكتملة: لا تُفتح (5.6) — تُدار عند الفتح في الشاشة.
  if (!open || unitCost == null) return null;
  const suggested = method != null
    ? suggestSellingPrice(unitCost, method, value === '' ? null : Number(value))
    : null;
  const tryUse = () => {
    if (method == null) { setError('اختر طريقة الربح.'); return; }
    if (value === '') {
      setError(method === 'amount' ? 'أدخل المبلغ لترى السعر.' : method === 'margin' ? 'أدخل الهامش لترى السعر.' : 'أدخل الزيادة لترى السعر.');
      return;
    }
    const n = Number(value);
    if (method === 'margin' && n >= 100) { setError('اكتب هامشاً أقل من 100.'); return; }
    if (suggested == null) { setError('أدخل قيمة صحيحة.'); return; }
    onUse(suggested);
  };
  return (
    <Sheet label="تحديد السعر" variant="form" onDismiss={onClose}>
      <div className="sim-sheet__body">
        <p className="sim-pricing__old">التكلفة {m(unitCost)} د</p>
        <Radio
          label="طريقة الربح"
          items={[
            { value: 'amount', label: 'مبلغ فوق التكلفة', caption: 'ربح ثابت لكل وحدة' },
            { value: 'margin', label: 'هامش من سعر البيع', caption: '25 من كل 100 تبيع بها' },
            { value: 'markup', label: 'زيادة على التكلفة', caption: '25 فوق كل 100 تدفعها' },
          ]}
          value={method ?? undefined}
          onChange={(v) => { setMethod(v as 'amount' | 'margin' | 'markup'); setError(null); }}
        />
        {method === 'amount' ? <AmountField label="المبلغ" allowZero value={value} onChange={setValue} caption={error ?? undefined} state={error ? 'error' : undefined} /> : null}
        {method === 'margin' ? <TextField label="الهامش (%)" dir="ltr" inputMode="decimal" value={value} onChange={setValue} caption={error ?? undefined} state={error ? 'error' : undefined} /> : null}
        {method === 'markup' ? <TextField label="الزيادة (%)" dir="ltr" inputMode="decimal" value={value} onChange={setValue} caption={error ?? undefined} state={error ? 'error' : undefined} /> : null}
      </div>
      <ActionBar
        label="استخدم هذا السعر"
        disabled={suggested == null}
        onPress={tryUse}
        leadingContent={suggested != null ? (
          <div className="sim-pricing__live">
            <p className="sim-pricing__live-caption">السعر المقترح</p>
            <Money value={suggested / 1000} size="lg" />
          </div>
        ) : (
          <div className="sim-pricing__live">
            <p className="sim-pricing__live-caption">{error ?? 'اختر طريقة الربح.'}</p>
          </div>
        )}
      />
    </Sheet>
  );
}
