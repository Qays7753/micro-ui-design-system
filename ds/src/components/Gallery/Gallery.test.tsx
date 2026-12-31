import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ar } from '../../i18n/ar';
import { Gallery } from './Gallery';
import { BackIcon, SaveIcon } from '../../icons';


/** A press = pointerdown+up (use-press) and click (onClick buttons). */
const press = (el: Element) => {
  fireEvent.pointerDown(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.pointerUp(el, { button: 0, pointerType: 'touch', pointerId: 1, clientX: 0, clientY: 0 });
  fireEvent.click(el, { button: 0 });
};

const FOUR = [
  { value: 'a.jpg', caption: 'طحين' },
  { value: 'b.jpg', caption: 'طحين' },
  { value: 'c.jpg', caption: 'طحين' },
  { value: 'd.jpg', caption: 'طحين' },
];

describe('Gallery (BATCH2-SPECS §5.2)', () => {
  it('dots count equals photos count (ق1)', () => {
    const { container } = render(<Gallery items={FOUR} value={0} />);
    expect(container.querySelectorAll('.mds-gallery-dot').length).toBe(4);
  });

  it('single photo: no dots, no nav', () => {
    const { container } = render(<Gallery items={[{ value: 'a.jpg' }]} value={0} />);
    expect(container.querySelector('.mds-gallery-dots')).toBeNull();
    expect(container.querySelector('.mds-gallery-nav')).toBeNull();
  });

  it('the region carries the roledescription (§5.2 item 7)', () => {
    render(<Gallery items={FOUR} value={0} />);
    expect(screen.getByRole('region').getAttribute('aria-roledescription')).toBe(ar['sr.galleryRegion'].text);
  });

  it('each photo reads «صورة n من m» + the alt word', () => {
    render(<Gallery items={FOUR} value={0} />);
    const first = screen.getAllByRole('img')[0];
    expect(first.getAttribute('aria-label')).toContain('صورة 1 من 4');
    expect(first.getAttribute('aria-label')).toContain('طحين');
  });

  it('the hidden prev/next buttons exist for keyboard users', () => {
    const { container } = render(<Gallery items={FOUR} value={1} onChange={() => {}} />);
    expect(container.querySelectorAll('.mds-gallery-nav').length).toBe(2);
  });
});

describe('Gallery viewer (ADDENDUM §1.2)', () => {
  it('the dialog is named «الصور» and rides the sheet-2 layer (ق4)', () => {
    render(<Gallery items={FOUR} value={1} mode="viewer" onDismiss={() => {}} />);
    const dlg = screen.getByRole('dialog');
    expect(dlg.getAttribute('aria-label')).toBe(ar['editor.photos'].text);
    expect(dlg.getAttribute('data-ds-sheet-level')).toBe('2');
  });

  it('130: the bg and the bars SAY their layer order with tokens — the close button rides above the background (layer.content vs layer.bars)', () => {
    // jsdom does not load the component CSS, so the proof here is the
    // contract the CSS pins: the rules exist IN THE SOURCE with exactly
    // the layer tokens (the engine hit-test proves the paint order live
    // — scripts-local/probe-130-sim.py, both engines).
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    const bgBlock = css.split('.mds-gallery-viewer-bg {')[1].split('}')[0];
    expect(bgBlock).toContain('z-index: var(--mds-layer-content)');
    const topBlock = css.split('.mds-gallery-viewer-topbar {')[1].split('}')[0];
    expect(topBlock).toContain('z-index: var(--mds-layer-bars)');
    const bottomBlock = css.split('.mds-gallery-viewer-bottombar {')[1].split('}')[0];
    expect(bottomBlock).toContain('z-index: var(--mds-layer-bars)');
    // and the DOM keeps the bars AFTER the bg (both paint in the same
    // stacking context; the tokens break the tie above it).
    render(<Gallery items={FOUR} value={1} mode="viewer" onDismiss={() => {}} />);
    const viewer = document.querySelector('.mds-gallery-viewer') as HTMLElement;
    const classes = [...viewer.children].map((c) => (c as HTMLElement).className);
    expect(classes.indexOf('mds-gallery-viewer-bg')).toBeLessThan(classes.indexOf('mds-gallery-viewer-topbar'));
    expect(screen.getByRole('button', { name: ar['gallery.close'].text })).not.toBeNull();
  });

  it('the counter reads «2 / 4» and the close button names itself', () => {
    render(<Gallery items={FOUR} value={1} mode="viewer" onDismiss={() => {}} />);
    expect(screen.getByText('2 / 4')).not.toBeNull();
    expect(screen.getByRole('button', { name: ar['gallery.close'].text })).not.toBeNull();
  });

  it('the photo reads «صورة n من m» + the alt word', () => {
    render(<Gallery items={FOUR} value={2} mode="viewer" onDismiss={() => {}} />);
    const img = screen.getByRole('img');
    expect(img.getAttribute('alt')).toContain('صورة 3 من 4');
    expect(img.getAttribute('alt')).toContain('طحين');
  });

  it('zoom never leaves the 1–4 window (ق1)', () => {
    render(<Gallery items={FOUR} value={0} mode="viewer" onDismiss={() => {}} />);
    const zoomIn = screen.getByRole('button', { name: ar['gallery.zoomIn'].text });
    const zoomOut = screen.getByRole('button', { name: ar['gallery.zoomOut'].text });
    // zoom-out is disabled at the floor (quality.viewer-zoom-min)
    expect(zoomOut.hasAttribute('disabled')).toBe(true);
    // in ×1.5: 1 → 1.5 → 2.25 → 3.375 → 4 (the ceiling clamps, the button disables)
    press(zoomIn); press(zoomIn); press(zoomIn); press(zoomIn);
    expect(zoomIn.hasAttribute('disabled')).toBe(true);
    // out ÷1.5: 4 → 2.67 → 1.78 → 1.19 → 1 (the floor clamps, the button disables)
    press(zoomOut); press(zoomOut); press(zoomOut); press(zoomOut);
    expect(zoomOut.hasAttribute('disabled')).toBe(true);
  });

  it('a horizontal drag at zoom 2 pans, it does not change the photo (ق2)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <Gallery items={FOUR} value={0} mode="viewer" onChange={onChange} onDismiss={() => {}} />,
    );
    // zoom to 2 (double-tap toggle), then a horizontal drag on the stage
    const stage = container.querySelector('.mds-gallery-viewer-stage') as HTMLElement;
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    // zoomed now (2): the horizontal drag is a pan
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: 120, clientY: 300 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 120, clientY: 300 });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('at zoom 1 a horizontal drag changes the photo', () => {
    const onChange = vi.fn();
    const { container } = render(
      <Gallery items={FOUR} value={1} mode="viewer" onChange={onChange} onDismiss={() => {}} />,
    );
    const stage = container.querySelector('.mds-gallery-viewer-stage') as HTMLElement;
    // RTL: a drag toward the start (right) reveals the NEXT photo
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 180, clientY: 300 });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: 260, clientY: 300 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 260, clientY: 300 });
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('Esc closes (ق3) and the focus returns to the opener', async () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    const onDismiss = vi.fn();
    const { unmount } = render(<Gallery items={FOUR} value={0} mode="viewer" onDismiss={onDismiss} />);
    // the close button takes the focus on open (§1.2 item 7)
    const close = screen.getByRole('button', { name: ar['gallery.close'].text });
    expect(document.activeElement).toBe(close);
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    // the app unmounts the viewer; the opener's focus is restored
    unmount();
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });

  it('a failed photo reads the danger icon and the sentence', () => {
    const { container } = render(<Gallery items={[{ value: 'broken.jpg' }]} value={0} mode="viewer" onDismiss={() => {}} />);
    const img = screen.getByRole('img');
    fireEvent(img, new Event('error'));
    expect(screen.getByRole('alert').textContent).toBe(ar['gallery.loadFailed'].text);
    expect(container.querySelector('.mds-gallery-viewer-failed svg')).not.toBeNull();
  });

  it('the drag-down past the threshold dismisses', async () => {
    const onDismiss = vi.fn();
    const { container } = render(<Gallery items={FOUR} value={0} mode="viewer" onDismiss={onDismiss} />);
    const stage = container.querySelector('.mds-gallery-viewer-stage') as HTMLElement;
    fireEvent.pointerDown(stage, { pointerId: 1, clientX: 180, clientY: 100 });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: 180, clientY: 500 });
    fireEvent.pointerUp(stage, { pointerId: 1, clientX: 180, clientY: 500 });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
  });

  it('the keyboard zooms and navigates', () => {
    const onChange = vi.fn();
    render(<Gallery items={FOUR} value={1} mode="viewer" onChange={onChange} onDismiss={() => {}} />);
    // RTL: the visually-forward arrow (Left) navigates at zoom 1
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(onChange).toHaveBeenCalledWith(2);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith(0);
    fireEvent.keyDown(window, { key: '+' });
    expect(screen.getByRole('button', { name: ar['gallery.zoomOut'].text }).hasAttribute('disabled')).toBe(false);
  });
});

describe('Gallery market options (A9 — السوق 2.1.3)', () => {
  it('bleed: الصورة بعرض الشاشة بلا استدارة (فحص 38: الشريط بلا حواف)', () => {
    const { container } = render(
      <Gallery items={FOUR} value={0} bleed />,
    );
    const root = container.querySelector('.mds-gallery--bleed');
    expect(root).toBeTruthy();
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    expect(css).toContain('border-radius: 0');
    expect(css).toContain('margin-inline: calc(-1 * var(--mds-layout-screen-margin-phone))');
  });

  it('overlays: زرا البداية والنهاية فوق الصورة قبلها في ترتيب التركيز — النهاية `save` وحده (قرار المالك 2026-12-13)', () => {
    const { container } = render(
      <Gallery
        items={FOUR}
        value={0}
        bleed
        overlays={{ start: <BackIcon size={24} />, end: <SaveIcon size={24} /> }}
      />,
    );
    const overlays = container.querySelector('.mds-gallery-overlays');
    expect(overlays).toBeTruthy();
    expect(overlays?.querySelectorAll('svg')).toHaveLength(2);
    // الموضع من أعلى الصورة نفسها: الحلقة على space-8 (حشوة الصف تنقص
    // نصف فرق الصندوق 48 عن الحلقة 40 — المعرض تحت الشريط الفرعي في M-09)
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    expect(css).toContain('padding-block-start: calc(var(--mds-space-8) - (var(--mds-size-touch-min) - var(--mds-size-bar-button)) / 2)');
    // كتلة overlays نفسها بلا حافة الأمان (العارض الكامل يحتفظ بها — طبقة بملء الشاشة)
    const overlaysBlock = css.slice(
      css.indexOf('.mds-gallery-overlays {'),
      css.indexOf('.mds-gallery-overlay {'),
    );
    expect(overlaysBlock).not.toContain('safe-area-inset-top');
    // صندوق اللمس 48 على الحلقة 40 (م3 — #70: الصندوق يرسم الضغط والتعطيل)
    const slotBlock = css.slice(css.indexOf('.mds-gallery-overlay > * {'));
    expect(slotBlock).toContain('inline-size: var(--mds-size-touch-min)');
    expect(slotBlock).toContain(':disabled::before');
    expect(slotBlock).toContain(':active::before');
    // الأزرار قبل الصور في ترتيب التركيز (DOM قبل الشريط)
    const strip = container.querySelector('.mds-gallery-strip');
    expect(overlays?.compareDocumentPosition(strip!)).toBe(4 /* FOLLOWING */);
  });

  it('بلا bleed ولا overlays كما كان تماماً', () => {
    const { container } = render(<Gallery items={FOUR} value={0} />);
    expect(container.querySelector('.mds-gallery--bleed')).toBeNull();
    expect(container.querySelector('.mds-gallery-overlays')).toBeNull();
  });
});

describe('العين الجديدة — Gallery: النقاط المرئية ومنحنى الدخول وفجوة 104 (R2-D2/R2-D8/R2-D12)', () => {
  it('R2-D2 + أمر المالك 12/2026: النقطة المرئية 8 وحدها، ومنطقة اللمس 48 شفافة — لا دوائر رمادية 48 (ب-7)', () => {
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    // the reviewer measured: --mds-color-surface-track is UNDEFINED (the
    // ladder's name is --mds-color-track) — an invalid computed value left
    // the inactive dots fully transparent, so a 4-photo listing showed one
    // dot only and swiping was a secret. R2-D2 repainted them — but on
    // the BUTTON too, so every dot became a gray 48px circle (ب-7).
    // The owner's fix (12/2026): the 48 touch area is TRANSPARENT; the
    // visible dot is ::after alone, 8px on --mds-size-dot-gallery.
    expect(css).toMatch(/\.mds-gallery-dot\s*\{[^}]*background-color:\s*transparent/s);
    expect(css).toMatch(/\.mds-gallery-dot\s*\{[^}]*min-inline-size:\s*var\(--mds-size-touch-min\)/s);
    expect(css).toMatch(/\.mds-gallery-dot::after\s*\{[^}]*background-color:\s*var\(--mds-color-track\)/s);
    expect(css).toMatch(/\.mds-gallery-dot::after\s*\{[^}]*inline-size:\s*var\(--mds-size-dot-gallery\)/s);
    // no RULE paints the dead reference (the comment naming the old bug is fine)
    expect(css).not.toMatch(/background-color:\s*var\(--mds-color-surface-track\)/);
    // the active dot keeps its brand-data paint
    expect(css).toMatch(/\.mds-gallery-dot--active::after\s*\{[^}]*background-color:\s*var\(--mds-color-brand-data\)/s);
  });

  it('نقطة المعرض 8: توكن dot-gallery يساوي 8 (أمر المالك 12/2026 — 6 كانت قيمة الدفعة الأولى)', () => {
    const tokens = readFileSync(join(__dirname, '../../tokens/tokens.ts'), 'utf8');
    expect(tokens).toMatch(/["']dot-gallery["']:\s*8/);
  });

  it('R2-D8: the viewer enters on the library\'s micro curve — the same motion ladder as its exit', () => {
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    expect(css).toMatch(
      /\.mds-gallery-viewer\s*\{[^}]*animation:\s*mds-gallery-viewer-in\s+var\(--mds-motion-duration-sm\)\s+var\(--mds-motion-ease-micro\)/s,
    );
    expect(css).not.toMatch(/mds-gallery-viewer-in[^;]*linear/s);
  });

  it('R2-D12 (library half): the strip→dots gap halves 8→4 — the 48 touch floor of the dots row stays (23.16)', () => {
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    expect(css).toMatch(/\.mds-gallery\s*\{[^}]*gap:\s*var\(--mds-space-4\)/s);
    expect(css).not.toMatch(/\.mds-gallery\s*\{[^}]*gap:\s*var\(--mds-space-8\)/s);
    expect(css).toMatch(/\.mds-gallery-dot\s*\{[^}]*min-block-size:\s*var\(--mds-size-touch-min\)/s);
  });

  it('R2-D2 live: the FOUR dots render (the inactive ones exist in the DOM beside the active one)', () => {
    const { container } = render(<Gallery items={FOUR} value={0} />);
    const dots = container.querySelectorAll('.mds-gallery-dot');
    expect(dots.length).toBe(4);
    expect(container.querySelector('.mds-gallery-dot--active')).not.toBeNull();
  });
});

describe('Gallery dots="overlay" (13-market S12/S13)', () => {
  const TWO = [
    { value: 'a.png', caption: 'الأول' },
    { value: 'b.png', caption: 'الثاني' },
  ];

  it('the overlay mode rides the pill class and keeps every dot', () => {
    const { container, rerender } = render(<Gallery items={TWO} value={0} dots="overlay" />);
    const root = container.querySelector('.mds-gallery');
    expect(root?.className).toContain('mds-gallery--dots-overlay');
    expect(container.querySelectorAll('.mds-gallery-dot').length).toBe(2);
    expect(container.querySelector('.mds-gallery-dot--active')).not.toBeNull();
    rerender(<Gallery items={TWO} value={1} dots="overlay" />);
    const dots = container.querySelectorAll('.mds-gallery-dot');
    expect(dots[0].className).not.toContain('mds-gallery-dot--active');
    expect(dots[1].className).toContain('mds-gallery-dot--active');
  });

  it('the default keeps the strip EXACTLY as it was (no overlay class)', () => {
    const { container } = render(<Gallery items={TWO} value={0} />);
    expect(container.querySelector('.mds-gallery')?.className).not.toContain('mds-gallery--dots-overlay');
  });

  it('the overlay pill measurements ride the tokens (S12 .dt literal)', () => {
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    expect(css).toContain('.mds-gallery--dots-overlay .mds-gallery-dots');
    expect(css).toContain('var(--mds-color-scrim-gallery)');
    expect(css).toContain('var(--mds-color-gallery-dot-idle)');
    expect(css).toContain('var(--mds-space-12)');
  });
  it('tone/indent لأزرار الطرف (جولة المكوّنات): الصنفان على الجذر مع overlays وحدها — بلا overlays لا صنف', () => {
    const { container, rerender } = render(<Gallery items={FOUR} overlays={{ end: <button type="button">حفظ</button> }} tone="light" indent="frame" />);
    const root = container.querySelector('.mds-gallery') as HTMLElement;
    expect(root.className).toContain('mds-gallery--tone-light');
    expect(root.className).toContain('mds-gallery--inset-frame');
    rerender(<Gallery items={FOUR} />);
    expect(container.querySelector('.mds-gallery')?.className).not.toMatch(/mds-gallery--(tone|inset)-/);
    rerender(<Gallery items={FOUR} overlays={{ end: <button type="button">حفظ</button> }} />);
    expect(container.querySelector('.mds-gallery')?.className).toContain('mds-gallery--tone-dark');
  });
  it('tone="light" حالتا الضغط والتعطيل على الزر نفسه (23.2 — فحص ds-states)', () => {
    const css = readFileSync(join(__dirname, 'Gallery.css'), 'utf8');
    // الضغط: الصندوق ينكمش (تغيير مرئي على الزر) والحلقة surface-pressed — لا «transparent» يلغي التغيير.
    expect(css).toMatch(/\.mds-gallery--tone-light \.mds-gallery-overlay > \*:active \{[^}]*transform: scale\(var\(--mds-motion-press-scale-button\)\)/);
    expect(css).toMatch(/\.mds-gallery--tone-light \.mds-gallery-overlay > \*:active::before \{[^}]*background-color: var\(--mds-color-surface-pressed\)/);
    // التعطيل: اللون والحلقة بلون disabled كما في اللون الداكن (قاعدة اللون light كانت تلغيه).
    expect(css).toMatch(/\.mds-gallery--tone-light \.mds-gallery-overlay > \*:disabled \{[^}]*color: var\(--mds-color-disabled-fg\)/);
    expect(css).toMatch(/\.mds-gallery--tone-light \.mds-gallery-overlay > \*:disabled::before \{[^}]*background-color: var\(--mds-color-disabled-bg\)/);
    expect(css).not.toMatch(/\.mds-gallery--tone-light \.mds-gallery-overlay > \*:active \{\s*background-color: transparent/);
  });
});

describe('MICRO-ADMIN: review', () => {
  it('shows every photo with its number, opens one, turns one down and back', () => {
    const onOpen = vi.fn();
    const onReject = vi.fn();
    render(<Gallery mode="review" items={[{ value: 'a' }, { value: 'b', fresh: true }, { value: 'c', rejected: true, fresh: true }]} onOpen={onOpen} onReject={onReject} />);
    expect(screen.getByText('جديدة')).not.toBeNull();
    expect(screen.getAllByText('مرفوضة')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'كبّر الصورة 2' }));
    expect(onOpen).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole('button', { name: 'ارفض الصورة 1' }), { detail: 0 });
    expect(onReject).toHaveBeenLastCalledWith(0, true);
    fireEvent.click(screen.getByRole('button', { name: 'أعد الصورة 3' }), { detail: 0 });
    expect(onReject).toHaveBeenLastCalledWith(2, false);
  });
});
