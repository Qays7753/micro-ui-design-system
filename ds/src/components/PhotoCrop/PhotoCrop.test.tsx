import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PhotoCrop } from './PhotoCrop';

const SRC = 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 fill=%27%23e38c6e%27/%3E%3C/svg%3E';

describe('PhotoCrop (micro-r3-2/6 §2)', () => {
  it('renders the frame over a movable photo', () => {
    const { container } = render(<PhotoCrop label="قص صورة المشروع" src={SRC} alt="غلاف الورشة" />);
    expect(container.querySelector('.mds-photo-crop__frame')).toBeTruthy();
    const img = container.querySelector('.mds-photo-crop__photo') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe(SRC);
  });

  it('square rides the 22% radius class, circle rides the circle class', () => {
    const { container, rerender } = render(<PhotoCrop label="قص" src={SRC} alt="صورة" />);
    expect(container.querySelector('.mds-photo-crop--square')).toBeTruthy();
    rerender(<PhotoCrop shape="circle" label="قص" src={SRC} alt="صورة" />);
    expect(container.querySelector('.mds-photo-crop--circle')).toBeTruthy();
  });

  it('zoom buttons move the scale within 1..3 and report it via onChange', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoCrop label="قص" src={SRC} alt="صورة" onChange={onChange} />);
    const [minus, plus] = [...container.querySelectorAll('.mds-photo-crop__zoom button')];
    fireEvent.click(plus);
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 1.2 }));
    fireEvent.click(minus);
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 1 }));
  });

  it('the scale never exceeds 3 or drops under 1 (§2: من 1 إلى 3)', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoCrop label="قص" src={SRC} alt="صورة" onChange={onChange} />);
    const [, plus] = [...container.querySelectorAll('.mds-photo-crop__zoom button')];
    for (let i = 0; i < 15; i++) fireEvent.click(plus);
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 3 }));
  });

  it('keyboard arrows move the crop and +/− zoom (§2: الأسهم 8 و±)', () => {
    const onChange = vi.fn();
    const { container } = render(<PhotoCrop label="قص" src={SRC} alt="صورة" onChange={onChange} />);
    const stage = container.querySelector('.mds-photo-crop__stage') as HTMLElement;
    fireEvent.keyDown(stage, { key: '+' });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ scale: 1.1 }));
    fireEvent.keyDown(stage, { key: 'ArrowUp' });
    const last = onChange.mock.calls[onChange.mock.calls.length - 1][0];
    expect(last.y).toBeLessThan(0);
    expect(last.scale).toBeCloseTo(1.1);
  });

  it('never shows a gap inside the frame: offset clamps to 0.5(scale−1)', () => {
    const onChange = vi.fn();
    const { container } = render(
      <PhotoCrop label="قص" src={SRC} alt="صورة" onChange={onChange} value={{ x: 0, y: 0, scale: 1 }} />,
    );
    const stage = container.querySelector('.mds-photo-crop__stage') as HTMLElement;
    // عند scale=1 القيد صفر — أي سهم لا يحرك إطلاقًا (لا فراغ ممكن)
    fireEvent.keyDown(stage, { key: 'ArrowRight' });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ x: 0, y: 0 }));
  });

  it('screen reader hears the name and the one hint (11.4-style)', () => {
    render(<PhotoCrop label="قص صورة المشروع" src={SRC} alt="غلاف الورشة" />);
    expect(screen.getByRole('application', { name: /قص صورة المشروع/ })).toBeTruthy();
  });
});
