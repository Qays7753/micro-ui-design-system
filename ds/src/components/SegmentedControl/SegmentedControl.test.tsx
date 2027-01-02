import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { SegmentedControl } from './SegmentedControl';
import { SegmentedControlStates } from './SegmentedControl.states';

// Labels come from the dictionary (no Arabic literals here — ds-copy).
const IN = ar['movement.in'].text;
const OUT = ar['movement.out'].text;
const TRANSFER = ar['movement.transfer'].text;
const GROUP = ar['title.today'].text;

function twoSegments() {
  return [
    { value: 'in', label: IN },
    { value: 'out', label: OUT },
  ];
}

describe('SegmentedControl (BRIEF 9.1, 23.2, 23.20)', () => {
  it('renders a labelled group of real buttons (29.1)', () => {
    render(
      <SegmentedControl leading={twoSegments()} value="in" onChange={() => {}} label={GROUP} />,
    );
    expect(screen.getByRole('group', { name: GROUP })).not.toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(SegmentedControlStates).toContain('default');
  });

  it('marks exactly one segment selected with aria-pressed (23.2)', () => {
    render(
      <SegmentedControl leading={twoSegments()} value="in" onChange={() => {}} label={GROUP} />,
    );
    const inButton = screen.getByRole('button', { name: IN });
    const outButton = screen.getByRole('button', { name: OUT });
    expect(inButton.getAttribute('aria-pressed')).toBe('true');
    expect(outButton.getAttribute('aria-pressed')).toBe('false');
    expect(inButton.className).toContain('mds-segmented-segment--selected');
  });

  it('reports the newly selected value through onChange (23.18)', () => {
    const onChange = vi.fn();
    render(<SegmentedControl leading={twoSegments()} value="in" onChange={onChange} label={GROUP} />);
    // usePress listens to pointer events, not click (BRIEF 23.2 press model).
    fireEvent.pointerDown(screen.getByRole('button', { name: OUT }));
    fireEvent.pointerUp(screen.getByRole('button', { name: OUT }));
    expect(onChange).toHaveBeenCalledWith('out');
  });

  it('does not re-fire when the already selected segment is pressed', () => {
    const onChange = vi.fn();
    render(<SegmentedControl leading={twoSegments()} value="in" onChange={onChange} label={GROUP} />);
    fireEvent.pointerDown(screen.getByRole('button', { name: IN }));
    fireEvent.pointerUp(screen.getByRole('button', { name: IN }));
    // The control reports every press; the app decides what to do with the
    // same value. The contract: onChange fires once per press, never twice.
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('renders up to four segments (9.1 cap)', () => {
    const parts = [
      { value: 'in', label: IN },
      { value: 'out', label: OUT },
      { value: 'transfer', label: TRANSFER },
      { value: 'all', label: ar['button.all'].text },
    ];
    render(<SegmentedControl leading={parts} value="transfer" onChange={() => {}} label={GROUP} />);
    expect(screen.getAllByRole('button')).toHaveLength(4);
    expect(SegmentedControlStates).toContain('fourSegments');
  });

  it('disables the whole control and single segments (23.24(15))', () => {
    render(
      <SegmentedControl
        leading={twoSegments()}
        value="in"
        onChange={() => {}}
        label={GROUP}
        disabled
      />,
    );
    for (const button of screen.getAllByRole('button') as HTMLButtonElement[]) {
      expect(button.disabled).toBe(true);
    }
    expect(SegmentedControlStates).toContain('disabled');
  });

  it('ignores presses on a disabled segment (23.24(15))', () => {
    const onChange = vi.fn();
    const parts = [{ value: 'in', label: IN, disabled: true }, { value: 'out', label: OUT }];
    render(<SegmentedControl leading={parts} value="out" onChange={onChange} label={GROUP} />);
    fireEvent.pointerDown(screen.getByRole('button', { name: IN }));
    fireEvent.pointerUp(screen.getByRole('button', { name: IN }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('carries one leading icon in its segment (23.3)', () => {
    const parts = [{ value: 'in', label: IN, leading: <svg data-testid="seg-icon" /> }];
    render(<SegmentedControl leading={parts} value="in" onChange={() => {}} label={GROUP} />);
    expect(screen.getByTestId('seg-icon')).not.toBeNull();
    expect(SegmentedControlStates).toContain('withIcon');
  });

  it('passes data attributes through to the group container (lab check hooks)', () => {
    const { container } = render(
      <SegmentedControl
        leading={twoSegments()}
        value="in"
        onChange={() => {}}
        label={GROUP}
        data-ds-check="segmented-control"
      />,
    );
    expect(container.querySelector('[data-ds-check="segmented-control"]')).not.toBeNull();
  });
});


describe('SegmentedControl refusal (MANAGE §3.8 — PLAN-MANAGE MA3.8)', () => {
  it('ق2: more than four segments is refused — four render, the rest cut, dev warning', () => {
    const spy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const many = [
      { value: 'a', label: 'أول' },
      { value: 'b', label: 'ثانٍ' },
      { value: 'c', label: 'ثالث' },
      { value: 'd', label: 'رابع' },
      { value: 'e', label: 'خامس' },
      { value: 'f', label: 'سادس' },
    ];
    const { container } = render(
      <SegmentedControl leading={many} value="a" onChange={() => {}} label="المجموعة" />,
    );
    const segments = container.querySelectorAll('.mds-segmented button');
    expect(segments.length).toBe(4);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
});


describe('SegmentedControl touch + one-line contracts (the closure round)', () => {
  it('the ACTUAL touch region rides size.touch-min while the drawn pill stays 40 (the #23 idiom)', () => {
    const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');
    // the out-of-flow hit box: the anchor and the token-derived extension
    expect(css).toContain('position: relative');
    expect(css).toContain('.mds-segmented-segment::before');
    // the hit box spans the full size.touch-min zone: the track's own 4
    // padding plus the pill's 1px border out of the button's padding box
    // ((48 − 38)/2 = 5 each side)
    expect(css).toContain(
      'inset-block: calc(-1 * (var(--mds-layout-segmented-padding) + var(--mds-border-hairline)))');
    // the drawn pill keeps its 40-min-height contract — the visual never grew
    expect(css).toContain('min-height: calc(var(--mds-size-segmented) - var(--mds-layout-segmented-padding) * 2)');
    // the hit box itself paints nothing — no background/border declaration
    // in the ::before rule (the token *name* --mds-border-hairline is a
    // size reference, not a painted border)
    const beforeRule = css.match(/\.mds-segmented-segment::before \{[^}]*\}/s)?.[0] ?? '';
    expect(beforeRule).not.toMatch(/^\s*(background|border)\s*:/m);
    expect(beforeRule).not.toMatch(/--mds-color/);
  });

  it('أدواتي/اللوحة §1.2 بند 7: the label wraps to TWO lines at big font — no more one-line clipping', () => {
    // The owner approved reversing the old one-line contract: the label
    // «منذ البداية» used to clip to «منذ …» at 200% (Y4 wants wrapping).
    // The drawn pill keeps its 40 MINIMUM height; a wrapped label grows
    // the track with it (the same 200% story as every other row).
    const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');
    const labelBlock = css.split('.mds-segmented-segment-label {')[1]?.split('}')[0] ?? '';
    expect(labelBlock).toContain('-webkit-line-clamp: 2');
    expect(labelBlock).toContain('overflow: hidden');
    expect(labelBlock).not.toContain('white-space: nowrap');
    const tsx = readFileSync(join(__dirname, 'SegmentedControl.tsx'), 'utf8');
    // the one-line class is GONE from the label (the clamp owns it now)
    expect(tsx).not.toContain('mds-segmented-segment-label mds-one-line');
    // the pill keeps its drawn minimum height and the track its floor
    const segBlock = css.split('.mds-segmented-segment {')[1]?.split('\n}')[0] ?? '';
    expect(segBlock).toContain('min-height: calc(var(--mds-size-segmented)');
    // خ8 (لوحة §3.8): the segments size to their content, never equal —
    // four of them fit the 320 frame (no 17px spill).
    expect(segBlock).toContain('flex: 0 1 auto');
    expect(segBlock).not.toContain('flex: 1 1 0');
    expect(segBlock).not.toContain('min-width: var(--mds-size-segment-min-width)');
    const trackBlock = css.split('.mds-segmented {')[1]?.split('\n}')[0] ?? '';
    expect(trackBlock).toContain('justify-content: space-between');
  });

  it('R2/9: المسار يلتفّ إلى صفين حين لا تتسع الأجزاء — شرطه بوحدة em فيقياس نسبة العرض إلى الخط', () => {
    const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');
    const trackBlock = css.split('.mds-segmented {')[1]?.split('\n}')[0] ?? '';
    expect(trackBlock).toMatch(/flex-wrap:\s*wrap/);
    expect(trackBlock).toMatch(/container-type:\s*inline-size/);
    // الصفّان اثنان اثنين: نصف المسار لكل جزء، والشرط بوحدة em لا ببكسل ثابت
    expect(css).toMatch(/@container \(max-width: 12em\)\s*\{\s*\.mds-segmented-segment\s*\{[^}]*flex: 1 1 calc\(50% - var\(--mds-layout-segmented-padding\)\)/s);
    expect(css).not.toMatch(/@container \([^)]*px/);
  });
});

describe('SegmentedControl shape="rounded" (البند 272 — design-kit/8-edit-movement V02)', () => {
  it('shape="rounded": صنف الشكل على جذر المجموعة؛ الافتراضي دونه', () => {
    const { container, rerender } = render(
      <SegmentedControl shape="rounded" equal leading={twoSegments()} value="in" onChange={() => {}} label={GROUP} />,
    );
    expect(container.querySelector('.mds-segmented')?.className).toContain('mds-segmented--rounded');
    expect(SegmentedControlStates).toContain('rounded');
    rerender(<SegmentedControl leading={twoSegments()} value="in" onChange={() => {}} label={GROUP} />);
    expect(container.querySelector('.mds-segmented')?.className).not.toContain('mds-segmented--rounded');
  });

  it('الشكل مقيد بالرمزين المقبولين في البند 383: مسار radius.md وجزء radius.segment-rounded بارتفاع size.segmented-compact', () => {
    const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');
    const block = css.slice(css.indexOf('.mds-segmented--rounded {'));
    expect(block).toContain('border-radius: var(--mds-radius-md)');
    expect(block).toContain('border-radius: var(--mds-radius-segment-rounded)');
    expect(block).toContain('min-height: var(--mds-size-segmented-compact)');
    // Nothing else of the default moves: one radius per element, no raw value.
    expect(block).not.toMatch(/\d+px/);
    expect(css.match(/mds-segmented--rounded \.mds-segmented-segment \{/g)?.length).toBe(1);
  });
});

describe('SegmentedControl at 200% on WebKit (ROUND-FIX §9b re-check)', () => {
  it('the segment sets its block padding to none: the UA button padding is font-relative and grew the track to 55 on WebKit at 200%', () => {
    const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');
    const button = css.slice(css.indexOf('.mds-segmented-segment {'), css.indexOf('.mds-segmented-segment::before'));
    expect(button).toContain('padding-inline: var(--mds-space-12);');
    expect(button).toContain('padding-block: 0;');
  });
});

describe('SegmentedControl — بعرض كلامه (MICRO-ADMIN-C)', () => {
  const two = [{ value: 'in', label: IN }, { value: 'out', label: OUT }];
  const css = readFileSync(join(__dirname, 'SegmentedControl.css'), 'utf8');

  it('الافتراضي كما كان: لا صنف ولا سمة جديدة', () => {
    const { container } = render(<SegmentedControl label={IN} leading={two} value="in" onChange={() => {}} />);
    expect(container.querySelector('.mds-segmented--content')).toBeNull();
    expect(container.querySelector('[data-label]')).toBeNull();
  });

  it('الخيار: الاختيار والتعطيل كما هما، وكل اسم يحجز عرضه بالخط العريض', () => {
    const onChange = vi.fn();
    const { container } = render(<SegmentedControl layout="content" label={IN} leading={[two[0], { ...two[1], disabled: true }]} value="in" onChange={onChange} />);
    expect(container.querySelector('.mds-segmented--content')).not.toBeNull();
    expect([...container.querySelectorAll('[data-label]')].map((e) => e.getAttribute('data-label'))).toEqual([IN, OUT]);
    expect(screen.getByRole('button', { name: IN }).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: OUT }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('يعمل من 1024 (64rem) وحدها: لا قاعدة له خارج هذا الشرط', () => {
    const at = css.indexOf('@media (min-width: 64rem)');
    expect(at).toBeGreaterThan(0);
    expect(css.slice(0, at)).not.toContain('mds-segmented--content');
    expect(css.slice(at)).toContain('inline-size: fit-content');
  });
});
