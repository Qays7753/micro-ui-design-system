import { act, render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { EntityMark } from '../EntityMark/index';
import { StatusBadge } from '../StatusBadge/index';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ObjectRow } from './ObjectRow';
import { PlusIcon, UserSwitchIcon } from '../../icons';
import { SelectedIcon } from '../../icons';
import { ObjectRowStates } from './ObjectRow.states';

const TITLE = ar['row.sampleTitle'].text;
const CAPTION = ar['row.sampleCaption'].text;
const TIME = ar['row.sampleTime'].text;

describe('ObjectRow (BRIEF 23.4)', () => {
  it('ع1 (audit): text inside the area shrinks — the side button never covers it', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row-area \.mds-object-row-text \{[\s\S]*?flex-shrink: 1[\s\S]*?min-inline-size: 0/);
  });

  it('ع6/ج1-4 (audit): arrow rows never wrap — the arrow stays in the row line',
    () => {
      const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
      // الالتفاف ممنوع على الجذر في حالة السهم — الانكماش يسبق الالتفاف
      const block = css.slice(css.indexOf('ج1-4'), css.indexOf('}', css.indexOf('ج1-4')));
      expect(block).toContain('flex-wrap: nowrap');
      // أساس النص صفر فينكمش قبل أن يدفع السهم
      expect(css).toMatch(/svg:only-child[\s\S]*?flex-basis: 0/);
    });

  it('MICRO-PANEL-2.0 §8 (editable): the editable value paints brand-text; a read-only caption stays secondary', () => {
    const { container } = render(
      <>
        <ObjectRow label="الاسم" caption="سلمى الحوراني" editable />
        <ObjectRow label="البريد" caption="sa•••@gmail.com" />
      </>,
    );
    const [editableRow, readOnlyRow] = Array.from(container.querySelectorAll('.mds-object-row'));
    expect(editableRow?.className).toContain('mds-object-row--editable');
    expect(readOnlyRow?.className).not.toContain('mds-object-row--editable');
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--editable \.mds-object-row-caption \{[\s\S]*?brand-text/);
  });

  it('ROUND-FIX §9b/3 (K07): brandText — the add row paints its title AND its bare icon brand-text; the default row stays as it was', () => {
    const { container } = render(
      <>
        <ObjectRow label="أنشئ مشروعاً جديداً" leading={<PlusIcon size={24} />} brandText />
        <ObjectRow label="بدّل الحساب" leading={<UserSwitchIcon size={24} />} />
      </>,
    );
    const [addRow, plainRow] = Array.from(container.querySelectorAll('.mds-object-row'));
    expect(addRow?.className).toContain('mds-object-row--brand-text');
    expect(addRow?.querySelector('.mds-object-row-icon')).not.toBeNull();
    expect(plainRow?.className).not.toContain('mds-object-row--brand-text');
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--brand-text \.mds-object-row-title \{[\s\S]*?var\(--mds-color-brand-text\)/);
    expect(css).toMatch(/\.mds-object-row--brand-text \.mds-object-row-icon \{[\s\S]*?var\(--mds-color-brand-text\)/);
    /* the default title and icon colours are untouched by the option */
    expect(css).toMatch(/\.mds-object-row-title \{[\s\S]*?var\(--mds-color-text-primary\)/);
    expect(css).toMatch(/\.mds-object-row-icon \{[\s\S]*?var\(--mds-color-text-secondary\)/);
  });

  it('MICRO-PANEL-2.0 (K01/K06): the danger row paints its Regular icon problem too', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--danger \.mds-object-row-icon \{[\s\S]*?status-problem-fg/);
  });

  it('ع5 (audit): danger tone colors the title in the library', () => {
    const { container } = render(
      <ObjectRow label="سجّل الخروج" danger leading={false} />,
    );
    expect(container.querySelector('.mds-object-row--danger')).toBeTruthy();
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--danger \.mds-object-row-title[\s\S]*?status-problem-fg/);
  });

  it('ج1-1 (فحص المنسق): a decision row title wraps whole — no silent cut',
    () => {
      const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
      const block = css.split('\n.mds-object-row-area .mds-object-row-title {')[1]?.split('}')[0] ?? '';
      expect(block).toContain('white-space: normal');
      expect(block).toContain('text-overflow: clip');
      // webkit: «د» لا تنفصل عن رقمها في سطر وحدها
      expect(block).toContain('text-wrap: pretty');
    });

  it('ج1-3 (فحص المنسق): the rating row keeps the photo beside the text',
    () => {
      const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
      // الأيقونة محاذاة أول سطر النص، والجذر يلتف فتنزل الشارة وحدها
      expect(css).toMatch(/mds-entity-mark[\s\S]*?align-items: flex-start/);
    });

  it('renders mark, two-line text column and the end column', () => {
    const { container } = render(
      <ObjectRow label={TITLE} caption={CAPTION} value="1,245.750" trailing={TIME} />,
    );
    expect(container.querySelector('.mds-object-row-title')?.textContent).toBe(TITLE);
    expect(container.querySelector('.mds-object-row-caption')?.textContent).toBe(CAPTION.replace(' · ', '\u00A0·\u00A0')); // C2.4 (13.9): glued dot
    expect(container.querySelector('.mds-object-row-value')?.textContent).toBe('1,245.750');
    expect(container.querySelector('.mds-object-row-time')?.textContent).toBe(TIME);
    expect(ObjectRowStates).toContain('default');
  });

  it('ع4: a string value isolates its digit run alone — the ص/م letter stays OUTSIDE (no whole-run bdi)', () => {
    const { container } = render(<ObjectRow label={TITLE} value="11:00 ص" />);
    const value = container.querySelector('.mds-object-row-value') as HTMLElement;
    expect(value.textContent).toBe('11:00 ص');
    const bdi = value.querySelector('bdi[dir="ltr"]') as HTMLElement;
    expect(bdi).not.toBeNull();
    expect(bdi.textContent).toBe('11:00');
    // and the conf95 area button carries its own pressed class (204):
    // the press target's own computed style changes, not only the root's
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toContain('.mds-object-row-area--pressed');
    expect(css).toContain('.mds-object-row-area:disabled {\n  cursor: default;\n  /* 204: شكل التعطيل');
  });

  it('DIAGNOSIS-PHONE #13: the caption wraps (never pushes the row out) while the title keeps its documented ellipsis', () => {
    // The 0.3.19 narrow-display diagnosis: a nowrap caption could never
    // ellipsize inside real compositions — its min-content carried the
    // whole 200% line (387-402px) past the screen edge with no «…». The
    // contract: the CAPTION wraps (min-content = one word), the TITLE
    // keeps 23.4's one-line «…». The browser proof lives in
    // scripts/verify-diag13-14.py (both engines, 200%).
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    const captionBlock = css.split('.mds-object-row-caption {')[1]?.split('}')[0] ?? '';
    expect(captionBlock).toContain('white-space: normal');
    expect(captionBlock).toContain('overflow-wrap: anywhere');
    expect(captionBlock).not.toContain('white-space: nowrap');
    const titleBlock = css.split('\n.mds-object-row-title {')[1]?.split('}')[0] ?? '';
    expect(titleBlock).toContain('white-space: nowrap');
    /* MICRO-R7 (ما يُحذف لـObjectRow): text-overflow: ellipsis حُذف من
       العنوان — الاسم سطر واحد بلا «…»: طرفه يخف (SlideName) وما طال
       يمشي. عقد #13 للوصف باقٍ كما هو. */
    expect(titleBlock).not.toContain('text-overflow: ellipsis');
  });

  it('DIAGNOSIS-PHONE #2 + C2.2 (البند 104) + R1/12: the end keeps its content width and DROPS BELOW the text when the row cannot hold both — the money value keeps nowrap, and an end line longer than the whole row wraps instead of pushing the value off-screen', () => {
    // The library decision recorded in the diagnosis: long REAL text in
    // the end column would re-overflow 320 screens again — the trailing
    // secondary line joins the caption\'s own wrap story, while the VALUE
    // above keeps the money discipline (the number never breaks — the
    // documented horizontal-scroll contract carries a wider number). The
    // browser proof (both engines, 200%, zero row overflow) lives in the
    // closure round\'s verify script. البند 104 (C2.2): the squeeze
    // mechanism changed — under width pressure the end no longer shrinks
    // below its content (23.4: «بعرض محتواه» literally) but the ROW
    // wraps it below the text («إن لم يتسعا تنزل النهاية تحت النص»),
    // because a shrunk end kept the text column at 77px on 320-f200 and
    // check 9\'s separator units could never fit.
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    const timeBlock = css.split('.mds-object-row-time {')[1]?.split('}')[0] ?? '';
    /* MICRO-R7 (06-rows §1): النهاية لا تُقص ولا تتحرك. R1/12 (جولة
       الإصلاح 31/12/2026): «سطر الوقت واحد» كان nowrap مطلقاً، فسطر
       نهاية أطول من الصف كله وسّع عمود النهاية (579px على 360/200%)
       فخرج المبلغ من الشاشة كله (‏-268 إلى ‏-116). العقد الآن: الوقت
       سطر واحد ما دام يتّسع (العمود بعرض محتواه بلا التفاف)، وسقف
       العمود 100% من الصف، وما جاوز الصف يلتف داخل عموده. */
    expect(timeBlock).toContain('white-space: normal');
    expect(timeBlock).not.toContain('white-space: nowrap');
    expect(timeBlock).toContain('overflow-wrap: anywhere');
    const valueBlock = css.split('.mds-object-row-value {')[1]?.split('}')[0] ?? '';
    expect(valueBlock).toContain('white-space: nowrap');
    const endBlock = css.split('.mds-object-row-end {')[1]?.split('}')[0] ?? '';
    /* MICRO-R7 (ما يُحذف): سقف النصف (max-inline-size: 50%) حُذف —
       عمود النهاية بعرض محتواه (flex: none) وأرضيته سطر القيمة
       (min-content)، والصف يلفّه تحت النص حين لا يتّسعان — لا قص
       أبداً. R1/12: سقف الصف كله (100%) يحل محل سقف النصف — لا يمنع
       المبلغ ولا يقصه، ويمنع وحده السطر الأطول من الصف أن يخرج به. */
    expect(endBlock).toContain('flex: none');
    expect(endBlock).toContain('max-inline-size: 100%');
    expect(endBlock).not.toContain('max-inline-size: 50%');
    const rowBlock = css.split('.mds-object-row {')[1]?.split('}')[0] ?? '';
    expect(rowBlock).toContain('flex-wrap: wrap');
    const textBlock = css.split('.mds-object-row-text {')[1]?.split('}')[0] ?? '';
    /* MICRO-R7 (ما يُحذف): أساس النص صار flex: 1 1 0 (لا max-content)
       وأرضيته خمسة أضعاف حجم الخط — عندها ينزل عمود النهاية تحت
       الاسم (R13) فلا قصّ أبداً. */
    expect(textBlock).toContain('flex: 1 1 0');
    expect(textBlock).toContain('min-inline-size: calc(var(--mds-type-body-size) * 5)');
    expect(textBlock).not.toContain('flex-basis: max-content');
  });

  it('renders a passive div when no onPress is given (no fake buttons)', () => {
    const { container } = render(<ObjectRow label={TITLE} caption={CAPTION} value="1,250" />);
    expect(container.querySelector('button')).toBeNull();
  });

  it('becomes a button that fires onPress when interactive', () => {
    const onPress = vi.fn();
    const { container } = render(<ObjectRow label={TITLE} value="1,250" onPress={onPress} />);
    const row = container.querySelector('button') as HTMLElement;
    fireEvent.pointerDown(row);
    fireEvent.pointerUp(row);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('keeps one-line rows at the mark height: no 56 variant class (addendum hw-1)', () => {
    const { container } = render(<ObjectRow label={TITLE} value="1,250" />);
    expect(container.querySelector('.mds-object-row--one-line')).toBeNull();
    expect(ObjectRowStates).toContain('oneLine');
  });

  it('renders the end second line as a StatusBadge node when provided (23.6)', () => {
    const { container } = render(
      <ObjectRow
        label={TITLE}
        caption={CAPTION}
        value="1,250"
        trailing={<StatusBadge tone="waiting" />}
      />,
    );
    expect(container.querySelector('.mds-object-row-time .mds-status-badge')).not.toBeNull();
    expect(ObjectRowStates).toContain('withBadge');
  });

  it('renders NOTHING at the row end when the value is missing (ت5, 1.7)', () => {
    const { container } = render(<ObjectRow label={TITLE} caption={CAPTION} trailing={TIME} />);
    // «—» belongs to a LABELED value cell (KeyValueList, Metric) — never an
    // object row; the time still rides the end column alone.
    expect(container.querySelector('.mds-object-row-value')).toBeNull();
    expect(container.querySelector('.mds-object-row-time')?.textContent).toBe(TIME);
  });

  it('icon rows (ت4, 1.7): a ReactNode leading rides 20 text-secondary, no mark box, row-plain height', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toContain('.mds-object-row--icon');
    expect(css).toContain('var(--mds-size-row-plain)');
    expect(css).toContain('var(--mds-size-icon-20)');
    expect(css).toContain('var(--mds-color-text-secondary)');
    const { container } = render(
      <ObjectRow label={TITLE} leading={<SelectedIcon size={20} />} onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-object-row-icon')).not.toBeNull();
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
  });

  it('the icon slot is a MINIMUM, never a fixed box — a larger leading node keeps layout.row-gap to the name (DIAGNOSIS-PHONE #21)', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    // the roles-screen defect: the fixed inline-size 20 clipped the slot so a
    // 44 EntityMark overflowed into the name column (−26.5px) while the
    // row's own gap stayed a dead letter. The slot is now content-sized
    // with a 20 floor — the flex gap between ANY leading node and the text
    // column is layout.row-gap again.
    const slot = css.match(/\.mds-object-row-icon\s*\{[^}]*\}/)?.[0] ?? '';
    expect(slot).toContain('min-inline-size: var(--mds-size-icon-20)');
    expect(slot).toContain('min-block-size: var(--mds-size-icon-20)');
    // no FIXED inline-size/block-size declaration remains (the old clipper)
    expect(slot).not.toMatch(/^\s*inline-size:/m);
    expect(slot).not.toMatch(/^\s*block-size:/m);
    // the row's own gap is the token the diagnosis demands
    expect(css).toContain('gap: var(--mds-layout-row-gap)');
    // the sim's exact specimen (ProjectSheet): an EntityMark NODE as leading
    const { container } = render(
      <ObjectRow label={TITLE} leading={<EntityMark value={TITLE} />} onPress={() => {}} />,
    );
    expect(container.querySelector('.mds-object-row-icon .mds-entity-mark')).not.toBeNull();
  });

  it('hides the end column entirely when both value and trailing are absent', () => {
    const { container } = render(<ObjectRow label={TITLE} />);
    expect(container.querySelector('.mds-object-row-end')).toBeNull();
  });

  it('pressed rides the r-sm corner and the floating 8 inset with the content unmoved (1.7 ت13)', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toContain('border-radius: var(--mds-radius-sm)');
    expect(css).toContain('margin-inline: var(--mds-layout-pressed-row-inset)');
    expect(css).toContain('padding-inline: calc(var(--mds-layout-row-padding-inline) - var(--mds-layout-pressed-row-inset))');
    // the inset is absorbed, never added: the padding cut matches the margin
    expect(css).not.toContain('padding-inline: var(--mds-layout-row-padding-inline)');
  });

  it('landed lights once on the ladder (ح26, A10): the attribute arms motion.css, the timer owns onLandedEnd', () => {
    vi.useFakeTimers();
    try {
      const onLandedEnd = vi.fn();
      const { container, rerender } = render(
        <ObjectRow label={ar['row.sampleTitle'].text} id="obj-1" landed="frequent" onLandedEnd={onLandedEnd} />,
      );
      const row = container.firstElementChild as HTMLElement;
      expect(row.className).toContain('mds-object-row--landed');
      expect(row.getAttribute('data-ds-landed')).toBe('frequent');
      // ح14/ح15's channel: the row carries its id as the FLIP key.
      expect(row.getAttribute('data-flip-key')).toBe('obj-1');
      // the light itself lives in motion.css — the geometry stays here.
      const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
      expect(css).toContain('margin-inline: var(--mds-layout-pressed-row-inset)');
      expect(css).not.toContain('mds-row-landed');
      const motionCss = readFileSync(join(__dirname, '../../motion/motion.css'), 'utf8');
      expect(motionCss).toContain('@keyframes mds-landed-hold');
      expect(motionCss).toContain('@keyframes mds-landed-fade');
      expect(motionCss).toContain("[data-ds-landed='frequent']");
      expect(motionCss).toContain("[data-ds-landed='rare']");
      expect(motionCss).toContain('var(--mds-motion-landed-frequent-hold)');
      expect(motionCss).toContain('var(--mds-motion-landed-frequent-fade)');
      expect(motionCss).toContain('var(--mds-color-brand-signal-tint)');
      // ق1 (آلي): onLandedEnd at 800 ±32 for frequent (200 hold + 600 fade).
      act(() => {
        vi.advanceTimersByTime(799);
      });
      expect(onLandedEnd).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(2);
      });
      expect(onLandedEnd).toHaveBeenCalledTimes(1);
      // rare rides its own ladder row (400 + 800).
      const onRareEnd = vi.fn();
      rerender(
        <ObjectRow label={ar['row.sampleTitle'].text} landed="rare" onLandedEnd={onRareEnd} />,
      );
      expect((container.firstElementChild as HTMLElement).getAttribute('data-ds-landed')).toBe('rare');
      act(() => {
        vi.advanceTimersByTime(1199);
      });
      expect(onRareEnd).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(2);
      });
      expect(onRareEnd).toHaveBeenCalledTimes(1);
      // off is off.
      rerender(<ObjectRow label={ar['row.sampleTitle'].text} landed={false} />);
      expect((container.firstElementChild as HTMLElement).getAttribute('data-ds-landed')).toBeNull();
      expect(ObjectRowStates).toContain('landed');
    } finally {
      vi.useRealTimers();
    }
  });

  it('presence rides the data channel and onPresenceEnd answers its own animation only (ح14/ح15)', () => {
    // jsdom carries no AnimationEvent constructor, so React (vendor-prefix
    // detection) listens under webkitAnimationEnd there — the name the
    // listener actually reads rides the property assignment.
    const fireAnimationEnd = (el: Element, name: string) => {
      const ev = new Event('webkitAnimationEnd', { bubbles: true }) as unknown as AnimationEvent;
      Object.defineProperty(ev, 'animationName', { value: name });
      el.dispatchEvent(ev);
    };
    const onPresenceEnd = vi.fn();
    const { container } = render(
      <ObjectRow label={ar['row.sampleTitle'].text} presence="entering" onPresenceEnd={onPresenceEnd} />,
    );
    const row = container.firstElementChild as HTMLElement;
    expect(row.getAttribute('data-ds-presence')).toBe('entering');
    // a bubbled child animation never counts.
    fireAnimationEnd(row.querySelector('.mds-object-row-title')!, 'mds-presence-enter');
    expect(onPresenceEnd).not.toHaveBeenCalled();
    // the root's own presence animation ends → the callback.
    fireAnimationEnd(row, 'mds-presence-enter');
    expect(onPresenceEnd).toHaveBeenCalledTimes(1);
    // another root animation (the landing fade) never triggers presence.
    fireAnimationEnd(row, 'mds-landed-fade');
    expect(onPresenceEnd).toHaveBeenCalledTimes(1);
    // present settles: no attribute.
    const { container: settled } = render(
      <ObjectRow label={ar['row.sampleTitle'].text} presence="present" />,
    );
    expect((settled.firstElementChild as HTMLElement).getAttribute('data-ds-presence')).toBeNull();
  });

  it('landed defaults to off and stays off without the prop', () => {
    const { container } = render(<ObjectRow label={ar['row.sampleTitle'].text} />);
    expect((container.firstElementChild as HTMLElement).className).not.toContain('mds-object-row--landed');
  });

  it('ignores presses when disabled (23.24(15))', () => {
    const onPress = vi.fn();
    const { container } = render(
      <ObjectRow label={TITLE} value="1,250" onPress={onPress} disabled />,
    );
    const row = container.querySelector('button') as HTMLButtonElement;
    expect(row.disabled).toBe(true);
    fireEvent.pointerDown(row);
    fireEvent.pointerUp(row);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('carries no trailing chevron (23.24)', () => {
    const { container } = render(<ObjectRow label={TITLE} value="1,250" onPress={() => {}} />);
    expect(container.textContent).not.toContain('›');
  });

  it('A4/C5 (#62): NO mark by default — an opt-in string leading renders the ONE 23.5 initial', () => {
    const { container } = render(
      <ObjectRow label={TITLE} value="1,245.750" onPress={() => {}} />,
    );
    // C5 (owner ruling 2026-12-13): the operational row starts with its
    // text — no EntityMark grown from the label
    expect(container.querySelector('.mds-entity-mark')).toBeNull();
    const optIn = render(
      <ObjectRow label={TITLE} leading="سلمى" value="1,245.750" onPress={() => {}} />,
    );
    const initial = optIn.container.querySelector('.mds-entity-mark-initial');
    expect(initial).not.toBeNull();
    const letters = Array.from((initial as HTMLElement).textContent ?? '');
    expect(letters).toHaveLength(1);
  });

  it('carries the OBJECT in the row accessible name (rule 61: name per instance)', () => {
    render(<ObjectRow label={TITLE} caption={CAPTION} value="1,245.750" trailing={TIME} onPress={() => {}} />);
    const row = screen.getByRole('button', { name: new RegExp(TITLE) });
    expect(row).not.toBeNull();
  });
});


describe('ObjectRow highlight (القرار 21، DIAGNOSIS #51)', () => {
  it('paints the accent word in a plain-string label — «اليوم» in brand-signal-text', () => {
    const { container } = render(
      <ObjectRow label="طلبات اليوم" highlight="اليوم" caption="الجمعة 27/11" value="12" />,
    );
    const hl = container.querySelector('.mds-object-row-hl');
    expect(hl).not.toBeNull();
    expect(hl?.textContent).toBe('اليوم');
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row-hl[^{]*\{[^}]*brand-signal-text/s);
  });

  it('«والمجموع بلونه»: the plain-text value rides the same accent; a node label is never word-painted', () => {
    const { container } = render(
      <ObjectRow label="طلبات اليوم" highlight="اليوم" value="12" />,
    );
    const value = container.querySelector('.mds-object-row-value');
    expect(value?.className).toContain('mds-object-row-value--hl');
    // a node label owns its spans — no word painting inside it
    const node = render(
      <ObjectRow label={<>طلبات <b>اليوم</b></>} highlight="اليوم" value="12" />,
    );
    expect(node.container.querySelector('.mds-object-row-hl')).toBeNull();
    // and without a highlight, nothing paints
    const plain = render(<ObjectRow label="طلبات اليوم" value="12" />);
    expect(plain.container.querySelector('.mds-object-row-hl')).toBeNull();
    expect(plain.container.querySelector('.mds-object-row-value')?.className).not.toContain('--hl');
  });
});

describe('144 (مراجعة الهاتف): the end column\'s explicit floor — the value\'s line never clipped by the 50% cap', () => {
  it('the end rule carries min-inline-size: min-content (an explicit floor the cap cannot clamp)', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    // at 320@200% the 50% cap clamped the column's own automatic minimum
    // («+145.750 د», 163px nowrap, sat in a 111px slot and 3px escaped the
    // viewport's origin edge — no scroll could reach it in RTL). The
    // explicit min-content floor restores the rule's own words («the
    // VALUE's own line is the floor»); the cap stays for the pathological
    // long trailing line (its min-content stays small).
    expect(css).toMatch(/\.mds-object-row-end\s*\{[^}]*min-inline-size:\s*min-content/s);
    /* MICRO-R7 (ما يُحذف): سقف النصف (50%) حُذف من عمود النهاية —
       المبلغ لا يُقص أبداً: الأرضية الصريحة (min-content) هي العقد
       كله، والصف يلفّ العمود تحت الاسم حين لا يتّسعان. */
    expect(css).not.toMatch(/\.mds-object-row-end\s*\{[^}]*max-inline-size:\s*50%/s);
  });
});

describe('R2-C5 = R4-30 (العين الجديدة): الصف غير القابل للفتح بلا هيئة ضغط — الشكل يعد بالسلوك', () => {
  it('the press face EXCLUDES the passive row: :active/[data-pressed]/--pressed all skip :not(--passive)', () => {
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    // The component already emitted mds-object-row--passive for rows with
    // no onPress (a div, no pressProps, no arrow by construction), but the
    // :active rule still painted the pressed surface on a dead row — the
    // driver record measured identical-looking rows where only «لدى
    // الإدارة» opens. The rule now skips the passive row entirely.
    expect(css).toMatch(
      /\.mds-object-row:not\(\.mds-object-row--passive\):active,\s*\n\.mds-object-row:not\(\.mds-object-row--passive\)\[data-pressed\],/s,
    );
    expect(css).toMatch(/\.mds-object-row:not\(\.mds-object-row--passive\)\.mds-object-row--pressed\s*\{/s);
    expect(css).not.toMatch(/^\.mds-object-row:active,/m);
  });

  it('the passive row carries the passive class on a div — the interactive twin is a button', () => {
    const passive = render(<ObjectRow label="الحجز 20931" caption="بانتظار السائق" />);
    const passiveRow = passive.container.querySelector('.mds-object-row') as HTMLElement;
    expect(passiveRow.className).toContain('mds-object-row--passive');
    expect(passiveRow.tagName).toBe('DIV');
    const live = render(<ObjectRow label="الحجز 20925" caption="لدى الإدارة" onPress={() => {}} />);
    const liveRow = live.container.querySelector('.mds-object-row') as HTMLElement;
    expect(liveRow.className).not.toContain('mds-object-row--passive');
    expect(liveRow.tagName).toBe('BUTTON');
  });

  it('خ9 (لوحة §3.8 / C2): عمود النص وأرضية خمسة أضعاف الخط — فالنهاية تنزل تحت العنوان حين لا يتّسعان، ولا يُقص العنوان بجانب المبلغ', () => {
    // القياس بالمسبار probe-k89 على المحركين أثبت الكسر قبل الإصلاح
    // (عنوان 175px في خانة 120px والمبلغ بجانبه على 200%) — العقد هنا
    // في CSS. MICRO-R7 (ما يُحذف): أساس النص لم يعد max-content —
    // أساسه صفر (flex: 1 1 0) وأرضيته خمسة أضعاف حجم الخط (R13:
    // «يحدث فقط إذا بقي للاسم أقل من خمسة أضعاف حجم الخط»)، والصف
    // يلف فتنزل النهاية تحت النص: نفس عقد خ9 (لا قصّ بجانب المبلغ)
    // بآلية الشكل المعتمد.
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    const textBlock = css.split('.mds-object-row-text {')[1]?.split('\n}')[0] ?? '';
    expect(textBlock).toContain('flex: 1 1 0');
    expect(textBlock).toContain('min-inline-size: calc(var(--mds-type-body-size) * 5)');
    expect(textBlock).not.toContain('flex-basis: max-content');
    // والصف يلف فتنزل النهاية تحت النص (C2.2 البند 104 باقية)
    const rowBlock = css.split('.mds-object-row {')[1]?.split('\n}')[0] ?? '';
    expect(rowBlock).toContain('flex-wrap: wrap');
  });
});

  it('MICRO-R7 (القسم 5 — البندان 215 و216، يحل محلهما): labelEnd — الكمية أول السطر الثاني والاسم سطر واحد يمشي، وقارئ الشاشة يسمع الكل مرة واحدة', () => {
    const { container } = render(
      <ObjectRow
        label="مرايل عمل — شعار المحل يُطرّز بالخيط الأحمر الذهبي"
        labelEnd="× 150"
        caption="فستان سهرة · الكاش"
        leading={false}
      />,
    );
    // بنية العنوان القديمة (--with-end/title-main/title-end) زالت:
    // الاسم وحده في العنوان، داخل SlideName (سطر واحد يخفّ طرفه).
    const title = container.querySelector('.mds-object-row-title');
    expect(title).not.toBeNull();
    expect(title!.classList).not.toContain('mds-object-row-title--with-end');
    expect(title!.querySelector('.mds-slide-name')).not.toBeNull();
    expect(title!.querySelector('.mds-object-row-title-main')).toBeNull();
    // الكمية أول السطر الثاني (سطر الوصف) — لا تختفي قبل أن يمشي الاسم
    const caption = container.querySelector('.mds-object-row-caption');
    expect(caption).not.toBeNull();
    const quantity = caption!.querySelector('.mds-object-row-quantity');
    expect(quantity).not.toBeNull();
    expect(quantity!.textContent).toContain('× 150');
    // أول السطر: الكمية قبل نص الوصف
    expect(caption!.firstElementChild).toBe(quantity);
    // قارئ الشاشة: نص الصف كامل مرة واحدة — الاسم في سطره والكمية
    // نص حقيقي في سطر الوصف (لا aria-hidden يخفيها)
    const row = container.querySelector('.mds-object-row');
    const heard = (row!.getAttribute('aria-label') ?? row!.textContent ?? '');
    expect(heard).toContain('شعار المحل');
    expect(heard).toContain('× 150');
    // CSS (ما يُحذف): بلا «…» على العنوان — قصّ سطر الاسم داخل SlideName
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    const titleBlock = css.split('\n.mds-object-row-title {')[1]?.split('}')[0] ?? '';
    expect(titleBlock).not.toContain('text-overflow: ellipsis');
    // بلا labelEnd: لا سطر كمية — الوصف وحده
    const plain = render(<ObjectRow label="صف عادي" caption="وصف" leading={false} />);
    expect(plain.container.querySelector('.mds-object-row-quantity')).toBeNull();
  });

describe('البند 231 — مُقصّ السطرين المشترك لا تبطل قاعدة nowrap', () => {
  it('عنوان يحمل الصنف المشترك mds-clamp-2: القاعدة المخصّصة تعلو nowrap', () => {
    const { container } = render(
      <ObjectRow label="عنوان طويل يمتد أكثر من سطرين بلا قص" />,
    );
    const title = container.querySelector('.mds-object-row-title') as HTMLElement;
    // التركيب يسمح بحمل الصنف المشترك (كما يركّبه مستعملو القص).
    title.classList.add('mds-clamp-2');
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    // البند 231: قاعدة أعلى من nowrap العامة على الجمع نفسه.
    expect(css).toMatch(/\.mds-object-row-title\.mds-clamp-2\s*\{[^}]*white-space:\s*normal/s);
    expect(css).toMatch(/\.mds-object-row-title\.mds-clamp-2\s*\{[^}]*overflow-wrap:\s*anywhere/s);
  });
});

describe('جولة الإصلاح 31/12/2026 (ObjectRow)', () => {
  const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');

  it('284 (K03): the current row paints the selected background, and its pressed face the selected-pressed colour', () => {
    expect(css).toMatch(/\.mds-object-row--current \{[^}]*background-color: var\(--mds-role-selected-bg\)/);
    expect(css).toMatch(
      /\.mds-object-row--current:not\(\.mds-object-row--passive\):active,[\s\S]*?background-color: var\(--mds-role-selected-pressed\)/,
    );
    expect(ObjectRowStates).toContain('current');
    const { container } = render(<ObjectRow label="ورشة الياسمين" leading="و" selected />);
    expect(container.querySelector('.mds-object-row--current')).not.toBeNull();
    expect(container.querySelector('.mds-object-row')?.getAttribute('aria-current')).toBe('true');
  });

  it('280: the flex-start (photo beside the first line) rule is for two-line rows only — a one-line row with a mark node centers on it', () => {
    const rule = css.split('\n.mds-object-row:has(> .mds-object-row-icon > .mds-entity-mark):not(.mds-object-row--single)')[1]?.split('}')[0] ?? '';
    expect(rule).toContain('align-items: flex-start');
    expect(css).not.toMatch(/\.mds-object-row:has\(> \.mds-object-row-icon > \.mds-entity-mark\):not\(:has\(\.mds-object-row-value\)\):not\(:has\(\.mds-object-row-end button, \.mds-object-row-end \.mds-button\)\) \{\s*flex-wrap: wrap;\s*align-items: flex-start;/);
  });

  it('MICRO-ADMIN: hover paints the press colour, on hover-capable devices only, skipping passive/current/disabled rows (patch verbatim)', () => {
    expect(css).toContain('@media (hover: hover) and (pointer: fine)');
    expect(css).toMatch(
      /\.mds-object-row:not\(\.mds-object-row--passive, \.mds-object-row--current, :disabled\):hover \{\s*background-color: var\(--mds-role-pressed-on-surface\);/,
    );
  });
});

describe('R3/4 + 276/5 + 269 + 362/1 (جولة الإصلاح 31/12/2026): خيارات الصف المشترك', () => {
  it('leadingTone: الأيقونة داخل دائرة المكتبة بنغمتها (project/account/app 36، neutral 40)', () => {
    const { container } = render(<ObjectRow label="ورشة" leadingTone="project" leading={<span data-testid="ic" />} />);
    const circle = container.querySelector('.mds-row-circle') as HTMLElement;
    expect(circle).not.toBeNull();
    expect(circle.className).toContain('mds-row-circle--project');
    expect(circle.getAttribute('aria-hidden')).toBe('true');
    expect(circle.querySelector('[data-testid="ic"]')).not.toBeNull();
    // not the bare icon-row pattern any more: the circle leads like a mark
    expect(container.querySelector('.mds-object-row--icon')).toBeNull();
    expect(container.querySelector('.mds-object-row--circle')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-row-circle--project,\s*\.mds-row-circle--account,\s*\.mds-row-circle--app \{[^}]*inline-size: var\(--mds-size-row-circle-category\);/);
    expect(css).toContain('.mds-row-circle--project { background-color: var(--mds-color-brand-signal); }');
    expect(css).toContain('.mds-row-circle--account { background-color: var(--mds-color-brand-anchor); }');
    expect(css).toContain('.mds-row-circle--app { background-color: var(--mds-color-brand-data); }');
  });

  it('leadingTone="neutral": الدائرة 40 بلون brand-selected-bg (S01)، والشرح يلتف بلا قصّ بلا خيار', () => {
    const { container } = render(<ObjectRow label="ورشة" caption="شرح" leadingTone="neutral" leading={<span />} />);
    expect(container.querySelector('.mds-row-circle--neutral')).not.toBeNull();
    const caption = container.querySelector('.mds-object-row-caption') as HTMLElement;
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    const block = css.split('\n.mds-object-row-caption {')[1]?.split('\n}')[0] ?? '';
    expect(block).toContain('white-space: normal');
    expect(block).not.toContain('text-overflow: ellipsis');
    expect(caption.textContent).toBe('شرح');
  });

  it('density="tight": الصف 64 وحشوة 10 وسطرا النص بلا فجوة، وبسطر واحد 56 — برمزَي الكثافة (البند 269)', () => {
    const { container } = render(<ObjectRow label="ورشة" caption="شرح" density="tight" />);
    expect(container.querySelector('.mds-object-row--tight')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--tight \{[\s\S]*?min-block-size: var\(--mds-size-row-compact\);[\s\S]*?padding-block: var\(--mds-object-row-tight-padding-block, var\(--mds-layout-row-compact-padding-block\)\);/);
    expect(css).toMatch(/\.mds-object-row--tight \.mds-object-row-text \{\s*row-gap: 0;/);
    expect(css).toMatch(/\.mds-object-row--tight\.mds-object-row--single \{\s*min-block-size: var\(--mds-size-row-plain\);/);
    expect(readFileSync(join(__dirname, '..', 'OrderRow', 'OrderRow.css'), 'utf8')).toMatch(/\.mds-order-row--tight \{[\s\S]*?min-block-size: var\(--mds-size-row-compact\);/);
  });

  it('trailingBeside: الـtrailing بجانب القيمة في آخر الصف، لا تحتها (البند 362/1)', () => {
    const { container } = render(
      <ObjectRow label="نقد" value="892.750" trailing={<span data-testid="check">✓</span>} trailingBeside />,
    );
    expect(container.querySelector('.mds-object-row--trailing-beside')).not.toBeNull();
    expect(container.querySelector('[data-testid="check"]')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'ObjectRow.css'), 'utf8');
    expect(css).toMatch(/\.mds-object-row--trailing-beside \.mds-object-row-end \{\s*flex-direction: row;\s*align-items: center;/);
  });
});
