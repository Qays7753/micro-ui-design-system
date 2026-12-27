import React from 'react';
import { createRoot } from 'react-dom/client';
import { OrderRow } from '@micro/ds';
const root = createRoot(document.getElementById('root')!);
root.render(
  <OrderRow
    mode="detailed"
    label="سلمى الحوراني"
    caption={['خياطة وتركيب سحّار', 'طلب 1191', '04:30 م']}
    status={{ label: 'بانتظار الدفع', tone: 'waiting' }}
    swipeAction={{ label: 'إخفاء من المتتبّع', onPress: () => {} }}
    onPress={() => {}}
  />,
);
