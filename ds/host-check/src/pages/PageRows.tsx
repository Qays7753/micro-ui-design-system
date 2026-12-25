/* PageRows — الصفوف والقوائم. */
import { useState } from 'react';
import {
  ActivityLog,
  AgendaList,
  BalanceRow,
  DataTable,
  KeyValueList,
  LedgerRow,
  LineItemRow,
  LinkedObjects,
  MovementRow,
  ObjectRow,
  OrderRow,
  Statement,
  TransferRow,
  OrderIcon,
} from '@micro/ds';
import { Case } from '../harness';


export function PageRows() {
  const [qty, setQty] = useState(2);

  return (
    <>
      <Case
        id="ObjectRow"
        title="صف كائن"
        trigger="علامة الوصول"
        onTrigger={() => {
          const el = document.querySelector('[data-hc-case="ObjectRow"] [data-hc-root] > *');
          el?.setAttribute('data-ds-landed', 'frequent');
        }}
      >
        <ObjectRow
          label="فستان سهرة"
          caption="سامي الخطيب · طلب 1192"
          value={1250.5}
          leading={<OrderIcon />}
          onPress={() => undefined}
        />
      </Case>
      <Case id="ObjectRowLanded" title="صف كائن — وصل هنا">
        <ObjectRow label="فستان سهرة" caption="طلب 1192" value={1250.5} landed="frequent" />
      </Case>
      <Case id="OrderRow" title="صف طلب التوصيل">
        <OrderRow label="وجبة غداء" caption={["مخبز الأصيل"]} status={{ label: 'مجدول', tone: 'neutral' }} statusInline />
      </Case>
      <Case id="LineItemRow" title="سطر بند">
        <LineItemRow
          label="فستان سهرة"
          quantity={qty}
          onQuantityChange={setQty}
          unit="قطعة"
          caption="1,250.000"
        />
      </Case>
      <Case id="KeyValueList" title="قائمة مفتاح/قيمة">
        <KeyValueList
          items={[
            { label: 'الهاتف', value: '٠٧٩٠٠٠٠٠٠٠' },
            { label: 'العنوان', value: 'عمّان · تلاع العلي' },
          ]}
        />
      </Case>
      <Case id="DataTable" title="جدول بيانات">
        <DataTable
          label="الحركات"
          items={[
            ['البيان', 'المبلغ'],
            ['بيع نقدي', '1,250.000'],
            ['مصروف', '80.000'],
          ]}
        />
      </Case>
      <Case id="ActivityLog" title="سجل النشاط">
        <ActivityLog
          items={[
            { text: 'وصل عرض سعر من عمر الزعبي', time: '10:42 ص', day: 'اليوم' },
            { text: 'أنت أضفت بنداً', time: '09:10 ص', day: 'اليوم' },
          ]}
        />
      </Case>
      <Case id="LinkedObjects" title="كائنات مرتبطة">
        <LinkedObjects
          items={[
            {
              value: 'o1',
              mode: 'order',
              label: 'طلب 1192',
              leading: <OrderIcon />,
            },
          ]}
          types={[{ value: 'order', label: 'طلب' }]}
          linkable={[{ value: 'movement', label: 'حركة' }]}
          onChange={() => undefined}
        />
      </Case>
      <Case id="MovementRow" title="صف حركة">
        <MovementRow label="بيع نقدي" caption="الصندوق" value={1250.5} direction="in" />
      </Case>
      <Case id="TransferRow" title="صف تحويل">
        <TransferRow from="الصندوق" to="المصرف" caption="إيداع" value={500} />
      </Case>
      <Case id="LedgerRow" title="صف دفتر">
        <LedgerRow label="عباءة مطرزة" caption={["12/02/2026"]} amount={{ value: 90, direction: "in" }} />
      </Case>
      <Case id="BalanceRow" title="صف رصيد">
        <BalanceRow label="سامي الخطيب" caption="آخر تعامل 12/02/2026" amount={-40} />
      </Case>
      <Case id="Statement" title="كشف">
        <Statement
          items={[
            {
              title: '12/02/2026',
              rows: [
                { mode: 'item', label: 'فستان سهرة', amount: { value: 1250.5 } },
                { mode: 'total', label: 'الإجمالي', amount: { value: 1250.5 } },
              ],
            },
          ]}
        />
      </Case>
      <Case id="AgendaList" title="قائمة الأجندة">
        <AgendaList
          items={[
            {
              label: 'اليوم · ثلاثاء 10/02',
              rows: [
                { label: 'سامي الخطيب', caption: 'قياس', time: '10:00 ص', tone: 'done' },
                { label: 'مخبز الأصيل', caption: 'توصيل', time: '4:00 م', tone: 'waiting' },
              ],
            },
          ]}
        />
      </Case>
    </>
  );
}
