/**
 * tools/PricingSaved.tsx — «حساباتي المحفوظة» (MICRO-TOOLS-1.0 §5.7):
 * شاشة فرعية، الأحدث تعديلاً أولاً. الصف: الاسم ثم «السعر … · التكلفة …»
 * والتاريخ في النهاية. الناقص شارة «ناقص» والمكتمل بلا شارة. لا حالة
 * فارغة: حذف آخر حساب يعيد إلى الأداة والمدخل يختفي. الفتح يعيد
 * المدخلات كاملة (معيار 33) — ومنها المكونات وطريقة التكلفة.
 */
import { Button, KeyValueList, ObjectRow, Section, StatusBadge, Surface } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell, moneyText } from '../parts';
import { calculatePricing, unitCostOf } from '../../tools/pricing';

const m = (fils: number) => moneyText(fils);

export function PricingSavedScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const saved = [...state.pricing.saved].sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1));

  const open = (id: string) => {
    dispatch({ type: 'pricing/openSaved', id });
    dispatch({ type: 'ui/navigate', screen: 'pricingTool', kind: 'forward' });
  };

  return (
    <div className="sim-screen sim-screen--sub" data-sim-screen-body="pricingSaved">
      <ContextBarShell backTo="التكلفة والسعر" title="حساباتي المحفوظة" />
      <div className="sim-screen__body">
        <Section label="المحفوظة">
          <Surface>
            {saved.length === 0 ? (
              <p className="sim-pricing__components-empty">لا حسابات محفوظة بعد.</p>
            ) : saved.map((a) => {
              const r = calculatePricing(a.input);
              const p0 = a.input.products[0]!;
              const name = a.input.extras.title?.trim()
                || p0.name.trim()
                || (p0.kind === 'service' ? 'خدمة' : 'منتج');
              const complete = r.profit != null;
              const date = new Date(a.savedAt);
              const dateText = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
              const multi = a.input.products.length > 1;
              const u = unitCostOf(p0);
              return (
                <ObjectRow
                  key={a.id}
                  leading={false}
                  label={name}
                  caption={multi
                    ? `البيع ${m(r.total ?? 0)} د · التكلفة ${m(r.totalCosts ?? 0)} د`
                    : `السعر ${p0.price != null ? `${m(p0.price)} د` : '—'} · التكلفة ${u.unitCost != null ? `${m(u.unitCost)} د` : '—'}`}
                  value={complete ? undefined : <StatusBadge tone="waiting" label="ناقص" />}
                  onPress={() => open(a.id)}
                  trailing={dateText}
                />
              );
            })}
          </Surface>
        </Section>
        <KeyValueList items={[{ label: 'المحفوظة على هذا الجهاز وحده', value: `${saved.length} حساباً` }]} />
        <Button variant="text" mode="canvas" onPress={() => dispatch({ type: 'ui/back' })}>رجوع إلى الأداة</Button>
      </div>
    </div>
  );
}
