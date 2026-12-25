/**
 * StepList.states.ts — محور المكوّن في المختبر (§11.1):
 * الجولة المبكرة (next وحدها)، والوسط (done/now/next)،
 * والنهاية (كلها done)، وخطوة واحدة معزولة (بلا خط واصل).
 * خطوات الجولة الثلاث كلمات المرجع نفسها (§11.1) من القاموس — لا نص
 * داخل الشيفرة (ds-copy).
 */
import { t } from '../../i18n/ar';

const BROWSER = t('start.stepBrowser');
const GOOGLE = t('start.stepGoogle');
const EMAIL = t('start.stepEmail');

export const StepListStates = ['early', 'mid', 'last', 'single'] as const;

export type StepListStateId = (typeof StepListStates)[number];

export const STEPLIST_STATE_ITEMS: Record<StepListStateId, readonly { label: string; state?: 'done' | 'now' | 'next' }[]> = {
  early: [{ label: BROWSER }],
  mid: [
    { label: BROWSER, state: 'done' },
    { label: GOOGLE, state: 'now' },
    { label: EMAIL, state: 'next' },
  ],
  last: [
    { label: BROWSER, state: 'done' },
    { label: GOOGLE, state: 'done' },
    { label: EMAIL, state: 'done' },
  ],
  single: [{ label: GOOGLE, state: 'now' }],
};
