/**
 * domains/index.tsx — the lab pages of the seven domains (plan B, stage 5;
 * PLAN-B.md "your own files"). App.tsx imports this module with one line
 * and renders it as the domains wing of the catalog. Each domain file
 * exports its component sections (one per component, all states, every
 * example LIVE) plus its compose page.
 *
 * Structure contract (ds-registry / ds-lab-live / ds-states):
 * - every ds/src/components/<Name> folder of the domains appears here as a
 *   catalog section with id = kebab-case name, so ds-registry stays green;
 * - every interactive example owns real state — no onChange={() => {}};
 * - all words come from the package dictionary (ar-domains keys via t()).
 */
import type { ReactNode } from 'react';

export interface DomainSection {
  id: string;
  name: string;
  content: ReactNode;
}

/** The domains wing: one section per domain component + compose pages.
 *  Each domain file fills its rows as its units land (B1 first). */
import { financeSections } from './finance';
import { ordersSections } from './orders';
import { deliverySections } from './delivery';
import { startSections } from './start';
import { marketSections } from './market';
/* 13-market (الجزء 2 بند 1، أمر المالك 26/12): صفحات مكوّنات تفاصيل
 * الإعلان حرفياً من نماذج S12/S14 — بطاقات الشرائح والعدّاد والمجموع
 * وحالات زرّي الاتصال (الوكيل الخامس). */
import { marketKitSections } from './marketKit';
import { reviewSections } from './review';
import { askSections } from './ask';
import { chartSections } from './charts';
import { manageSections } from './manage';
import { mb5Sections } from './mb5';
/* B1 (ROLLOUT-1 §2.3): the action-row page — P6.1's two Button sm in a
 *  host-composed wrapping row (the pattern replacing QuickActions pair). */
import { actionRowSections } from './action-row';
/* دفعة 0.21.0 (القرارات 87–90): صف الأدوات — الطلبات والسوق. */
import { toolRowSections } from './tool-row';
/* ROUND-FIX §9 د4 (الوكيل الثاني): لوحة المؤشرات 2.0 — عيّنة اللوحة المعتمدة
   D01–D06 من مكوّنات المكتبة وحدها. */
import { dashboardSections } from './dashboard';
/* ONE-COPY P10 (الأمر 1، 2027-01-02): صفحة المساعدة منقول حرفاً من المحاكي
 * إلى المكتبة (HelpPage) — هنا بياناتها وحالاتها الثلاث فقط. */
import { helpSections } from './help';

export const domainSections: DomainSection[] = [
  ...financeSections,
  ...ordersSections,
  ...deliverySections,
  ...startSections,
  ...marketSections,
  ...marketKitSections,
  ...reviewSections,
  ...askSections,
  ...chartSections,
  ...manageSections,
  ...mb5Sections,
  ...actionRowSections,
  ...toolRowSections,
  ...dashboardSections,
  ...helpSections,
  // B1 finance — filled by finance.tsx
  // B2 orders & appointments — filled by orders.tsx
  // B3 delivery — filled by delivery.tsx
  // B4 market — filled by market.tsx
  // B5 review & admin — filled by review.tsx
  // B6 Ask Micro — filled by ask.tsx
  // B7 charts — filled by charts.tsx
  // Section ب (manage) — filled by manage.tsx
  // B5 review & admin — filled by review.tsx
  // B6 Ask Micro — filled by ask.tsx
  // B7 charts — filled by charts.tsx
  // Section ب (manage) — filled by manage.tsx
  // B6 Ask Micro — filled by ask.tsx
  // B7 charts — filled by charts.tsx
  // Section ب (manage) — filled by manage.tsx
  // B7 charts — filled by charts.tsx
  // Section ب (manage) — filled by manage.tsx
];
