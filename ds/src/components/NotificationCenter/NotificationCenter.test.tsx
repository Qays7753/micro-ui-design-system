import { act, fireEvent, render, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NotificationCenter } from './NotificationCenter';
import { NotificationCenterStates } from './NotificationCenter.states';
import type { NotificationItem } from './NotificationCenter.types';

/** §1.23-10's data + the payment notification (an amount inside the
 *  line rides a Money node — here a plain node stands in for it). */
const items: readonly NotificationItem[] = [
  {
    value: 'quote-1',
    label: 'وصل عرض سعر من عمر الزعبي',
    leading: 'عمر الزعبي',
    time: 'قبل 5 دقائق',
    mode: 'today',
    unread: true,
  },
  {
    value: 'order-1203',
    label: 'طلب 1203 موعده اليوم 4:00 م',
    leading: 'سلمى الحوراني',
    time: '9:15 ص',
    mode: 'today',
  },
  {
    value: 'payment-7',
    label: 'دفعة وصلت من رنا العبادي',
    leading: 'رنا العبادي',
    time: 'أمس 5:10 م',
    mode: 'earlier',
    unread: true,
  },
];

describe('NotificationCenter (BATCH2-SPECS §1.23)', () => {
  afterEach(() => cleanup());

  it('the sheet: the full variant at a FIXED 92% (ت6) with the spec title', () => {
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-sheet--full')).not.toBeNull();
    // Not the form sheet: the canvas anatomy stays.
    expect(container.querySelector('.mds-sheet--form')).toBeNull();
    const css = readFileSync(join(__dirname, '../Sheet/Sheet.css'), 'utf8');
    expect(css).toContain('.mds-sheet--full .mds-sheet-panel');
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    expect(panel.className).not.toContain('mds-sheet--form');
    // The title is the spec's «الإشعارات».
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe('الإشعارات');
    expect(NotificationCenterStates).toContain('default');
  });

  it('the two groups in order with their pinned titles and counts (§1.23-2, 23.24(5))', () => {
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    const heads = Array.from(container.querySelectorAll('.mds-notification-head-title'));
    expect(heads.map((h) => h.textContent)).toEqual(['اليوم', 'سابقاً']);
    // The counts: the group's OWN items — 2 today, 1 earlier (the
    // unread signal stays on the rows and the bell).
    const counts = Array.from(container.querySelectorAll('.mds-notification-head-count'));
    expect(counts.map((c) => c.textContent)).toEqual(['2', '1']);
    // The pinned-title anatomy (23.24(5)): canvas full-bleed, sticky.
    const css = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(css).toContain('position: sticky');
    expect(css).toContain('var(--mds-color-canvas)');
    expect(css).toContain('var(--mds-color-surface-edge)');
  });

  it('an empty group renders nothing — no header, no surface (§1.23-2)', () => {
    const onlyEarlier = items.filter((i) => i.mode === 'earlier');
    const { container } = render(
      <NotificationCenter items={onlyEarlier} onDismiss={() => {}} />,
    );
    expect(container.querySelectorAll('.mds-notification-head-title').length).toBe(1);
    expect(container.querySelector('.mds-notification-head-title')?.textContent).toBe('سابقاً');
  });

  it('criterion 1: no dot in a read row, a dot in an unread one (§1.23-9)', () => {
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    const rows = Array.from(container.querySelectorAll('.mds-notification-row'));
    expect(rows.length).toBe(3);
    const withDot = rows.filter((r) => r.querySelector('.mds-notification-dot'));
    expect(withDot.length).toBe(2);
    // The read row (order-1203) carries no dot.
    const readRow = rows.find((r) => r.className.includes('--read'));
    expect(readRow).toBeDefined();
    expect(readRow?.querySelector('.mds-notification-dot')).toBeNull();
    // The unread rows keep ObjectRow's strong title; the read row
    // drops it (§1.23-2).
    const css = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(css).toContain('.mds-notification-row--read .mds-object-row-title');
    expect(css).toContain('var(--mds-type-body-weight)');
  });

  it('the rows are ObjectRow compositions: mark, text, time (§1.23-2, 23.4)', () => {
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    const first = container.querySelectorAll('.mds-notification-row')[0];
    expect(first.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(first.querySelector('.mds-object-row-title')?.textContent).toContain(
      'وصل عرض سعر من عمر الزعبي',
    );
    // The time rides the caption line under the text (the sentence
    // keeps the width it needs — the 2.1أ mock's approved layout).
    expect(first.querySelector('.mds-object-row-caption')?.textContent).toBe('قبل 5 دقائق');
    expect(first.querySelector('.mds-object-row-time')).toBeNull();
    // The dot rides the end column alone, top-aligned with the title.
    expect(first.querySelector('.mds-object-row-value .mds-notification-dot')).not.toBeNull();
    const cssEnd = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(cssEnd).toContain('.mds-notification-center .mds-object-row-end');
  });

  it('the press opens the object and makes the notification read (§1.23-2)', () => {
    const onPress = vi.fn();
    const { container } = render(
      <NotificationCenter items={items} onPress={onPress} onDismiss={() => {}} />,
    );
    const rows = Array.from(container.querySelectorAll('.mds-notification-row'));
    fireEvent.pointerDown(rows[0]);
    fireEvent.pointerUp(rows[0]);
    expect(onPress).toHaveBeenCalledWith(items[0]);
    // The pressed row is now read: no dot, the title class drops.
    const after = Array.from(container.querySelectorAll('.mds-notification-row'));
    expect(after[0].className).toContain('mds-notification-row--read');
    expect(after[0].querySelector('.mds-notification-dot--out')).not.toBeNull();
    // The other unread row keeps its dot.
    expect(after[2].querySelector('.mds-notification-dot')).not.toBeNull();
    expect(after[2].className).not.toContain('--read');
  });

  it('the dot extinguishes with duration.xs then leaves the tree (§1.23-5, ق1, A8/F5.6)', () => {
    vi.useFakeTimers();
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    const rows = Array.from(container.querySelectorAll('.mds-notification-row'));
    fireEvent.pointerDown(rows[0]);
    fireEvent.pointerUp(rows[0]);
    const css = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(css).toContain('transition: opacity var(--mds-motion-duration-xs)');
    // After the token window the dot is GONE from the read row.
    act(() => vi.advanceTimersByTime(400));
    const after = Array.from(container.querySelectorAll('.mds-notification-row'));
    expect(after[0].querySelector('.mds-notification-dot')).toBeNull();
    vi.useRealTimers();
  });

  it('criterion 2 wiring: the unread state rides the row name (§1.23-7)', () => {
    const { container } = render(
      <NotificationCenter items={items} onDismiss={() => {}} />,
    );
    const rows = Array.from(container.querySelectorAll('.mds-notification-row'));
    // The unread prefix rides a visually-hidden span INSIDE the title
    // (the DataTable caption pattern) so the row's own NAME carries it
    // — and a Money node inside the line keeps its own words.
    const prefix = rows[0].querySelector('.mds-object-row-title .mds-visually-hidden');
    expect(prefix?.textContent).toBe('غير مقروء، ');
    expect(rows[0].querySelector('.mds-object-row-title')?.textContent).toContain(
      'وصل عرض سعر من عمر الزعبي',
    );
    expect(rows[0].querySelector('.mds-object-row-caption')?.textContent).toBe('قبل 5 دقائق');
    expect(rows[1].querySelector('.mds-visually-hidden')).toBeNull();
  });

  it('loading: the two skeleton groups with aria-busy (§1.23-4, 23.10)', () => {
    const { container } = render(
      <NotificationCenter items={[]} state="loading" onDismiss={() => {}} />,
    );
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
    expect(container.querySelectorAll('.mds-notification-head--skeleton').length).toBe(2);
    expect(container.querySelectorAll('.mds-skeleton').length).toBeGreaterThan(4);
  });

  it('empty: EmptyState with NO button — the sentence alone (§1.23-4)', () => {
    const { container } = render(
      <NotificationCenter items={[]} state="empty" onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-empty-state')?.textContent).toBe('ستظهر الإشعارات هنا.');
    expect(container.querySelector('button.mds-button')).toBeNull();
    // The fixed frame stays (ت6): still the full variant.
    expect(container.querySelector('.mds-sheet--full')).not.toBeNull();
  });

  it('a Money node rides the line and reads within the row name (§1.23-6)', () => {
    const withMoney: readonly NotificationItem[] = [
      {
        value: 'payment-7',
        label: <span>دفعة <span>30</span> د من رنا العبادي</span>,
        leading: 'رنا العبادي',
        time: 'أمس 5:10 م',
        unread: true,
      },
    ];
    const { container } = render(
      <NotificationCenter items={withMoney} onDismiss={() => {}} />,
    );
    const row = container.querySelector('.mds-notification-row') as HTMLElement;
    // The node rides the title as-is — its own SR words (Money's)
    // stay part of the row's natural name.
    const title = row.querySelector('.mds-object-row-title') as HTMLElement;
    expect(title.textContent).toContain('دفعة 30 د من رنا العبادي');
    expect(row.querySelector('.mds-object-row-title .mds-visually-hidden')?.textContent).toBe(
      'غير مقروء، ',
    );
  });
});


describe('NotificationCenter #46 — the spec’s own example fits on 360', () => {
  it('the decorative dot column rides out of flow, freeing the sentence (12 gap + 8 dot)', () => {
    const css = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(css).toMatch(/\.mds-notification-row \{[^}]*position: relative/s);
    expect(css).toMatch(/\.mds-notification-row \.mds-object-row-end \{[^}]*position: absolute/s);
  });
});
