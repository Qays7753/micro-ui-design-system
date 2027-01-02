/**
 * «الطلبات»: تقويم الطلبات من المكتبة كما يستدعيه المحاكي، تحت الشريط
 * العلوي وفوق التبويبات، بتمرير الصفحة نفسها.
 */
import { useState } from 'react';
import {
  AskButton, ContextBar, IconButton, MenuIcon, NavDeliveryIcon, NavFinanceIcon, NavMarketIcon, NavOrdersIcon,
  NavTodayIcon, NotificationsButton, TabBar, TabBarTab,
} from '@micro/ds';
import { OrdersCalendarSample } from '../../samples/orders-calendar';
import './orders.css';

export const SCREEN_NAME = 'الطلبات';

const barOf = (root: HTMLElement) =>
  root.closest('.lab-orders')?.querySelector<HTMLElement>('.mds-context-bar') ?? null;

export default function OrdersScreen() {
  const [said, setSaid] = useState('');
  return (
    <div className="lab-orders">
      <ContextBar
        label="الطلبات"
        variant="main"
        search={{}}
        leading={<IconButton variant="secondary" label="القائمة" onPress={() => setSaid('القائمة')}><MenuIcon /></IconButton>}
        trailing={(
          <>
            <NotificationsButton value={3} onPress={() => setSaid('الإشعارات')} />
            <AskButton showLabel={false} onPress={() => setSaid('اسأل مايكرو')} />
          </>
        )}
      />
      <OrdersCalendarSample className="lab-orders-body" say={setSaid} contextBar={barOf} />
      <p className="mds-visually-hidden" role="status">{said}</p>
      <div className="lab-orders-foot">
      <TabBar value={1} onChange={() => undefined}>
        <TabBarTab label="المالية" icon={NavFinanceIcon} onPress={() => setSaid('المالية')} />
        <TabBarTab label="الطلبات" icon={NavOrdersIcon} selected onPress={() => undefined} />
        <TabBarTab label="مشروعي الآن" icon={NavTodayIcon} onPress={() => setSaid('مشروعي الآن')} />
        <TabBarTab label="التوصيل" icon={NavDeliveryIcon} onPress={() => setSaid('التوصيل')} />
        <TabBarTab label="السوق" icon={NavMarketIcon} onPress={() => setSaid('السوق')} />
      </TabBar>
      </div>
    </div>
  );
}
