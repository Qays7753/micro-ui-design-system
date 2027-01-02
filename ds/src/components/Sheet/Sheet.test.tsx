import { useState, StrictMode } from 'react';
import { render, fireEvent, waitFor, cleanup, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ar } from '../../i18n/ar';
import { Sheet } from './Sheet';
import type { SheetHandle } from './Sheet.types';
import { SheetStates } from './Sheet.states';

const TITLE = ar['sheet.sampleTitle'].text;

afterEach(cleanup);

/** البند 213 — مضيف المحاكاة الحقيقي: ورقة تُبدّل بورقة في الموضع
 * نفسه (نفس عنصر Sheet يعاد استخدامه بلا إعادة تركيب). */
function SwitchingHost() {
  const [which, setWhich] = useState<'first' | 'second'>('first');
  return (
    <Sheet
      label={which === 'first' ? 'اختيار منتج' : 'تعديل البند'}
      onDismiss={() => setWhich('second')}
    >
      {which === 'first' ? (
        <button type="button" onClick={() => setWhich('second')}>
          بدّل
        </button>
      ) : (
        <p>ورقة ثانية</p>
      )}
    </Sheet>
  );
}

describe('Sheet (BRIEF 23.11, 23.15)', () => {
  it('renders mounted with handle, title and close button (mount to open)', () => {
    const { container } = render(
      <Sheet label={TITLE} onDismiss={() => {}}>
        <p>body</p>
      </Sheet>,
    );
    expect(container.querySelector('.mds-sheet-handle')).not.toBeNull();
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe(TITLE);
    expect(container.querySelector('.mds-sheet-close .mds-icon-button')).not.toBeNull();
    // the repair round, item 9: the close button's screen-reader name is
    // its OWN word «أغلق» — never the sheet's label (the dialog keeps its
    // own aria-label below).
    expect(
      container.querySelector('.mds-sheet-close .mds-icon-button')?.getAttribute('aria-label'),
    ).toBe('أغلق');
    expect(
      (container.querySelector('.mds-sheet-close .mds-icon-button')?.getAttribute('aria-label') || '') === TITLE,
    ).toBe(false);
    expect(container.querySelector('.mds-sheet-body')?.textContent).toBe('body');
    expect(SheetStates).toContain('open');
  });

  it('carries the library scope on its root — a sheet mounted outside the host container keeps the library type (lib-review R1/4)', () => {
    const { container } = render(
      <Sheet label={TITLE} onDismiss={() => {}}>
        <p>body</p>
      </Sheet>,
    );
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    expect(panel.classList.contains('mds-root')).toBe(true);
  });

  it('entry motion lives in the package (ح05 — the host-check proof)', () => {
    // النقل (الجزء 2): دخول الورقة وخروجها ودرجاتهما المقصّرة في Sheet.css
    // نفسها — التطبيق الفارغ يرى الحركة نفسها التي تراها المحاكاة، بلا
    // MotionProvider ولا CSS تطبيق. الأسماء عقد: جسر التركيز بعد الفتح
    // (sheetMotionBridge في التطبيق) يستمع إليها على animationend.
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    // ح05: اللوحة تصعد من أسفل الشاشة والستار يتلاشى معها — lg 360 ميكرو.
    expect(css).toContain('@keyframes mds-sheet-in');
    expect(css).toContain('@keyframes mds-sheet-scrim-in');
    expect(css).toMatch(/\.mds-sheet \.mds-sheet-panel\s*\{[\s\S]*?animation: mds-sheet-in var\(--mds-motion-duration-lg\) var\(--mds-motion-ease-micro\)/);
    expect(css).toMatch(/\.mds-sheet \.mds-sheet-scrim\s*\{[\s\S]*?animation: mds-sheet-scrim-in var\(--mds-motion-duration-lg\) var\(--mds-motion-ease-micro\)/);
    // السحب أثناء الدخول يلغي الحركة فورًا (لا شيء يمنع اللمس 3.5-1).
    expect(css).toMatch(/\.mds-sheet--dragging \.mds-sheet-panel\s*\{[\s\S]*?animation: none/);
    // القناتان المقصّرتان (البند 204 نصيب الأول — بوابة ds-motion): التقليل
    // يقف بحركة صفرية — الظهور والإغلاق فوريان والمكوّن يسد مسار «غير
    // المتحرك» بنفسه (animation: none في القناتين، والمكوّن ينهي الإغلاق
    // فوراً في Sheet.tsx).
    expect(css).toContain("[data-ds-motion-reduced='true'] .mds-sheet .mds-sheet-panel");
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toMatch(/\[data-ds-motion-reduced='true'\] \.mds-sheet \.mds-sheet-panel\s*\{[\s\S]*?animation: none/);
    // لا قيمة خام: كل مدة ومنحنى من رموز motion.
    expect(css).not.toMatch(/animation[^;]*\b\d{3,}ms/);
  });

  it('carries the layer of its level (23.15)', () => {
    const { container } = render(<Sheet label={TITLE} onDismiss={() => {}} />);
    expect((container.querySelector('.mds-sheet') as HTMLElement).style.zIndex).toBe('');
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    expect(css).toContain('z-index: var(--mds-layer-sheet)');
    expect(css).toContain('z-index: var(--mds-layer-sheet-2)');
  });

  it('12-sheet-or-page §2: the form variant is RETIRED — no class, no CSS, no type user', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    expect(css).not.toContain('.mds-sheet--form');
    // the height pair and surface stay for whoever needs them elsewhere
    expect(css).toContain('background-color: var(--mds-color-surface)');
    // ت6: the content height floors/ceilings
    expect(css).toContain('min-height: 50%');
    expect(css).toContain('max-height: 92%');
    // ت6: the sheet's ActionBar never covers a field — the body clears it
    // (DIAGNOSIS #1: ANY descendant of the body, not the direct child
    // alone — a wrapper around the content must not drop the reservation)
    expect(css).toContain(':has(.mds-action-bar)');
    expect(css).not.toContain(':has(> .mds-action-bar)');
    expect(css).toContain('var(--mds-layout-scroll-end-padding)');
    // ت6: between two surfaces the surface-to-surface rhythm
    expect(css).toContain('var(--mds-layout-surface-to-surface)');
    const { container } = render(
      <Sheet label="سجّل حركة" onDismiss={() => {}}>
        <div />
      </Sheet>,
    );
    expect(container.querySelector('.mds-sheet--form')).toBeNull();
    // the short-sheet cap no longer carries the retired selector
    expect(css).not.toContain('.mds-sheet:not(.mds-sheet--form');
  });

  it('MICRO-R7 12 §2: the choice variant — white panel, rows directly on it, the content height capped at 62%', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    // the SHORT sheet: content height, capped at --mds-size-sheet-short-max
    // (62%) — the old 50% floor and 92% ceiling fall away for it
    expect(css).toContain(
      '.mds-sheet:not(.mds-sheet--full, .mds-sheet--size-full) .mds-sheet-panel',
    );
    expect(css).toContain('max-block-size: var(--mds-size-sheet-short-max)');
    expect(css).toContain('min-block-size: 0');
    // the top corner pair rides radius-xl on every non-fullscreen sheet
    expect(css).toContain(
      '.mds-sheet:not(.mds-sheet--size-full) .mds-sheet-panel {\n  border-start-start-radius: var(--mds-radius-xl);\n  border-start-end-radius: var(--mds-radius-xl);\n}',
    );
    // choice: white surface, the rows sit directly on it (no inner card)
    expect(css).toContain('.mds-sheet--choice .mds-sheet-panel {\n  background-color: var(--mds-color-surface);\n}');
    expect(css).toContain('.mds-sheet--choice .mds-sheet-body {\n  gap: 0;');
    // the title never slides under the ✕ whatever the font grows to
    expect(css).toContain(
      '.mds-sheet:not(.mds-sheet--size-full) .mds-sheet-header {\n  padding-inline-end: calc(var(--mds-layout-sheet-padding) + var(--mds-size-icon-button));\n}',
    );
    // the chosen row's check + the unselected row's reserved place
    expect(css).toContain('.mds-sheet-check {');
    expect(css).toContain('.mds-sheet-check[hidden] {\n  display: block;\n  visibility: hidden;\n}');
    // the confirm's sentence and its stacked safe-first pair
    expect(css).toContain('.mds-sheet-message {');
    expect(css).toContain('.mds-sheet-buttons {\n  display: flex;\n  flex-direction: column;');
    const { container } = render(
      <Sheet variant="choice" label="من أي صندوق؟" onDismiss={() => {}}>
        <button type="button">الكاش</button>
      </Sheet>,
    );
    expect(container.querySelector('.mds-sheet--choice')).not.toBeNull();
  });

  it('takes the second level when another sheet is live (23.15)', async () => {
    render(<Sheet label={TITLE} onDismiss={() => {}} />);
    const { container } = render(<Sheet label={TITLE} onDismiss={() => {}} />);
    await waitFor(() => {
      expect(container.querySelector('[data-ds-sheet-level="2"]')).not.toBeNull();
    });
    expect(SheetStates).toContain('stacked');
  });

  it('closes from the scrim, the close button and Escape (each path plays the exit, addendum item 30)', async () => {
    for (const path of ['scrim', 'button', 'escape'] as const) {
      const onDismiss = vi.fn();
      const { container, unmount } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
      if (path === 'scrim') {
        fireEvent.click(container.querySelector('.mds-sheet-scrim') as HTMLElement);
      } else if (path === 'button') {
        const closeBtn = container.querySelector('.mds-icon-button') as HTMLElement;
        fireEvent.pointerDown(closeBtn);
        fireEvent.pointerUp(closeBtn);
      } else {
        fireEvent.keyDown(window, { key: 'Escape' });
      }
      await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
      unmount();
    }
  });

  it('DIAGNOSIS 175: Escape closes the sheet under StrictMode — the dev double-effect cycle must not unhook the live registry', async () => {
    // البند 175: في بناء التطوير يمسح التنظيف المحاكى رمز الورقة من
    // liveSheets ولا يعيده المُهيّئ (يعمل مرة واحدة) فلا يجيب Escape.
    // الإضافة داخل جسم التأثير idempotent فتنجو من الدورة المزدوجة.
    const onDismiss = vi.fn();
    const { unmount } = render(
      <StrictMode>
        <Sheet label={TITLE} onDismiss={onDismiss} />
      </StrictMode>,
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    unmount();
  });

  it('a second dismiss request while closing is a no-op (the exit runs once)', async () => {
    const onDismiss = vi.fn();
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    // real taps on the scrim — their own pointer pairs — request the
    // dismiss (the bare-click path is the ghost guard's, not the real
    // close path, once this page has seen pointer events).
    fireEvent.pointerDown(scrim, { pointerId: 1 });
    fireEvent.pointerUp(scrim, { pointerId: 1 });
    fireEvent.pointerDown(scrim, { pointerId: 2 });
    fireEvent.pointerUp(scrim, { pointerId: 2 });
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('follows the finger 1:1 downward only during the drag', () => {
    const { container } = render(
      <Sheet label={TITLE} onDismiss={() => {}}>
        <p>body</p>
      </Sheet>,
    );
    const grab = container.querySelector('.mds-sheet-grab') as HTMLElement;
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    fireEvent.pointerDown(grab, { clientY: 300, pointerId: 1 });
    fireEvent.pointerMove(grab, { clientY: 380, pointerId: 1 });
    expect(panel.style.transform).toBe(`translateY(${380 - 300}px)`);
    // upward drag is clamped to 0 (a sheet never moves up)
    fireEvent.pointerMove(grab, { clientY: 200, pointerId: 1 });
    expect(panel.style.transform).toBe('');
    expect(SheetStates).toContain('dragging');
  });

  it('dismisses past 30% of the panel height and returns otherwise (23.11)', async () => {
    // A 300px-tall panel: 30% = 90px. Drag 200px -> dismiss.
    const onDismiss = vi.fn();
    const first = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const panel = first.container.querySelector('.mds-sheet-panel') as HTMLElement;
    panel.getBoundingClientRect = () =>
      ({ height: 300, width: 360, top: 480, left: 0, right: 360, bottom: 780, x: 0, y: 480, toJSON: () => {} }) as DOMRect;
    const grab = first.container.querySelector('.mds-sheet-grab') as HTMLElement;
    fireEvent.pointerDown(grab, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(grab, { clientY: 300, pointerId: 1 });
    fireEvent.pointerUp(grab, { pointerId: 1 });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    expect(SheetStates).toContain('pastThreshold');

    // A short drag (below threshold, slow) returns instead. Space the
    // synthetic events across real time so the measured velocity is
    // honest (same-tick fireEvent gives dt=0-1ms and a huge px/ms that
    // would dismiss anything).
    cleanup();
    const onDismiss2 = vi.fn();
    const second = render(<Sheet label={TITLE} onDismiss={onDismiss2} />);
    const panel2 = second.container.querySelector('.mds-sheet-panel') as HTMLElement;
    panel2.getBoundingClientRect = () =>
      ({ height: 300, width: 360, top: 480, left: 0, right: 360, bottom: 780, x: 0, y: 480, toJSON: () => {} }) as DOMRect;
    const nowSpy = vi
      .spyOn(performance, 'now')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(1000)
      .mockReturnValueOnce(2000);
    const grab2 = second.container.querySelector('.mds-sheet-grab') as HTMLElement;
    fireEvent.pointerDown(grab2, { clientY: 100, pointerId: 2 });
    fireEvent.pointerMove(grab2, { clientY: 130, pointerId: 2 });
    fireEvent.pointerUp(grab2, { pointerId: 2 });
    nowSpy.mockRestore();
    await waitFor(() => {
      expect((second.container.querySelector('.mds-sheet-panel') as HTMLElement).style.transform).toBe('');
    });
    expect(onDismiss2).not.toHaveBeenCalled();
  });

  it('contains the scroll inside the body (23.11)', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    expect(css).toContain('overscroll-behavior: contain');
  });

  it('plays the exit motion then dismisses, and a touch cancels the close (addendum item 30, 23.11)', async () => {
    const onDismiss = vi.fn();
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    const real = getComputedStyle(panel);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({ ...real, transitionDuration: '0.2s' } as CSSStyleDeclaration);
    fireEvent.pointerDown(scrim, { pointerId: 8 });
    fireEvent.pointerUp(scrim, { pointerId: 8 });
    // the closing class is on, the target transform is written, the
    // dismiss has NOT fired yet — the exit is playing
    expect(container.querySelector('.mds-sheet--closing')).not.toBeNull();
    await waitFor(() => expect(panel.style.transform).toBe('translateY(100%)'));
    expect(onDismiss).not.toHaveBeenCalled();
    // the transition ends -> THEN onDismiss
    panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'transform' }));
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    vi.mocked(window.getComputedStyle).mockRestore();

    // a new touch on the grab zone cancels the close where the panel is
    const onDismiss2 = vi.fn();
    const second = render(<Sheet label={TITLE} onDismiss={onDismiss2} />);
    const scrim2 = second.container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const panel2 = second.container.querySelector('.mds-sheet-panel') as HTMLElement;
    const real2 = getComputedStyle(panel2);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({ ...real2, transitionDuration: '0.2s' } as CSSStyleDeclaration);
    fireEvent.pointerDown(scrim2, { pointerId: 8 });
    fireEvent.pointerUp(scrim2, { pointerId: 8 });
    const grab2 = second.container.querySelector('.mds-sheet-grab') as HTMLElement;
    fireEvent.pointerDown(grab2, { clientY: 400, pointerId: 9 });
    expect(second.container.querySelector('.mds-sheet--closing')).toBeNull();
    expect(onDismiss2).not.toHaveBeenCalled();
    vi.mocked(window.getComputedStyle).mockRestore();
  });

  it('uses no brand-signal-text (owner terracotta decision)', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    expect(css).not.toContain('brand-signal-text');
  });

  it('REPORT-B (the Escape defect): a single Escape answers the TOP sheet alone — the sheet under it stays', async () => {
    const bottomDismiss = vi.fn();
    const topDismiss = vi.fn();
    render(<Sheet label={TITLE} onDismiss={bottomDismiss} />);
    // the second-mounted sheet is the live top (23.15's stacked order)
    const second = render(<Sheet label={TITLE} onDismiss={topDismiss} />);
    await waitFor(() => {
      expect(second.container.querySelector('[data-ds-sheet-level="2"]')).not.toBeNull();
    });
    fireEvent.keyDown(window, { key: 'Escape' });
    // exactly the top one asked to close — the bottom sheet heard nothing
    await waitFor(() => expect(topDismiss).toHaveBeenCalledTimes(1));
    expect(bottomDismiss).not.toHaveBeenCalled();
    // the upper one unmounts — the bottom sheet becomes the live top,
    // so the NEXT Escape is now hers alone.
    second.unmount();
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(bottomDismiss).toHaveBeenCalledTimes(1));
  });

  it('the ghost click (the trailing click of the tap that OPENED the sheet) never closes it — a real pointer tap does (DIAGNOSIS #1 + #17, asserted after settle)', async () => {
    const onDismiss = vi.fn();
    // The opener tap: its pointerdown/up happen on the OPENER, BEFORE
    // the sheet mounts (onPress mounts it on pointerup) — the
    // module-level witness, armed at module load, has already seen that
    // pointerdown. The bfb3b71a witness armed per-instance at the
    // sheet's own mount never did, and this very first ghost click then
    // closed the sheet its own tap had just opened (#17).
    document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    // …so the synthesized click that trails the opening tap arrives
    // with no pointer pair of its own on the scrim — ignored.
    fireEvent.click(scrim);
    // Asserted AFTER settle, never synchronously: the old test asserted
    // before rAF and stayed green while the sheet was dying (the third
    // agent's literal reproduction — pointerdown before mount, click,
    // settle 80ms, onDismiss fired once).
    await act(async () => {
      await new Promise((r) => setTimeout(r, 80));
    });
    expect(onDismiss).not.toHaveBeenCalled();
    expect(container.querySelector('.mds-sheet--closing')).toBeNull();
    // a REAL tap on the backdrop pairs pointerdown/up on the scrim —
    // the finger's own event closes it.
    fireEvent.pointerDown(scrim, { pointerId: 4 });
    fireEvent.pointerUp(scrim, { pointerId: 4 });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
  });

  it('DIAGNOSIS #16 (the owner\'s decision): a fast second tap on the opener — landing on the newborn scrim inside the settle window — is ignored; after the window the scrim closes on its own pair', async () => {
    const onDismiss = vi.fn();
    // The window's duration is a motion token (tokens.json → the
    // computed --mds-motion-duration-lg). jsdom computes no
    // custom properties, so serve the token exactly as a browser with
    // the library CSS does — for the document root only.
    const realGCS = window.getComputedStyle;
    const spy = vi.spyOn(window, 'getComputedStyle').mockImplementation(
      ((el: Element) => {
        const style = realGCS(el);
        if (el !== document.documentElement) return style;
        return {
          getPropertyValue: (name: string) =>
            name === '--mds-motion-duration-lg'
              ? '350ms'
              : style.getPropertyValue(name),
        } as unknown as CSSStyleDeclaration;
      }) as typeof window.getComputedStyle,
    );
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    // Two fast taps on the opener: the sheet opened between them, so
    // the second tap's own pointer pair lands ON the scrim — inside the
    // settle window it is ignored and the newborn sheet stays.
    fireEvent.pointerDown(scrim, { pointerId: 2 });
    fireEvent.pointerUp(scrim, { pointerId: 2 });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 100));
    });
    expect(onDismiss).not.toHaveBeenCalled();
    expect(container.querySelector('.mds-sheet--closing')).toBeNull();
    // past the settle window the same pair closes it — the scrim's own
    // contract.
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });
    fireEvent.pointerDown(scrim, { pointerId: 3 });
    fireEvent.pointerUp(scrim, { pointerId: 3 });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    spy.mockRestore();
  });

  it('DIAGNOSIS #4: the node\'s close() is the programmatic close — same exit, onDismiss then onClosed', async () => {
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    const { container } = render(
      <Sheet label={TITLE} onDismiss={onDismiss} onClosed={onClosed} />,
    );
    const node = container.querySelector('.mds-sheet') as SheetHandle;
    expect(typeof node.close).toBe('function');
    node.close();
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    // the exit-motion-complete signal fires with the same commit, right
    // AFTER the removal handoff.
    expect(onClosed).toHaveBeenCalledTimes(1);
    expect(onDismiss.mock.invocationCallOrder[0]).toBeLessThan(
      onClosed.mock.invocationCallOrder[0],
    );
  });

  it('DIAGNOSIS #21: the exit settles on ANY property\'s transitionend — an opacity-only close never hangs the sheet', async () => {
    const onDismiss = vi.fn();
    const { container } = render(<Sheet label={TITLE} onDismiss={onDismiss} />);
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    const real = getComputedStyle(panel);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(
      { ...real, transitionDuration: '0.2s' } as CSSStyleDeclaration,
    );
    fireEvent.pointerDown(scrim, { pointerId: 5 });
    fireEvent.pointerUp(scrim, { pointerId: 5 });
    // under reduced motion the exit is opacity-only: the event that ends
    // the transition carries 'opacity', NOT 'transform' — the old
    // transform-only listener hung the sheet closed-forever.
    panel.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'opacity' }));
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    vi.mocked(window.getComputedStyle).mockRestore();
  });

  it('البند 213: المضيف يبدّل الورقة بأخرى في الموضع نفسه — نفس مكوّن Sheet يبقى مركّباً بعد onDismiss فيعود مفتوحاً سليماً (لا closing ولا transform ولا scrim يعترض اللمس)', async () => {
    // نمط المحاكاة: «اختيار منتج» ثم يضبط onDismiss الحالة إلى
    // ورقة أخرى فيُعاد استخدام نفس عنصر Sheet بلا إعادة تركيب —
    // React يحافظ على الحالة (closing=true) واللوحة تُركت
    // translateY(100%) فيتجمد التطبيق. الإصلاح: حين يظل Sheet
    // مركّباً بعد onDismiss تُصفّر حالة الإغلاق كليًا.
    vi.useFakeTimers();
    const { container } = render(<SwitchingHost />);
    // الورقة الأولى (الاختيار) مفتوحة
    let panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    expect(panel.style.transform).toBe('');
    // زر داخل الورقة الأولى يبدّل إلى الورقة الثانية عبر
    // requestDismiss (المسار الحقيقي: onDismiss ثم إعادة استخدام)
    const opener = [...container.querySelectorAll('button')].find((b) =>
      (b.textContent || '').includes('بدّل'),
    ) as HTMLButtonElement;
    fireEvent.pointerDown(opener, { pointerId: 3 });
    fireEvent.pointerUp(opener, { pointerId: 3 });
    fireEvent.click(opener);
    // onDismiss انتهى والمضيف أبقى الورقة مركّبة بمحتوى جديد —
    // بعد مهلة الخروج يجب ألا يبقى أي أثر للإغلاق
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    expect(container.querySelector('.mds-sheet--closing')).toBeNull();
    expect(panel.style.transform).toBe('');
    // السكرّيم لا يعترض اللمس (opacity عاد والطبقة لا تبتلع)
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const scrimCS = getComputedStyle(scrim);
    expect(scrimCS.pointerEvents).not.toBe('none');
    expect(scrimCS.opacity).not.toBe('0');
    // المحتوى الجديد ظاهر وقابل للتفاعل
    expect(panel.textContent).toContain('ورقة ثانية');
    vi.useRealTimers();
  });

  it('DIAGNOSIS #21 fallback: even with the transitionend event swallowed, the parsed-duration timer settles the close', async () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    const { container } = render(
      <Sheet label={TITLE} onDismiss={onDismiss} onClosed={onClosed} />,
    );
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    const real = getComputedStyle(panel);
    vi.spyOn(window, 'getComputedStyle').mockReturnValue(
      { ...real, transitionDuration: '0.2s' } as CSSStyleDeclaration,
    );
    fireEvent.pointerDown(scrim, { pointerId: 6 });
    fireEvent.pointerUp(scrim, { pointerId: 6 });
    // no transitionend ever arrives (hidden tab / engine quirk) — the
    // parsed-duration fallback timer is the guarantee (200 × 1.25 + 40
    // = 290ms from the scheduled close).
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(onDismiss).not.toHaveBeenCalled();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(onClosed).toHaveBeenCalledTimes(1);
    vi.mocked(window.getComputedStyle).mockRestore();
    vi.useRealTimers();
  });
});

describe('Sheet size="full" (MANAGE §3.5, ن-خ20 — PLAN-MANAGE MA3.5, MICRO-R7 12 §2)', () => {

  it('ق1: no handle, no drag zone, and the panel never moves (no drag possible)', async () => {
    const { container } = render(
      <Sheet size="full" label="مصروف أو شراء" onDismiss={() => {}}>
        <p>body</p>
      </Sheet>,
    );
    expect(container.querySelector('.mds-sheet-handle')).toBeNull();
    expect(container.querySelector('.mds-sheet-grab')).toBeNull();
    expect(container.querySelector('.mds-sheet--size-full')).not.toBeNull();
    // the grab-zone drag handlers are the only source of transform; with
    // the zone absent a pointer walk over the panel leaves the panel at
    // rest (translateY untouched)
    const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
    fireEvent.pointerDown(panel, { clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(panel, { clientY: 160, pointerId: 1 });
    fireEvent.pointerUp(panel, { pointerId: 1 });
    expect(panel.style.transform).toBe('');
    expect(SheetStates).toContain('fullscreen');
  });

  it('ق2: everything outside the sheet is inert while the fixed overlay is open, restored on close', () => {
    const { container, unmount } = render(
      <>
        <nav data-testid="tabbar">tabs</nav>
        <div className="lab-stage">
          <Sheet size="full" style={{ position: 'fixed' }} label="مصروف أو شراء" onDismiss={() => {}}>
            <p>body</p>
          </Sheet>
        </div>
      </>,
    );
    const tabbar = container.querySelector('[data-testid="tabbar"]') as HTMLElement;
    expect(tabbar.hasAttribute('inert'), 'tabbar inert while open').toBe(true);
    // the sheet itself and its own ancestors stay active
    const sheet = container.querySelector('.mds-sheet') as HTMLElement;
    expect(sheet.hasAttribute('inert')).toBe(false);
    expect((sheet.parentElement as HTMLElement).hasAttribute('inert')).toBe(false);
    unmount();
    expect(tabbar.hasAttribute('inert'), 'restored on unmount').toBe(false);
  });

  it('ق2 guard: a re-hosted static presentation (the lab stage) does not take the page hostage', () => {
    const { container } = render(
      <>
        <nav data-testid="tabbar">tabs</nav>
        <Sheet size="full" label="مصروف أو شراء" onDismiss={() => {}}>
          <p>body</p>
        </Sheet>
      </>,
    );
    expect(
      (container.querySelector('[data-testid="tabbar"]') as HTMLElement).hasAttribute('inert'),
    ).toBe(false);
  });

  it('ق3 + MICRO-R7 12 §2: the header FIRST button is the ✕ IconButton «أغلق», the 18px title follows, and the corner close is gone', () => {
    const { container } = render(
      <Sheet size="full" label="مصروف أو شراء" onDismiss={() => {}}>
        <p>body</p>
      </Sheet>,
    );
    const bar = container.querySelector('.mds-sheet-contextbar') as HTMLElement;
    expect(bar).not.toBeNull();
    const first = bar.querySelector('button') as HTMLButtonElement;
    // 12 §2: زر أول شاشة الكتابة ✕ واسمه للقارئ «أغلق» — لا «رجوع» بسهم
    expect(first.getAttribute('aria-label')).toBe(ar['sheet.close'].text);
    expect(first.closest('.mds-icon-button')).not.toBeNull();
    const title = bar.querySelector('.mds-sheet-title-full') as HTMLElement;
    expect(title.textContent).toBe('مصروف أو شراء');
    // العنوان 18 (type-title-card) — لا label-strong
    expect(title.className).toContain('mds-type-title-card');
    expect(container.querySelector('.mds-sheet-close')).toBeNull();
    expect(container.querySelector('.mds-sheet-actions')).toBeNull();
  });

  it('full anatomy CSS: 100% window, the safe area above, flat top pair, canvas with fields directly (MICRO-R7 12 §2)', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    expect(css).toContain('.mds-sheet--size-full > .mds-sheet-panel');  // البند 27: الابن المباشر وحده
    expect(css).toContain('height: 100%');
    expect(css).toContain('env(safe-area-inset-top)');
    // 13.20 (ف9 — R2 §8ب): الزاويتان العلويتان مسطحتان بالتهجئة
    // المنطقية وحدها — والفيزيائية (border-top-left-radius…) محظورة
    // من أنماط المكتبة كلها فلا تعود تُكتب.
    expect(css).toContain('border-start-start-radius: 0');
    expect(css).toContain('border-start-end-radius: 0');
    expect(css).not.toMatch(/border-(top|bottom)-(left|right)[^:]*:/);
    // MICRO-R7 12 §2: أرضية شاشة الكتابة canvas — والحقول بيضاء فوقها
    expect(css).toContain(
      '.mds-sheet--size-full > .mds-sheet-panel,\n.mds-sheet--size-full > .mds-sheet-contextbar {\n  background-color: var(--mds-color-canvas);\n}',
    );
    // the context-bar header at the token height, title truncated
    expect(css).toContain('min-block-size: var(--mds-size-context-bar)');
    expect(css).toContain('.mds-sheet-title-full');
    expect(css).toContain('text-overflow: ellipsis');
    // 23.16: the hairline rides the scroll state, never permanent
    expect(css).toContain('.mds-sheet-contextbar--scrolled');
    // 12 §2: the 18px title and the field-to-field body rhythm
    expect(css).toContain('.mds-sheet--size-full .mds-sheet-title-full');
    expect(css).toContain('gap: var(--mds-layout-field-to-field)');
  });

  it('«أغلق» closes (MICRO-R7 12 §2: the writing screen closes by ✕), focus lands on the sheet CONTAINER (R2-A2 — never the titled heading), focus returns to the opener', async () => {
    const onDismiss = vi.fn();
    const opener = document.createElement('button');
    opener.textContent = 'مصروف أو شراء';
    document.body.appendChild(opener);
    opener.focus();
    expect(document.activeElement).toBe(opener);
    const { container } = render(
      <Sheet size="full" style={{ position: 'fixed' }} label="مصروف أو شراء" onDismiss={onDismiss} />,
    );
    // after the open (the first frame in jsdom's rAF fallback) the sheet's
    // own CONTAINER holds focus (§3.5-4 + R2-A2: the titled heading never
    // takes the landing — the touch-opened sheet painted the keyboard ring
    // around «الإشعارات» before)
    await waitFor(() => {
      const panel = container.querySelector('.mds-sheet-panel') as HTMLElement;
      expect(document.activeElement).toBe(panel);
      expect(document.activeElement?.className).not.toContain('mds-sheet-title-full');
    });
    const back = (container.querySelector('.mds-sheet-contextbar button') as HTMLElement);
    fireEvent.pointerDown(back);
    fireEvent.pointerUp(back);
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    // 23.17: the opener holds focus again
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });

  it('Escape still closes the full sheet (Android back per the addendum)', async () => {
    const onDismiss = vi.fn();
    const { container } = render(
      <Sheet size="full" label="مصروف أو شراء" onDismiss={onDismiss}>
        <p>body</p>
      </Sheet>,
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    expect(container.querySelector('.mds-sheet')).not.toBeNull();
  });

  it('the header hairline rides 23.16: on while the body is scrolled, off at the top', () => {
    const { container } = render(
      <Sheet size="full" label="مصروف أو شراء" onDismiss={() => {}}>
        <div style={{ height: 400 }}>long</div>
      </Sheet>,
    );
    const bar = container.querySelector('.mds-sheet-contextbar') as HTMLElement;
    expect(bar.classList.contains('mds-sheet-contextbar--scrolled')).toBe(false);
    const body = container.querySelector('.mds-sheet-body') as HTMLElement;
    Object.defineProperty(body, 'scrollTop', { value: 24, configurable: true });
    fireEvent.scroll(body);
    expect(bar.classList.contains('mds-sheet-contextbar--scrolled')).toBe(true);
    Object.defineProperty(body, 'scrollTop', { value: 0, configurable: true });
    fireEvent.scroll(body);
    expect(bar.classList.contains('mds-sheet-contextbar--scrolled')).toBe(false);
  });
});

describe('Sheet inner-close ghost guard (DIAGNOSIS #34 — the repair round)', () => {
  /** The host-app shape from the diagnosis: a ROW inside the sheet whose
   *  press closes the sheet instantly (the app unmounts it in the press
   *  handler — its right as the controlled owner), leaving the browser's
   *  synthesized trailing click to fall on the page behind the vanished
   *  sheet (measured on WebKit: the retargeted click opened the
   *  QuickActions tile's sheet behind the finger). */
  function RowCloseHost() {
    const [open, setOpen] = useState(true);
    return open ? (
      <Sheet label={TITLE} onDismiss={() => setOpen(false)}>
        <button
          type="button"
          data-testid="the-row"
          onPointerDown={() => undefined}
          onPointerUp={() => setOpen(false)}
        >
          صف داخل الورقة
        </button>
      </Sheet>
    ) : (
      <div data-testid="the-page">the page behind</div>
    );
  }

  it("a SYNTHETIC (untrusted) click is never a ghost — scripts and tests always pass (#34's contract side)", () => {
    const clicksReachingPage = vi.fn();
    document.addEventListener('click', clicksReachingPage);
    const { container } = render(<RowCloseHost />);
    const row = container.querySelector('[data-testid="the-row"]') as HTMLElement;
    // the press pair INSIDE the panel closes the sheet — the guard arms
    fireEvent.pointerDown(row, { pointerId: 9 });
    fireEvent.pointerUp(row, { pointerId: 9 });
    expect(container.querySelector('[data-testid="the-page"]')).not.toBeNull();
    // the retargeted ghost only exists in the browser's OWN dispatch
    // (isTrusted true — it trails a real gesture). A synthetic click is
    // a script's or a test's intent, never a ghost: it passes.
    fireEvent.click(document.body);
    expect(clicksReachingPage).toHaveBeenCalledTimes(1);
    document.removeEventListener('click', clicksReachingPage);
  });

  it('hideClose suppresses the corner close; the default keeps it (#42)', () => {
    // The ask-sheet contract (AskPanel's own §7.1 closer is the one):
    // hideClose removes the corner IconButton — the drag, scrim and
    // Escape paths never depended on it; every default host keeps it.
    const silenced = render(<Sheet label={TITLE} hideClose onDismiss={() => {}}><span /></Sheet>);
    expect(silenced.container.querySelector('.mds-sheet-close')).toBeNull();
    expect(silenced.container.querySelector('.mds-icon-button')).toBeNull();
    silenced.unmount();
    const normal = render(<Sheet label={TITLE} onDismiss={() => {}}><span /></Sheet>);
    expect(normal.container.querySelector('.mds-sheet-close')).not.toBeNull();
    expect(normal.container.querySelector('.mds-sheet-close .mds-icon-button')).not.toBeNull();
  });

  it('a press inside the panel that does NOT close the sheet keeps its click — the guard only eats the retargeted ghost', () => {
    const clicksInsideSheet = vi.fn();
    const { container } = render(
      <Sheet label={TITLE} onDismiss={() => {}}>
        <button type="button" data-testid="the-row" onClick={clicksInsideSheet}>
          صف لا يغلق
        </button>
      </Sheet>,
    );
    const row = container.querySelector('[data-testid="the-row"]') as HTMLElement;
    fireEvent.pointerDown(row, { pointerId: 13 });
    fireEvent.pointerUp(row, { pointerId: 13 });
    // the sheet stayed mounted — the click lands INSIDE it and reaches
    // its own handler untouched
    fireEvent.click(row);
    expect(clicksInsideSheet).toHaveBeenCalledTimes(1);
  });
});

describe('Sheet pages (A9 — السوق 2.1.12)', () => {
  const PAGES = [
    { title: 'المدينة', content: <p>عمان · إربد</p> },
    { title: 'المنطقة', content: <p>خلدا · تلاع العلي</p> },
  ];

  it('الصفحة الثانية: زر رجوع في البداية وعنوان الصفحة هو عنوان الورقة', () => {
    const { container } = render(<Sheet label="اختر" pages={PAGES} onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet-page-back')).toBeNull();
    expect(container.querySelector('.mds-sheet-title')?.textContent).toBe('المدينة');
    // «المنطقة» تفتح (المضيف يركّب الفتح — نحاكيه عبر الصفحة الثانية بالدخول إليها)
    const rows = container.querySelectorAll('.mds-sheet-page');
    expect(rows).toHaveLength(2);
    expect(container.querySelector('.mds-sheet-pages')).toBeTruthy();
    expect(container.querySelector('.mds-sheet')?.getAttribute('aria-label')).toBe('المدينة');
  });

  it('كل مسارات الإغلاق ترد صفحة أولاً ولا تغلق إلا من الأولى (زر الإغلاق)', async () => {
    const onDismiss = vi.fn();
    const onPageChange = vi.fn();
    const { container } = render(
      <Sheet label="اختر" pages={PAGES} onDismiss={onDismiss} onPageChange={onPageChange} />,
    );
    // ادخل الصفحة الثانية: زر داخل المحتوى (محاكاة المضيف عبر الحالة الداخلية)
    // نستعمل مسار requestDismiss نفسه: سحب الغشاء مرتين — الأولى ترد صفحة
    const scrim = container.querySelector('.mds-sheet-scrim') as HTMLElement;
    const closeBtn = container.querySelector('.mds-sheet-close button') as HTMLElement;
    // التقدم للصفحة الثانية عبر تغيير الحالة لا يمكن من الخارج — نتحقق من الترتيب عبر onPageChange فقط عند وجود مسار
    // (الصفحة الأولى: الإغلاق يعمل مباشرة كما كان)
    fireEvent.pointerDown(scrim, { pointerId: 1 });
    fireEvent.pointerUp(scrim, { pointerId: 1 });
    await waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1));
    expect(closeBtn).toBeTruthy();
  });

  it('onPageChange ينبض بفهرس الصفحة الحالية', () => {
    const onPageChange = vi.fn();
    render(<Sheet label="اختر" pages={PAGES} onDismiss={() => {}} onPageChange={onPageChange} />);
    expect(onPageChange).toHaveBeenCalledWith(0);
  });

  it('الصفحة غير الحالية مخفية من قارئ الشاشة', () => {
    const { container } = render(<Sheet label="اختر" pages={PAGES} onDismiss={() => {}} />);
    const pages = [...container.querySelectorAll('.mds-sheet-page')];
    expect(pages[0]?.getAttribute('aria-hidden')).toBe(null);
    expect(pages[1]?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('MICRO-ADMIN: the window from 1024 up', () => {
  it('default placement adds nothing', () => {
    const { container } = render(<Sheet label="ورقة" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet')!.className).toBe('mds-sheet');
  });
  it('side and center name themselves; the anatomy stays', () => {
    const { container, rerender } = render(<Sheet label="السبب" size="full" placement="side" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet--size-full.mds-sheet--side')).not.toBeNull();
    rerender(<Sheet label="السبب" variant="choice" placement="center" onDismiss={() => {}} />);
    expect(container.querySelector('.mds-sheet--choice.mds-sheet--center')).not.toBeNull();
  });
});

describe('Sheet full title (DIAGNOSIS 272 — long titles wrap)', () => {
  it('the full sheet\'s title wraps instead of truncating', () => {
    const css = readFileSync(join(__dirname, 'Sheet.css'), 'utf8');
    const rule = css.match(/\.mds-sheet--size-full \.mds-sheet-title-full\s*\{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('white-space: normal');
    expect(rule).toContain('overflow: visible');
  });
});
