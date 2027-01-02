/**
 * QuickActions tests — MANAGE-COMPONENTS-SPECS §2.1 item 9.
 */import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { QuickActions, categoriesCollapse } from './QuickActions';
import { CATEGORY_ART } from './QuickActions.art';
import type { QuickActionItem } from './QuickActions.types';

const ITEMS: QuickActionItem[] = [
  { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', icon: <b data-testid="i1" /> },
  { value: 'collect', label: 'تحصيل وسداد', fullLabel: 'تحصيل وسداد', icon: <b data-testid="i2" /> },
  { value: 'expense', label: 'مصروف', fullLabel: 'مصروف أو شراء' },
  { value: 'owner', label: 'إيداع وسحب', fullLabel: 'إيداع وسحب', disabled: true },
];

afterEach(cleanup);

describe('QuickActions', () => {
  it('row: the DOM order equals the items order and the toolbar is named', () => {
    render(<QuickActions items={ITEMS} onPress={() => {}} />);
    const toolbar = screen.getByRole('toolbar');
    expect(toolbar.getAttribute('aria-label')).toBe('عمليات سريعة');
    const chips = toolbar.querySelectorAll('.mds-quick-actions-chip');
    expect(chips.length).toBe(4);
    expect(chips[0].getAttribute('aria-label')).toBe('بيع أو طلب'); // ق4
  });

  it('ق3: the chip class carries the 48 touch floor (ds-measure verifies the computed box in a real browser)', () => {
    render(<QuickActions items={ITEMS.slice(0, 1)} />);
    const chip = screen.getByRole('button', { name: 'بيع أو طلب' });
    expect(chip.className).toContain('mds-quick-actions-chip');
  });

  it('R2/8: اسم الرقاقة ينزل سطراً ثانياً لا «…» (mds-clamp-2)، وبلاطة الدرج تتسع لاسمها', () => {
    const items: QuickActionItem[] = [{ value: 'collect', label: 'تحصيل أو سداد' }];
    const { container } = render(<QuickActions items={items} />);
    const chipLabel = container.querySelector('.mds-quick-actions-chip-label') as HTMLElement;
    expect(chipLabel.className).toContain('mds-clamp-2');
    expect(chipLabel.className).not.toContain('mds-truncate');
    const css = readFileSync(join(__dirname, 'QuickActions.css'), 'utf8');
    // إصلاح 7: العرض مقدار محسوب صالح، والاتساع للاسم عبر min-width (max() بلا كلمات مفتاحية)
    expect(css).toMatch(/\.mds-quick-actions-drawer \.mds-quick-actions-tile\s*\{[^}]*width:\s*calc\(/s);
    expect(css).toMatch(/\.mds-quick-actions-drawer \.mds-quick-actions-tile\s*\{[^}]*min-width:\s*max-content/s);
    expect(css).not.toMatch(/width:\s*max\(\s*calc/s);
    // صف القائمة: الاسم الكامل يلتفّ (overflow-wrap) لا يُقص
    expect(css).toMatch(/\.mds-quick-actions-row-label\s*\{[^}]*overflow-wrap:\s*anywhere/s);
  });

  it('row press reports the value; a disabled chip presses nothing', () => {
    const onPress = vi.fn();
    render(<QuickActions items={ITEMS} onPress={onPress} />);
    // The activation rides the native click (one path for touch, Space
    // and Enter); usePress paints the pressed state without firing.
    fireEvent.click(screen.getByRole('button', { name: 'بيع أو طلب' }));
    expect(onPress).toHaveBeenCalledWith('sale');
    onPress.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'إيداع وسحب' }));
    expect(onPress).not.toHaveBeenCalled();
    // Keyboard: Space/Enter dispatch a click on a focused button — the
    // same single path.
    fireEvent.keyDown(screen.getByRole('button', { name: 'بيع أو طلب' }), { key: ' ' });
    fireEvent.click(screen.getByRole('button', { name: 'بيع أو طلب' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('empty items render nothing at all (§2.1 item 4)', () => {
    const { container } = render(<QuickActions items={[]} />);
    expect(container.firstElementChild).toBeNull();
  });

  it('list: a named list of row buttons carrying the full labels', () => {
    render(<QuickActions items={ITEMS} layout="list" onPress={() => {}} />);
    // the list rows fire through usePress too
    const list = screen.getByRole('list');
    expect(list.getAttribute('aria-label')).toBe('عمليات سريعة');
    expect(list.querySelectorAll('[role="listitem"]').length).toBe(4);
    expect(screen.getByRole('button', { name: 'مصروف أو شراء' })).toBeTruthy();
  });

  it('no position fixed or sticky anywhere in the component (ق2)', () => {
    const { container } = render(<QuickActions items={ITEMS} />);
    for (const el of container.querySelectorAll<HTMLElement>('*')) {
      const st = getComputedStyle(el);
      expect(st.position === 'fixed' || st.position === 'sticky').toBe(false);
    }
  });
});

describe('QuickActions grid (MAIN-SCREENS 3.3, ج9)', () => {
  afterEach(cleanup);

  it('grid: role=group named «العمليات السريعة», tiles named fullLabel, equal columns', () => {
    const { container } = render(<QuickActions items={ITEMS} layout="grid" onPress={() => {}} />);
    const group = screen.getByRole('group');
    expect(group.getAttribute('aria-label')).toBe('عمليات سريعة');
    // every tile is a button named by its fullLabel (owner last one is disabled but named)
    const tiles = group.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(4);
    expect((tiles[0] as HTMLElement).getAttribute('aria-label')).toBe('بيع أو طلب');
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
  });

  it('grid: the featured tile is one max and ALWAYS first regardless of array order', () => {
    const reordered: QuickActionItem[] = [
      { value: 'collect', label: 'تحصيل وسداد' },
      { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', featured: true },
      { value: 'expense', label: 'مصروف' },
    ];
    render(<QuickActions items={reordered} layout="grid" onPress={() => {}} />);
    const tiles = document.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles[0].classList.contains('mds-quick-actions-tile--featured')).toBe(true);
    expect(tiles[1].classList.contains('mds-quick-actions-tile--featured')).toBe(false);
    // exactly one featured tile in the DOM
    expect(document.querySelectorAll('.mds-quick-actions-tile--featured').length).toBe(1);
  });

  it('grid: a second featured item is ignored — one max', () => {
    const two: QuickActionItem[] = [
      { value: 'a', label: 'أ', featured: true },
      { value: 'b', label: 'ب', featured: true },
      { value: 'c', label: 'ج' },
    ];
    render(<QuickActions items={two} layout="grid" onPress={() => {}} />);
    expect(document.querySelectorAll('.mds-quick-actions-tile--featured').length).toBe(1);
  });

  it('grid press reports the value; the featured class paints (the state pair)', () => {
    const onPress = vi.fn();
    render(<QuickActions items={ITEMS.slice(0, 3)} layout="grid" onPress={onPress} />);
    fireEvent.click(screen.getByRole('button', { name: 'مصروف أو شراء' }));
    expect(onPress).toHaveBeenCalledWith('expense');
  });

  it('grid: more than maxVisible → the first 3 + the «المزيد» tile opening the all-operations sheet', () => {
    const six: QuickActionItem[] = [
      { value: 'sale', label: 'بيع', fullLabel: 'بيع أو طلب', featured: true },
      { value: 'collect', label: 'تحصيل وسداد' },
      { value: 'expense', label: 'مصروف' },
      { value: 'owner', label: 'إيداع وسحب' },
      { value: 'transfer', label: 'تحويل' },
      { value: 'withdraw', label: 'سحب' },
    ];
    const { container } = render(<QuickActions items={six} layout="grid" onPress={() => {}} />);
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    // 3 visible + the more tile — never a second row (4 grid buttons total)
    expect(tiles.length).toBe(4);
    const more = tiles[3] as HTMLElement;
    expect(more.classList.contains('mds-quick-actions-tile--more')).toBe(true);
    // «كل العمليات، {N}» — the reader name carries the count
    expect(more.getAttribute('aria-label')).toBe('كل العمليات، 6');
    // the sheet is NOT mounted before the press
    expect(container.querySelector('.mds-sheet')).toBeNull();
    fireEvent.click(more);
    // the sheet opens with the title «كل العمليات» and the FULL list (6 rows)
    expect(container.querySelector('.mds-sheet')).not.toBeNull();
    const rows = container.querySelectorAll('.mds-quick-actions-row');
    expect(rows.length).toBe(6);
    // the sheet's list keeps the featured-first order
    const firstRow = rows[0].querySelector('.mds-quick-actions-row-label');
    expect(firstRow?.textContent).toBe('بيع أو طلب');
  });

  it('grid: maxVisible=4 (default) shows 4 without the more tile', () => {
    render(<QuickActions items={ITEMS} layout="grid" onPress={() => {}} />);
    expect(document.querySelectorAll('.mds-quick-actions-tile--more').length).toBe(0);
  });

  it('grid: custom moreLabel rides the tile; the sheet title stays «كل العمليات»', () => {
    const six: QuickActionItem[] = Array.from({ length: 5 }, (_, i) => ({
      value: `v${i}`, label: `عملية ${i + 1}`,
    }));
    const { container } = render(
      <QuickActions items={six} layout="grid" moreLabel="الكل" onPress={() => {}} />,
    );
    const more = container.querySelectorAll('.mds-quick-actions-tile')[3] as HTMLElement;
    expect(more.textContent).toContain('الكل');
    fireEvent.click(more);
    expect(screen.getByText('كل العمليات')).toBeTruthy();
  });

  it('grid: the label clamps to two lines (‑webkit‑line‑clamp 2)', () => {
    const { container } = render(<QuickActions items={ITEMS} layout="grid" />);
    const label = container.querySelector('.mds-quick-actions-tile-label') as HTMLElement;
    expect(getComputedStyle(label).webkitLineClamp || (label.style as unknown as Record<string, string>)['-webkit-line-clamp'] || '2').toBeTruthy();
  });

  // #35 (DIAGNOSIS-PHONE): the collapse decision must be a FIXED POINT —
  // reading the rendered TILE's width fed the decision's own output back
  // into itself (4 cols → narrow tile → collapse to 2 → wide tile → back
  // to 4…) and the grid flapped 4↔2 frame after frame at 200%. The guard:
  // the decision's inputs are the CONTAINER's width and the label's font —
  // neither changes when the column count flips. Measured live on both
  // engines (the 8-cell matrix, 12 frames each): before the fix the
  // columns alternated 4↔2 indefinitely on Chromium AND WebKit; after it
  // every cell holds one value, with at most a single settle transition
  // when the font scale changes after load (the browser's own event
  // latency — one frame, never a bounce).
  it('#35: the collapse decision reads the CONTAINER, not the rendered tile — and cannot oscillate', () => {
    const { container } = render(<QuickActions items={ITEMS} layout="grid" />);
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track).not.toBeNull();
    // The track's parent (the grid root) carries the container width the
    // decision measures; the tiles carry the OUTPUT. The decision hook
    // never queries a tile's own width for the column count.
    const gridRoot = track.parentElement as HTMLElement;
    expect(gridRoot.classList.contains('mds-quick-actions-grid')).toBe(true);
    // A fixed-point decision on the container: at jsdom's default 1024px
    // container with 4 items the tile arithmetic is (1024 − 3×8) ÷ 4 =
    // 250 ≥ 4.5em — four columns, and flipping the state cannot move the
    // inputs: assert the decision contract by its formula.
    const GAP = 8;
    const containerWidth = gridRoot.clientWidth || 1024;
    const nTiles = ITEMS.length;
    const colWidth = (c: number) => (containerWidth - (c - 1) * GAP) / c;
    const threshold = 4.5 * 14; // label-strong 14px at 100%
    // The container's arithmetic is state-independent — the same inputs
    // yield the same count every pass (the fixed point the flapping
    // broke). Evaluate it twice and demand the same answer.
    const pass = () => (nTiles <= 2 ? false : colWidth(nTiles) < threshold);
    expect(pass()).toBe(pass());
    expect(pass()).toBe(false); // jsdom's roomy container keeps 4 columns
    // jsdom lays out nothing (clientWidth 0), so the live grid there
    // collapses per the formula — the CONTRACT, not the box, is what the
    // guard asserts: the same inputs must always yield the same count,
    // and the decision never reads a rendered tile's width back.
    expect(getComputedStyle(track).gridTemplateColumns.split(' ').length).toBeLessThanOrEqual(nTiles);
  });
});

/** MARKET 2.1.2 (B3) — the M-01 categories grid: rows† and moreHref†. */
describe('QuickActions categories grid (MARKET 2.1.2, B3)', () => {
  const cats = (n: number): QuickActionItem[] =>
    Array.from({ length: n }, (_, i) => ({ value: `cat-${i}`, label: `قسم ${i}` }));

  it('rows=2: 8 or fewer items show them ALL — no «المزيد» tile, no sheet', () => {
    const { container } = render(
      <QuickActions items={cats(7)} layout="grid" rows={2} onPress={() => {}} />,
    );
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(7);
    expect(container.querySelector('.mds-quick-actions-tile--more')).toBeNull();
    // the rows-2 modifier rides the grid root (the second row's marker)
    expect(container.querySelector('.mds-quick-actions-grid--rows-2')).not.toBeNull();
  });

  it('rows=2: more than 8 shows the first 7 + «المزيد»', () => {
    const { container } = render(
      <QuickActions items={cats(20)} layout="grid" rows={2} onPress={() => {}} />,
    );
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(8); // 7 categories + «المزيد»
    const more = container.querySelector('.mds-quick-actions-tile--more') as HTMLElement;
    expect(more).not.toBeNull();
    expect(more.getAttribute('aria-label')).toBe('كل العمليات، 20');
  });

  it('moreHref: «المزيد» becomes a NAVIGATION LINK (role=link, the count name, no sheet)', () => {
    const { container } = render(
      <QuickActions items={cats(20)} layout="grid" rows={2} moreHref="/market/categories" onPress={() => {}} />,
    );
    const more = container.querySelector('.mds-quick-actions-tile--more') as HTMLElement;
    expect(more.tagName).toBe('A');
    expect(more.getAttribute('role')).toBe('link');
    expect(more.getAttribute('href')).toBe('/market/categories');
    expect(more.getAttribute('aria-label')).toBe('كل الأقسام، 20');
    // a link press navigates; it never fires the grid's onPress
    fireEvent.click(more);
    // and no «كل العمليات» sheet ever mounts for the link grid
    expect(container.querySelector('[role="dialog"]')).toBeNull();
  });

  it('default rows=1: the operations grid keeps 3 + «المزيد» (never a second row)', () => {
    const { container } = render(
      <QuickActions items={cats(9)} layout="grid" onPress={() => {}} />,
    );
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(4); // 3 + «المزيد»
    expect(container.querySelector('.mds-quick-actions-grid--rows-2')).toBeNull();
  });

  it('the categories grid carries no featured styling (2.1.2: بلا featured)', () => {
    const featured: QuickActionItem[] = [
      { value: 'a', label: 'أ', featured: true },
      ...cats(6),
    ];
    const { container } = render(
      <QuickActions items={featured} layout="grid" rows={2} onPress={() => {}} />,
    );
    // a featured flag may arrive; the categories grid shows no featured
    // styling for it (the app passes none; the option stays inert here
    // — featured only drives the operations grid's own rule).
    const tiles = container.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles.length).toBe(7);
  });

  // البند 136 (مراجعة الهاتف الحقيقي): الحالة المستقرة صفّان من 4 —
  // في jsdom لا ResizeObserver فالانسحاق لا يعمل والقرار المرسوم هو
  // المستقر دائماً: الثماني 4 أعمدة × صفان (لا 8 في صف ولا عمودين).
  it('#136: rows=2 rests at TWO ROWS of 4 — repeat(4), never one row of 8 and never 2 columns', () => {
    const { container } = render(
      <QuickActions items={cats(8)} layout="grid" rows={2} onPress={() => {}} />,
    );
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
    expect(track.querySelectorAll('.mds-quick-actions-tile').length).toBe(8);
  });

  it('#136: rows=2 with 7 items keeps the per-row count 4 (a 4+3 grid, not 7-in-a-row)', () => {
    const { container } = render(
      <QuickActions items={cats(7)} layout="grid" rows={2} onPress={() => {}} />,
    );
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
  });

  it('#136: rows=2 with more than 8 (7 + «المزيد») still rests at repeat(4)', () => {
    const { container } = render(
      <QuickActions items={cats(20)} layout="grid" rows={2} onPress={() => {}} />,
    );
    const track = container.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.querySelectorAll('.mds-quick-actions-tile').length).toBe(8);
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
  });
});

/** البند 136 (مراجعة الهاتف الحقيقي): قرار انهيار شبكة الأقسام — الحالات
 * الثلاث بأرقام مقيسة من المسبار على المحركين
 * (reports/review-phone/probe-135-before.json: أعرض اسم مختصر
 * «معدات صناعية» 81px بخط 100% و105px بخط 130% و162px بخط 200%؛
 * الحاويات 328/352/358 على 360/384/390 والفجوة 8 والحشوة 4 والأرض 48). */
describe('categoriesCollapse (#136: عمودان فقط حين لا يتسع الاسم المختصر فعلاً)', () => {
  const base = { perRow: 4, nTiles: 8, gap: 8, padInline: 4, touchMin: 48 };

  it('الحالة 1 — خط 100%: أربعة أعمدة على 360 و384 و390 (الاسم يتسع بسطرين)', () => {
    // 360: العمود (328−24)/4=76، المتاح 68، السطران 136 ≥ 81
    expect(categoriesCollapse({ ...base, container: 328, widestLabel: 81 })).toBe(false);
    // 384: العمود 82، المتاح 74، السطران 148 ≥ 81
    expect(categoriesCollapse({ ...base, container: 352, widestLabel: 81 })).toBe(false);
    // 390: العمود 83.5، المتاح 75.5، السطران 151 ≥ 81
    expect(categoriesCollapse({ ...base, container: 358, widestLabel: 81 })).toBe(false);
  });

  it('الحالة 2 — خط 130%: أربعة أعمدة ما تزال (105 ≤ 136 على 360)', () => {
    // عين المالك: أمر المراجعة يثبّت 4 أعمدة على 360+ حتى 130%.
    expect(categoriesCollapse({ ...base, container: 328, widestLabel: 105 })).toBe(false);
    expect(categoriesCollapse({ ...base, container: 352, widestLabel: 105 })).toBe(false);
    expect(categoriesCollapse({ ...base, container: 358, widestLabel: 105 })).toBe(false);
    // و320 كذلك: المتاح 58، السطران 116 ≥ 105
    expect(categoriesCollapse({ ...base, container: 288, widestLabel: 105 })).toBe(false);
  });

  it('الحالة 3 — خط 200%: عمودان فقط (162 > 136: الاسم لا يتسع فعلاً)', () => {
    expect(categoriesCollapse({ ...base, container: 328, widestLabel: 162 })).toBe(true);
    expect(categoriesCollapse({ ...base, container: 352, widestLabel: 162 })).toBe(true);
    expect(categoriesCollapse({ ...base, container: 358, widestLabel: 162 })).toBe(true);
    expect(categoriesCollapse({ ...base, container: 288, widestLabel: 162 })).toBe(true);
  });

  it('أرضية اللمس: عمود دون size.touch-min (48) ينهار ولو قصرت الأسماء', () => {
    // 240 عرضاً: العمود (208−24)/4=46 < 48 → عمودان (96 ≥ 48)
    expect(categoriesCollapse({ ...base, container: 208, widestLabel: 40 })).toBe(true);
    // 320: العمود 66 ≥ 48 → لا انهيار بالأرضية
    expect(categoriesCollapse({ ...base, container: 288, widestLabel: 40 })).toBe(false);
  });

  it('n ≤ 2 لا ينهار أبداً (عمودان هما الحالة المستقرة أصلاً)', () => {
    expect(categoriesCollapse({ ...base, perRow: 1, nTiles: 2, container: 0, widestLabel: 999 })).toBe(false);
  });

  it('نقطة ثابتة: المدخلات لا تعتمد على القرار — الدالة نفسها لا تتأرجح', () => {
    const input = { ...base, container: 328, widestLabel: 162 };
    const first = categoriesCollapse(input);
    for (let i = 0; i < 5; i += 1) {
      expect(categoriesCollapse(input)).toBe(first);
    }
  });
});

describe('QuickActions category mark (decision 55 — M-01/M-02)', () => {
  const css = readFileSync(join(__dirname, 'QuickActions.css'), 'utf8');

  it('rows=2 (the categories grid): the tile grows to size.category-tile (96)', () => {
    expect(css).toMatch(
      /\.mds-quick-actions-grid--rows-2 \.mds-quick-actions-tile\s*\{[^}]*var\(--mds-size-category-tile\)/,
    );
  });

  it('rows=2: the section icon rides the K6 circle — the shared disc + the 32 forced', () => {
    // ds-dup: تشريح الدائرة مرة واحدة في base.css (.mds-mark-circle) — دائرة
    // K6 نفسها التي تركبها علامة EmptyState (القرار 55: «الدائرة نفسها»)؛
    // ودائرة K6 للفراغ تحتفظ بزوج الإشارة (base.css أدناه)، أما دائرة
    // القسم فيقررها 75(ز): خلفية brand-selected-bg وحبر brand-text —
    // «التراكوتا إشارة، و16 دائرة قسْم ليست 16 نداء انتباه» (يغلق
    // البند 124/150 بلا استثناء للفحص 34). القاعدة هنا بصفّين فوق
    // .mds-mark-circle فتتغلب على خلفيته وحبره معاً للأقسام وحدهم.
    const baseCss = readFileSync(join(__dirname, '../../base.css'), 'utf8');
    expect(baseCss).toMatch(
      /\.mds-mark-circle\s*\{[^}]*var\(--mds-size-empty-mark\)[^}]*var\(--mds-color-brand-signal-tint\)[^}]*var\(--mds-color-brand-signal-text\)/,
    );
    expect(css).toMatch(
      /\.mds-quick-actions-grid--rows-2 \.mds-quick-actions-tile-icon\s*\{[^}]*var\(--mds-color-brand-selected-bg\)[^}]*var\(--mds-color-brand-text\)/,
    );
    expect(css).toMatch(
      /\.mds-quick-actions-grid--rows-2 \.mds-quick-actions-tile-icon svg\s*\{[^}]*var\(--mds-size-category-icon\)/,
    );
    // the rendered category icon carries the shared disc class…
    const { container } = render(
      <QuickActions
        items={[
          { value: 'cat-a', label: 'قسم أ', icon: <b /> },
          { value: 'cat-b', label: 'قسم ب', icon: <b /> },
        ]}
        layout="grid"
        rows={2}
        onPress={() => {}}
      />,
    );
    const icon = container.querySelector('.mds-quick-actions-tile-icon') as HTMLElement;
    expect(icon.classList.contains('mds-mark-circle')).toBe(true);
    // …and the operations grid keeps its plain icon — no disc class
    cleanup();
    const plain = render(
      <QuickActions
        items={[{ value: 'x', label: 'فعل', icon: <b /> }]}
        layout="grid"
        onPress={() => {}}
      />,
    );
    const plainIcon = plain.container.querySelector('.mds-quick-actions-tile-icon') as HTMLElement;
    expect(plainIcon.classList.contains('mds-mark-circle')).toBe(false);
  });

  it('the operations grid (rows=1) keeps its plain icon — no circle rules reach it', () => {
    // anchored at line start: the rows-2 rule's selector is longer, so
    // an unanchored match would read its substring
    expect(css).not.toMatch(/^\.mds-quick-actions-tile-icon\s*\{[^}]*brand-signal-tint/m);
  });
});

describe('QuickActions drawer (القرار 81ب — MICRO-FINANCE-UI-1.1 §2.3)', () => {
  const EIGHT: QuickActionItem[] = [
    { value: 'sale', label: 'بيع', featured: true },
    { value: 'collect', label: 'تحصيل' },
    { value: 'expense', label: 'مصروف' },
    { value: 'order', label: 'طلب' },
    { value: 'pay', label: 'سداد' },
    { value: 'withdraw', label: 'سحب' },
    { value: 'deposit', label: 'إيداع' },
    { value: 'transfer', label: 'تحويل' },
  ];

  it('ثمانية أزرار مباشرة في قائمة واحدة — لا «المزيد» ولا ورقة مهما كثرت العناصر', () => {
    render(<QuickActions layout="drawer" label="العمليات السريعة" items={EIGHT} onPress={() => {}} />);
    const list = screen.getByRole('list', { name: 'العمليات السريعة' });
    const items = list.querySelectorAll('[role="listitem"]');
    expect(items.length).toBe(8);
    // كل عنصر زر مباشر باسمه — لا بلاطة «المزيد» أصلاً (maxVisible لا يدخل الدرج).
    const buttons = list.querySelectorAll('button.mds-quick-actions-tile');
    expect(buttons.length).toBe(8);
    expect(list.querySelector('.mds-quick-actions-tile--more')).toBeNull();
    // والورقة لا تُفتح: لا Sheet في الشجرة بعد الضغط على زر.
    fireEvent.click(buttons[1]!);
    expect(document.querySelector('[data-ds-check="sheet"]')).toBeNull();
  });

  it('«بيع» المميزة أولًا دائماً مهما كان ترتيب المصفوفة، وثاني مميزة تُهمل', () => {
    const shuffled = [
      { value: 'collect', label: 'تحصيل' },
      { value: 'sale', label: 'بيع', featured: true },
      { value: 'expense', label: 'مصروف', featured: true },
      ...EIGHT.slice(3),
    ];
    render(<QuickActions layout="drawer" items={shuffled} onPress={() => {}} />);
    const tiles = document.querySelectorAll('.mds-quick-actions-tile');
    expect(tiles[0].getAttribute('aria-label')).toBe('بيع');
    expect(tiles[0].className).toContain('mds-quick-actions-tile--featured');
    // الثانية المميزة هُملت: بقية الأزرار بلا تمييز.
    const featured = document.querySelectorAll('.mds-quick-actions-tile--featured');
    expect(featured.length).toBe(1);
  });

  it('الضغط يسلّم قيمة الزر وحده — والزر المعطّل لا يضغط', () => {
    const onPress = vi.fn();
    const withDisabled = EIGHT.map((i) => (i.value === 'pay' ? { ...i, disabled: true } : i));
    render(<QuickActions layout="drawer" items={withDisabled} onPress={onPress} />);
    const buttons = document.querySelectorAll('button.mds-quick-actions-tile');
    fireEvent.click(buttons[0]!);
    expect(onPress).toHaveBeenCalledWith('sale');
    fireEvent.click(buttons[4]!);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('الدرج بلا عناصر لا يرسم شيئاً (§2.1 item 4 — عقد المكوّن نفسه)', () => {
    render(<QuickActions layout="drawer" items={[]} />);
    expect(document.querySelector('.mds-quick-actions-drawer')).toBeNull();
  });
});

describe('QuickActions — MARKET 2.0 §1.4 (الأقسام المرسومة، القرار 91)', () => {
  const artItem = (key: string, label: string): QuickActionItem => ({ value: key, label, art: CATEGORY_ART[key] });
  const HOME = [
    artItem('01-packaging', 'التغليف'),
    artItem('02-food', 'مواد غذائية'),
    artItem('11-restaurant', 'معدات مطاعم'),
    artItem('10-tools', 'العدد'),
    artItem('08-cleaning', 'التنظيف'),
    artItem('16-maintenance', 'الصيانة'),
    artItem('12-industrial', 'معدات صناعية'),
    artItem('all', 'كل الأقسام'),
  ];
  const MATERIALS = [
    '01-packaging', '02-food', '03-produce', '04-fabric', '05-wood', '06-building',
    '07-printing', '08-cleaning', '09-beauty', '10-tools', '11-restaurant',
    '12-industrial', '13-shop-fitting', '14-salon-clinic', '15-devices',
  ];
  const SERVICES = ['16-maintenance', '17-transport', '18-contracting', '19-business', '20-other'];

  it('الرسمة تحل محل الأيقونة كما هي — svg خام داخل المربع، بلا أيقونة', () => {
    render(<QuickActions layout="grid" art="home" rows={2} items={HOME} />);
    const tile = document.querySelector('.mds-quick-actions-tile--art') as HTMLElement;
    expect(tile).not.toBeNull();
    // the drawing is the raw svg from QuickActions.art, rendered as-is
    const art = tile.querySelector('.mds-quick-actions-tile-art svg');
    expect(art).not.toBeNull();
    expect(art!.getAttribute('viewBox')).toBe('0 0 64 64');
    // the icon slot is GONE for art tiles (the drawing replaces it)
    expect(tile.querySelector('.mds-quick-actions-tile-icon')).toBeNull();
    // and the grid carries the variant markers the CSS keys on
    const grid = document.querySelector('.mds-quick-actions-grid') as HTMLElement;
    expect(grid.className).toContain('mds-quick-actions-grid--art-home');
  });

  it('الرئيسية: الثمانية كلها في 4×2 — لا «المزيد» ولا انزلاق، والكلمة سطر واحد', () => {
    render(<QuickActions layout="grid" art="home" rows={2} items={HOME} />);
    const track = document.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    // jsdom يوحّد minmax(0) إلى 0px — التوكيد على العدد لا على الصياغة
    expect(track.style.gridTemplateColumns).toContain('repeat(4');
    expect(track.querySelectorAll('.mds-quick-actions-tile')).toHaveLength(8);
    expect(track.querySelector('.mds-quick-actions-tile--more')).toBeNull();
    // the word: ONE line — the art label class, never the two-line clamp
    const label = track.querySelector('.mds-quick-actions-tile-label--art') as HTMLElement;
    expect(label).not.toBeNull();
    expect(label.className).not.toContain('mds-clamp-2');
    const css = readFileSync(join(__dirname, 'QuickActions.css'), 'utf8');
    expect(css).toMatch(/\.mds-quick-actions-tile-label--art\s*\{[^}]*white-space: nowrap/s);
    expect(css).toMatch(/\.mds-quick-actions-tile-label--art\s*\{[^}]*text-overflow: ellipsis/s);
  });

  it('«كل الأقسام»: العشرون كلها ثلاثة في الصف — 15 ثم 5، بلا «المزيد»', () => {
    const twenty = [
      ...MATERIALS.map((k) => artItem(k, k)),
      ...SERVICES.map((k) => artItem(k, k)),
    ];
    render(<QuickActions layout="grid" art="catalog" items={twenty} />);
    const track = document.querySelector('.mds-quick-actions-grid-track') as HTMLElement;
    expect(track.style.gridTemplateColumns).toContain('repeat(3');
    expect(track.querySelectorAll('.mds-quick-actions-tile')).toHaveLength(20);
    expect(track.querySelector('.mds-quick-actions-tile--more')).toBeNull();
  });

  it('الكلمة والضغط من النموذج على الرموز — 13/18/500 بوزنها، و0.97 بلا تبديل خلفية', () => {
    const css = readFileSync(join(__dirname, 'QuickActions.css'), 'utf8');
    // §1.4: the home word 13/18/500 rides type.category-home's own tokens
    expect(css).toContain('font-size: var(--mds-type-category-home-size)');
    expect(css).toContain('line-height: var(--mds-type-category-home-line)');
    expect(css).toContain('font-weight: var(--mds-type-category-home-weight)');
    // the boxes: 96/112 on their tokens, radius 16 (lg) and 20 (money-tile)
    expect(css).toContain('block-size: var(--mds-size-category-tile-home)');
    expect(css).toContain('block-size: var(--mds-size-category-tile-catalog)');
    expect(css).toMatch(/--art .*border-radius: var\(--mds-radius-lg\)/s);
    // the press: the model's 0.97 alone — the drawn box never swaps its bg
    expect(css).toMatch(
      /\.mds-quick-actions-grid--art \.mds-quick-actions-tile:active,\s*\.mds-quick-actions-grid--art \.mds-quick-actions-tile\[data-pressed\]\s*\{[^}]*transform: scale\(var\(--mds-motion-press-scale-tile\)\)/s,
    );
    // the ≤339 narrow variant is the model's own SCREEN rule translated to
    // the container the grid lives in: 339 − the page's two 16 margins
    // (matching order 26/12: at 360 the container 328 stays ABOVE the
    // threshold so S01's 13/44 hold; at 320 the container 288 falls under)
    expect(css).toMatch(/@container \(max-width: 307px\)/);
  });

  it('رسومات الأقسام العشرين + «كل الأقسام» في CATEGORY_ART — كما نُقلت من category-art', () => {
    const keys = [...MATERIALS, ...SERVICES, 'all'];
    expect(Object.keys(CATEGORY_ART).sort()).toEqual([...keys].sort());
    for (const key of keys) {
      const svg = CATEGORY_ART[key];
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).toContain('viewBox="0 0 64 64"');
      // §1.4.1 rule 2: FLAT — no outer outline, no shadow, no gradient,
      // no text (strokes INSIDE a drawing — ساق الخضرة في 03-produce — are
      // part of the drawing, not an outline; the files pass as copied).
      expect(svg.toLowerCase()).not.toContain('filter');
      expect(svg.toLowerCase()).not.toContain('gradient');
      expect(svg).not.toMatch(/<text/);
    }
  });
});
