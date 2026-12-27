/**
 * opening.ts — فتح التطبيق: من الشعار في وسط الشاشة إلى الرمز في الشريط.
 */
import {
  GRID,
  blendState,
  clamp,
  departAt,
  easeBoth,
  flight,
  flightEnd,
  mix,
  openTravelMs,
  openingFrame,
  restState,
  seg,
  type LogoState,
  type OpeningFrame,
  type Point,
} from './engine';
import { symbolInLockup } from './art';
import { LOCKUP } from './paths';
import { boxOf, captureMicroLogo, createClock, createPainter, elementOf, register, setAway } from './player';
import type { MicroLogoMotion, MicroLogoOpeningMotion, MicroLogoPlace } from './types';
import { V } from './values';

export interface OpeningInput {
  motion: MicroLogoOpeningMotion | 'none';
  size: number;
  to: MicroLogoPlace;
  reduced: boolean;
  splash: boolean;
  paused: boolean;
  at: number | undefined;
  rate: number;
  onEnd: ((motion: MicroLogoMotion) => void) | undefined;
}

interface Cut {
  point: Point;
  state: LogoState;
  page: number;
  name: number;
}

export function createOpening(layer: HTMLElement, live: { current: OpeningInput }, done: () => void) {
  const spot = layer.querySelector<HTMLElement>('.mds-micro-logo-spot') as HTMLElement;
  const name = layer.querySelector<HTMLElement>('.mds-micro-logo-name') as HTMLElement;
  const letters = layer.querySelector<SVGGElement>('.mds-micro-logo-letters');
  const dots = layer.querySelectorAll<SVGGElement>('.mds-micro-logo-dot');
  const back = layer.querySelector<HTMLElement>('.mds-micro-logo-back') as HTMLElement;
  const board = layer.querySelector<HTMLElement>('.mds-micro-logo-board') as HTMLElement;
  const paint = createPainter(layer);
  let motion: MicroLogoOpeningMotion = 'open-daily';
  let time = 0;
  let cut: Cut | null = null;
  let now: Cut = { point: { x: 0, y: 0, k: 1 }, state: restState(), page: 0, name: 1 };
  let target: Element | null = null;
  let unregister: (() => void) | null = null;

  const places = (): { a: Point; b: Point; corner: { x: number; y: number } } => {
    const base = layer.getBoundingClientRect();
    const { size } = live.current;
    // وسط الشاشة تماماً، ولو كان نصف بكسل: transform لا يُقرَّب.
    const corner = { x: (base.width - size) / 2, y: (base.height - (size * LOCKUP.height) / LOCKUP.width) / 2 };
    const at = symbolInLockup(size);
    const a = { x: corner.x + at.x, y: corner.y + at.y, k: at.size / GRID };
    const el = elementOf(live.current.to);
    const box = el ? boxOf(el) : captureMicroLogo(live.current.to);
    const b = box && box.size > 0 ? { x: box.left - base.left, y: box.top - base.top, k: box.size / GRID } : a;
    return { a, b, corner };
  };

  /** مدة إخفاء صورة البدء الثابتة قبل الحركة، إن طُلبت. */
  const splashMs = (): number =>
    live.current.splash && motion !== 'open-daily' && !live.current.reduced ? V.opening.splashMs : 0;

  function drawName(n: OpeningFrame['name']): void {
    name.style.opacity = String(n.opacity);
    name.style.clipPath = n.behind ? `inset(-100% ${V.opening.nameEdge}% -100% ${n.hidden > 0 ? n.hidden : -100}%)` : '';
    letters?.setAttribute('transform', `translate(${n.shift} 0)`);
    dots.forEach((d) => d.setAttribute('transform', `translate(0 ${n.dots})`));
  }

  function draw(): void {
    const { a, b, corner } = places();
    const calm = live.current.reduced;
    let state = restState();
    let point = a;
    let page = 0;
    if (cut) {
      // «أنهِ» من أي لحظة: من المكان والشكل الحاليين إلى الهدف مباشرة.
      const p = easeBoth(seg(time, 0, V.joinMs));
      state = blendState(cut.state, state, p);
      point = { x: mix(cut.point.x, b.x, p), y: mix(cut.point.y, b.y, p), k: mix(cut.point.k, b.k, p) };
      page = mix(cut.page, 1, p);
      name.style.opacity = String(cut.name * (1 - clamp(p * 2)));
    } else if (calm) {
      const h = seg(time, V.opening.reducedDepartAtMs, V.opening.reducedMs);
      page = seg(h, V.opening.reducedPageAt, 1 - V.opening.reducedPageAt);
      point = h < 0.5 ? a : b;
      state.opacity = Math.abs(1 - 2 * h);
      drawName({ shift: 0, hidden: 0, dots: 0, behind: false, opacity: 1 - seg(h, 0, V.opening.reducedPageAt) });
    } else if (time < splashMs()) {
      state.opacity = 1 - seg(time, 0, splashMs());
      drawName({ shift: 0, hidden: 0, dots: 0, behind: false, opacity: state.opacity });
    } else {
      const t = time - splashMs();
      const f = openingFrame(motion, t);
      state = f.symbol;
      page = f.page;
      const go = departAt(motion);
      if (t >= go) point = flight(a, b, t - go, openTravelMs(motion), state);
      drawName(f.name);
    }
    now = { point, state, page, name: Number(name.style.opacity || 1) };
    back.style.opacity = String(1 - page);
    board.style.transform = `translate(${corner.x}px, ${corner.y}px)`;
    const { box } = symbolInLockup(live.current.size);
    spot.style.transform = `translate(${point.x - corner.x}px, ${point.y - corner.y}px) scale(${(point.k * GRID) / box})`;
    paint(state);
  }

  const total = (): number => {
    if (cut) return V.joinMs;
    if (live.current.reduced) return V.opening.reducedDepartAtMs + V.opening.reducedMs;
    return splashMs() + departAt(motion) + flightEnd(openTravelMs(motion));
  };

  const clock = createClock((dt) => {
    const p = live.current;
    if (p.paused || p.at !== undefined) return false;
    time += dt * p.rate;
    draw();
    if (time < total()) return true;
    release();
    done();
    p.onEnd?.(cut ? 'none' : motion);
    return false;
  });

  function release(): void {
    unregister?.();
    unregister = null;
    setAway(target, false);
    target = null;
  }

  return {
    begin(next: MicroLogoOpeningMotion): void {
      release();
      motion = next;
      time = 0;
      cut = null;
      spot.style.visibility = '';
      target = elementOf(live.current.to);
      setAway(target, true);
      if (target) {
        // من يأخذ الرمز من الشريط أثناء الفتح يأخذه من مكانه الحقيقي الآن.
        unregister = register(target, {
          shape: () => now.state,
          box: () => {
            const base = layer.getBoundingClientRect();
            return { left: base.left + now.point.x, top: base.top + now.point.y, size: now.point.k * GRID };
          },
          taken: () => {
            spot.style.visibility = 'hidden';
          },
        });
      }
    },
    finish(): void {
      if (cut) return;
      cut = now;
      time = 0;
    },
    refresh(): void {
      const { at, paused } = live.current;
      if (at !== undefined) {
        clock.stop();
        time = at;
        draw();
      } else {
        draw();
        if (paused) clock.stop();
        else clock.start();
      }
    },
    destroy(): void {
      clock.stop();
      release();
    },
  };
}
