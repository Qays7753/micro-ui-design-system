import { fireEvent, render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Money } from '../Money/index';
import { ActivityLog } from './ActivityLog';
import { ActivityLogStates } from './ActivityLog.states';
import type { ActivityItem } from './ActivityLog.types';

const EVENTS: ActivityItem[] = [
  { day: 'اليوم', text: <>عمر الزعبي أرسل عرض سعر <Money value="3" /></>, time: '9:40 ص' },
  { day: 'اليوم', text: 'أنت أنشأت الطلب', time: '9:15 ص' },
  { day: 'أمس', text: 'السائق اقترح إلغاء المهمة', time: '10:42 ص' },
  { day: 'أمس', text: 'سلمى الحوراني أكدت الطلب', time: '4:00 م' },
  { day: 'أمس', text: 'أنت عدّلت موعد التسليم', time: '12:30 م' },
  { day: 'الجمعة 27/11/2026', text: 'أنت أضفت بندًا للطلب', time: '11:05 ص' },
  { day: 'الجمعة 27/11/2026', text: 'الطلب نُقل إلى قيد التنفيذ', time: '2:00 م' },
];

describe('ActivityLog (BATCH2-SPECS §1.18)', () => {
  afterEach(() => cleanup());

  it('renders a real ol; each event reads «<text>، <time>» (§1.18-7)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    const ol = container.querySelector('ol.mds-activity-log');
    expect(ol).not.toBeNull();
    const first = ol?.querySelectorAll('.mds-activity-item')[0];
    expect(first?.textContent).toContain('عرض سعر');
    expect(first?.textContent).toContain('9:40 ص');
    expect(ActivityLogStates).toContain('default');
  });

  it('the newest leads: the order rides through untouched (criterion 2)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    const times = Array.from(
      container.querySelectorAll('.mds-activity-item .mds-activity-time'),
    ).map((el) => el.textContent);
    expect(times.slice(0, 3)).toEqual(['9:40 ص', '9:15 ص', '10:42 ص']);
  });

  it('AT MOST five events outside the Disclosure (criterion 1)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    // The five visible events ride the top list — the rest inside the
    // Disclosure's nested ol.
    const disclosure = container.querySelector('.mds-disclosure');
    expect(disclosure).not.toBeNull();
    expect(disclosure?.textContent).toContain('السجل كاملاً');
    fireEvent.click(container.querySelector('button.mds-disclosure-head')!);
    const nested = container.querySelector('.mds-disclosure .mds-activity-log--rest');
    expect(nested?.querySelectorAll('.mds-activity-item').length).toBe(2);
    const topItems = Array.from(
      container.querySelector('ol.mds-activity-log')?.querySelectorAll(':scope > .mds-activity-item') ?? [],
    );
    expect(topItems.length).toBeLessThanOrEqual(5);
  });

  it('pressing «السجل كاملاً» reveals the rest (the component owns its state)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    expect(container.querySelector('.mds-disclosure-content')).toBeNull();
    fireEvent.click(container.querySelector('button.mds-disclosure-head')!);
    const nested = container.querySelector('.mds-activity-log--rest');
    // The press mounts the content — the app state owns the opening in the
    // lab; here the component's internal state carries it.
    expect(nested).not.toBeNull();
  });

  it('day headers render when the day CHANGES (§1.18-2)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    const days = Array.from(container.querySelectorAll('.mds-activity-day')).map(
      (el) => el.textContent,
    );
    expect(days).toEqual(['اليوم', 'أمس']);
    // The third day rides the nested log inside the Disclosure.
    fireEvent.click(container.querySelector('button.mds-disclosure-head')!);
    const nestedDays = Array.from(
      container.querySelectorAll('.mds-activity-log--rest .mds-activity-day'),
    ).map((el) => el.textContent);
    expect(nestedDays).toEqual(['الجمعة 27/11/2026']);
  });

  it('the line rides the ol start; dots sit ON it (§1.18-2)', () => {
    const css = readFileSync(join(__dirname, 'ActivityLog.css'), 'utf8');
    expect(css).toContain(
      'border-inline-start: var(--mds-border-hairline) solid var(--mds-color-surface-edge)',
    );
    expect(css).toContain('background-color: var(--mds-color-border-field)');
    expect(css).toContain('inline-size: var(--mds-size-dot-unread)');
    expect(css).toContain('border-radius: var(--mds-radius-full)');
    expect(css).toContain('gap: var(--mds-layout-row-gap)');
    expect(css).toContain('gap: var(--mds-layout-row-line-gap)');
  });

  it('empty renders NOTHING at all (§1.18-4)', () => {
    const { container } = render(<ActivityLog items={[]} />);
    expect(container.firstChild).toBeNull();
    const { container: stateEmpty } = render(<ActivityLog items={EVENTS} state="empty" />);
    expect(stateEmpty.firstChild).toBeNull();
  });

  it('loading rests three skeleton events with aria-busy (§0.2-1)', () => {
    const { container } = render(<ActivityLog items={EVENTS} state="loading" />);
    expect(container.querySelectorAll('.mds-skeleton').length).toBe(6);
    expect(container.querySelector('ol')?.getAttribute('aria-busy')).toBe('true');
    expect(container.textContent).not.toContain('عرض سعر');
  });

  it('a new event appears with duration.sm; no other motion (§1.18-5, A8/F5.6)', () => {
    const css = readFileSync(join(__dirname, 'ActivityLog.css'), 'utf8');
    expect(css).toContain('mds-activity-fade');
    expect(css).toContain('var(--mds-motion-duration-sm)');
    // Only opacity animates.
    expect(css).not.toContain('transform:');
    expect(css).not.toContain('translate');
  });

  it('amounts ride Money nodes so they hide with the page (§1.18-6)', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    expect(container.querySelector('.mds-money')).not.toBeNull();
  });

  it('R3 (DIAGNOSIS #106): the day header isolates its date digits LTR («الجمعة 27/11/2026») — like the time in the same row', () => {
    const { container } = render(<ActivityLog items={EVENTS} />);
    // the dated day header rides the collapsed «السجل كاملاً» — open it first
    fireEvent.click(container.querySelector('button.mds-disclosure-head')!);
    const dated = Array.from(container.querySelectorAll('.mds-activity-day'))
      .find((el) => el.textContent?.includes('27/11/2026'));
    expect(dated).toBeDefined();
    const bdi = dated?.querySelector('bdi.mds-isolated-value');
    expect(bdi?.getAttribute('dir')).toBe('ltr');
    expect(bdi?.textContent).toBe('27/11/2026');
    expect(dated?.textContent).toContain('الجمعة ');
    // a word-only day («اليوم») rides no bdi at all
    const today = Array.from(container.querySelectorAll('.mds-activity-day'))
      .find((el) => el.textContent === 'اليوم');
    expect(today?.querySelector('bdi')).toBeNull();
  });
});

describe('ActivityLog layout="cards" (R3/5 — design-kit/8-edit-movement V08)', () => {
  afterEach(() => cleanup());

  it('layout="cards": الوقت عنوان فوق بطاقة تحمل النص، ونقطة الأحدث بلون الإرساء', () => {
    const { container, rerender } = render(<ActivityLog layout="cards" items={EVENTS} />);
    const ol = container.querySelector('ol');
    expect(ol?.className).toContain('mds-activity-log--cards');
    const items = ol?.querySelectorAll('li.mds-activity-item');
    expect(items?.length).toBe(5);
    const first = items?.[0];
    expect(first?.className).toContain('mds-activity-item--current');
    expect(first?.getAttribute('data-ds-check')).toBe('activity-item-card');
    expect(first?.querySelector('.mds-activity-time--heading')?.textContent).toBe(EVENTS[0].time);
    expect(first?.querySelector('.mds-activity-card')?.textContent).toContain('عرض سعر');
    expect(items?.[1]?.className).not.toContain('mds-activity-item--current');
    // «السجل كاملاً» keeps its rest list inside the cards timeline.
    fireEvent.click(ol!.querySelector('button.mds-disclosure-head')!);
    expect(ol?.querySelector('.mds-activity-log--rest')?.className).toContain('mds-activity-log--cards');
    // The default stays the text-over-time event, as it was.
    rerender(<ActivityLog items={EVENTS} />);
    const plain = container.querySelector('ol');
    expect(plain?.className).not.toContain('mds-activity-log--cards');
    expect(plain?.querySelector('.mds-activity-card')).toBeNull();
    expect(plain?.querySelector('li.mds-activity-item')?.getAttribute('data-ds-check')).toBe('activity-item');
  });

  it('الخط الزمني وبطاقته مقيدان برموز موجودة، بلا قيمة خام', () => {
    const css = readFileSync(join(__dirname, 'ActivityLog.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-activity-log--cards {'));
    expect(block).toContain('padding-inline-start: var(--mds-space-28)');
    expect(block).toContain('inline-size: var(--mds-size-track-dot)');
    expect(block).toContain('inline-size: var(--mds-border-track-line)');
    expect(block).toContain('background-color: var(--mds-color-handle)');
    expect(block).toContain('background-color: var(--mds-color-brand-anchor)');
    expect(block).toContain('background-color: var(--mds-color-surface-edge)');
    expect(block).toContain('min-block-size: var(--mds-size-movement-detail-row)');
    expect(block).toContain('border: var(--mds-border-hairline) solid var(--mds-color-surface-edge)');
    expect(block).toContain('border-radius: var(--mds-radius-lg)');
    expect(block).toContain('font-weight: var(--mds-type-label-strong-weight)');
    expect(block).not.toMatch(/\d+px/);
    expect(block).not.toMatch(/#[0-9a-f]/i);
  });

  it('التحميل في البطاقات: ثلاث نقاط، عنوان وبطاقة هيكل تحت كل واحدة', () => {
    const { container } = render(<ActivityLog layout="cards" items={[]} state="loading" />);
    expect(container.querySelectorAll('.mds-activity-item').length).toBe(3);
    expect(container.querySelectorAll('.mds-activity-card').length).toBe(3);
    expect(container.querySelectorAll('.mds-skeleton').length).toBe(6);
    expect(container.querySelector('ol')?.getAttribute('aria-busy')).toBe('true');
  });
});
