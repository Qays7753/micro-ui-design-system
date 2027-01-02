import { render, fireEvent, cleanup } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { IconButton } from '../IconButton/index';
import { Button } from '../Button/index';
import { BackIcon, PlusIcon } from '../../icons';
import { PageHeader } from './PageHeader';
import { PageHeaderStates } from './PageHeader.states';

const TITLE = ar['title.movements'].text;

afterEach(cleanup);

describe('PageHeader (BRIEF 9.1, 23.16, 23.20)', () => {
  it('renders the title at title-screen 28/36 (23.20 anatomy)', () => {
    const { container } = render(<PageHeader label={TITLE} />);
    const title = container.querySelector('.mds-page-header-title') as HTMLElement;
    expect(title.textContent).toBe(TITLE);
    /* القرار 28: h2 — h1 الوحيد صار مربع الشريط (K1.2)، وPageHeader
       لا يكرر اسم الشاشة. */
    expect(title.tagName).toBe('H2');
    expect(container.querySelector('h1')).toBeNull();
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    expect(css).toContain('var(--mds-type-title-screen-size)');
    expect(css).toContain('-webkit-line-clamp: 2');
    expect(PageHeaderStates).toContain('default');
  });

  it('main screen has no back button and no collapse (9.1)', () => {
    const { container } = render(<PageHeader label={TITLE} caption />);
    expect(container.querySelector('.mds-page-header-back')).toBeNull();
    expect(
      (container.querySelector('.mds-page-header-title') as HTMLElement).classList.contains(
        'mds-type-label-strong',
      ),
    ).toBe(false);
    expect(PageHeaderStates).toContain('mainScreen');
  });

  it('sub screen renders the real back IconButton through leading (23.2)', () => {
    const onBack = vi.fn();
    const { container } = render(
      <PageHeader
        label={TITLE}
        leading={<IconButton label={ar['button.back'].text} onPress={onBack}><BackIcon /></IconButton>}
      />,
    );
    const back = container.querySelector('.mds-icon-button') as HTMLElement;
    expect(back).not.toBeNull();
    expect(back.getAttribute('aria-label')).toBe(ar['button.back'].text);
    fireEvent.pointerDown(back, { pointerId: 1, clientX: 5, clientY: 5 });
    fireEvent.pointerUp(back, { pointerId: 1 });
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(PageHeaderStates).toContain('subScreenBack');
  });

  it('never renders the back control as a text link (rule 46: back is an IconButton, not a link)', () => {
    const { container } = render(
      <PageHeader
        label={TITLE}
        leading={<IconButton label={ar['button.back'].text} onPress={() => {}}><BackIcon /></IconButton>}
      />,
    );
    expect(container.querySelector('a')).toBeNull();
    // the only back control is the 48 IconButton
    expect(container.querySelector('.mds-icon-button')).not.toBeNull();
  });

  it('collapses to label-strong beside the back button when scrolled (9.1)', () => {
    const { container } = render(
      <PageHeader
        label={TITLE}
        leading={<IconButton label={ar['button.back'].text} onPress={() => {}}><BackIcon /></IconButton>}
        caption
      />,
    );
    expect(container.querySelector('.mds-page-header--collapsed')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    expect(css).toContain('var(--mds-type-label-strong-size)');
    expect(PageHeaderStates).toContain('collapsedOnScroll');
  });

  it('accepts the hide-amounts IconButton in its end slot (1.7 ت1: «مشروعي الآن»)', () => {
    const { container } = render(
      <PageHeader
        label={ar['nav.todayLong'].text}
        trailing={<IconButton label={ar['button.hideAmounts'].text}><BackIcon /></IconButton>}
      />,
    );
    const end = container.querySelector('.mds-page-header-end') as HTMLElement;
    expect(end).not.toBeNull();
    expect(end.querySelector('.mds-icon-button')).not.toBeNull();
    // the end slot centers its content on the title's line (the 48 touch
    // floor is the header's own min-height, the row never grows for it)
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    expect(css).toContain('min-height: var(--mds-size-control-lg)');
    expect(css).toContain('align-items: center');
    expect(PageHeaderStates).toContain('mainScreen');
  });

  it('renders the trailing slot (metric / period / creation action)', () => {
    const { container } = render(
      <PageHeader label={TITLE} trailing={<span data-testid="m">M</span>} />,
    );
    expect(container.querySelector('.mds-page-header-end')).not.toBeNull();
    expect(PageHeaderStates).toContain('withTrailing');
  });

  it('MANAGE §3.13: the «عملية جديدة» creation button rides the title line\'s end', () => {
    // the manage pattern, exactly as the app composes it (§3.13-1): the
    // existing end place (1.7 ت1) — NOT a new option — carrying a
    // secondary sm Button on canvas (ت3: surface fill + hairline edge),
    // the plus icon 20 at the start, the a.new_operation label.
    const { container } = render(
      <PageHeader
        label={ar['nav.orders'].text}
        trailing={
          <Button variant="secondary" size="sm" mode="canvas" onPress={() => undefined}>
            <PlusIcon />
            {ar['a.new_operation'].text}
          </Button>
        }
      />,
    );
    // the button lives in the header's end slot, named from the catalog
    const end = container.querySelector('.mds-page-header-end') as HTMLElement;
    expect(end).not.toBeNull();
    const button = end.querySelector('button') as HTMLElement;
    expect(button.textContent).toContain(ar['a.new_operation'].text);
    expect(button.querySelector('svg')).not.toBeNull();
    expect(button.className).toContain('mds-button--secondary');
    expect(button.className).toContain('mds-button--sm');
    // the title line keeps its anatomy: the title, then the end slot
    const title = container.querySelector('.mds-page-header-title') as HTMLElement;
    expect(title.textContent).toBe(ar['nav.orders'].text);
  });
});

describe('140 (مراجعة الهاتف): the title floors at its longest word — never a mid-glyph clip', () => {
  it('the title rule carries min-width: min-content (the wide-word floor)', () => {
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    // before #140 the rule carried min-width: 0: on 320@200% the results
    // header «5 إعلانات» was clipped 33px INSIDE «إعلانات» while the row
    // itself could fit (word 180 + end slot 100 ≤ 288 content).
    expect(css).toMatch(/\.mds-page-header-title\s*\{[^}]*min-width:\s*min-content/s);
  });
});

describe('140 (تكملة): the end slot yields the last pixels before anything escapes', () => {
  it('the end slot rule carries min-width: 0 — a couple of deficit pixels, never an edge escape', () => {
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    // on 320@200% (webkit) the results header stood exactly at its floor:
    // the title's longest word 180 + the sort button ~100 + the gap > 288
    // by 2px and the end slot escaped to −2 past the edge; with min-width
    // 0 it absorbs those 2px (its content stays above its own minimum).
    expect(css).toMatch(/\.mds-page-header-end\s*\{[^}]*min-width:\s*0/s);
  });
});

describe('140 (ختام): the end slot\'s children follow its shrink', () => {
  it('every child of the end slot caps at the slot — the «رتب» button never escapes the edge', () => {
    const css = readFileSync(join(__dirname, 'PageHeader.css'), 'utf8');
    // after min-width: 0 on the slot, the text button inside kept its own
    // 112px box in the 110px slot and escaped 2px past the edge; the cap
    // makes it trim from its own padding instead of the document edge.
    expect(css).toMatch(/\.mds-page-header-end > \*\s*\{[^}]*max-width:\s*100%/s);
  });
});
