import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Money } from '../Money/index';
import { NeedsYou } from './NeedsYou';
import type { NeedsYouItem } from './NeedsYou.types';

/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const item = (i: number, extra: Partial<NeedsYouItem> = {}): NeedsYouItem => ({
  id: `i${i}`,
  icon: <svg aria-hidden="true" />,
  sentence: `الجملة ${i}`,
  action: { label: `الفعل ${i}`, onPress: vi.fn() },
  onPress: vi.fn(),
  ...extra,
});

describe('NeedsYou (MICRO-R7، النقطة 5)', () => {
  it('renders the first item BIG with its own action, then two rows — and the fourth is not shown', () => {
    render(
      <NeedsYou
        items={[
          item(1, { sentence: 'حصّل 45 د من سلمى الحوراني', reason: 'تأخرت 5 أيام، طلب 1172', urgent: true }),
          item(2, { sentence: 'أعد حفظ حركة 45 د', reason: 'لم تُحفظ بعد' }),
          item(3, { sentence: 'راجع فلوسك', value: <Money value={-12.5} direction="out" /> }),
          item(4, { sentence: 'أكمل طلب 1190' }),
        ]}
      />,
    );
    // الأول: الجملة كبيرة والسبب تحتها والزر بعرض البطاقة.
    const sentence = screen.getByText('حصّل 45 د من سلمى الحوراني');
    expect(sentence.className).toContain('mds-needs-you-sentence');
    expect(sentence.className).toContain('mds-type-title-card');
    const reason = screen.getByText('تأخرت 5 أيام، طلب 1172');
    expect(reason.className).toContain('mds-needs-you-reason--urgent');
    expect(screen.getByRole('button', { name: 'الفعل 1' })).not.toBeNull();
    // ثم صفّان صغيران فقط — الرابع في «الكل» لا هنا.
    expect(screen.getByText('أعد حفظ حركة 45 د')).not.toBeNull();
    expect(screen.getByText('راجع فلوسك')).not.toBeNull();
    expect(screen.queryByText('أكمل طلب 1190')).toBeNull();
    // الجذر: سطح واحد بعلامة المكوّن.
    const root = sentence.closest('.mds-needs-you');
    expect(root?.className).toContain('mds-surface');
    expect(root?.getAttribute('data-ds-check')).toBe('needs-you');
  });

  it('empty items render nothing — the section disappears (N07)', () => {
    const { container } = render(<NeedsYou items={[]} />);
    expect(container.querySelector('.mds-needs-you')).toBeNull();
  });

  it('one item renders the big card alone, with no small rows (N04)', () => {
    const { container } = render(<NeedsYou items={[item(1)]} />);
    expect(container.querySelector('.mds-needs-you-first')).not.toBeNull();
    expect(container.querySelectorAll('.mds-needs-you .mds-object-row')).toHaveLength(0);
  });

  it('the small row: circle tone, walking name (SlideName), reason caption, the value column, the status word', () => {
    const { container } = render(
      <NeedsYou
        items={[
          item(1),
          item(2, {
            tone: 'in',
            sentence: 'حصّل 45 د من سلمى الحوراني',
            reason: 'تأخرت 5 أيام',
            value: <Money value={45} direction="in" />,
            status: 'لم يُحفظ',
          }),
        ]}
      />,
    );
    const row = [...container.querySelectorAll('.mds-needs-you .mds-object-row')][0] as HTMLElement;
    expect(row.className).toContain('mds-object-row--circle');
    const circle = row.querySelector('.mds-row-circle') as HTMLElement;
    expect(circle.className).toContain('mds-row-circle--in');
    // الاسم يمشي: SlideName داخل عنوان الصف المشترك.
    const name = row.querySelector('.mds-object-row-title') as HTMLElement;
    expect(name.querySelector('.mds-slide-name')).not.toBeNull();
    expect(name.textContent).toContain('سلمى الحوراني');
    // السبب سطر caption تحت الاسم.
    expect(row.querySelector('.mds-object-row-caption')?.textContent).toContain('تأخرت 5 أيام');
    // المبلغ في عمود النهاية وتحته كلمة الحالة.
    const end = row.querySelector('.mds-object-row-end') as HTMLElement;
    expect(end.querySelector('.mds-object-row-value')).not.toBeNull();
    const status = end.querySelector('.mds-object-row-time') as HTMLElement;
    expect(status.className).toContain('mds-object-row-time--waiting');
    expect(status.textContent).toBe('لم يُحفظ');
  });

  it('no value: the arrow rides the row\'s end instead of the end column (N06)', () => {
    const { container } = render(<NeedsYou items={[item(1), item(2, { sentence: 'بلا مبلغ' })]} />);
    const rows = [...container.querySelectorAll('.mds-needs-you .mds-object-row')] as HTMLElement[];
    const noValue = rows[0]!;
    expect(noValue.querySelector('.mds-object-row-end')).toBeNull();
    expect(noValue.querySelector('.mds-needs-you-arrow')).not.toBeNull();
  });

  it('pressing the small row fires its own onPress (the whole row is the button)', () => {
    const onRow = vi.fn();
    render(<NeedsYou items={[item(1), { ...item(2), onPress: onRow }]} />);
    press(screen.getByText('الجملة 2').closest('button') as Element);
    expect(onRow).toHaveBeenCalledTimes(1);
  });

  it('the big action button press fires the first item\'s action alone', () => {
    const onFirst = vi.fn();
    const onSecond = vi.fn();
    render(
      <NeedsYou
        items={[
          item(1, { action: { label: 'حصّل الآن', onPress: onFirst } }),
          item(2, { action: { label: 'الفعل 2', onPress: onSecond } }),
        ]}
      />,
    );
    const button = screen.getByRole('button', { name: 'حصّل الآن' });
    expect(button.className).toContain('mds-needs-you-action');
    press(button);
    expect(onFirst).toHaveBeenCalledTimes(1);
    expect(onSecond).not.toHaveBeenCalled();
  });

  it('the reason is optional on both the big card and the small rows', () => {
    const { container } = render(
      <NeedsYou items={[item(1, { reason: undefined }), item(2, { reason: undefined })]} />,
    );
    expect(container.querySelector('.mds-needs-you-reason')).toBeNull();
    expect(container.querySelectorAll('.mds-object-row-caption')).toHaveLength(0);
  });

  it('N05: a seven-digit amount and a negative one ride the small rows\' value column', () => {
    const { container } = render(
      <NeedsYou
        items={[
          item(1),
          item(2, { value: <Money value={1274250} direction="in" /> }),
          item(3, { value: <Money value={-1375.5} direction="out" /> }),
        ]}
      />,
    );
    const values = [...container.querySelectorAll('.mds-object-row-value')];
    expect(values).toHaveLength(2);
    expect(values[0]!.textContent).toContain('1,274,250');
    expect(values[1]!.textContent).toContain('−');
    expect(values[1]!.textContent).toContain('1,375.500');
  });
});

describe('NeedsYou reason isolation (DIAGNOSIS 300 item 1, check 21)', () => {
  it('a string reason isolates its time run in an LTR bdi; a node reason passes through untouched', () => {
    const { container } = render(
      <NeedsYou
        items={[
          item(1, { reason: 'ينتهي اليوم 8:27 م' }),
          item(2, { reason: <em>6:00</em> }),
          item(3),
        ]}
      />,
    );
    const reasons = Array.from(container.querySelectorAll('.mds-needs-you-reason, .mds-object-row-caption'));
    const first = reasons.find((r) => r.classList.contains('mds-needs-you-reason')) as HTMLElement;
    const bdi = first.querySelector('bdi') as HTMLElement;
    expect(bdi.getAttribute('dir')).toBe('ltr');
    expect(bdi.textContent).toBe('8:27');
    expect(first.textContent).toBe('ينتهي اليوم 8:27 م');
    const second = reasons.find((r) => r.querySelector('em')) as HTMLElement;
    expect(second.querySelector('bdi')).toBeNull();
    expect(second.innerHTML).toContain('<em>6:00</em>');
  });
});
