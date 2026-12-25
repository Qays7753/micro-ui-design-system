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
    expect(container.querySelector('.mds-empty-state')?.textContent).toBe('الإشعارات تظهر هنا.');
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

describe('NotificationCenter variant="page" (micro-r4/1-notifications §1–§7)', () => {
  afterEach(() => cleanup());

  const pageItems: readonly NotificationItem[] = [
    {
      value: 'offer-1',
      label: <>وافق <strong>عمر الزعبي</strong> بسعر 4 د</>,
      media: <img alt="" src="driver.png" />,
      stamp: <span />,
      context: 'طلب 1203 · عمّان',
      time: 'الآن',
      mode: 'today',
      unread: true,
      actions: [{ label: 'وافق بـ 4 د', onPress: () => {} }, { label: 'ارفض', onPress: () => {} }],
      due: 'ينتهي بعد 50 دقيقة',
    },
    {
      value: 'order-1198',
      label: 'طلب جديد من سلمى الحوراني',
      media: <span />,
      context: 'الزبالة · غداً',
      time: 'قبل 10 دقائق',
      mode: 'today',
      unread: true,
    },
    {
      value: 'pay-6',
      label: 'وصلت دفعة من رنا العبادي',
      time: 'أمس 9:30 ص',
      mode: 'yesterday',
      result: 'وافقت. تأكد الحجز.',
    },
  ];

  it('§1: renders a normal PAGE — no Sheet, three temporal groups in the spec order', () => {
    const { container } = render(
      <NotificationCenter variant="page" items={pageItems} onDismiss={() => {}} />,
    );
    expect(container.querySelector('.mds-sheet')).toBeNull();
    expect(container.querySelector('.mds-notification-center--page')).not.toBeNull();
    const heads = Array.from(container.querySelectorAll('.mds-notification-head-title'));
    // «اليوم» ثم «أمس» (§3) — the earlier group has no items here
    expect(heads.map((h) => h.textContent)).toEqual(['اليوم', 'أمس']);
    // §3: NO count beside the page's titles
    expect(container.querySelector('.mds-notification-head-count')).toBeNull();
  });

  it('§3: «اجعل الكل مقروءاً» rides the FIRST title at two or more unread, and clears them together', () => {
    const onMarkAllRead = vi.fn();
    const { container } = render(
      <NotificationCenter variant="page" items={pageItems} onDismiss={() => {}} onMarkAllRead={onMarkAllRead} />,
    );
    const markAll = container.querySelector('.mds-notification-mark-all') as HTMLElement;
    expect(markAll).not.toBeNull();
    expect(container.querySelectorAll('.mds-notification-page-dot')).toHaveLength(2);
    fireEvent.pointerDown(markAll, { pointerId: 1, clientX: 4, clientY: 4 });
    fireEvent.pointerUp(markAll, { pointerId: 1 });
    expect(onMarkAllRead).toHaveBeenCalledTimes(1);
    // the dots disappear together, no confirmation
    expect(container.querySelectorAll('.mds-notification-page-dot')).toHaveLength(0);
  });

  it('§4: the row anatomy — media, stamp, context, due, the two buttons (first filled), the time', () => {
    const { container } = render(
      <NotificationCenter variant="page" items={pageItems} onDismiss={() => {}} />,
    );
    const row = container.querySelector('.mds-notification-page-row') as HTMLElement;
    expect(row.querySelector('.mds-notification-media img')).not.toBeNull();
    // the stamp is decoration (aria-hidden — the sentence carries the news)
    expect(row.querySelector('.mds-notification-stamp')?.getAttribute('aria-hidden')).toBe('true');
    expect(row.querySelector('.mds-notification-context')?.textContent).toContain('طلب 1203');
    expect(row.querySelector('.mds-notification-due')?.textContent).toContain('50 دقيقة');
    const actions = row.querySelectorAll('.mds-notification-action');
    expect(actions).toHaveLength(2);
    expect(actions[0]!.className).toContain('mds-notification-action--filled');
    expect(actions[1]!.className).toContain('mds-notification-action--gray');
    expect(row.querySelector('.mds-notification-time')?.textContent).toBe('الآن');
  });

  it('§4/N04: a decided notification shows the result line instead of its buttons', () => {
    const { container } = render(
      <NotificationCenter variant="page" items={pageItems} onDismiss={() => {}} />,
    );
    const rows = container.querySelectorAll('.mds-notification-page-row');
    const decided = rows[rows.length - 1] as HTMLElement;
    expect(decided.querySelector('.mds-notification-result')?.textContent).toContain('وافقت');
    expect(decided.querySelector('.mds-notification-action')).toBeNull();
  });

  it('§4: a button press fires it AND makes the notification read; the row press opens the screen', () => {
    const onAction = vi.fn();
    const onPress = vi.fn();
    const { container } = render(
      <NotificationCenter
        variant="page"
        items={[
          {
            value: 'offer-9',
            label: 'وافق خالد بسعر 5 د',
            unread: true,
            mode: 'today',
            actions: [{ label: 'وافق بـ 5 د', onPress: onAction }],
          },
        ]}
        onPress={onPress}
        onDismiss={() => {}}
      />,
    );
    const row = container.querySelector('.mds-notification-page-row') as HTMLElement;
    expect(row.querySelector('.mds-notification-page-dot')).not.toBeNull();
    const button = row.querySelector('.mds-notification-action') as HTMLElement;
    fireEvent.pointerDown(button, { pointerId: 1, clientX: 6, clientY: 6 });
    fireEvent.pointerUp(button, { pointerId: 1 });
    expect(onAction).toHaveBeenCalledTimes(1);
    // §3: read by pressing a button in it — the dot extinguishes
    expect(container.querySelector('.mds-notification-page-dot')).toBeNull();
    // the row's own press opens the screen (§4: always, with or without buttons)
    fireEvent.pointerDown(row, { pointerId: 1, clientX: 6, clientY: 6 });
    fireEvent.pointerUp(row, { pointerId: 1 });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('§7: empty rests the bell drawing and the role line; loading rests five skeleton rows', () => {
    const { container: emptyDom } = render(
      <NotificationCenter variant="page" items={[]} state="empty" emptyHint="لسا ما وصلك شي" onDismiss={() => {}} />,
    );
    expect(emptyDom.querySelector('.mds-notification-page-empty')?.textContent).toContain('لا إشعارات بعد');
    expect(emptyDom.querySelector('.mds-notification-page-empty-hint')?.textContent).toBe('لسا ما وصلك شي');
    expect(emptyDom.querySelector('.mds-notification-page-empty-mark')).not.toBeNull();
    const { container: loadingDom } = render(
      <NotificationCenter variant="page" items={[]} state="loading" onDismiss={() => {}} />,
    );
    expect(loadingDom.querySelectorAll('.mds-notification-skel-row')).toHaveLength(5);
    expect(loadingDom.querySelector('[aria-busy="true"]')).not.toBeNull();
  });

  it('§10/§4 sizes: the buttons 40 inside 48, the media 44, the dot 10, the card radius 20 — all tokens', () => {
    const css = readFileSync(join(__dirname, 'NotificationCenter.css'), 'utf8');
    expect(css).toContain('block-size: var(--mds-size-notification-action)');
    expect(css).toContain('min-height: var(--mds-size-touch-min)');
    expect(css).toContain('inline-size: var(--mds-size-notification-media)');
    expect(css).toContain('inline-size: var(--mds-size-notification-dot)');
    expect(css).toContain('border-radius: var(--mds-radius-notification-card)');
    expect(NotificationCenterStates).toContain('page');
  });
});
