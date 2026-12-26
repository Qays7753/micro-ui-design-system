/**
 * player.ts — الساعة والرسم والانتقال. يغيّر العناصر مباشرة
 * في كل إطار (بلا إعادة رسم React)، ويتوقف وحده حين يسكن الشكل.
 */
import { getToken } from '../../tokens/tokens';
import {
  GRID,
  blendState,
  createListener,
  easeBoth,
  flight,
  flightEnd,
  isRestPiece,
  joinMs,
  mix,
  motionEnd,
  motionStill,
  piecePath,
  restState,
  ringPath,
  seg,
  symbolState,
  voidCenter,
  type LogoState,
  type Point,
} from './engine';
import { MODULE_PATH } from './paths';
import type { MicroLogoPlace, MicroLogoSnapshot, MicroLogoSymbolMotion } from './types';
import { V } from './values';

const FRAME_MAX = V.maxFrameMs;
const AWAY = 'mds-micro-logo--away';

/* ── الألوان (للبديل الهادئ وحده: ضوء على اللون نفسه) ───────── */
const channels = (hex: string): number[] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const INK = [
  getToken('color.brand-logo'),
  getToken('color.brand-signal'),
  getToken('color.brand-logo'),
  getToken('color.brand-data'),
].map(channels);
const LIGHT = channels(getToken('color.surface'));
const lighten = (i: number, k: number): string =>
  `rgb(${(INK[i] as number[]).map((c, n) => Math.round(mix(c, LIGHT[n] as number, k))).join(' ')})`;

/* ── ساعة واحدة لكل نسخة ────────────────────────────────────── */
export interface Clock {
  start(): void;
  stop(): void;
}
/** tick يعيد false حين لا يبقى ما يُرسم. */
export function createClock(tick: (dt: number) => boolean): Clock {
  let frame = 0;
  let last = 0;
  const loop = (now: number): void => {
    const dt = Math.min(FRAME_MAX, last ? now - last : 0);
    last = now;
    frame = tick(dt) ? requestAnimationFrame(loop) : 0;
  };
  return {
    start() {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}

/* ── الرسم ─────────────────────────────────────────────────── */
export function createPainter(svg: Element): (s: LogoState) => void {
  const pieces = Array.from({ length: 4 }, (_, i) => svg.querySelector<SVGPathElement>(`[data-piece="${i}"]`));
  const ring = svg.querySelector<SVGPathElement>('.mds-micro-logo-ring');
  const dot = svg.querySelector<SVGCircleElement>('.mds-micro-logo-unread');
  return (s) => {
    s.pieces.forEach((q, i) => {
      const el = pieces[i];
      if (!el) return;
      el.setAttribute('d', isRestPiece(q) ? MODULE_PATH : piecePath(q));
      const hidden = q.hidden || q.x1 - q.x0 < 0.5;
      el.style.visibility = hidden ? 'hidden' : '';
      el.style.opacity = s.opacity < 1 ? String(s.opacity) : '';
      let light = s.glow;
      if (s.lit >= 0) {
        const away = Math.min((i - s.lit + 4) % 4, (s.lit - i + 4) % 4);
        light = V.think.reducedTint * Math.max(0, 1 - away);
      }
      el.style.fill = light > 0 ? lighten(i, light) : '';
    });
    if (ring) {
      ring.style.opacity = String(s.ring.opacity);
      if (s.ring.opacity > 0) ring.setAttribute('d', ringPath(s.ring.gap));
    }
    if (dot) {
      const c = voidCenter(s);
      dot.setAttribute('cx', c.x.toFixed(2));
      dot.setAttribute('cy', c.y.toFixed(2));
    }
  };
}

/* ── الأماكن ───────────────────────────────────────────────── */
export interface Box {
  left: number;
  top: number;
  size: number;
}

interface Live {
  shape: () => LogoState;
  box: () => Box;
  /** أخذه مكان آخر: لا يُرسم مرتين. */
  taken?: () => void;
}
const LIVE = new WeakMap<Element, Live>();

export function elementOf(place: MicroLogoPlace | undefined): Element | null {
  if (!place) return null;
  if ('current' in place) return place.current;
  return place instanceof Element ? place : null;
}

export function boxOf(el: Element): Box {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, size: r.width };
}

/** لقطة لمكان الشعار وشكله الآن. خذها قبل أن يختفي مكانه القديم. */
export function captureMicroLogo(place: MicroLogoPlace | undefined): MicroLogoSnapshot | null {
  const el = elementOf(place);
  if (!el) return place && 'size' in place && !(place instanceof Element) ? (place as MicroLogoSnapshot) : null;
  const live = LIVE.get(el);
  const box = live ? live.box() : boxOf(el);
  return box.size > 0 ? { ...box, shape: live?.shape() } : null;
}

export function register(el: Element, live: Live): () => void {
  const under = LIVE.get(el);
  LIVE.set(el, live);
  return () => {
    if (LIVE.get(el) !== live) return;
    if (under) LIVE.set(el, under);
    else LIVE.delete(el);
  };
}

/** قد يطلب إخفاءه اثنان معاً (الفتح، ثم «اسأل»): يظهر حين ينتهيان. */
const HOLDS = new WeakMap<Element, number>();
export function setAway(el: Element | null, away: boolean): void {
  if (!el) return;
  const holds = Math.max(0, (HOLDS.get(el) ?? 0) + (away ? 1 : -1));
  HOLDS.set(el, holds);
  el.classList.toggle(AWAY, holds > 0);
}

/* ── النسخة ────────────────────────────────────────────────── */
export interface PlayerInput {
  motion: MicroLogoSymbolMotion;
  run: number | string | undefined;
  from: MicroLogoPlace | undefined;
  paused: boolean;
  level: number | ((elapsedMs: number) => number);
  reduced: boolean;
  at: number | undefined;
  rate: number;
  onEnd: ((motion: MicroLogoSymbolMotion) => void) | undefined;
}

interface Travel {
  from: Box;
  layer: HTMLElement;
  body: HTMLElement;
  paint: (s: LogoState) => void;
  source: Element | null;
  ms: number;
  lead: boolean;
}

const LEAD: Partial<Record<MicroLogoSymbolMotion, number>> = { start: V.travel.startMs, arm: V.travel.armMs };

export interface Player {
  update(next: PlayerInput): void;
  destroy(): void;
}

export function createPlayer(root: HTMLElement, svg: SVGSVGElement): Player {
  const paintHere = createPainter(svg);
  let input: PlayerInput | null = null;
  let motion: MicroLogoSymbolMotion = 'none';
  let time = 0;
  let before: LogoState = restState();
  let current: LogoState = restState();
  let place: Box | null = null;
  let listener = createListener();
  let travel: Travel | null = null;
  let ended = true;
  let live = false;
  let waiting = 0;

  const levelAt = (ms: number): number => {
    const l = input?.level ?? 0;
    return typeof l === 'function' ? l(ms) : l;
  };

  function reducedState(): LogoState {
    if (motion === 'listen') return listener.state(true);
    const s = motion === 'wait' ? symbolState('wait', V.wait.openMs) : restState();
    if (motion === 'think') s.lit = (time / V.think.reducedStepMs) % 4;
    return s;
  }

  function endTravel(): void {
    if (!travel) return;
    travel.layer.remove();
    setAway(travel.source, false);
    svg.style.visibility = '';
    travel = null;
    place = null;
  }

  function beginTravel(from: Box, source: Element | null): void {
    // طبقة فوق الصفحة لا تمسك اللمس، فلا يقصّ الانتقالَ أي صندوق حوله.
    const layer = document.createElement('span');
    layer.className = 'mds-micro-logo-layer';
    layer.setAttribute('aria-hidden', 'true');
    const body = svg.cloneNode(true) as unknown as HTMLElement;
    body.classList.add('mds-micro-logo-moving');
    layer.append(body);
    (root.closest('[data-mds-micro-logo-stage]') ?? document.body).append(layer);
    svg.style.visibility = 'hidden';
    if (source) LIVE.get(source)?.taken?.();
    setAway(source, true);
    travel = { from, layer, body, paint: createPainter(body), source, ms: LEAD[motion] ?? joinMs(motion), lead: motion in LEAD };
  }

  function begin(next: PlayerInput, first: boolean, fresh: boolean): void {
    let from: MicroLogoSnapshot | null = null;
    // from يُستعمل مرة: يبقى مكتوباً والحركة تتغير، فلا يعود الرمز إليه.
    const origin = fresh ? next.from : undefined;
    const source = elementOf(origin);
    if (origin) from = captureMicroLogo(origin);
    if (!from && place) from = place;
    const shape = origin ? (from?.shape as LogoState | undefined) : undefined;
    before = shape ?? (first ? restState() : current);
    endTravel();
    motion = next.motion;
    time = 0;
    ended = first && motion === 'none' && !from;
    listener = createListener();
    if (from && !next.reduced) beginTravel(from, source === root ? null : source);
    // المكان السابق يُركّب في الرسم نفسه؟ يُقرأ بعده مباشرة، قبل ظهور الإطار.
    const turn = ++waiting;
    if (origin && !from && 'current' in origin) {
      queueMicrotask(() => {
        if (!live || turn !== waiting || !input || !captureMicroLogo(input.from)) return;
        begin(input, first, true);
        if (input.at === undefined) draw();
        else pin(input.at);
      });
    }
  }

  function compute(): Point | null {
    const t = time;
    const calm = input?.reduced ?? false;
    let s = calm ? reducedState() : motion === 'listen' ? listener.state(false) : symbolState(motion, t);
    let point: Point | null = null;
    const join = calm ? 1 : easeBoth(seg(t, 0, joinMs(motion)));
    if (travel) {
      const base = boxOf(travel.layer);
      const home = boxOf(svg);
      const a: Point = { x: travel.from.left - base.left, y: travel.from.top - base.top, k: travel.from.size / GRID };
      const b: Point = { x: home.left - base.left, y: home.top - base.top, k: home.size / GRID };
      if (travel.lead) {
        point = flight(a, b, t, travel.ms, s);
        if (motion === 'start') point = { x: mix(a.x, point.x, join), y: mix(a.y, point.y, join), k: mix(a.k, point.k, join) };
      } else {
        const p = easeBoth(seg(t, 0, travel.ms));
        point = { x: mix(a.x, b.x, p), y: mix(a.y, b.y, p), k: mix(a.k, b.k, p) };
      }
      place = { left: point.x + base.left, top: point.y + base.top, size: point.k * GRID };
    }
    if (join < 1) s = blendState(before, s, join);
    current = s;
    return point;
  }

  function draw(): void {
    const point = compute();
    if (travel && point) {
      const size = Number(svg.getAttribute('width')) || 1;
      travel.body.style.transform = `translate(${point.x}px, ${point.y}px) scale(${(point.k * GRID) / size})`;
      travel.paint(current);
    }
    paintHere(current);
  }

  /** نهاية الرسم: آخر ما يتحرك من الشكل والالتحام والانتقال. */
  function stillAt(): number | null {
    const calm = input?.reduced ?? false;
    const own = motionStill(motion);
    if (own === null) return null;
    if (calm) return 0;
    return Math.max(own, joinMs(motion), travel ? (travel.lead ? flightEnd(travel.ms) : travel.ms) : 0);
  }

  function advance(dt: number): boolean {
    time += dt;
    if (motion === 'listen') listener.step(dt, levelAt(time));
    const still = stillAt();
    const quiet = still !== null && time >= still;
    if (quiet && travel) {
      endTravel();
    }
    draw();
    const natural = motion === 'none' ? (input?.reduced ? 0 : joinMs('none')) : motionEnd(motion);
    const end = natural === null ? null : input?.reduced ? getToken('motion.duration.xs') : natural;
    if (!ended && end !== null && time >= end) {
      ended = true;
      input?.onEnd?.(motion);
    }
    return !quiet || (!ended && end !== null);
  }

  const clock = createClock((dt) => {
    if (!input || input.paused || input.at !== undefined) return false;
    return advance(dt * input.rate);
  });

  /** تثبيت عند لحظة: يعيد الحساب من أول الحركة، فالنتيجة نفسها دائماً. */
  function pin(ms: number): void {
    time = ms;
    if (motion === 'listen') {
      listener = createListener();
      for (let u = 0; u < ms; u += V.pinStepMs) {
        const dt = Math.min(V.pinStepMs, ms - u);
        listener.step(dt, levelAt(u + dt));
      }
    }
    draw();
  }

  const unregister = register(root, { shape: () => current, box: () => place ?? boxOf(svg) });

  return {
    update(next) {
      const first = !live;
      const changed = first || !input || input.motion !== next.motion || input.run !== next.run || input.reduced !== next.reduced;
      const fresh = first || !input || input.run !== next.run || input.from !== next.from;
      input = next;
      if (changed) begin(next, first, fresh);
      live = true;
      if (next.at !== undefined) {
        clock.stop();
        pin(next.at);
        return;
      }
      if (changed) draw();
      if (next.paused) clock.stop();
      else if (!(ended && motion === 'none')) clock.start();
    },
    destroy() {
      waiting++;
      clock.stop();
      endTravel();
      unregister();
      live = false;
    },
  };
}
