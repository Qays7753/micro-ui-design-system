/// <reference types="vite/client" />
/**
 * سجل شاشات المختبر (FIX-LIBRARY §3 و§7 المهمة 4.3).
 *
 * كل ملف `.tsx` داخل مجلد منطقة من `ds/lab/src/screens/` (ask وmarket و
 * money وnavigation وbasics) يُسجَّل شاشةً تلقائيًا — فإضافة شاشة ملف جديد
 * فقط، بلا تعديل في ملف مشترك. اصطلاح الملف:
 *
 *   export const SCREEN_NAME = 'مشروعي الآن';
 *   export default function NowProjectScreen() { … }
 *
 * الاسم عربي بسيط من المرجع المعتمد، والشاشة مركّبة من مكوّنات المكتبة
 * وحدها (FIX-LIBRARY §4ج) بحالتها الحقيقية في حالة محلية، على 360×780.
 */
import type { ComponentType } from 'react';

export type ScreenArea = 'ask' | 'market' | 'money' | 'navigation' | 'basics';

export interface LabScreen {
  /** معرّف الملف: مساره تحت screens/ بشرَطات */
  id: string;
  /** الاسم المعروض للمالك */
  name: string;
  /** منطقة الوكيل صاحب الشاشة */
  area: ScreenArea;
  /** المكوّن نفسه */
  Component: ComponentType;
}

const AREA_ORDER: Record<ScreenArea, number> = { ask: 0, market: 1, money: 2, navigation: 3, basics: 4 };

interface ScreenModule {
  default: ComponentType;
  SCREEN_NAME?: string;
}

const modules = import.meta.glob<ScreenModule>('./*/*.tsx', { eager: true }) as Record<string, ScreenModule>;

export const SCREENS: LabScreen[] = Object.entries(modules)
  .filter(([, mod]) => typeof mod.default === 'function' || (typeof mod.default === 'object' && mod.default !== null))
  .map(([path, mod]) => ({
    id: `screen-${path.slice(2, -4).replace('/', '-')}`,
    name: mod.SCREEN_NAME ?? path.slice(2, -4),
    area: (path.split('/')[1] ?? 'basics') as ScreenArea,
    Component: mod.default,
  }))
  .sort((a, b) => (AREA_ORDER[a.area] - AREA_ORDER[b.area]) || a.id.localeCompare(b.id));
