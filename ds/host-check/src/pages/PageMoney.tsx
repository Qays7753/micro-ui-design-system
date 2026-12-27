/* PageMoney — المال والأرقام. */
import { useState } from 'react';
import {
  AmountKeypad,
  type MovementTypeValue,
  type PriceTier,
  AmountVisibilityProvider,
  AmountVisibilityToggle,
  Metric,
  MetricSmall,
  Money,
  MovementTypeControl,
  PriceTierBuilder,
  PriceTierTable,
  QuantityStepper,
} from '@micro/ds';
import { Case } from '../harness';

const TIERS: PriceTier[] = [
  { value: 't1', from: 1, to: 10, price: '2.500' },
  { value: 't2', from: 11, to: 50, price: '2.000' },
];

export function PageMoney() {
  const [pad, setPad] = useState('18.500');
  const [type, setType] = useState<MovementTypeValue>('in');
  const [qty, setQty] = useState(2);
  const [tiers, setTiers] = useState<PriceTier[]>(TIERS);
  const [moneyShown, setMoneyShown] = useState(false);

  return (
    <AmountVisibilityProvider hidden={!moneyShown}>
      <Case
        id="Money"
        title="مبلغ"
        trigger="أظهر/أخفِ"
        onTrigger={() => setMoneyShown((v) => !v)}
      >
        <Money value={1250.5} direction="in" />
      </Case>
      <Case id="AmountVisibilityToggle" title="زر إظهار المبالغ">
        <AmountVisibilityToggle onChange={(visible) => setMoneyShown(visible)} />
      </Case>
      <Case id="AmountKeypad" title="لوحة الأرقام">
        <AmountKeypad value={pad} onChange={setPad} />
      </Case>
      <Case id="MovementTypeControl" title="نوع الحركة">
        <MovementTypeControl value={type} onChange={setType} />
      </Case>
      <Case id="QuantityStepper" title="عداد الكمية" trigger="زد" onTrigger={() => setQty((v) => v + 1)}>
        <QuantityStepper label="الكمية" value={qty} onChange={setQty} unit="قطعة" />
      </Case>
      <Case id="Metric" title="مقياس كبير">
        <Metric label="صافي اليوم" value="870.000" />
      </Case>
      <Case id="MetricSmall" title="مقياس صغير">
        <MetricSmall label="عدد العمليات" value="12" />
      </Case>
      <Case id="PriceTierBuilder" title="بانِ شرائح السعر">
        <PriceTierBuilder label="شرائح السعر" unit="قطعة" items={tiers} onChange={setTiers} />
      </Case>
      <Case id="PriceTierTable" title="جدول شرائح السعر">
        <PriceTierTable unit="قطعة" items={TIERS} />
      </Case>
    </AmountVisibilityProvider>
  );
}
