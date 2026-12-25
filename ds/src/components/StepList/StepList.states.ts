/**
 * StepList.states.ts — محور المكوّن في المختبر (§11.1):
 * الجولة المبكرة (next وحدها)، والوسط (done/now/next)،
 * والنهاية (كلها done)، وخطوة واحدة معزولة (بلا خط واصل).
 */
export const StepListStates = ['early', 'mid', 'last', 'single'] as const;

export type StepListStateId = (typeof StepListStates)[number];

export const STEPLIST_STATE_ITEMS: Record<StepListStateId, readonly { label: string; state?: 'done' | 'now' | 'next' }[]> = {
  early: [{ label: 'افتح متصفحك واكتب العنوان' }],
  mid: [
    { label: 'افتح متصفحك واكتب العنوان', state: 'done' },
    { label: 'اضغط زر Google', state: 'now' },
    { label: 'اكتب بريدك', state: 'next' },
  ],
  last: [
    { label: 'افتح متصفحك واكتب العنوان', state: 'done' },
    { label: 'اضغط زر Google', state: 'done' },
    { label: 'اكتب بريدك', state: 'done' },
  ],
  single: [{ label: 'اضغط زر Google', state: 'now' }],
};
