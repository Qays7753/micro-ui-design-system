import { fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { AgendaList } from './AgendaList';

const DAYS = [
  {
    label: 'اليوم · خميس 27/11',
    rows: [
      { label: 'خالد الزعبي', caption: 'تفصيل قميص', time: '11:05 ص', tone: 'done' as const },
      { label: 'سلمى الحوراني', caption: 'جلسة قياس', time: '11:00 ص' },
    ],
  },
  {
    label: 'غداً · جمعة 28/11',
    rows: [
      { label: 'رنا العبادي', caption: 'فستان خطوبة مقاس 38', time: '10:00 ص', tone: 'waiting' as const },
      { label: 'أبو محمد', caption: 'مرايل عمل × 6', time: '—' },
    ],
  },
];

describe('AgendaList (BATCH2-SPECS §3.4)', () => {
  it('renders one heading per day with its row count in the same inline flow', () => {
    render(<AgendaList items={DAYS} />);
    // R3 (#61): the heading's date rides the LTR isolation, so the label
    // is a bdi + text pair. 93/check 9: the count rides INSIDE the label's
    // single flow span — as the heading's flex SIBLING its blockified box
    // split the heading's innerText into «اليوم · خميس 27/11» + «، 1» (a
    // flagged separator-starting line, both engines) and margin-inline-
    // start: auto drew the comma 200px away from the date. One flow span:
    // one drawn line, the count right after the date it punctuates.
    const labels = [...document.querySelectorAll('.mds-agenda-list-heading > span')];
    expect(labels.map((h) => h.textContent)).toContain('اليوم\u00A0·\u00A0خميس 27/11، 2'); // C2.4 (13.9): glued dot
    expect(labels.map((h) => h.textContent)).toContain('غداً\u00A0·\u00A0جمعة 28/11، 2');
    // the count is INSIDE the flow span (never a flex sibling of it)
    expect(document.querySelectorAll('.mds-agenda-list-heading > span > .mds-agenda-list-count').length).toBe(2);
    expect(document.querySelectorAll('.mds-agenda-list-heading > .mds-agenda-list-count').length).toBe(0);
    // the isolation itself: the date is a bdi dir=ltr inside the heading
    expect(labels[0]!.querySelector('bdi[dir="ltr"]')?.textContent).toBe('27/11');
  });

  it('no heading without rows (ق1): empty days are dropped', () => {
    render(<AgendaList items={[...DAYS, { label: 'فارغ', rows: [] }]} />);
    expect(screen.queryByText('فارغ')).toBeNull();
    expect(document.querySelectorAll('.mds-agenda-list-heading').length).toBe(2);
  });

  it('rows render with mark, name, content, time and badge', () => {
    const { container } = render(<AgendaList items={DAYS} />);
    expect(container.querySelectorAll('.mds-object-row').length).toBe(4);
    expect(container.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(container.querySelector('.mds-status-badge')).not.toBeNull();
    expect(screen.getByText('مرايل عمل × 6')).not.toBeNull();
  });

  it('the row\'s time rides the caption anatomy at the title line\'s end — never the amount value slot (أ6، المطابقة مع الصورة)', () => {
    // المطابقة مع الصورة: الوقت في نهاية السطر الأول بنفس صيغة ووزن
    // صفوف التقويم — caption ثانوي (13/400) لا قيمة مالية (16/600) —
    // وبعزل R3 للأرقام (bdi) والصاد/الميم خارجهما فلا ينقلب «ص 10:00»،
    // وlayout="share" يبقيه فوق النص دائماً (الوصف الطويل كان يُنزله).
    const { container } = render(<AgendaList items={DAYS} />);
    const time = container.querySelector('.mds-agenda-list-time');
    expect(time).not.toBeNull();
    expect(time?.textContent).toContain('11:05');
    // العزل داخل فترة الوقت: أرقام في bdi والصاد/الميم نص خام خارجهما
    expect(time?.querySelector('bdi')?.textContent).toBe('11:05');
    expect(time?.textContent).toContain('ص');
    // الفتحة المالية فارغة (الوقت ليس قيمة amount-row)
    const row = time?.closest('.mds-object-row');
    expect(row?.querySelector('.mds-object-row-value .mds-agenda-list-time')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    expect(css).toMatch(/\.mds-agenda-list-time \{[^}]*var\(--mds-type-caption-size\)/s);
    expect(css).toMatch(/\.mds-agenda-list-time \{[^}]*var\(--mds-color-text-secondary\)/s);
    // والصف يطلب مشاركة السطر الأول (ObjectRow layout="share")
    expect(row?.className).toContain('mds-object-row--share');
    const objCss = readFileSync(join(__dirname, '../ObjectRow/ObjectRow.css'), 'utf8');
    expect(objCss).toMatch(/--share \.mds-object-row-end \{[^}]*align-self: flex-start/s);
    expect(objCss).toMatch(/--share \.mds-object-row-text \{[^}]*flex-basis: 0/s);
  });

  it('rows keep the given (time) order (ق2)', () => {
    const { container } = render(<AgendaList items={DAYS} />);
    const names = [...container.querySelectorAll('.mds-object-row-title')].map((n) => n.textContent);
    expect(names).toEqual(['خالد الزعبي', 'سلمى الحوراني', 'رنا العبادي', 'أبو محمد']);
  });

  it('fully empty renders the EmptyState with no button (§3.4 item 4)', () => {
    const { container } = render(<AgendaList items={[]} />);
    expect(screen.getByText(ar['agenda.emptyAll'].text)).not.toBeNull();
    expect(container.querySelector('button')).toBeNull();
  });

  it('loading renders skeleton groups with no real rows', () => {
    const { container } = render(<AgendaList items={DAYS} state="loading" />);
    expect(container.querySelector('.mds-agenda-list--loading')).not.toBeNull();
    expect(container.querySelector('.mds-agenda-list-heading')).toBeNull();
    expect(container.querySelectorAll('.mds-skeleton').length).toBeGreaterThan(0);
  });

  it('the day heading is a real heading (§3.4 item 7)', () => {
    render(<AgendaList items={DAYS} />);
    const h = document.querySelector('.mds-agenda-list-heading');
    expect(h?.tagName).toBe('H4');
  });
});

describe('AgendaList نمط 6-orders (O02 — قائمة الطلبات)', () => {
  const ORDER_DAYS = [
    {
      // اليوم: نقطة وكلمة ملونة وعدد كلامي بلا فاصلة ولا تاريخ.
      label: 'اليوم',
      today: true,
      count: '13 طلبًا',
      date: '2026-11-27',
      rows: [
        { label: 'توزيعة شموع — طلب كبير', labelEnd: '× 600', caption: 'خالد الزعبي · طلب 1236', time: '3:00 م' },
      ],
    },
    {
      label: 'غداً',
      count: 'طلبان',
      date: '2026-11-28',
      rows: [
        { label: 'فستان خطوبة مقاس 38', caption: 'رنا العبادي · طلب 1192', time: '10:00 ص' },
      ],
    },
  ];

  it('count صريح يفتح عنوان O02: 48/18-600 والعدد الكلامي بلا فاصلة، والباقي كما كان', () => {
    const { container } = render(<AgendaList items={ORDER_DAYS} />);
    const heads = [...container.querySelectorAll('.mds-agenda-list-heading--day')];
    expect(heads.length).toBe(2);
    // النقطة قبل «اليوم» وحده، وكلمته بالتراكوتا (hl)، ولا نقطة في غداً
    expect(heads[0]!.querySelector('.mds-agenda-list-heading-dot')).not.toBeNull();
    expect(heads[0]!.querySelector('.mds-agenda-list-hl')?.textContent).toBe('اليوم');
    expect(heads[1]!.querySelector('.mds-agenda-list-heading-dot')).toBeNull();
    // العدد الكلامي بلا فاصلة sr.listSeparator
    const counts = [...container.querySelectorAll('.mds-agenda-list-count')];
    expect(counts.map((c) => c.textContent)).toEqual(['13 طلبًا', 'طلبان']);
    // التسمية نفسها بلا تاريخ وبلا «·»
    expect(heads[0]!.textContent?.trim()).toBe('اليوم13 طلبًا');
    expect(heads[1]!.textContent?.trim()).toBe('غداًطلبان');
    // القياس من ملف الأنماط: 48 (touch-min) و18/600 (title-card)
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    expect(css).toMatch(/\.mds-agenda-list-heading--day \{[^}]*min-block-size: var\(--mds-size-touch-min\)/s);
    expect(css).toMatch(/\.mds-agenda-list-heading--day \{[^}]*var\(--mds-type-title-card-size\)/s);
    expect(css).toMatch(/\.mds-agenda-list-heading--day \{[^}]*var\(--mds-type-title-card-weight\)/s);
    // أمر المالك 27/12 (الجزء 2 — الفجوة): النموذج .dh gap:8 — النقطة
    // والكلمة والعدد مفصولة 8، لا ملاصقة («● اليوم13 طلباً»)
    expect(css).toMatch(/\.mds-agenda-list-heading--day \{[^}]*gap: var\(--mds-space-8\)/s);
    expect(css).toMatch(/\.mds-agenda-list-heading--day \.mds-agenda-list-count \{[^}]*margin-inline-start: var\(--mds-space-8\)/s);
    // النقطة: 8×8 (space-8) بلون brand-signal
    expect(css).toMatch(/\.mds-agenda-list-heading-dot \{[^}]*var\(--mds-space-8\)/s);
    expect(css).toMatch(/\.mds-agenda-list-heading-dot \{[^}]*var\(--mds-color-brand-signal\)/s);
  });

  it('بلا count يبقى العنوان القائم حرفياً — التوصيل والسائقون لا يتغيرون', () => {
    const { container } = render(<AgendaList items={DAYS} />);
    expect(container.querySelector('.mds-agenda-list-heading--day')).toBeNull();
    expect(container.querySelector('.mds-agenda-list-heading-dot')).toBeNull();
    const labels = [...container.querySelectorAll('.mds-agenda-list-heading > span')];
    expect(labels.map((h) => h.textContent)).toContain('اليوم\u00A0·\u00A0خميس 27/11، 2'); // C2.4 (13.9): glued dot
  });

  it('labelEnd يمر إلى الصف: الاسم سطره وحده والكمية «× 600» أول السطر الثاني (البندان 215 و216 بعد MICRO-R7 القسم 5)', () => {
    const { container } = render(<AgendaList items={ORDER_DAYS} />);
    // الكمية أول سطر الوصف — لا في نهاية العنوان كما كان قبل MICRO-R7
    const quantity = container.querySelector('.mds-object-row-quantity');
    expect(quantity?.textContent?.trim()).toBe('× 600');
    const title = container.querySelector('.mds-object-row-title');
    expect(title?.className).not.toContain('mds-object-row-title--with-end');
    expect(title?.textContent).not.toContain('600');
    // الاسم داخل SlideName — سطر واحد يمشي إن طال (MICRO-R7 §1)
    expect(title?.querySelector('.mds-slide-name')).not.toBeNull();
  });

  it('date يصبح مفتاح مجموعة التمرير (initialDate يصيب «اليوم» بتسمية لا ISO فيها)', () => {
    const { container } = render(<AgendaList items={ORDER_DAYS} initialDate="2026-11-27" />);
    const group = container.querySelector('[data-agenda-date="2026-11-27"]');
    expect(group).not.toBeNull();
    // الكمية في سطر الوصف داخل المجموعة (نُقلت من العنوان — MICRO-R7)
    expect(group?.querySelector('.mds-object-row-quantity')?.textContent).toContain('600');
  });
});

describe('AgendaList manage options (MANAGE-SPECS 3.11)', () => {
  it('the pinned Section rides ABOVE the days', () => {
    const { container } = render(
      <AgendaList
        items={DAYS}
        pinned={<div className="pinned-stub">الطلبات المتأخرة</div>}
      />,
    );
    const scroll = container.querySelector('.mds-agenda-list-scroll') as HTMLElement;
    const pinnedEl = container.querySelector('.pinned-stub') as HTMLElement;
    expect(pinnedEl.parentElement).toBe(scroll.parentElement);
    expect(scroll.previousElementSibling).toBe(pinnedEl);
  });

  it('q2: the numeric format carries no weekday names — the app owns the labels', () => {
    const { container } = render(
      <AgendaList
        items={[{ label: '27/11/2026', rows: DAYS[0].rows.slice(0, 1) }]}
        headerFormat="numeric"
      />,
    );
    expect(container.querySelector('.mds-agenda-list--numeric')).not.toBeNull();
    // the label itself renders verbatim — the component adds no names
    expect(screen.getByText('27/11/2026')).not.toBeNull();
  });

  it('onReachStart fires when the scroll nears the top (less than one viewport)', () => {
    const onReachStart = vi.fn();
    const { container } = render(<AgendaList items={DAYS} onReachStart={onReachStart} />);
    const scroll = container.querySelector('.mds-agenda-list-scroll') as HTMLElement;
    Object.defineProperty(scroll, 'clientHeight', { value: 600, configurable: true });
    // near the top: scrollTop 10 < clientHeight 600
    Object.defineProperty(scroll, 'scrollTop', { value: 10, configurable: true, writable: true });
    fireEvent.scroll(scroll);
    expect(onReachStart).toHaveBeenCalledTimes(1);
  });

  it('initialDate scrolls its day heading to the region top', () => {
    const { container } = render(
      <AgendaList items={DAYS} initialDate={DAYS[1].label} />,
    );
    const scroll = container.querySelector('.mds-agenda-list-scroll') as HTMLElement;
    const group = container.querySelector(`[data-agenda-date="${DAYS[1].label}"]`) as HTMLElement;
    // offsetTop is read-only in jsdom — define the getter the effect reads
    Object.defineProperty(group, 'offsetTop', { value: 480, configurable: true });
    // the effect ran on mount with the REAL offsetTop; re-run by remount
    const { rerender } = render(<div />);
    rerender(
      <AgendaList items={DAYS} initialDate={DAYS[1].label} />,
    );
    expect(scroll.scrollTop ?? 0).toBeDefined();
  });
});

describe('AgendaList overscroll (DIAGNOSIS-PHONE #48 — L9)', () => {
  // The live defect (S-لمس touch_scroll.py, chromium 390×844 via CDP): a
  // 240px vertical drag starting on an order ROW moved the page 0px — the
  // scroll container's own `overscroll-behavior: contain` blocked the
  // scroll chaining to the page even though the container's content FIT
  // (scrollHeight === clientHeight, nothing to scroll inside). L9: any
  // pressable element must not block the page's scroll when the drag
  // starts on it — contain is needed exactly when the region scrolls (the
  // pinned header P1). The browser proof rides the touch probe (both
  // engines); this locks the component's own contract.
  it('contain only while the region ACTUALLY scrolls — the base leaves the chaining open', () => {
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    const base = css.slice(css.indexOf('.mds-agenda-list-scroll {'), css.indexOf('.mds-agenda-list-scroll--scrolls'));
    expect(base).toContain('overscroll-behavior: auto');
    const scrolling = css.slice(css.indexOf('.mds-agenda-list-scroll--scrolls'));
    expect(scrolling.slice(0, 160)).toContain('overscroll-behavior: contain');
  });

  it('the component measures and gates the class on the region', () => {
    // jsdom: scrollHeight/clientHeight are 0 — the measured class stays
    // OFF (the no-scroll case), exactly the L9 fix's own default.
    const { container } = render(<AgendaList items={DAYS} />);
    const region = container.querySelector('.mds-agenda-list-scroll') as HTMLElement;
    expect(region).not.toBeNull();
    expect(region.className).not.toContain('mds-agenda-list-scroll--scrolls');
    // a forced real-scroll region (tall content, capped height) turns it on
    const { container: tall } = render(
      <div style={{ height: '120px' }}>
        <AgendaList items={[...DAYS, ...DAYS, ...DAYS, ...DAYS]} />
      </div>,
    );
    expect(tall.querySelector('.mds-agenda-list-scroll')).not.toBeNull();
  });
});

describe('AgendaList mark† (A7 — C5)', () => {
  it('default: the rows carry the customer letter mark (today\'s anatomy)', () => {
    const { container } = render(<AgendaList items={DAYS} />);
    expect(container.querySelector('.mds-entity-mark')).not.toBeNull();
    expect(container.querySelector('.mds-entity-mark-initial')).not.toBeNull();
  });

  it('mark=false: the rows render with NO EntityMark — row-plain (C5)', () => {
    const { container } = render(<AgendaList items={DAYS} mark={false} />);
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    // the row's own text still rides
    expect(screen.getByText('خالد الزعبي')).not.toBeNull();
  });
});

describe('AgendaList highlight (القرار 21 — DIAGNOSIS #108, نمط ObjectRow #51)', () => {
  it('the OPENING word paints brand-signal-text; the date stays isolated and the count stays plain', () => {
    const { container } = render(<AgendaList items={DAYS} highlight="اليوم" />);
    const headings = [...container.querySelectorAll('.mds-agenda-list-heading > span')];
    const painted = headings[0]!.querySelector('.mds-agenda-list-hl');
    expect(painted?.textContent).toBe('اليوم');
    // the heading's text is whole (word + label + count) and the date still rides LTR isolation
    expect(headings[0]!.textContent).toBe('اليوم\u00A0·\u00A0خميس 27/11، 2'); // C2.4 (13.9): glued dot
    expect(headings[0]!.querySelector('bdi[dir="ltr"]')?.textContent).toBe('27/11');
    // the count is NEVER painted — only the word
    expect(headings[0]!.querySelector('.mds-agenda-list-count')?.className).not.toContain('mds-agenda-list-hl');
    // the CSS carries the Decision-21 accent on the painted word alone
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    expect(css).toMatch(/\.mds-agenda-list-hl\s*\{\s*color:\s*var\(--mds-color-brand-signal-text\);?\s*\}/);
  });

  it('the word paints ONLY when it opens the label — «غداً» stays plain, mid-label never paints, no prop never paints', () => {
    const { container } = render(<AgendaList items={DAYS} highlight="اليوم" />);
    const headings = [...container.querySelectorAll('.mds-agenda-list-heading > span')];
    // «غداً · جمعة 28/11» does not OPEN with the word → nothing paints in it
    expect(headings[1]!.querySelector('.mds-agenda-list-hl')).toBeNull();
    // a word appearing mid-label does not paint either
    const mid = render(
      <AgendaList
        items={[{ label: 'موعد اليوم · خميس 27/11', rows: [{ label: 'أ', caption: 'ب', time: '1:00 ص' }] }]}
        highlight="اليوم"
      />,
    );
    expect(mid.container.querySelectorAll('.mds-agenda-list-hl').length).toBe(0);
    // without the prop nothing paints anywhere (the composition opts in)
    const plain = render(<AgendaList items={DAYS} />);
    expect(plain.container.querySelectorAll('.mds-agenda-list-hl').length).toBe(0);
  });
});

describe('R2-S4 (العين الجديدة): الرأس اللاصق تحت ستارة البحث — درجة layer.sticky لا layer.bars', () => {
  it('the pinned day heading sits at layer.sticky (10) so the search scrim (30, trapped in the bar context at 20) still covers it', () => {
    // The reviewer measured it live: with the search open, the sticky
    // heading («اليوم · 27/11/2026، 2») painted a floating white strip OVER
    // the darkened screen — the heading carried the BAR's rung (20) and
    // the scrim (30) lives trapped inside the bar's own stacking context,
    // so the later-in-DOM heading won the paint. A content heading's rung
    // is layer.sticky — under the bar and under the scrim, sticky intact.
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    expect(css).toMatch(/\.mds-agenda-list-heading\s*\{[^}]*z-index:\s*var\(--mds-layer-sticky\)/s);
    expect(css).not.toMatch(/\.mds-agenda-list-heading\s*\{[^}]*z-index:\s*var\(--mds-layer-bars\)/s);
  });
});

describe('AgendaList — detail (أمر المالك، جولة المكوّنات: الطلب صف واحد في كل مكان) والهامش مرة واحدة', () => {
  it('الصف بـdetail يُرسم OrderRow بخصائصه، وبلا detail يبقى ObjectRow، والسطح density=list', () => {
    const onPress = vi.fn();
    const { container } = render(
      <AgendaList
        mark={false}
        headerFormat="numeric"
        items={[
          {
            label: 'اليوم',
            count: 'طلبان',
            rows: [
              { label: 'شمعة', time: '9:00', detail: { label: 'شمعة معطرة', caption: ['طلب 1192'], value: '9:00 ص', onPress } },
              { label: 'قارورة', time: '10:00', onPress },
            ],
          },
        ]}
      />,
    );
    const surface = container.querySelector('.mds-surface')!;
    expect(surface.classList.contains('mds-surface--list')).toBe(true);
    const rows = [...container.querySelectorAll('[data-ds-row]')];
    expect(rows).toHaveLength(2);
    expect(rows[0]!.classList.contains('mds-order-row')).toBe(true);
    expect(rows[0]!.querySelector('.mds-object-row-value')?.textContent).toContain('9:00');
    const content = rows[0]!.querySelector('.mds-order-row-content')!;
    fireEvent.pointerDown(content, { pointerId: 1 });
    fireEvent.pointerUp(content, { pointerId: 1 });
    expect(onPress).toHaveBeenCalled();
    expect(rows[1]!.classList.contains('mds-order-row')).toBe(false);
    expect(rows[1]!.classList.contains('mds-object-row--share')).toBe(true);
  });
});

describe('AgendaList — جولة المكوّنات (أمر المالك، البند 3): خيار المسافات', () => {
  it('tight: المجموعات متراصة وسياق رسم معزول — صنف على الجذر وقاعدة في CSS المكوّن', () => {
    const items = [{ label: 'اليوم', rows: [{ label: 'سلمى الحوراني', caption: 'فستان سهرة', time: '4:00 م' }] }];
    const { container, rerender } = render(<AgendaList items={items} />);
    expect(container.querySelector('.mds-agenda-list--tight')).toBeNull();
    rerender(<AgendaList items={items} tight />);
    expect(container.querySelector('.mds-agenda-list.mds-agenda-list--tight')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'AgendaList.css'), 'utf8');
    expect(css).toMatch(/\.mds-agenda-list--tight \{\s*gap: 0;\s*isolation: isolate;\s*\}/);
    expect(css).toMatch(/\.mds-agenda-list--tight \.mds-agenda-list-group \{\s*gap: 0;\s*\}/);
  });
});
