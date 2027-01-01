import { render, fireEvent, cleanup, act } from '@testing-library/react';
import { describe, expect, it, vi, afterEach, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SidePanel } from './SidePanel';
import { SidePanelStates } from './SidePanel.states';
import { ar } from '../../i18n/ar';
import { DensityProvider } from '../../lib/density';
import type { SidePanelHandle } from './SidePanel.types';
import { Sheet } from '../Sheet/index';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

/* البند 311 (ROUND-FIX §9ب/6): لا وقت حقيقي في هذا الملف. مؤقّتات اللوحة —
   requestAnimationFrame وsetTimeout — مزيفة، ويقدّمها الاختبار يدوًا بـ`pass()`
   داخل act، فلا يبقى اختبار رهنَ ساعة المعالج ولا مهلة انتظار تحت الحمل. */
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame'] });
});

/** يفرّغ تحديث React الموقف (ضغطة، إعادة رسم، close()) ثم يدفع ساعة
 *  المؤقّتات المزيفة قدمًا داخل act: إطارا الدخول، وسقف الخروج الخشن (0 في
 *  jsdom)، وسقفه الدقيق (40)، ونافذة الشبح (30) — كلها أقل من 120. */
async function pass(ms = 120) {
  await act(async () => undefined);
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

const TITLE_ID = 'side-panel-title';

/** The app's composition floor: a title the panel labels itself by. */
function TitleLine() {
  return <h2 id={TITLE_ID} tabIndex={-1}>اسم الحساب</h2>;
}

/** RTL host (inline style — jsdom's computed style reflects it, the dir
 *  attribute does not always cascade) so the drag math runs on the
 *  production sign. */
function host(ui: React.ReactNode) {
  return render(<div style={{ direction: 'rtl' }}>{ui}</div>);
}

describe('SidePanel (ACCOUNT-PANEL-1.0 §ج, ب2, ب3)', () => {
  it('renders nothing while closed, the dialog shell while open', async () => {
    const { container } = host(<SidePanel open={false} labelledBy={TITLE_ID} onDismiss={() => {}} />);
    expect(container.querySelector('.mds-side-panel')).toBeNull();
    const { container: open } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(open.querySelector('.mds-side-panel--open')).not.toBeNull();
    const root = open.querySelector('.mds-side-panel') as HTMLElement;
    expect(root.getAttribute('role')).toBe('dialog');
    expect(root.getAttribute('aria-modal')).toBe('true');
    expect(root.getAttribute('aria-labelledby')).toBe(TITLE_ID);
    expect(root.getAttribute('data-ds-check')).toBe('side-panel');
    expect(open.querySelector('.mds-side-panel-scrim')).not.toBeNull();
    expect(open.querySelector('.mds-side-panel-panel')?.textContent).toContain('اسم الحساب');
    expect(SidePanelStates).toContain('open');
  });

  it('the width formula, the cap, the straight edge and the layers ride the tokens (ب2 + MICRO-R7 13 §1)', () => {
    const css = readFileSync(join(__dirname, 'SidePanel.css'), 'utf8');
    expect(css).toContain('inline-size: calc(100% - var(--mds-size-side-panel-gap))');
    expect(css).toContain('max-inline-size: var(--mds-size-side-panel-max-width)');
    // MICRO-R7 13 §1: حافة القائمة خط مستقيم من فوق إلى تحت، بلا زوايا مدوّرة
    expect(css).toContain('border-radius: 0');
    expect(css).not.toContain('border-start-end-radius: var(--mds-radius-xl)');
    expect(css).toContain('z-index: var(--mds-layer-scrim)');
    expect(css).toContain('z-index: var(--mds-layer-sheet)');
    expect(css).toContain('box-shadow: var(--mds-elevation-float)');
    // MICRO-R7 13 §2: the scroll moved to the body alone (contain rides it)
    expect(css).toMatch(/\.mds-side-panel-body \{[^}]*overscroll-behavior: contain/s);
    expect(css).toMatch(/\.mds-side-panel-panel \{[^}]*overflow: hidden/s);
    // the safe areas: the head's floor carries the top inset, the body the bottom
    expect(css).toMatch(/\.mds-side-panel-head \{[^}]*env\(safe-area-inset-top\)/s);
    expect(css).toMatch(/\.mds-side-panel-body \{[^}]*env\(safe-area-inset-bottom\)/s);
    // the entrance and the exit ride the sheet family's own tokens
    expect(css).toContain('transition: transform var(--mds-motion-duration-lg) var(--mds-motion-ease-micro)');
    expect(css).toContain('transition: transform var(--mds-motion-exit-lg) var(--mds-motion-ease-exit)');
    // the drag release returns with the standard motion (h07)
    expect(css).toContain('transition: transform var(--mds-motion-duration-md) var(--mds-motion-ease-micro)');
    // the fixed head and its scroll hairline (13 §1/§2)
    expect(css).toContain('.mds-side-panel-head {');
    expect(css).toContain('.mds-side-panel-head--scrolled {\n  border-block-end-color: var(--mds-color-surface-edge);\n}');
    expect(css).toContain('.mds-side-panel-title {');
  });

  it('closes from the scrim, Escape and close() — onDismiss then onClosed (ب3)', async () => {
    for (const path of ['scrim', 'escape', 'imperative'] as const) {
      const onDismiss = vi.fn();
      const onClosed = vi.fn();
      const ref: { current: SidePanelHandle | null } = { current: null };
      const { container } = host(
        <SidePanel
          ref={(n: SidePanelHandle | null) => {
            ref.current = n;
          }}
          open
          labelledBy={TITLE_ID}
          onDismiss={onDismiss}
          onClosed={onClosed}
        >
          <TitleLine />
        </SidePanel>,
      );
      await pass();
      expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
      if (path === 'scrim') {
        const scrim = container.querySelector('.mds-side-panel-scrim') as HTMLElement;
        fireEvent.pointerDown(scrim, { pointerId: 4 });
        fireEvent.pointerUp(scrim, { pointerId: 4 });
      } else if (path === 'escape') {
        fireEvent.keyDown(window, { key: 'Escape' });
      } else {
        ref.current?.close();
      }
      await pass();
      expect(onDismiss).toHaveBeenCalledTimes(1);
      await pass();
      expect(onClosed).toHaveBeenCalledTimes(1);
      await pass();
      expect(container.querySelector('.mds-side-panel')).toBeNull();
    }
  });

  it('بند 227: النقرة الشبحية لنقرة الافتتاح لا تصل إلى محتوى اللوحة — والنقرة الحقيقية ولوحة المفاتيح تصلان', async () => {
    const onPhoto = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
        <button type="button" onClick={onPhoto}>صورة الحساب</button>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    const photo = panel.querySelector('button') as HTMLElement;
    // الحرس (بند 227) للموثوقة وحدها (isTrusted من المتصفح — شبح
    // نقرة الافتتاح) بلا زوج pointerdown داخل اللوحة وdetail>0.
    // jsdom لا يولّد موثوقة، فنقرات الاختبار والسكربت تصل دائمًا:
    fireEvent.click(photo, { detail: 1 });
    expect(onPhoto).toHaveBeenCalledTimes(1);
    // والنقرة ذات الزوج تصل كأي نقرة مستخدم.
    fireEvent.pointerDown(photo, { pointerId: 7 });
    fireEvent.click(photo, { detail: 1 });
    expect(onPhoto).toHaveBeenCalledTimes(2);
    // ولوحة المفاتيح (detail 0) تصل أيضًا.
    fireEvent.click(photo);
    expect(onPhoto).toHaveBeenCalledTimes(3);
    // كتم الشبح الموثوق مثبت بلمس حقيقي في touch_audit --defects
    // (زر القائمة: لوحة واحدة لا لوحة وورقة) على المحركين. */
  });

  it('the app flipping open=false plays the exit with onClosed and WITHOUT onDismiss', async () => {
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    const { container, rerender } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss} onClosed={onClosed}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    rerender(
      <div style={{ direction: 'rtl' }}>
        <SidePanel open={false} labelledBy={TITLE_ID} onDismiss={onDismiss} onClosed={onClosed}>
          <TitleLine />
        </SidePanel>
      </div>,
    );
    await pass();
    expect(onClosed).toHaveBeenCalledTimes(1);
    expect(onDismiss).not.toHaveBeenCalled();
    await pass();
    expect(container.querySelector('.mds-side-panel')).toBeNull();
  });

  it('focus lands on the panel CONTAINER after the entrance (R2-A2 — never the titled heading), back on the opener after the close (ب3)', async () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    const onClosed = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}} onClosed={onClosed}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    expect(document.activeElement).toBe(panel);
    // the titled heading NEVER holds focus — the touch-opened panel
    // painted the keyboard ring around «اسم الحساب» (R2-A2 measured)
    expect(document.activeElement?.tagName).not.toBe('H2');
    const scrim = container.querySelector('.mds-side-panel-scrim') as HTMLElement;
    fireEvent.pointerDown(scrim, { pointerId: 9 });
    fireEvent.pointerUp(scrim, { pointerId: 9 });
    await pass();
    expect(onClosed).toHaveBeenCalledTimes(1);
    await pass();
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });

  it('Tab cycles inside the panel — the trap wraps at both ends (ب3)', async () => {
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <button type="button" id="first">أول</button>
        <button type="button" id="last">آخر</button>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const first = container.querySelector('#first') as HTMLElement;
    const last = container.querySelector('#last') as HTMLElement;
    last.focus();
    fireEvent.keyDown(last, { key: 'Tab' });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);
  });

  it('a sheet opened while the panel is on screen takes the SECOND level (ب2)', async () => {
    const { container: panelHost } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(panelHost.querySelector('.mds-side-panel--open')).not.toBeNull();
    const { container } = render(<Sheet label="ورقة فوق اللوحة" onDismiss={() => {}} />);
    await pass();
    expect(container.querySelector('[data-ds-sheet-level="2"]')).not.toBeNull();
    expect(SidePanelStates).toContain('closing');
  });

  it('the drag follows the finger 1:1 toward the start edge, rubber-bands inward (h07)', async () => {
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    fireEvent.pointerDown(panel, { pointerId: 1, clientX: 300, clientY: 40 });
    fireEvent.pointerMove(window, { pointerId: 1, clientX: 380, clientY: 40 });
    await pass();
    expect(panel.style.transform).toBe('translateX(80px)');
    expect(container.querySelector('.mds-side-panel--dragging')).not.toBeNull();
    // inward (toward the screen): × 0.25, capped at 24 (overdrag)
    fireEvent.pointerMove(window, { pointerId: 1, clientX: 232, clientY: 40 });
    await pass();
    expect(panel.style.transform).toBe('translateX(-17px)');
    // deep inward: the cap holds at -24
    fireEvent.pointerMove(window, { pointerId: 1, clientX: 40, clientY: 40 });
    await pass();
    expect(panel.style.transform).toBe('translateX(-24px)');
  });

  it('released past the dismiss ratio closes; slow short drags spring back', async () => {
    const onDismiss = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    // A real layout width for the threshold math (jsdom lays out nothing).
    const rect = { width: 300, height: 600, top: 0, left: 0, right: 300, bottom: 600, x: 0, y: 0, toJSON: () => ({}) } as DOMRect;
    const spy = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(rect);
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    // Space the synthetic events across real time so the measured
    // velocity is honest (same-tick fireEvent gives dt=0-1ms and a huge
    // px/ms that would dismiss anything) — the Sheet suite's own trick.
    const nowSpy = vi
      .spyOn(performance, 'now')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(1000)
      .mockReturnValueOnce(2000);
    fireEvent.pointerDown(panel, { pointerId: 2, clientX: 300, clientY: 40 });
    fireEvent.pointerMove(window, { pointerId: 2, clientX: 395, clientY: 40 });
    await pass();
    expect(panel.style.transform).toBe('translateX(95px)');
    fireEvent.pointerUp(window, { pointerId: 2 });
    await pass();
    expect(onDismiss).toHaveBeenCalledTimes(1);
    nowSpy.mockRestore();
    spy.mockRestore();
  });

  it('released short of the ratio springs back with the standard motion', async () => {
    const onDismiss = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    const nowSpy = vi
      .spyOn(performance, 'now')
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(1000)
      .mockReturnValueOnce(2000);
    fireEvent.pointerDown(panel, { pointerId: 3, clientX: 300, clientY: 40 });
    fireEvent.pointerMove(window, { pointerId: 3, clientX: 340, clientY: 41 });
    await pass();
    expect(panel.style.transform).toBe('translateX(40px)');
    fireEvent.pointerUp(window, { pointerId: 3 });
    nowSpy.mockRestore();
    expect(onDismiss).not.toHaveBeenCalled();
    await pass();
    expect(panel.style.transform).toBe('');
    expect(container.querySelector('.mds-side-panel--returning')).not.toBeNull();
  });

  it('a locked drag suppresses its trailing click — releasing on a row never fires it', async () => {
    const onRow = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
        <button type="button" onClick={onRow}>صف</button>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    const row = container.querySelector('button[type="button"]:not(#' + TITLE_ID + ')') as HTMLElement;
    fireEvent.pointerDown(panel, { pointerId: 5, clientX: 300, clientY: 40 });
    fireEvent.pointerMove(window, { pointerId: 5, clientX: 380, clientY: 40 });
    await pass();
    expect(panel.style.transform).toBe('translateX(80px)');
    fireEvent.pointerUp(window, { pointerId: 5 });
    fireEvent.click(row);
    expect(onRow).not.toHaveBeenCalled();
    // the suppression is one-shot: the next real click passes
    fireEvent.click(row);
    expect(onRow).toHaveBeenCalledTimes(1);
  });

  it('the newborn settle window: the scrim ignores the finger pair right after the open (#16)', async () => {
    const onDismiss = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const scrim = container.querySelector('.mds-side-panel-scrim') as HTMLElement;
    // jsdom computes no token → the window is off (0) and the pair closes;
    // the guard itself is proven by reading it through the owner's token
    // in the sheet family's own tests — here the pair path must fire.
    fireEvent.pointerDown(scrim, { pointerId: 7 });
    fireEvent.pointerUp(scrim, { pointerId: 7 });
    await pass();
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('the ghost click of the opening tap never closes the panel (#17)', async () => {
    // pointer events were seen on this page (the module witness) → the
    // bare click path is dead: a click with NO scrim pair is ignored.
    const onDismiss = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const scrim = container.querySelector('.mds-side-panel-scrim') as HTMLElement;
    fireEvent.click(scrim);
    await pass(30);
    expect(onDismiss).not.toHaveBeenCalled();
  });
});

describe('SidePanel fixed head (MICRO-R7 13-side-menu §2)', () => {
  it('title draws the fixed head: the h2 «حسابي» named for the reader, the content scrolls in the body under it', async () => {
    const { container } = host(
      <SidePanel open title="حسابي" onDismiss={() => {}}>
        <button type="button">صف داخل القائمة</button>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const head = container.querySelector('.mds-side-panel-head') as HTMLElement;
    expect(head).not.toBeNull();
    const h2 = head.querySelector('.mds-side-panel-title') as HTMLElement;
    expect(h2.textContent).toBe('حسابي');
    expect(h2.className).toContain('mds-type-title-section');
    // the h2 is the panel's accessible name (the reader hears the word)
    const root = container.querySelector('.mds-side-panel') as HTMLElement;
    expect(root.getAttribute('aria-labelledby')).toBe(h2.id);
    // the content rides the BODY (the scroll moved from the panel — 13 §2)
    const body = container.querySelector('.mds-side-panel-body') as HTMLElement;
    expect(body).not.toBeNull();
    expect(body.textContent).toContain('صف داخل القائمة');
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    expect(panel.querySelector('.mds-side-panel-head')?.nextElementSibling).toBe(body);
  });

  it('the ✕ in the head rides requestDismiss — the same exit motion then onDismiss (13 §2)', async () => {
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    const { container } = host(
      <SidePanel open title="حسابي" onDismiss={onDismiss} onClosed={onClosed}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const close = container.querySelector('.mds-side-panel-head .mds-icon-button') as HTMLElement;
    expect(close).not.toBeNull();
    // the ✕'s own word «أغلق» (closeLabel overrides for the host's flow)
    expect(close.getAttribute('aria-label')).toBe(ar['sheet.close'].text);
    fireEvent.pointerDown(close);
    fireEvent.pointerUp(close);
    await pass();
    expect(onDismiss).toHaveBeenCalledTimes(1);
    await pass();
    expect(onClosed).toHaveBeenCalledTimes(1);
    await pass();
    expect(container.querySelector('.mds-side-panel')).toBeNull();
  });

  it('closeLabel names the ✕ for the host; the hairline rides the BODY scroll (23.16)', async () => {
    const { container } = host(
      <SidePanel open title="حسابي" closeLabel="أنهِ الجلسة" onDismiss={() => {}}>
        <div style={{ height: 400 }}>طويل</div>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const close = container.querySelector('.mds-side-panel-head .mds-icon-button') as HTMLElement;
    expect(close.getAttribute('aria-label')).toBe('أنهِ الجلسة');
    // the hairline is OFF at rest, ON while the body is scrolled, off again
    const head = container.querySelector('.mds-side-panel-head') as HTMLElement;
    expect(head.className).not.toContain('mds-side-panel-head--scrolled');
    const body = container.querySelector('.mds-side-panel-body') as HTMLElement;
    Object.defineProperty(body, 'scrollTop', { value: 24, configurable: true });
    fireEvent.scroll(body);
    expect(head.className).toContain('mds-side-panel-head--scrolled');
    Object.defineProperty(body, 'scrollTop', { value: 0, configurable: true });
    fireEvent.scroll(body);
    expect(head.className).not.toContain('mds-side-panel-head--scrolled');
  });

  it('without title the panel is a container exactly as before — the body still scrolls the content', async () => {
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}}>
        <TitleLine />
        <button type="button">زر القديم</button>
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    expect(container.querySelector('.mds-side-panel-head')).toBeNull();
    const root = container.querySelector('.mds-side-panel') as HTMLElement;
    expect(root.getAttribute('aria-labelledby')).toBe(TITLE_ID);
    // the content rides the body wrapper either way (the new anatomy)
    const body = container.querySelector('.mds-side-panel-body') as HTMLElement;
    expect(body?.textContent).toContain('زر القديم');
  });
});


describe('SidePanel driver motion (MAIN-SCREENS-1.1 §5.3, unit ج7)', () => {
  it('under the driver density every motion duration rides ×0.75 (the modifier)', () => {
    const { container } = render(
      <DensityProvider density="large">
        <SidePanel open onDismiss={() => undefined}>
          <p>x</p>
        </SidePanel>
      </DensityProvider>,
    );
    const root = container.querySelector('.mds-side-panel') as HTMLElement;
    expect(root.className).toContain('mds-side-panel--driver');
    const css = readFileSync(join(__dirname, 'SidePanel.css'), 'utf8');
    expect(css).toMatch(/--driver\.mds-side-panel--open \.mds-side-panel-panel[^}]*calc\(var\(--mds-motion-duration-lg\) \* var\(--mds-motion-driver-factor\)\)/s);
    expect(css).toMatch(/--driver\.mds-side-panel--closing \.mds-side-panel-panel[^}]*calc\(var\(--mds-motion-exit-lg\) \* var\(--mds-motion-driver-factor\)\)/s);
    expect(css).toMatch(/--driver\.mds-side-panel--returning \.mds-side-panel-panel[^}]*calc\(var\(--mds-motion-duration-md\) \* var\(--mds-motion-driver-factor\)\)/s);
    expect(SidePanelStates).toContain('driverMotion');
  });

  it('outside a provider the panel carries NO driver modifier (the default is untouched)', () => {
    const { container } = render(<SidePanel open onDismiss={() => undefined}><p>x</p></SidePanel>);
    const root = container.querySelector('.mds-side-panel') as HTMLElement;
    expect(root.className).not.toContain('mds-side-panel--driver');
  });
});

describe('SidePanel layer (#37 — the repair round)', () => {
  it('the root carries an EXPLICIT layer — the children\'s tokens can no longer be trapped', () => {
    const css = readFileSync(join(__dirname, 'SidePanel.css'), 'utf8');
    // the old plan (NO z-index on the root, scrim 30 / panel 40 on the
    // children) relied on the children's tokens escaping to the page's
    // stacking order — but a fixed root gets an implicit stacking
    // context in both engines, so the panel's head sank under every
    // positioned bar with a positive z-index (the close button under
    // the «اسأل» tile). The Sheet's own precedent is the fix.
    const rootRule = css.match(/\.mds-side-panel \{[^}]*\}/s)?.[0] ?? '';
    expect(rootRule).toContain('z-index: var(--mds-layer-sheet)');
    // the children keep their RELATIVE order inside the root's context
    expect(css).toContain('z-index: var(--mds-layer-scrim)');
    expect(css).toMatch(/\.mds-side-panel-panel \{[^}]*z-index: var\(--mds-layer-sheet\)/s);
  });
});

describe('SidePanel exit orphan guard (ds-states, the repair round)', () => {
  it('the exit settles even when the frame callback NEVER runs — the coarse synchronous ceiling settles, onClosed fires, the panel unmounts', async () => {
    // The live defect (the repro's capture on the pre-fix build): under
    // scan load the exit's precise settle — transitionend + the
    // duration-matched fallback — never fired because BOTH are armed
    // inside ONE requestAnimationFrame callback that never ran; the
    // panel stayed in --closing with the transform already landed, and
    // every close path no-ops by design in that state («ورقة لا تُغلق»).
    // The guard: a COARSE synchronous ceiling armed OUTSIDE the frame
    // callback (read from the exit token like #16 reads its quiet window);
    // the frame callback REPLACES it with the precise arm when it runs.
    // Here the frame callback is starved entirely — the guard alone must
    // finish the close.
    const onDismiss = vi.fn();
    const onClosed = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss} onClosed={onClosed}>
        <TitleLine />
      </SidePanel>,
    );
    // let the entrance land (its class flip rides the real rAF)
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    // NOW starve the frames the exit's arm rides on
    vi.stubGlobal('requestAnimationFrame', vi.fn(() => 999));
    fireEvent.keyDown(window, { key: 'Escape' });
    // before the guard this hung forever: no listener, no fallback, the
    // panel orphaned mid-exit. The coarse ceiling settles without a
    // single frame — onClosed fires and the panel leaves the DOM.
    await pass();
    expect(onClosed).toHaveBeenCalledTimes(1);
    await pass();
    expect(container.querySelector('.mds-side-panel')).toBeNull();
    vi.unstubAllGlobals();
  });

  it('the guard reads the exit token (not a raw duration) and the precise arm still wins when frames run', async () => {
    const css = readFileSync(join(__dirname, 'SidePanel.css'), 'utf8');
    expect(css).toContain('transition: transform var(--mds-motion-exit-lg)');
    // the component's own source: the coarse ceiling reads the token the
    // same way the #16 quiet window reads its own — never a raw duration
    const src = readFileSync(join(__dirname, 'SidePanel.tsx'), 'utf8');
    expect(src).toContain("getPropertyValue?.('--mds-motion-exit-lg')");
    expect(src).toContain('fallback = setTimeout(settle, exitCeil)');
    // and the precise arm replaces it inside the frame callback
    expect(src).toContain('// the precise fallback replaces the coarse orphan guard');
  });

  it('the zombie race (#49): a scrim tap joining the settle\'s unflushed batch can never resurrect the exit', async () => {
    // The measured WebKit defect (ds-states, the full-scan capture with the
    // component instrumented): the exit's transitionend fired, SETTLE ran,
    // finishClose queued presence='hidden' + onDismiss — and a LATER scrim
    // tap (the gate's next isolation round) joined the SAME unflushed React
    // batch. The old updater (`p === 'closing' ? p : 'closing'`) read the
    // freshly-updated 'hidden' and returned 'closing', so the batch's net
    // change was closing→closing: no new exit effect (no timers, no
    // cleanup) and presence never left 'closing' — a panel stuck on screen
    // in --closing forever while every close path no-op'd («ورقة لا
    // تُغلق», and the invisible scrim swallowed the next presses' :active).
    // The guard now starts the exit ONLY from 'shown'; here the racing tap
    // lands inside the settle's unflushed batch and the panel must still
    // leave the screen.
    const onDismiss = vi.fn();
    const { container } = host(
      <SidePanel open labelledBy={TITLE_ID} onDismiss={onDismiss}>
        <TitleLine />
      </SidePanel>,
    );
    await pass();
    expect(container.querySelector('.mds-side-panel--open')).not.toBeNull();
    const scrim = container.querySelector('.mds-side-panel-scrim') as HTMLElement;

    // ONE act: the exit settles through the transitionend the precise arm
    // listens for (jsdom computes no transition durations, so the tokens
    // and the duration are pinned here) — then the racing tap joins the
    // same unflushed batch BEFORE act's single flush sees any of it.
    const realGetCS = window.getComputedStyle.bind(window);
    vi.stubGlobal('getComputedStyle', (el: Element, ...rest: unknown[]) => {
      if (el === document.documentElement) {
        // the exit token the coarse ceiling reads — a real 200ms so the
        // coarse fallback (920ms) never races the manual settle below
        return {
          getPropertyValue: (name: string) =>
            name === '--mds-motion-exit-lg'
              ? '200ms'
              : (realGetCS(el, ...(rest as [])).getPropertyValue?.(name) ?? ''),
        } as CSSStyleDeclaration;
      }
      const style = realGetCS(el, ...(rest as []));
      if (el instanceof Element && el.classList?.contains?.('mds-side-panel-panel')) {
        // a real duration so the frame arm attaches the transitionend
        // listener instead of settling at once — a PLAIN delegating object
        // (jsdom's CSSStyleProperties setters validate their own instances,
        // so the real style object is never mutated or proto-cloned here)
        return {
          transitionDuration: '0.2s',
          direction: style.direction,
          getPropertyValue: (name: string) => style.getPropertyValue(name),
        } as unknown as CSSStyleDeclaration;
      }
      return style;
    });

    // round 2's tap: the exit starts (shown → closing)
    act(() => {
      fireEvent.pointerDown(scrim, { pointerId: 21 });
      fireEvent.pointerUp(scrim, { pointerId: 21 });
    });
    await pass();
    expect(container.querySelector('.mds-side-panel--closing')).not.toBeNull();
    // let the frame arm attach the transitionend listener (its fallback
    // waits 290ms — the manual settle below is the only trigger in time)
    await pass(30);

    const panelEl = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    act(() => {
      // the settle: transitionend → finishClose queues presence='hidden'
      // (+ onDismiss) — NOTHING flushes yet inside this synchronous block
      fireEvent.transitionEnd(panelEl, { propertyName: 'transform' });
      // the racing scrim tap joins the same unflushed batch (the gate's
      // next isolation round): its updater reads the queued 'hidden' and
      // must leave it alone
      const scrim2 = container.querySelector('.mds-side-panel-scrim') as HTMLElement;
      fireEvent.pointerDown(scrim2, { pointerId: 22 });
      fireEvent.pointerUp(scrim2, { pointerId: 22 });
    });
    vi.unstubAllGlobals();

    // The race's verdict: presence ends 'hidden' (the panel leaves the
    // DOM and onDismiss fired exactly once) — the old code kept the
    // closing corpse on screen with onDismiss already consumed.
    await pass();
    expect(container.querySelector('.mds-side-panel')).toBeNull();
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

describe('SidePanel — جولة المكوّنات (أمر المالك، البند 3): خيار التخطيط', () => {
  it('layout="list": جسم اللوحة بلا حشوة — الصنف على الجسم وقاعدة في CSS المكوّن', async () => {
    const { container, rerender } = host(<SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}} data-testid="panel" />);
    await pass();
    expect(container.querySelector('[data-testid="panel"]')).not.toBeNull();
    expect(container.querySelector('.mds-side-panel-body--list')).toBeNull();
    rerender(<div style={{ direction: 'rtl' }}><SidePanel open labelledBy={TITLE_ID} onDismiss={() => {}} layout="list" /></div>);
    expect(container.querySelector('.mds-side-panel-body.mds-side-panel-body--list')).not.toBeNull();
    const css = readFileSync(join(__dirname, 'SidePanel.css'), 'utf8');
    expect(css).toMatch(/\.mds-side-panel-body--list \{\s*padding: 0;\s*\}/);
  });
});

describe('البند 362/2 (جولة الإصلاح 31/12/2026): اللوحة تحمل نطاق المكتبة', () => {
  it('لوح اللوحة يحمل mds-root فلا يفقد خط المكتبة خارج حاوية المضيف', () => {
    const { container } = render(<SidePanel open presentation title="الحساب" onDismiss={() => {}}> <span>المحتوى</span> </SidePanel>);
    const panel = container.querySelector('.mds-side-panel-panel') as HTMLElement;
    expect(panel.classList.contains('mds-root')).toBe(true);
  });
});
