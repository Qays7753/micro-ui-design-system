import { useState } from 'react';
import {
  AmountVisibilityProvider,
  BalanceRow,
  ChartBalance,
  HeroSurface,
  Money,
  MoneyQuad,
  MovementRow,
  NeedsYou,
  QuickActions,
  Section,
  Sheet,
  Surface,
  TransferRow,
  Button,
  FundCashIcon,
  FundBankIcon,
  HandArrowDownIcon,
  HandArrowUpIcon,
  type MovementRowProps,
} from '@micro/ds';

/** شاشة المالية — مركّبة من مكوّنات المكتبة وحدها (المرحلة ج).
 * الترتيب من المحاكي أ: رصيدك، الأزرار السريعة، فلوسك، هذا الأسبوع،
 * يتطلب إجراءً، مين عليه لك، لمين عليك، الحركات (4.35). الأرقام بذرة
 * المحاكي نفسها: نقد 892.750 وحساب 1,379.000 ولك 257.500 وعليك
 * 1,472.000 — يبقى لك 1,057.250. */
export const SCREEN_NAME = 'المالية';

const QUICK = [
  { value: 'sale', label: 'بيع' },
  { value: 'collect', label: 'تحصيل' },
  { value: 'transfer', label: 'تحويل' },
  { value: 'expense', label: 'مصروف' },
  { value: 'return', label: 'مرتجع' },
  { value: 'pay', label: 'سداد' },
  { value: 'withdraw', label: 'سحب' },
  { value: 'deposit', label: 'إيداع' },
];

const MOVEMENTS: ReadonlyArray<MovementRowProps & { id: string }> = [
  { id: 'ح1', label: 'توزيعة عرس — عصاريات وشموع', caption: 'وارد · نقد', value: '450.000', direction: 'in', time: '14/11' },
  { id: 'ح15', label: 'صبارية — عبوة كونكريت', caption: 'وارد · نقد', value: '85.000', direction: 'in', time: '26/11' },
  { id: 'ح27', label: 'إيجار المحل', caption: 'صادر · حساب', value: '90.000', direction: 'out', time: '24/12' },
];

export default function FinanceScreen() {
  const [openMovement, setOpenMovement] = useState<(typeof MOVEMENTS)[number] | null>(null);
  return (
    <AmountVisibilityProvider>
      <HeroSurface label="رصيدك" value="1,057.250" />
      <QuickActions layout="drawer" label="الأزرار السريعة" items={QUICK} onPress={() => {}} />
      <MoneyQuad
        items={[
          { label: 'نقد', icon: <FundCashIcon size={20} />, value: '892.750', tone: 'plain' },
          { label: 'حساب', icon: <FundBankIcon size={20} />, value: '1,379.000', tone: 'plain' },
          { label: 'لك', icon: <HandArrowDownIcon size={20} />, value: '257.500', tone: 'in' },
          { label: 'عليك', icon: <HandArrowUpIcon size={20} />, value: '1,472.000', tone: 'out' },
        ]}
        center={{ label: 'يبقى لك', value: '1,057.250', onPress: () => {} }}
      />
      <ChartBalance
        title="هذا الأسبوع"
        caption="22 إلى 28/11"
        income={{ name: 'وارد', value: 1200, text: '1,200.000', unit: 'د' }}
        expense={{ name: 'صادر', value: 450, text: '450.000', unit: 'د' }}
        center={{ label: 'زاد معك', text: '750.000', unit: 'د', color: 'var(--mds-role-money-in)' }}
        emptyText="لا شيء مسجّل في هذا الأسبوع"
        hiddenCenterLabel="زاد أو نقص"
      />
      <NeedsYou
        items={[
          {
            id: '1',
            sentence: <>حصّل <Money value={45} /> من سلمى الحوراني</>,
            reason: 'تأخرت 5 أيام، طلب 1172',
            urgent: true,
            action: { label: 'سجّل التحصيل', onPress: () => {} },
            onPress: () => {},
          },
        ]}
      />
      <Section label="مين عليه لك" caption={2}>
        <Surface>
          <BalanceRow label="سلمى الحوراني" caption="متبقٍ على طلب" amount={15} ageDays={5} />
          <BalanceRow label="رنا العبادي" caption="متبقٍ على طلب" amount={30} ageDays={1} />
        </Surface>
      </Section>
      <Section label="لمين عليك" caption={1}>
        <Surface>
          <BalanceRow label="مؤسسة الخطيب" caption="التزام مورد" amount={40} ageDays={2} />
        </Surface>
      </Section>
      <Section label="الحركات" caption={4}>
        <Surface>
          <TransferRow from="نقد" to="حساب" value={45} time="26/11" onPress={() => {}} />
          {MOVEMENTS.map((m) => (
            <MovementRow key={m.id} {...m} onPress={() => setOpenMovement(m)} />
          ))}
        </Surface>
      </Section>
      {openMovement ? (
        <Sheet label={openMovement.label} onDismiss={() => setOpenMovement(null)}>
          <Surface>
            <MovementRow {...openMovement} />
          </Surface>
          <Button variant="primary" onPress={() => {}}>عدّل</Button>
        </Sheet>
      ) : null}
    </AmountVisibilityProvider>
  );
}
