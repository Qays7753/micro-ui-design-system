import { render, cleanup, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, expect, it, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { ContextBar } from './ContextBar';
import { ContextBarStates } from './ContextBar.states';

const NAME = ar['title.contextBar'].text;

afterEach(cleanup);

describe('ContextBar (BRIEF 9.1, 23.16)', () => {
  it('renders the two slots with role=banner', () => {
    const { container } = render(
      <ContextBar label={NAME} leading={<span>S</span>} trailing={<span>NA</span>} />,
    );
    const bar = container.querySelector('.mds-context-bar') as HTMLElement;
    expect(bar.getAttribute('role')).toBe('banner');
    expect(container.querySelector('.mds-context-bar-start')?.textContent).toBe('S');
    expect(container.querySelector('.mds-context-bar-end')?.textContent).toBe('NA');
    expect(ContextBarStates).toContain('default');
  });

  it('the bottom hairline binds to the scrolled modifier only (23.16)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--scrolled');
    const baseBlock = css.slice(css.indexOf('.mds-context-bar {'), css.indexOf('/* 23.16'));
    expect(baseBlock.includes('border-bottom')).toBe(false);
    expect(ContextBarStates).toContain('scrolledHairline');
  });

  it('56 height from the token, canvas background, bars layer', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('min-height: calc(var(--mds-size-context-bar) + var(--mds-safe-top))');
    expect(css).toContain('background-color: var(--mds-color-canvas)');
    expect(css).toContain('z-index: var(--mds-layer-bars)');
  });

  it('the end pair never shrinks; the start may (23.20)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('flex: 0 0 auto');
    expect(css).toContain('flex: 0 1 auto');
  });

  it('children fall into the start slot', () => {
    const { container } = render(<ContextBar label={NAME}><span>C</span></ContextBar>);
    expect(container.querySelector('.mds-context-bar-start')?.textContent).toBe('C');
  });
});

describe('ContextBar variant="main" (MAIN-SCREENS-1.1 §1.2/§7.1, unit ج4)', () => {
  it('renders the main modifier; the default stays a sub bar with NO modifier', () => {
    const { container, rerender } = render(
      <ContextBar label={NAME} variant="main" leading={<span>S</span>} trailing={<span>E</span>} />,
    );
    const bar = container.querySelector('.mds-context-bar') as HTMLElement;
    expect(bar.className).toContain('mds-context-bar--main');
    rerender(<ContextBar label={NAME} leading={<span>S</span>} trailing={<span>E</span>} />);
    expect((bar as HTMLElement).className).not.toContain('mds-context-bar--main');
    expect(ContextBarStates).toContain('mainVariant');
  });

  it('the start slot SHRINKS at 200% — the squeeze splits, the h1 center never dies alone (this item; the 81 discipline)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--main .mds-context-bar-start');
    // the slot yields with the row (0 1 auto — NOT 0 0 auto: a content-sized
    // start refused to shrink at 200%, the only-shrinkable center collapsed
    // to 0 and the screen's h1 died with a spilling bar — 13.1/13.2), the
    // box inside floors at the touch minimum (the 81 rule), and the center
    // keeps its grow for the free space (K1.1 — the box fills what remains).
    expect(css).toMatch(/\.mds-context-bar--main \.mds-context-bar-start \{[^}]*flex: 0 1 auto/s);
    expect(css).not.toMatch(/\.mds-context-bar--main \.mds-context-bar-start \{[^}]*flex: 0 0 auto/s);
    expect(css).toMatch(
      /\.mds-context-bar-start \.mds-project-switcher \{[^}]*min-width: var\(--mds-size-touch-min\);/s,
    );
    expect(css).toMatch(/\.mds-context-bar-center \{[^}]*flex: 1 1 auto/s);
    expect(ContextBarStates).toContain('mainVariant');
  });

  it('the touch boxes sit FLUSH — the row and the pair carry no gap (§1.5: 192 + 48 + 48 = 288)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toMatch(/\.mds-context-bar--main \{[^}]*gap: 0;/s);
    expect(css).toMatch(/\.mds-context-bar--main \.mds-context-bar-end \{[^}]*gap: 0;/s);
    // the sub variant keeps its own gaps (the unchanged default) — K1.1
    // names the tile gap layout.touch-gap-min (8 = the same value, by name)
    expect(css).toMatch(/\.mds-context-bar \{[^}]*gap: var\(--mds-layout-touch-gap-min\);/s);
    expect(css).toMatch(/\.mds-context-bar-end \{[^}]*gap: var\(--mds-layout-touch-gap-min\);/s);
    expect(ContextBarStates).toContain('mainFlushPair');
  });

  it('the tablet margin rides the main variant only (§1.2)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('@media (min-width: 46.5rem)');
    expect(css).toMatch(
      /\.mds-context-bar--main \{[^}]*padding-inline: var\(--mds-layout-screen-margin-tablet\);/s,
    );
    expect(css).toContain('var(--mds-layout-screen-margin-tablet)');
    expect(ContextBarStates).toContain('mainTabletMargin');
  });

  it('the scrolled hairline and the shared anatomy stay for the main variant (§1.2)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toContain('.mds-context-bar--scrolled');
    expect(css).toContain('min-height: calc(var(--mds-size-context-bar) + var(--mds-safe-top))');
    expect(css).toContain('padding-block-start: var(--mds-safe-top);');
  });
});

describe('ContextBar title+search box (DESIGN-STANDARD-4.0 K1.2/K1.3, A4)', () => {
  const search = {
    onOpen: vi.fn(),
    onQueryChange: vi.fn(),
    onSubmit: vi.fn(),
    onCancel: vi.fn(),
  };

  afterEach(() => {
    vi.restoreAllMocks();
    search.onOpen.mockClear();
    search.onQueryChange.mockClear();
    search.onSubmit.mockClear();
    search.onCancel.mockClear();
  });

  it('K1.2: the bare title is the screen’s ONLY h1 — never a button, no box chrome', () => {
    const { container } = render(<ContextBar label="المالية" />);
    const h1 = container.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1?.textContent).toContain('المالية');
    expect(container.querySelector('.mds-context-bar-box')).toBeNull();
    // no button rides the center: the bare title is never a button (K1.2)
    expect(container.querySelector('.mds-context-bar-center button')).toBeNull();
  });

  it('K1.2: with `search` the box is the surface pill — an h1 wrapping a button that names the screen and describes itself', () => {
    const { container } = render(<ContextBar label="الطلبات" search={{}} />);
    const h1 = container.querySelector('h1');
    expect(h1).not.toBeNull();
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    expect(box.tagName).toBe('BUTTON');
    expect(box.getAttribute('aria-label')).toBe('الطلبات');
    // the hidden description says what the press does
    const hintId = box.getAttribute('aria-describedby');
    expect(hintId).toBeTruthy();
    const hint = container.querySelector('[id="' + hintId + '"]');
    expect(hint?.textContent).toBe('اضغط للبحث في الطلبات');
    expect(box.querySelector('svg')).not.toBeNull();
  });

  it('K1.3: pressing the box opens the field — the tiles hide, the input takes the row, the scrim rides below', async () => {
    const { container } = render(
      <ContextBar label="الطلبات" search={search} leading={<span>S</span>} trailing={<span>N</span>} />,
    );
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
      fireEvent.pointerUp(box, { pointerId: 21 });
    await waitFor(() => expect(container.querySelector('.mds-context-bar--searching')).not.toBeNull());
    // the input took the row
    const input = container.querySelector('.mds-context-bar-input') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.getAttribute('type')).toBe('search');
    expect(input.getAttribute('enterkeyhint')).toBe('search');
    expect(input.getAttribute('placeholder')).toBe('ابحث في الطلبات');
    // the back tile rides inside the field
    expect(container.querySelector('.mds-context-bar-back')).not.toBeNull();
    // the scrim rides under the bar
    expect(container.querySelector('.mds-context-bar-scrim')).not.toBeNull();
    expect(search.onOpen).toHaveBeenCalledTimes(1);
  });

  it('K1.3: typing debounces onQueryChange by quality.search-debounce-ms (250) and Enter submits the draft', async () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<ContextBar label="المالية" search={search} />);
      const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
      fireEvent.pointerDown(box, { pointerId: 21 });
        fireEvent.pointerUp(box, { pointerId: 21 });
      const input = container.querySelector('.mds-context-bar-input') as HTMLInputElement;
      await act(async () => {
        fireEvent.change(input, { target: { value: 'فستان' } });
      });
      expect(search.onQueryChange).not.toHaveBeenCalled();
      await act(async () => {
        vi.advanceTimersByTime(250);
      });
      expect(search.onQueryChange).toHaveBeenCalledWith('فستان');
      await act(async () => {
        fireEvent.keyDown(input, { key: 'Enter' });
      });
      expect(search.onSubmit).toHaveBeenCalledWith('فستان');
    } finally {
      vi.useRealTimers();
    }
  });

  it('K1.3: Escape and the scrim CANCEL — unsubmitted typing never filters silently', async () => {
    const { container } = render(<ContextBar label="المالية" search={search} />);
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
      fireEvent.pointerUp(box, { pointerId: 21 });
    const input = container.querySelector('.mds-context-bar-input') as HTMLInputElement;
    await act(async () => {
      fireEvent.change(input, { target: { value: 'مباري' } });
    });
    await act(async () => {
      fireEvent.keyDown(window, { key: 'Escape' });
    });
    await waitFor(() => expect(container.querySelector('.mds-context-bar--searching')).toBeNull());
    expect(search.onCancel).toHaveBeenCalledTimes(1);
    // the field is gone; the box is back
    expect(container.querySelector('.mds-context-bar-box')).not.toBeNull();
  });

  it('K1.3: the in-field clear empties the draft, fires the debounced empty query and refocuses', async () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<ContextBar label="المالية" search={search} />);
      const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
      fireEvent.pointerDown(box, { pointerId: 21 });
        fireEvent.pointerUp(box, { pointerId: 21 });
      const input = container.querySelector('.mds-context-bar-input') as HTMLInputElement;
      await act(async () => {
        fireEvent.change(input, { target: { value: 'x' } });
      });
      const clear = container.querySelector('.mds-context-bar-clear') as HTMLButtonElement;
      expect(clear).not.toBeNull();
      fireEvent.pointerDown(clear, { pointerId: 21 });
        fireEvent.pointerUp(clear, { pointerId: 21 });
      await act(async () => {
        vi.advanceTimersByTime(250);
      });
      expect(search.onQueryChange).toHaveBeenCalledWith('');
      expect(input.value).toBe('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('K1.3: the states render their standard texts — searching, empty, error with the retry', () => {
    const { container, rerender } = render(
      <ContextBar label="المالية" search={search} searchState="loading" />,
    );
    // K1.3: the states ride UNDER the bar while the search is OPEN
    fireEvent.pointerDown(container.querySelector('.mds-context-bar-box') as HTMLButtonElement, { pointerId: 21 });
    fireEvent.pointerUp(container.querySelector('.mds-context-bar-box') as HTMLButtonElement, { pointerId: 21 });
    expect(container.querySelector('.mds-context-bar-state')?.textContent).toContain('جارٍ البحث…');
    rerender(<ContextBar label="المالية" search={search} searchState="empty" query="فستان" />);
    // the empty sentence names the SEARCHED text — the live draft the user typed
    fireEvent.change(container.querySelector('.mds-context-bar-input') as HTMLInputElement, { target: { value: 'فستان' } });
    expect(container.textContent).toContain('لا نتائج لـ«فستان» في المالية.');
    expect(container.textContent).toContain('جرّب كلمة أقصر أو تحقق من الإملاء.');
    rerender(<ContextBar label="المالية" search={search} searchState="error" />);
    expect(container.textContent).toContain('تعذّر البحث.');
    const retry = container.querySelector('.mds-context-bar-retry') as HTMLButtonElement;
    expect(retry.textContent).toBe('أعد المحاولة');
  });

  it('K1.3: the recents ride under the bar only while the draft is empty — history icon, the text, the remove', async () => {
    const onRecentPress = vi.fn();
    const onRecentRemove = vi.fn();
    const { container } = render(
      <ContextBar
        label="المالية"
        search={search}
        recent={['فستان', 'خمر']}
        onRecentPress={onRecentPress}
        onRecentRemove={onRecentRemove}
      />,
    );
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
      fireEvent.pointerUp(box, { pointerId: 21 });
    const rows = container.querySelectorAll('.mds-context-bar-recent-row');
    expect(rows.length).toBe(2);
    expect(container.querySelector('.mds-context-bar-recent-icon svg')).not.toBeNull();
    const hit = rows[0].querySelector('.mds-context-bar-recent-hit') as HTMLButtonElement;
    fireEvent.pointerDown(hit, { pointerId: 21 });
      fireEvent.pointerUp(hit, { pointerId: 21 });
    expect(onRecentPress).toHaveBeenCalledWith('فستان');
    const remove = rows[0].querySelector('.mds-context-bar-recent-remove') as HTMLButtonElement;
    fireEvent.pointerDown(remove, { pointerId: 21 });
      fireEvent.pointerUp(remove, { pointerId: 21 });
    expect(onRecentRemove).toHaveBeenCalledWith('فستان');
  });

  it('121 (K1.3/القرار 62): recents and results STACK — the panel flows under the recents, the × of each row stays pressable', async () => {
    const onRecentRemove = vi.fn();
    const { container } = render(
      <ContextBar
        label="المالية"
        search={search}
        recent={['فستان', 'خمر']}
        onRecentRemove={onRecentRemove}
        results={
          <div className="host-results">
            <button type="button">امسح الكل</button>
          </div>
        }
      />,
    );
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
      fireEvent.pointerUp(box, { pointerId: 21 });
    const below = container.querySelector('.mds-context-bar-below') as HTMLElement;
    const recent = container.querySelector('.mds-context-bar-recent') as HTMLElement;
    const panel = container.querySelector('.mds-context-bar-panel') as HTMLElement;
    expect(recent).not.toBeNull();
    expect(panel).not.toBeNull();
    /* 121: one stacking column — both blocks live in the same
       below-column with the panel AFTER the recents. The CSS
       (position:relative + the below flex column) makes DOM order the
       visual order, so this order IS the stacking proof: the panel
       starts where the recents end and can never cover them. */
    expect(recent.parentElement).toBe(below);
    expect(panel.parentElement).toBe(below);
    expect([...below.children].indexOf(panel)).toBeGreaterThan([...below.children].indexOf(recent));
    /* The recents stay fully visible with results shown — the × of the
       first row rides INSIDE the recents block, pressable. */
    const rows = container.querySelectorAll('.mds-context-bar-recent-row');
    expect(rows.length).toBe(2);
    const remove = rows[0].querySelector('.mds-context-bar-recent-remove') as HTMLButtonElement;
    fireEvent.pointerDown(remove, { pointerId: 21 });
      fireEvent.pointerUp(remove, { pointerId: 21 });
    expect(onRecentRemove).toHaveBeenCalledWith('فستان');
  });

  it('K1.3: the applied row shows the filtered screen — «بحث: {النص}» with the clear', async () => {
    const onClearApplied = vi.fn();
    const { container } = render(
      <ContextBar label="المالية" search={search} applied="فستان" onClearApplied={onClearApplied} />,
    );
    const row = container.querySelector('.mds-context-bar-applied');
    expect(row).not.toBeNull();
    expect(row?.textContent).toContain('بحث: فستان');
    const clear = container.querySelector('.mds-context-bar-applied-clear') as HTMLButtonElement;
    expect(clear.getAttribute('aria-label')).toBe('امسح البحث');
    fireEvent.pointerDown(clear, { pointerId: 21 });
      fireEvent.pointerUp(clear, { pointerId: 21 });
    expect(onClearApplied).toHaveBeenCalledTimes(1);
  });

  it('K1.1 (Decision 35): «⋯» rides the SUB bar’s end only when onMore is passed — never on main', () => {
    const onMore = vi.fn();
    const { container } = render(<ContextBar label="التفاصيل" onMore={onMore} />);
    const more = container.querySelector('.mds-context-bar-more') as HTMLButtonElement;
    expect(more).not.toBeNull();
    expect(more.getAttribute('aria-label')).toBe('المزيد');
    expect(more.closest('.mds-context-bar-end')).not.toBeNull();
    fireEvent.pointerDown(more, { pointerId: 21 });
    fireEvent.pointerUp(more, { pointerId: 21 });
    expect(onMore).toHaveBeenCalledTimes(1);
    // main carries no more tile even with the callback
    const main = render(<ContextBar label="المالية" variant="main" onMore={onMore} />);
    expect(main.container.querySelector('.mds-context-bar-more')).toBeNull();
  });

  it('K1.4: the box expands by clip-path — the field enters AT the box’s rect (the from frame) and opens to the full row over the md step, never an animated width', async () => {
    const { container } = render(<ContextBar label="الطلبات" search={search} leading={<span>S</span>} trailing={<span>N</span>} />);
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
    fireEvent.pointerUp(box, { pointerId: 21 });
    const field = container.querySelector('.mds-context-bar-field') as HTMLElement;
    expect(field).not.toBeNull();
    // the from frame carries the measured insets inline — jsdom rects are
    // all-zero and its CSSOM collapses them, so the from value reads
    // inset(0px); what matters here is the MECHANISM: a clip-path is
    // planted BEFORE any transition (no --open class yet), then the open
    // class lands and the CSS owns the md-step ease. Never a width animation.
    expect(field.style.clipPath).toMatch(/^inset\(0px/);
    expect(field.className).not.toContain('mds-context-bar-field--open');
    await waitFor(() => expect(field.className).toContain('mds-context-bar-field--open'));
    expect(css).toMatch(/\.mds-context-bar-field--open \{[^}]*transition: clip-path var\(--mds-motion-duration-md\)/s);
    // M4: no animated width anywhere in the expansion
    expect(css).not.toMatch(/transition:[^}]*width/s);
  });

  it('K1.4: closing reverses over motion.exit then unmounts — Escape keeps the field mounted in the closing phase first', async () => {
    const { container } = render(<ContextBar label="الطلبات" search={search} />);
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
    fireEvent.pointerUp(box, { pointerId: 21 });
    await waitFor(() =>
      expect((container.querySelector('.mds-context-bar-field') as HTMLElement).className).toContain('mds-context-bar-field--open'),
    );
    await act(async () => {
      fireEvent.keyDown(window, { key: 'Escape' });
    });
    // the closing phase: the field is STILL mounted with the exit
    // transition, and the insets come back (the box’s own place)
    const closing = container.querySelector('.mds-context-bar-field') as HTMLElement;
    expect(closing.className).toContain('mds-context-bar-field--closing');
    expect(css).toMatch(/\.mds-context-bar-field--closing \{[^}]*transition: clip-path var\(--mds-motion-exit-md\)/s);
    // the exit window (motion.exit.ms + the fallback slack) unmounts the
    // field and cancels the unsubmitted draft
    await waitFor(
      () => expect(container.querySelector('.mds-context-bar-field')).toBeNull(),
      { timeout: 1500 },
    );
    await waitFor(() => expect(container.querySelector('.mds-context-bar--searching')).toBeNull());
    expect(search.onCancel).toHaveBeenCalledTimes(1);
  });

  it('K1.4: reduced motion swaps instantly — the media block kills the clip transitions', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    const media = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(media).toContain('.mds-context-bar-field--open');
    expect(media).toContain('.mds-context-bar-field--closing');
  });

  it('K1.3: the focus rides the press handler itself — the input is focused the moment the press lands (iOS opens the keyboard on the gesture)', () => {
    const { container } = render(<ContextBar label="الطلبات" search={search} />);
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
    fireEvent.pointerUp(box, { pointerId: 21 });
    // flushSync lands the field inside the handler — the focus is already
    // on the input, no frame to wait for
    const input = container.querySelector('.mds-context-bar-input') as HTMLInputElement;
    expect(document.activeElement).toBe(input);
  });

  it('K1.2: the hidden description never paints — the hairline clip keeps it in the a11y tree', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toMatch(/\.mds-context-bar-hint \{[^}]*clip-path: inset\(50%\);/s);
    expect(css).toMatch(/\.mds-context-bar-hint \{[^}]*opacity: 0;/s);
  });

  it('23.2 (ds-states): every raw tile answers its disabled pair — the box dims, the transparent tiles take disabled-fg', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    expect(css).toMatch(/\.mds-context-bar-box:disabled[^{]*\{[^}]*disabled-bg/s);
    expect(css).toMatch(/\.mds-context-bar-box:disabled[^{]*\{[^}]*disabled-fg/s);
    expect(css).toMatch(/\.mds-context-bar-more:disabled[^{]*\{[^}]*disabled-fg/s);
    expect(css).toMatch(/\.mds-context-bar-back:disabled[^{]*\{[^}]*disabled-fg/s);
    expect(css).toMatch(/\.mds-context-bar-retry:disabled[^{]*\{[^}]*disabled-bg/s);
  });

  it('K1.4: the h1 stays mounted while searching — the screen never loses its only name (L7), and the box goes inert', async () => {
    const { container } = render(<ContextBar label="الطلبات" search={search} />);
    const box = container.querySelector('.mds-context-bar-box') as HTMLButtonElement;
    fireEvent.pointerDown(box, { pointerId: 21 });
    fireEvent.pointerUp(box, { pointerId: 21 });
    await waitFor(() => expect(container.querySelector('.mds-context-bar--searching')).not.toBeNull());
    // the h1 is still there, in its searching face...
    const h1 = container.querySelector('h1');
    expect(h1).not.toBeNull();
    expect(h1?.className).toContain('mds-context-bar-h1--searching');
    expect(h1?.textContent).toContain('الطلبات');
    // ...and its button is out of reach (inert + aria-hidden)
    expect(box.getAttribute('aria-hidden')).toBe('true');
    expect(box.hasAttribute('inert')).toBe(true);
  });
});

describe('81 (DIAGNOSIS): the account box in the sub bar\'s start slot at 200%', () => {
  it('the start slot floors the switcher at the touch minimum — 23.20\'s narrow column, never an overflow', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    // the start slot may shrink (min-width: 0) and the switcher inside it
    // floors at size.touch-min instead of its 23.20 symbol-min: at 200%
    // the box fits its slot and the center name can never cover its touch zone.
    expect(css).toContain('.mds-context-bar-start .mds-project-switcher');
    expect(css).toMatch(/\.mds-context-bar-start \.mds-project-switcher\s*\{[^}]*min-width:\s*var\(--mds-size-touch-min\)/);
  });

  it('the box\'s own 23.20 symbol-min stays for every use OUTSIDE the start slot', () => {
    const switcherCss = readFileSync(join(__dirname, '../ProjectSwitcher/ProjectSwitcher.css'), 'utf8');
    expect(switcherCss).toMatch(/\.mds-project-switcher\s*\{[^}]*min-width:\s*var\(--mds-size-switcher-min-width\)/);
  });

  it('the role line ellipsizes one line — the column\'s min-content never blocks the shrink', () => {
    const switcherCss = readFileSync(join(__dirname, '../ProjectSwitcher/ProjectSwitcher.css'), 'utf8');
    const role = switcherCss.match(/\.mds-project-switcher-role\s*\{[^}]*\}/)?.[0] ?? '';
    expect(role).toContain('text-overflow: ellipsis');
    expect(role).toContain('overflow: hidden');
  });

  it('the sub-bar row keeps the box inside the start slot (the box precedes the center in DOM order)', () => {
    const { container } = render(
      <ContextBar label={NAME} data-ds-check="context-bar-sub-account">
        <span data-testid="back" />
        <span data-testid="box" className="mds-project-switcher" />
      </ContextBar>,
    );
    const start = container.querySelector('.mds-context-bar-start') as HTMLElement;
    const center = container.querySelector('.mds-context-bar-center') as HTMLElement;
    expect(start.contains(container.querySelector('[data-testid="box"]'))).toBe(true);
    // DOM order: the start slot paints BEFORE the center — an overflowing
    // child would be covered by it; with the touch floor it never overflows.
    expect(start.compareDocumentPosition(center) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe('138 (مراجعة الهاتف): the bare title keeps its flex basis and the box its touch floor', () => {
  it('the bare title carries the flex trio — one-line basis, longest-word floor, slot ceiling', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    // before #138 the base name rule's min-width: 0 gave the CENTER a ~0
    // flex basis: on 390@100% the sub bar measured the switcher at 158px
    // and the title at 39px — «كل الأقسام» cut to «كل/الأقسـ» with no «…».
    // the trio: width: max-content (basis = its one line), min-width:
    // min-content (floor = the longest word), max-width: 100% (ceiling =
    // the slot) — a tight bar wraps the title to two readable lines and
    // the deficit lands on the start slot's switcher (its ellipsis and
    // its 48 floor are #81's own).
    expect(css).toMatch(/\.mds-context-bar-name--bare\s*\{[^}]*width:\s*max-content/s);
    expect(css).toMatch(/\.mds-context-bar-name--bare\s*\{[^}]*min-width:\s*min-content/s);
    expect(css).toMatch(/\.mds-context-bar-name--bare\s*\{[^}]*max-width:\s*100%/s);
  });

  it('the search box floors its WIDTH at size.touch-min — the same 48 as the switcher (#81)', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    // at 200% on the narrow phones the end tiles squeezed the box to
    // 35-43px wide — under the touch minimum and under its own #81
    // principle («the box floors at the touch minimum»).
    expect(css).toMatch(/\.mds-context-bar-box\s*\{[^}]*min-width:\s*var\(--mds-size-touch-min\)/s);
  });

  it('the base name rule keeps min-width: 0 — the BOX variant stays freely shrinkable inside its own pill', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    // the floor belongs to the BARE title alone; the search pill's name
    // keeps the legacy shrink (the pill is the crop context there).
    expect(css).toMatch(/\.mds-context-bar-name\s*\{[^}]*min-width:\s*0/s);
  });
});

describe('138 (تكملة): the box name is ONE LINE then «…» — K1.2\'s own crop inside the pill', () => {
  it('the box-scoped name rule carries the honest ellipsis trio, not the bare title\'s clamp', () => {
    const css = readFileSync(join(__dirname, 'ContextBar.css'), 'utf8');
    // movements «الحركات» on 390@130%: the pill sat on its 48 floor and
    // the single wide word was cut 41px mid-glyph with no «…» — the clamp
    // belongs to the BARE title; inside the pill the name is one line
    // then «…» (K1.2's own words).
    expect(css).toMatch(/\.mds-context-bar-box \.mds-context-bar-name\s*\{[^}]*white-space:\s*nowrap/s);
    expect(css).toMatch(/\.mds-context-bar-box \.mds-context-bar-name\s*\{[^}]*text-overflow:\s*ellipsis/s);
  });
});
