/**
 * D2 (قرار المالك 31/12/2026، يعدّل القرار 85؛ MICRO-MONEY-3.0 §1): السهم
 * لمال تحرّك فعلاً، واليد لمال ما زال مستحقاً — يد بسهم لأسفل لـ«لك»،
 * ويد بسهم لأعلى لـ«عليك»، وتحصيل الدين المتأخرة يد بسهم لأسفل بدل يد
 * العملات. يُقاس على أسطر الملخص (80) في «اسأل» كما يراها المستخدم:
 * مسار الأيقونة المرسومة يساوي مسار أيقونة المكتبة المقصودة.
 */
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AmountVisibilityProvider, HandArrowDownIcon, HandArrowUpIcon } from '@micro/ds';
import { initialState } from '../state/initial';
import type { SimState } from '../state/types';
import { findQuestion84 } from './questions84';
import { Answer84View } from './Answer84View';
import type { Answer84 } from './q84/shared';

const owner = (): SimState => ({ ...initialState(), role: 'owner' }) as SimState;
const dOf = (el: Element | null | undefined): string => el?.querySelector('svg path')?.getAttribute('d') ?? '';
const pathOf = (icon: React.ReactNode): string => {
  const { container } = render(<>{icon}</>);
  return dOf(container);
};

describe('D2 في أجوبة «اسأل»: اليد للمستحق والسهم للمتحرك', () => {
  it('«لك عند الناس» يد بسهم لأسفل، و«عليك» يد بسهم لأعلى — لا سهم عارٍ', () => {
    const m = findQuestion84('كيف وضعي المالي؟');
    if (m === undefined) throw new Error('لا سؤال «كيف وضعي المالي؟»');
    const x: Answer84 = m.q.build(owner(), m.param);
    const { container } = render(
      <AmountVisibilityProvider hidden={false}>
        <Answer84View answer={x} hidden={false} onOpen={() => undefined} onReview={() => undefined} />
      </AmountVisibilityProvider>,
    );
    const lineOf = (label: string): Element | undefined =>
      [...container.querySelectorAll('*')].find((el) => el.childElementCount > 0 && (el.textContent ?? '').startsWith(label) && el.querySelector('svg') !== null && (el.textContent ?? '').length < label.length + 40);
    const down = pathOf(<HandArrowDownIcon size={20} />);
    const up = pathOf(<HandArrowUpIcon size={20} />);
    expect(down).not.toBe('');
    expect(dOf(lineOf('لك عند الناس'))).toBe(down);
    expect(dOf(lineOf('عليك'))).toBe(up);
    // الأسطر في البيانات تحمل الاسم الدلالي الجديد، لا سهم «in/out»
    const lines = x.summary?.lines ?? [];
    expect(lines.find((l) => l.label === 'لك عند الناس')?.icon).toBe('owed-in');
    expect(lines.find((l) => l.label === 'عليك')?.icon).toBe('owed-out');
  });
});
