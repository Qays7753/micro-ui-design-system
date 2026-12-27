/**
 * ProductsScreen.tsx — «منتجاتي» P-22/P-23/P-24 (الكونسبت §9 وux-final
 * P-22–P-24، بالشكل في MANAGE-COMPONENTS-SPECS §4.10):
 *
 * - P-22 القائمة (شاشة فرعية بسهم رجوع من الطلبات): الاسم والوحدة وسعر
 *   البيع وتكلفة الوحدة (مجموع المكونات أو «غير معروفة» — G-03)، وقسم
 *   مطوي «المنتجات المؤرشفة»، والحالة الفارغة بنصها وزرها. لا فلوس ولا
 *   صناديق هنا (منفصلة تماماً عن أدواتي).
 * - P-23 المحرر (Sheet size="full"): الاسم، والوحدة، وسعر البيع للوحدة،
 *   والمكونات بتكلفتها («المكوّن» + «التكلفة» وحذف لكل صف و«إضافة مكوّن»)،
 *   و«تكلفة الوحدة» تتحدث مع الكتابة (قرار المالك الحالي — يقدَّم على
 *   ملاحظة §4.10 «لا تُعرض أثناء التعديل»). البنود الناقصة (اسم بلا
 *   تكلفة أو عكسها) تُنزع عند الحفظ (جدول حقول P-23).
 * - P-24 تأكيد الأرشفة (ConfirmSheet): «سيختفي المنتج من الاقتراحات.
 *   الطلبات السابقة لا تتأثر.» — وإلغاء الأرشفة فوري.
 * - حفظ منتج/تعديله لا يغيّر أي طلب سابق (R-17/INV-7: كل طلب يحفظ نسخة
 *   بنوده) ولا يسجل أي حركة مالية (§9).
 * - زر «احسب التكلفة والسعر» آخر القائمة يفتح الأداة 1 (قرار المالك) —
 *   باباً وحده: لا تُنقل بيانات بين الاثنين.
 */
import { useMemo, useState } from 'react';
import {
  AmountField,
  Button,
  ConfirmSheet,
  Disclosure,
  EmptyState,
  IconButton,
  Money,
  ObjectRow,
  PlusIcon,
  Section,
  Sheet,
  Surface,
  TextField,
  TrashIcon,
} from '@micro/ds';
import { useSim, useSimDispatch } from '../../../state/store';
import { productUnitCost } from '../../../data';
import type { Product, ProductComponent } from '../../../data/products';
import { ContextBarShell } from '../../parts';
import { SaveButton } from '../../../motion/saveButton';
import { filsToMoneyString } from '../../../format';

/** نص السطر الثاني للصف: «التكلفة {المبلغ}» أو «التكلفة غير معروفة» —
 *  قصير فلا يلتف؛ سعر البيع نفسه في جهة القيمة (هو أهم رقم).
 *  القرار 85 §2.5: التكلفة وبنودها بترولي — direction وحدها
 *  (لا صنف محاكاة ولا لون من الشاشة). */
function ProductRowCaption({ p }: { p: Product }) {
  const cost = productUnitCost(p);
  return <>التكلفة {cost === null ? 'غير معروفة' : <Money value={filsToMoneyString(cost)} direction="out" />}</>;
}

/** القرار 85 §2.5: ربح القطعة أو خسارتها في السطر الثاني بعد
 *  التكلفة — «ربحك X في القطعة» أخضر (in)، و«تخسر X في القطعة»
 *  أحمر بلا «−» (loss). يظهر حين تُعرف التكلفة فقط. */
function ProductRowProfit({ p }: { p: Product }) {
  const cost = productUnitCost(p);
  if (cost == null) return null;
  const profit = p.unitPrice - cost;
  if (profit === 0) return null;
  const loss = profit < 0;
  return (
    <>
      {' · '}
      {loss ? 'تخسر ' : 'ربحك '}
      <Money value={filsToMoneyString(Math.abs(profit))} direction={loss ? 'loss' : 'in'} />
      {' في القطعة'}
    </>
  );
}

/** سطر الصف: الاسم، والوحدة بعده إن وُجدت ولم تكرر ما في الاسم
 *  («طقم عرس · طقم» — الوحدة داخل الاسم فلا تُكتب مرتين). */
function rowLabel(p: Product): string {
  if (!p.unit || p.name.includes(p.unit)) return p.name;
  return `${p.name} · ${p.unit}`;
}

/** المعرّف التالي للمنتج الجديد (م5، م6…). */
function nextProductId(products: readonly Product[]): string {
  let max = 0;
  for (const p of products) {
    const n = Number.parseInt(p.id.replace('م', ''), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `م${max + 1}`;
}

export function ProductsScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  // P-23: محرر مفتوح — 'new' لإضافة، أو المنتج المعروض للتعديل.
  const [editing, setEditing] = useState<Product | 'new' | null>(null);
  // القسم المطوي «المنتجات المؤرشفة» — مفتوح حالته عند المضيف (23.18).
  const [archivedOpen, setArchivedOpen] = useState(false);

  const active = useMemo(() => state.products.filter((p) => !p.archived), [state.products]);
  const archived = useMemo(() => state.products.filter((p) => p.archived), [state.products]);

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="products">
      <ContextBarShell
        backTo="الطلبات"
        title="منتجاتي"
        barAction={{ label: 'إضافة منتج', icon: <PlusIcon size={20} />, onPress: () => setEditing('new') }}
      />
      <div className="sim-screen__body">
        {/* القائمة — الحالة الفارغة بنص المرجع وزرها (P-22). */}
        {active.length === 0 ? (
          <div className="sim-products-empty">
            <EmptyState
              label="لا توجد منتجات بعد. أضف منتجاً ليُقترح عليك عند البيع"
              trailing={
                <Button variant="secondary" onPress={() => setEditing('new')}>
                  إضافة منتج
                </Button>
              }
            />
          </div>
        ) : (
          <Surface>
            {active.map((p) => (
              <ObjectRow
                key={p.id}
                leading={p.name}
                label={rowLabel(p)}
                caption={
                  <>
                    <ProductRowCaption p={p} />
                    <ProductRowProfit p={p} />
                  </>
                }
                /* §2.5: سعر المنتج عادي — بلا direction. */
                value={<Money value={filsToMoneyString(p.unitPrice)} />}
                onPress={() => setEditing(p)}
              />
            ))}
          </Surface>
        )}
        {/* المؤرشفة — قسم مطوي في الآخر، صفوفه في سطح واحد كالقائمة. */}
        {archived.length > 0 ? (
          <Disclosure
            label="المنتجات المؤرشفة"
            caption={String(archived.length)}
            selected={archivedOpen}
            onChange={setArchivedOpen}
          >
            <Surface>
              {archived.map((p) => (
                <ObjectRow
                  key={p.id}
                  leading={p.name}
                  label={rowLabel(p)}
                  caption={
                    <>
                      <ProductRowCaption p={p} />
                      <ProductRowProfit p={p} /> · مؤرشفة
                    </>
                  }
                  value={<Money value={filsToMoneyString(p.unitPrice)} />}
                  onPress={() => setEditing(p)}
                />
              ))}
            </Surface>
          </Disclosure>
        ) : null}
        {/* قرار المالك: زر «احسب التكلفة والسعر» آخر القائمة يفتح الأداة 1 —
            باباً وحده، لا تُنقل بيانات بين الاثنين (§9: منفصلة تماماً). */}
        <Button
          variant="text"
          onPress={() => dispatch({ type: 'ui/navigate', screen: 'pricingTool', kind: 'forward' })}
        >
          احسب التكلفة والسعر
        </Button>
      </div>
      {/* P-23 — المحرر فوق القائمة. */}
      {editing !== null ? (
        <ProductEditorSheet
          product={editing === 'new' ? null : editing}
          nextId={nextProductId(state.products)}
          onDismiss={() => setEditing(null)}
        />
      ) : null}
    </div>
  );
}

/** حزمة مكوّن في المحرر: الاسم نص حر والتكلفة نص الحقل (فلس عند الحفظ). */
interface ComponentDraft {
  key: number;
  name: string;
  cost: string;
}

let compSeq = 0;

/** P-23 — محرر المنتج (Sheet size="full" بالشكل §4.10-2). */
export function ProductEditorSheet({
  product,
  nextId,
  onDismiss,
}: {
  product: Product | null;
  nextId: string;
  onDismiss: () => void;
}) {
  const dispatch = useSimDispatch();
  const [name, setName] = useState(product?.name ?? '');
  const [unit, setUnit] = useState(product?.unit ?? '');
  const [price, setPrice] = useState(product ? (product.unitPrice / 1000).toString() : '');
  const [components, setComponents] = useState<ComponentDraft[]>(() =>
    (product?.components ?? []).map((c) => ({ key: (compSeq += 1), name: c.name, cost: (c.cost / 1000).toString() })),
  );
  // P-24: تأكيد الأرشفة فوق المحرر.
  const [confirmingArchive, setConfirmingArchive] = useState(false);

  const priceFils = Math.round((Number.parseFloat(price) || 0) * 1000);
  // تكلفة الوحدة تتحدث مع الكتابة (قرار المالك): مجموع تكاليف الصفوف
  // المكتملة؛ لا صفوف = «غير معروفة».
  const costFils = components.reduce((s, c) => {
    const n = Number.parseFloat(c.cost);
    return s + (Number.isFinite(n) ? Math.max(0, Math.round(n * 1000)) : 0);
  }, 0);
  const hasCost = components.length > 0;
  // صف مكوّن كامل: الاثنان معاً — الناقص يُنزع عند الحفظ (جدول حقول P-23).
  const fullComponents = (): ProductComponent[] =>
    components
      .filter((c) => c.name.trim() !== '' && Number.isFinite(Number.parseFloat(c.cost)))
      .map((c) => ({ name: c.name.trim(), cost: Math.round((Number.parseFloat(c.cost) || 0) * 1000) }));

  const nameMissing = name.trim() === '';
  const priceMissing = !(priceFils > 0);
  const complete = !nameMissing && !priceMissing;
  // أخطاء حيّة كنمط النماذج القائم (C-08: تحت حقلّه لحظة تحقق شرطه):
  // الاسم ينقص حين كُتب السعر، والسعر حين كُتب الاسم — والحفظ معطّل
  // حتى يكتمل النموذج (جدول حقول P-23: الاثنان إجباريان).
  const nameError = nameMissing && price.trim() !== '' ? 'أدخل الاسم' : undefined;
  const priceError = priceMissing && name.trim() !== '' ? 'أدخل سعر البيع للوحدة' : undefined;

  if (confirmingArchive && product) {
    return (
      <ConfirmSheet
        label="أرشفة المنتج؟"
        caption="سيختفي المنتج من الاقتراحات. الطلبات السابقة لا تتأثر."
        value="أرشفة"
        destructive={false}
        onPress={() => {
          dispatch({ type: 'products/archive', id: product.id, archived: true });
          onDismiss();
        }}
        onDismiss={() => setConfirmingArchive(false)}
      />
    );
  }

  return (
    <Sheet label={product ? 'تعديل منتج' : 'إضافة منتج'} size="full" onDismiss={onDismiss}>
      <div className="sim-sheet__body">
        <TextField
          label="الاسم"
          value={name}
          onChange={setName}
          state={nameError ? 'error' : undefined}
          caption={nameError}
        />
        {/* الوحدة اختيارية (قطعة، كغ، صحن…) — تُوسم «اختياري» (قاعدة 67). */}
        <TextField label="الوحدة" value={unit} onChange={setUnit} optional placeholder="قطعة، كغ، صحن…" />
        <AmountField
          label="سعر البيع للوحدة"
          value={price}
          onChange={setPrice}
          state={priceError ? 'error' : 'idle'}
          caption={priceError}
        />
        {/* المكونات بتكلفتها — دون توصيل (الكونسبت §2/§9). */}
        {components.length > 0 ? (
          <Section label="المكونات">
            {components.map((c, i) => (
              <div className="sim-product-component" key={c.key}>
                <TextField
                  label="المكوّن"
                  value={c.name}
                  onChange={(v) => setComponents((cs) => cs.map((x) => (x.key === c.key ? { ...x, name: v } : x)))}
                />
                <AmountField
                  label="التكلفة"
                  value={c.cost}
                  allowZero
                  onChange={(v) => setComponents((cs) => cs.map((x) => (x.key === c.key ? { ...x, cost: v } : x)))}
                />
                <IconButton
                  label={`حذف، ${c.name || `المكوّن ${i + 1}`}`}
                  variant="secondary"
                  onPress={() => setComponents((cs) => cs.filter((x) => x.key !== c.key))}
                >
                  <TrashIcon size={20} />
                </IconButton>
              </div>
            ))}
          </Section>
        ) : null}
        <Button
          variant="text"
          onPress={() => setComponents((cs) => [...cs, { key: (compSeq += 1), name: '', cost: '' }])}
        >
          إضافة مكوّن
        </Button>
        {/* تكلفة الوحدة (N-14): تتحدث مع الكتابة — مجموع المكونات أو
            «غير معروفة» بلا مكونات (G-03). */}
        <p className="sim-form-help" role="status">
          {/* §2.6: داخل جملة — بلون النص، بلا direction
              (الفعل «تكلفة الوحدة:» يقول المعنى). */}
          تكلفة الوحدة: {hasCost ? <Money value={filsToMoneyString(costFils)} /> : 'غير معروفة'}
        </p>
        {/* الشريط: «حفظ» أساسي و«أرشفة»/«إلغاء الأرشفة» نصي بجانبه (§4.10-2). */}
        <SaveButton
          label="حفظ"
          bar
          disabled={!complete}
          save={() => {
            dispatch({
              type: 'products/save',
              product: {
                id: product?.id ?? nextId,
                name: name.trim(),
                unit: unit.trim(),
                unitPrice: priceFils,
                components: fullComponents(),
                archived: product?.archived ?? false,
              },
            });
          }}
          secondary={
            product
              ? product.archived
                ? {
                    label: 'إلغاء الأرشفة',
                    onPress: () => {
                      dispatch({ type: 'products/archive', id: product.id, archived: false });
                      onDismiss();
                    },
                  }
                : { label: 'أرشفة', onPress: () => setConfirmingArchive(true) }
              : undefined
          }
          closeSheetOnShown
        />
      </div>
    </Sheet>
  );
}
