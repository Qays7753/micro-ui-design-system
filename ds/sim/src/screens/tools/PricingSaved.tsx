/**
 * tools/PricingSaved.tsx — «حساباتي المحفوظة» (MICRO-TOOLS-1.0 §5.7):
 * شاشة فرعية، الأحدث تعديلاً أولاً. الصف: الاسم ثم «السعر … · التكلفة …»
 * والتاريخ في النهاية. الناقص شارة «ناقص» والمكتمل بلا شارة. لا حالة
 * فارغة: حذف آخر حساب يعيد إلى الأداة والمدخل يختفي. الفتح يعيد
 * المدخلات كاملة (معيار 33) — ومنها المكونات وطريقة التكلفة.
 * قرارات المالك (البند 7): المبالغ هنا تخفى بخلفية الصفحة — الفئة
 * القائمة قد تُفتح أمام الناس، فالمبالغ بعقد Money لا نصاً خاماً.
 */
import { useEffect } from 'react';
import { Button, KeyValueList, Money, ObjectRow, Section, StatusBadge, Surface } from '@micro/ds';
import { useSim, useSimDispatch } from '../../state/store';
import { ContextBarShell } from '../parts';
import { accountDisplayName, calculatePricing, unitCostOf } from '../../tools/pricing';

export function PricingSavedScreen() {
  const state = useSim();
  const dispatch = useSimDispatch();
  const saved = [...state.pricing.saved].sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1));

  // توست «حُذف الحساب.» (5.7): القائمة وجهة الحذف الأولى — والعلم ينزل
  // بعد مهلة التوست.
  useEffect(() => {
    if (!state.pricing.deletedNotice) return;
    const t = window.setTimeout(() => dispatch({ type: 'pricing/deleteNoticeSeen' }), 3000);
    return () => window.clearTimeout(t);
  }, [state.pricing.deletedNotice, dispatch]);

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
              // الاسم (5.7 ومعيار 32): العنوان، ثم اسم المنتج، ثم التاريخ
              // والوقت — دالة نقية واحدة تُشاركها شاشة الأداة.
              const name = accountDisplayName(a.input, a.savedAt);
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
                    ? <>البيع <Money value={(r.total ?? 0) / 1000} /> · التكلفة <Money value={(r.totalCosts ?? 0) / 1000} /></>
                    : <>السعر {p0.price != null ? <Money value={p0.price / 1000} /> : '—'} · التكلفة {u.unitCost != null ? <Money value={u.unitCost / 1000} /> : '—'}</>}
                  value={complete ? undefined : <StatusBadge tone="waiting" label="غير مكتمل" />}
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
      {state.pricing.deletedNotice ? (
        <div className="sim-pricing__toast" role="status">حُذف الحساب.</div>
      ) : null}
    </div>
  );
}
