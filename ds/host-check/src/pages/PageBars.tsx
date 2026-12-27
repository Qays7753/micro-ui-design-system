/* PageBars — الأشرطة والتنقل والوصول. */
import { useRef, useState } from 'react';
import {
  ActionBar,
  AskButton,
  ChoiceGrid,
  ContextBar,
  NameField,
  NotificationsButton,
  PageHeader,
  QuickActions,
  TabBar,
  TabBarTab,
  BackIcon,
  PlusIcon,
  OpExpenseIcon,
  OpSaleIcon,
} from '@micro/ds';
import { Case } from '../harness';

export function PageBars() {
  const [tab, setTab] = useState(0);
  const [name, setName] = useState('سامي الخطيب');
  const [choice, setChoice] = useState<string | null>('delivery');
  const [bar, setBar] = useState('idle');
  const [saveState, setSaveState] = useState<'idle' | 'sending' | 'saved'>('idle');
  const saveTimer = useRef<number | null>(null);

  return (
    <>
      <Case
        id="ActionBar"
        title="شريط الأفعال"
        trigger="احفظ"
        onTrigger={() => {
          setSaveState('sending');
          if (saveTimer.current) window.clearTimeout(saveTimer.current);
          saveTimer.current = window.setTimeout(() => setSaveState('saved'), 800);
        }}
      >
        <ActionBar
          label="حفظ"
          onPress={() => undefined}
          saveState={saveState}
          onSaveShown={() => setSaveState('idle')}
        />
      </Case>
      <Case id="AskButton" title="زر اسأل">
        <AskButton onPress={() => undefined} />
      </Case>
      <Case
        id="NotificationsButton"
        title="زر الإشعارات"
        trigger="بدّل غير المقروء"
        onTrigger={() => setBar(bar === 'idle' ? 'unread' : 'idle')}
      >
        <NotificationsButton value={bar === 'unread' ? 3 : 0} label="الإشعارات" onPress={() => undefined} />
      </Case>
      <Case
        id="ContextBar"
        title="شريط السياق"
        trigger="بدّل الحدّ"
        onTrigger={() => setBar(bar === 'idle' ? 'scrolled' : 'idle')}
      >
        <div data-hc-contextbar-wrap>
          <ContextBar label="اليوم" leading={<BackIcon />} variant="sub" caption={bar === 'scrolled'} />
        </div>
      </Case>
      <Case id="PageHeader" title="رأس الصفحة">
        <PageHeader label="الطلبات" leading={<BackIcon />} />
      </Case>
      <Case id="TabBar" title="شريط التبويبات">
        <TabBar value={tab} onChange={setTab}>
          <TabBarTab label="اليوم" icon={PlusIcon} onPress={() => undefined} />
          <TabBarTab label="الطلبات" icon={PlusIcon} onPress={() => undefined} />
        </TabBar>
      </Case>
      <Case id="QuickActions" title="العمليات السريعة">
        <QuickActions
          label="العمليات السريعة"
          items={[
            { value: 'sale', label: 'بيع', icon: <OpSaleIcon />, featured: true },
            { value: 'expense', label: 'مصروف', icon: <OpExpenseIcon /> },
          ]}
          onPress={() => undefined}
        />
      </Case>
      <Case id="ChoiceGrid" title="شبكة اختيار">
        <ChoiceGrid
          label="نوع العمل"
          items={[
            { value: 'delivery', label: 'توصيل' },
            { value: 'pickup', label: 'استلام' },
          ]}
          value={choice}
          onChange={setChoice}
        />
      </Case>
      <Case id="NameField" title="حقل اسم">
        <NameField
          label="اسم العميل"
          value={name}
          onChange={setName}
          suggestions={[
            { value: 'سامي الخطيب', caption: 'عميل' },
            { value: 'سالم حداد', caption: 'عميل' },
          ]}
        />
      </Case>
    </>
  );
}
