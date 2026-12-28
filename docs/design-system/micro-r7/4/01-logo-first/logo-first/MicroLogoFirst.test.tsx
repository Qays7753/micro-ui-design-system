import { act, fireEvent, render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { MicroLogoFirst } from './index';

function setup(props: Partial<React.ComponentProps<typeof MicroLogoFirst>> = {}) {
  const to = createRef<HTMLDivElement>();
  const onEnd = vi.fn();
  const view = render(<><div ref={to} data-testid="logo" /><MicroLogoFirst to={to} onEnd={onEnd} {...props} /></>);
  return { onEnd, view, logo: view.getByTestId('logo'), layer: view.container.querySelector('.mds-logo-first') as HTMLElement };
}

describe('MicroLogoFirst (MICRO-R7)', () => {
  it('الشعار الثابت مخفي ما دامت الحركة تعمل، والطبقة زينة لقارئ الشاشة', () => {
    const { logo, layer } = setup({ at: 1000 });
    expect(logo.getAttribute('data-logo-first')).toBe('wait');
    expect(layer.getAttribute('aria-hidden')).toBe('true');
  });

  it('أي لمسة تتخطى الحركة مرة واحدة', () => {
    const { logo, layer, onEnd } = setup();
    fireEvent.pointerDown(layer);
    fireEvent.pointerDown(layer);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(logo.getAttribute('data-logo-first')).toBe('in');
  });

  it('أي مفتاح يتخطاها أيضاً', () => {
    const { onEnd } = setup();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('لا يظهر الاسمان معاً، ولا اسم أثناء التركيب', () => {
    const { layer, view } = setup({ at: 400 });
    const names = [...layer.querySelectorAll<HTMLElement>('.mds-logo-first-window')];
    expect(names.map((n) => n.style.visibility)).toEqual(['hidden', 'hidden']);
    view.unmount();
    const en = [...setup({ at: 1300 }).layer.querySelectorAll<HTMLElement>('.mds-logo-first-window')];
    expect(en.map((n) => n.style.visibility)).toEqual(['visible', 'hidden']);
  });

  it('تقليل الحركة: الشعار الثابت ظاهر من أول إطار', async () => {
    const { logo, onEnd } = setup({ reduced: true });
    expect(logo.getAttribute('data-logo-first')).toBe('still');
    await act(async () => { await new Promise((r) => setTimeout(r, 600)); });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
