import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getToken } from '../../tokens/tokens';
import { MODULE_PATH } from '../../lib/micro-logo';
import { MicroLogo, MicroLogoTip, MicroLogoWrite, type MicroLogoMotion } from './index';

let now = 0;
let frames: Map<number, FrameRequestCallback>;
let id = 0;

/** يقدّم الساعة إطاراً بعد إطار (16 لكل إطار). */
function run(ms: number): void {
  const end = now + ms;
  while (now < end) {
    now += 16;
    const due = [...frames.values()];
    frames.clear();
    act(() => due.forEach((f) => f(now)));
  }
}
const shape = (el: Element): string[] => [...el.querySelectorAll('[data-piece]')].map((p) => p.getAttribute('d') ?? '');
const still = (el: Element): boolean => shape(el).every((d) => d === MODULE_PATH);
/** أكبر رقم تغيّر بين شكلين: قفزة إن كان كبيراً. */
function jump(a: string[], b: string[]): number {
  const nums = (d: string): number[] => (d === MODULE_PATH ? REST : d).match(/-?\d+(\.\d+)?/g)!.map(Number);
  return Math.max(...a.map((d, i) => Math.max(...nums(d).map((n, k) => Math.abs(n - (nums(b[i]!)[k] ?? n))))));
}
const REST =
  'M36 0H108Q116 0 116 8V56Q116 64 108 64H12Q0 64 0 52V36C0 16.09 16.09 0 36 0Z';

beforeEach(() => {
  frames = new Map();
  now = 0;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => {
    frames.set(++id, f);
    return id;
  });
  vi.stubGlobal('cancelAnimationFrame', (n: number) => frames.delete(n));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

const LOOPS: MicroLogoMotion[] = ['press', 'arm', 'listen', 'think', 'wait'];
const ONCE: MicroLogoMotion[] = ['invite', 'start', 'answer', 'saved'];

describe('MicroLogo', () => {
  it('rests as the file, with no ids and no frames', () => {
    const { container } = render(<MicroLogo shape="lockup" label="مايكرو" />);
    expect(still(container)).toBe(true);
    expect(container.querySelectorAll('[id]')).toHaveLength(0);
    expect(container.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe('مايكرو');
    expect(frames.size).toBe(0);
  });

  it.each(ONCE)('%s ends by itself, exactly as the file, once', (motion) => {
    const onEnd = vi.fn();
    const { container } = render(<MicroLogo motion={motion} onEnd={onEnd} />);
    run(motion === 'start' ? 640 : 200);
    expect(still(container)).toBe(false);
    run(2000);
    expect(still(container)).toBe(true);
    expect(onEnd.mock.calls).toEqual([[motion]]);
    expect(frames.size).toBe(0);
  });

  it.each([...LOOPS, ...ONCE])('%s stops smoothly from any moment', (motion) => {
    for (const at of [48, 160, 320, 640, 960]) {
      const onEnd = vi.fn();
      const ui = (m: MicroLogoMotion) => <MicroLogo motion={m} level={1} onEnd={onEnd} />;
      const { container, rerender, unmount } = render(ui(motion));
      run(at);
      let last = shape(container);
      rerender(ui('none'));
      expect(jump(last, shape(container))).toBeLessThan(0.02);
      for (let i = 0; i < 24; i++) {
        run(16);
        const next = shape(container);
        expect(jump(last, next)).toBeLessThan(8);
        last = next;
      }
      expect(still(container)).toBe(true);
      expect(onEnd).toHaveBeenLastCalledWith('none');
      expect(frames.size).toBe(0);
      unmount();
    }
  });

  it('any motion continues from the current shape of the one before', () => {
    const all = [...LOOPS, ...ONCE];
    for (const a of all) {
      for (const b of all) {
        if (a === b) continue;
        const { container, rerender, unmount } = render(<MicroLogo motion={a} level={1} />);
        run(208);
        const last = shape(container);
        rerender(<MicroLogo motion={b} level={1} />);
        expect(jump(last, shape(container)), `${a} → ${b}`).toBeLessThan(0.02);
        unmount();
      }
    }
  });

  it('pauses in place and continues from it', () => {
    const { container, rerender } = render(<MicroLogo motion="think" />);
    run(400);
    rerender(<MicroLogo motion="think" paused />);
    const held = shape(container);
    run(800);
    expect(shape(container)).toEqual(held);
    rerender(<MicroLogo motion="think" />);
    run(64);
    expect(shape(container)).not.toEqual(held);
    expect(jump(held, shape(container))).toBeLessThan(12);
  });

  it('thinks as long as it is asked to', () => {
    const { container } = render(<MicroLogo motion="think" />);
    run(20000);
    expect(still(container)).toBe(false);
    expect(frames.size).toBe(1);
  });

  it('listens to the level: louder opens more, silence waits open with a still ring', () => {
    let level = 0;
    const read = () => level;
    const { container } = render(<MicroLogo motion="listen" level={read} />);
    const ring = () => Number((container.querySelector('.mds-micro-logo-ring') as SVGElement).style.opacity);
    run(1200);
    const quiet = shape(container);
    run(640);
    expect(shape(container)).toEqual(quiet);
    expect(ring()).toBeCloseTo(getToken('motion.brand.logo.listen.ring-rest-opacity'));
    const reach = (v: number): number => {
      level = v;
      let most = 0;
      for (let i = 0; i < 80; i++) {
        run(16);
        most = Math.max(most, jump([MODULE_PATH], [shape(container)[0]!]));
      }
      return most;
    };
    const low = reach(0.3);
    expect(reach(1)).toBeGreaterThan(low);
    level = 0;
    run(2000);
    expect(shape(container)).toEqual(quiet);
  });

  it('pins the same picture at the same moment', () => {
    const at = (ms: number) => {
      const { container, unmount } = render(<MicroLogo motion="listen" level={(t) => (t < 900 ? 0.8 : 0)} at={ms} />);
      const s = shape(container);
      unmount();
      return s;
    };
    expect(at(730)).toEqual(at(730));
    expect(at(730)).not.toEqual(at(400));
    expect(frames.size).toBe(0);
  });

  it('reduced motion: no piece moves, and the end still arrives', () => {
    const onEnd = vi.fn();
    const { container, rerender } = render(<MicroLogo motion="invite" reduced onEnd={onEnd} />);
    run(64);
    expect(still(container)).toBe(true);
    run(200);
    expect(onEnd).toHaveBeenCalledWith('invite');
    rerender(<MicroLogo motion="think" reduced />);
    run(400);
    expect(still(container)).toBe(true);
    expect([...container.querySelectorAll<SVGElement>('[data-piece]')].some((p) => p.style.fill !== '')).toBe(true);
    rerender(<MicroLogo motion="none" reduced />);
    run(64);
    expect([...container.querySelectorAll<SVGElement>('[data-piece]')].every((p) => p.style.fill === '')).toBe(true);
  });

  it('the unread dot shows only at rest and with the invite', () => {
    const { container, rerender } = render(<MicroLogo unread />);
    const dot = container.querySelector('.mds-micro-logo-unread')!;
    expect(Number(dot.getAttribute('cx'))).toBe(96);
    rerender(<MicroLogo unread motion="invite" />);
    run(740);
    expect(Number(dot.getAttribute('cx'))).toBeGreaterThan(100);
    run(1000);
    expect(Number(dot.getAttribute('cx'))).toBe(96);
  });

  it('ten together do not touch each other', () => {
    const motions: MicroLogoMotion[] = [...LOOPS, ...ONCE, 'none'];
    const { container } = render(
      <>
        {motions.map((m) => (
          <MicroLogo key={m} motion={m} level={1} />
        ))}
      </>,
    );
    run(2400);
    const [press, , , , , invite, , , , none] = [...container.querySelectorAll('.mds-micro-logo')];
    expect(still(press!)).toBe(false);
    expect(still(invite!)).toBe(true);
    expect(still(none!)).toBe(true);
    expect(container.querySelectorAll('[id]')).toHaveLength(0);
  });
});

describe('MicroLogo opening', () => {
  const Page = ({ motion, onEnd }: { motion: MicroLogoMotion; onEnd?: () => void }) => (
    <>
      <button type="button" onClick={press}>
        <MicroLogo ref={target} />
      </button>
      <MicroLogo shape="lockup" motion={motion} to={target} onEnd={onEnd} />
    </>
  );
  const press = vi.fn();
  const target = createRef<HTMLSpanElement>();

  it.each(['open-first', 'open-daily', 'open-return'] as const)('%s leaves nothing behind, and never blocks the press', (motion) => {
    const onEnd = vi.fn();
    const { container } = render(<Page motion={motion} onEnd={onEnd} />);
    run(48);
    expect(target.current!.classList.contains('mds-micro-logo--away')).toBe(true);
    fireEvent.click(container.querySelector('button')!);
    expect(press).toHaveBeenCalled();
    run(3000);
    expect(onEnd.mock.calls).toEqual([[motion]]);
    expect(container.querySelector('.mds-micro-logo-opening')).toBeNull();
    expect(target.current!.classList.contains('mds-micro-logo--away')).toBe(false);
  });

  it('none finishes it early', () => {
    const onEnd = vi.fn();
    const { container, rerender } = render(<Page motion="open-first" onEnd={onEnd} />);
    run(600);
    rerender(<Page motion="none" onEnd={onEnd} />);
    expect(container.querySelector('.mds-micro-logo-opening')).not.toBeNull();
    run(320);
    expect(container.querySelector('.mds-micro-logo-opening')).toBeNull();
    expect(onEnd.mock.calls).toEqual([['none']]);
  });
});

describe('MicroLogoTip', () => {
  it('any press closes it, and the press still reaches its target', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const anchor = createRef<HTMLSpanElement>();
    const onDismiss = vi.fn();
    const hit = vi.fn();
    const { getByText } = render(
      <>
        <span ref={anchor} />
        <button type="button" onPointerDown={hit}>
          بيع
        </button>
        <MicroLogoTip open anchor={anchor} title="عنوان" onDismiss={onDismiss}>
          نص
        </MicroLogoTip>
      </>,
    );
    fireEvent.pointerDown(getByText('بيع'));
    expect(onDismiss).not.toHaveBeenCalled();
    act(() => void vi.advanceTimersByTime(getToken('motion.brand.logo.tip.appear-at-ms')));
    fireEvent.pointerDown(getByText('بيع'));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(hit).toHaveBeenCalledTimes(2);
  });
});

describe('MicroLogoWrite', () => {
  it('keeps the whole text in the page from the start', () => {
    const { container, rerender } = render(<MicroLogoWrite play={false}>بعت 12 د.</MicroLogoWrite>);
    expect(container.textContent).toBe('بعت 12 د.');
    const onEnd = vi.fn();
    rerender(
      <MicroLogoWrite play reduced onEnd={onEnd}>
        بعت 12 د.
      </MicroLogoWrite>,
    );
    expect(onEnd).toHaveBeenCalled();
  });
});
