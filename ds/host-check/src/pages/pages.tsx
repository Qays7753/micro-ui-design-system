/* pages.tsx — سجل صفحات التطبيق الفارغ: كل صفحة مجموعة مكوّنات،
 * والتقسيم متوازٍ فتفتح الأداة الصفحات معاً. */
import type { ReactNode } from 'react';
import { PageControls } from './PageControls';
import { PageMoney } from './PageMoney';
import { PageDates } from './PageDates';
import { PageRows } from './PageRows';
import { PageCards } from './PageCards';
import { PageFeedback } from './PageFeedback';
import { PageOverlays } from './PageOverlays';
import { PageBars } from './PageBars';
import { PageCharts } from './PageCharts';
import { PageAsk } from './PageAsk';

export type PageDef = { id: string; title: string; render: () => ReactNode };

export const pages: PageDef[] = [
  { id: 'controls', title: 'الحقول والأزرار', render: () => <PageControls /> },
  { id: 'money', title: 'المال والأرقام', render: () => <PageMoney /> },
  { id: 'dates', title: 'التاريخ والوقت', render: () => <PageDates /> },
  { id: 'rows', title: 'الصفوف والقوائم', render: () => <PageRows /> },
  { id: 'cards', title: 'البطاقات والأسطح', render: () => <PageCards /> },
  { id: 'feedback', title: 'الحالات والرسائل', render: () => <PageFeedback /> },
  { id: 'overlays', title: 'الطبقات والأوراق', render: () => <PageOverlays /> },
  { id: 'bars', title: 'الأشرطة والتنقل', render: () => <PageBars /> },
  { id: 'charts', title: 'الرسوم', render: () => <PageCharts /> },
  { id: 'ask', title: 'اسأل', render: () => <PageAsk /> },
];
