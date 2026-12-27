/**
 * engine.ts — رياضيات الحركة وحدها: زمنٌ يدخل، وشكلٌ يخرج.
 * لا DOM هنا ولا React. الأرقام كلها من values.ts، وما بقي
 * هندسة القطعة نفسها كما في ملف الشعار.
 */
import type { MicroLogoOpeningMotion, MicroLogoSymbolMotion } from './types';
import { V } from './values';

/** شبكة الرمز كما في الملف: 192، القطعة 116×64، والفجوة 12. */
export const GRID = 192;
const HALF = GRID / 2;
const LONG = 116;
const THICK = 64;
const GAP = 12;
const REST = HALF - THICK;

export interface Piece {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  dx: number;
  dy: number;
  hidden: boolean;
}

/** 0 العليا، 1 اليمنى (التراكوتا)، 2 السفلى، 3 اليسرى. */
export interface LogoState {
  pieces: [Piece, Piece, Piece, Piece];
  /** الخط حول الرمز أثناء الاستماع. */
  ring: { gap: number; opacity: number };
  /** ضوء ينتقل بين القطع (بديل «يفكر» الهادئ). -1 = لا ضوء. */
  lit: number;
  /** ضوء على القطع كلها (بديل «يستمع» الهادئ). */
  glow: number;
  opacity: number;
}

export interface Point {
  x: number;
  y: number;
  k: number;
}

const piece = (): Piece => ({ x0: 0, y0: 0, x1: LONG, y1: THICK, dx: 0, dy: 0, hidden: false });

export function restState(): LogoState {
  return { pieces: [piece(), piece(), piece(), piece()], ring: { gap: 0, opacity: 0 }, lit: -1, glow: 0, opacity: 1 };
}

/* ── المنحنيات ─────────────────────────────────────────────── */
export const clamp = (v: number, lo = 0, hi = 1): number => Math.min(hi, Math.max(lo, v));
export const seg = (t: number, at: number, ms: number): number => clamp((t - at) / ms);
export const mix = (a: number, b: number, p: number): number => a + (b - a) * p;
const N = V.curve.power;
export const easeOut = (p: number): number => 1 - Math.pow(1 - p, N);
export const easeIn = (p: number): number => Math.pow(p, N);
export const easeBoth = (p: number): number =>
  p < 0.5 ? Math.pow(2, N - 1) * Math.pow(p, N) : 1 - Math.pow(2 - 2 * p, N) / 2;
const hump = (p: number): number => Math.sin(Math.PI * clamp(p));
export const settle = (p: number, turns: number = V.curve.settleTurns): number =>
  p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.exp(-V.curve.settleDecay * p) * Math.cos(2 * Math.PI * turns * p);

/* ── الشكل ─────────────────────────────────────────────────── */

/** الفراغ في الوسط مستطيلاً: القطع تتبعه، والفجوة بينها ثابتة. */
function setVoid(s: LogoState, half: number, x = 0, y = 0): LogoState {
  const l = HALF - half + x;
  const t = HALF - half + y;
  const r = HALF + half + x;
  const b = HALF + half + y;
  const [top, right, bottom, left] = s.pieces;
  top.x1 = r - GAP;
  top.y1 = t;
  right.x1 = b - GAP;
  right.y1 = GRID - r;
  bottom.x1 = GRID - l - GAP;
  bottom.y1 = GRID - b;
  left.x1 = GRID - t - GAP;
  left.y1 = l;
  return s;
}

/** مركز الفراغ: مكان نقطة «جواب غير مقروء». */
export function voidCenter(s: LogoState): { x: number; y: number } {
  const [top, right, bottom, left] = s.pieces;
  return { x: (left.y1 + GRID - right.y1) / 2, y: (top.y1 + GRID - bottom.y1) / 2 };
}

const near = (a: number, b: number): boolean => Math.abs(a - b) < 0.01;

export function isRestPiece(q: Piece): boolean {
  return near(q.x0, 0) && near(q.y0, 0) && near(q.dx, 0) && near(q.dy, 0) && near(q.x1, LONG) && near(q.y1, THICK);
}

/** مسار قطعة أثناء الحركة: زواياها هي زوايا الملف (36 و8 و8 و12). */
export function piecePath(q: Piece): string {
  const x = q.x0 + q.dx;
  const y = q.y0 + q.dy;
  const r = q.x1 + q.dx;
  const b = q.y1 + q.dy;
  const k = Math.min(1, Math.max(0.01, r - x) / 60, Math.max(0.01, b - y) / 52);
  const big = 36 * k;
  const small = 8 * k;
  const mid = 12 * k;
  const pull = big * 0.447;
  const f = (v: number): string => v.toFixed(2);
  return (
    `M${f(x + big)} ${f(y)}H${f(r - small)}Q${f(r)} ${f(y)} ${f(r)} ${f(y + small)}` +
    `V${f(b - small)}Q${f(r)} ${f(b)} ${f(r - small)} ${f(b)}H${f(x + mid)}` +
    `Q${f(x)} ${f(b)} ${f(x)} ${f(b - mid)}V${f(y + big)}` +
    `C${f(x)} ${f(y + pull)} ${f(x + pull)} ${f(y)} ${f(x + big)} ${f(y)}Z`
  );
}

/** الخط حول الرمز: إطاره الخارجي نفسه، أوسع بمقدار gap. */
export function ringPath(gap: number): string {
  const near0 = -gap;
  const far = GRID + gap;
  const a = 36;
  const z = GRID - a;
  const c = (a + gap) * 0.553;
  const f = (v: number): string => v.toFixed(2);
  return (
    `M${a} ${f(near0)}H${z}C${f(z + c)} ${f(near0)} ${f(far)} ${f(a - c)} ${f(far)} ${a}V${z}` +
    `C${f(far)} ${f(z + c)} ${f(z + c)} ${f(far)} ${z} ${f(far)}H${a}` +
    `C${f(a - c)} ${f(far)} ${f(near0)} ${f(z + c)} ${f(near0)} ${z}V${a}` +
    `C${f(near0)} ${f(a - c)} ${f(a - c)} ${f(near0)} ${a} ${f(near0)}Z`
  );
}

/** من شكل إلى شكل: هكذا لا تقفز حركة قُطعت في منتصفها. */
export function blendState(a: LogoState, b: LogoState, p: number): LogoState {
  const s = restState();
  s.pieces.forEach((q, i) => {
    const m = a.pieces[i] as Piece;
    const n = b.pieces[i] as Piece;
    q.x0 = mix(m.x0, n.x0, p);
    q.y0 = mix(m.y0, n.y0, p);
    q.x1 = mix(m.x1, n.x1, p);
    q.y1 = mix(m.y1, n.y1, p);
    q.dx = mix(m.dx, n.dx, p);
    q.dy = mix(m.dy, n.dy, p);
    q.hidden = p < 1 ? m.hidden && p < V.travel.spreadRatio / 2 : n.hidden;
  });
  s.ring = b.ring.opacity > 0
    ? { gap: b.ring.gap, opacity: b.ring.opacity * p }
    : { gap: a.ring.gap, opacity: a.ring.opacity * (1 - p) };
  s.opacity = mix(a.opacity, b.opacity, p);
  s.glow = mix(a.glow, b.glow, p);
  s.lit = b.lit;
  return s;
}

/* ── الحركات ───────────────────────────────────────────────── */

const tighten = (t: number, from: number, to: number, tightMs: number, openMs: number): number =>
  t < tightMs
    ? mix(from, to, easeBoth(seg(t, 0, tightMs)))
    : mix(to, REST, settle(seg(t, tightMs, openMs)));

/** حركات الرمز في مكانه، عدا الاستماع (له ذاكرة: createListener). */
export function symbolState(motion: MicroLogoSymbolMotion, t: number): LogoState {
  const s = restState();
  switch (motion) {
    case 'invite': {
      const v = V.invite;
      const look = easeBoth(seg(t, v.lookAtMs, v.lookMs)) - easeBoth(seg(t, v.backAtMs, v.backMs));
      setVoid(s, tighten(t, REST, v.tight, v.tightMs, v.openMs), v.lookX * look, v.lookY * look);
      s.pieces.forEach((q, i) => {
        q.dy -= v.burst * hump(seg(t, v.burstAtMs + i * v.burstStepMs, v.burstMs));
      });
      return s;
    }
    case 'start': {
      const v = V.start;
      const look = easeBoth(seg(t, v.lookAtMs, v.lookMs)) - easeBoth(seg(t, v.backAtMs, v.backMs));
      return setVoid(s, REST, 0, v.lookY * look);
    }
    case 'press':
      return setVoid(s, mix(REST, V.holdPress.tight, easeBoth(seg(t, 0, V.holdPress.tightMs))));
    case 'arm':
      return setVoid(s, mix(REST, V.arm.open, settle(seg(t, 0, V.arm.openMs))));
    case 'wait':
      return setVoid(s, mix(REST, V.wait.open, settle(seg(t, 0, V.wait.openMs))));
    case 'saved':
      return setVoid(s, tighten(t, V.wait.open, V.saved.tight, V.saved.tightMs, V.saved.openMs));
    case 'answer':
      return setVoid(s, tighten(t, REST, V.answer.tight, V.answer.tightMs, V.answer.openMs));
    case 'think': {
      const v = V.think;
      const angle = -(t / v.turnMs) * 2 * Math.PI - v.phase;
      const reach = v.reach * easeBoth(seg(t, 0, v.rampMs));
      return setVoid(s, REST, reach * Math.cos(angle), reach * Math.sin(angle));
    }
    default:
      return s;
  }
}

/** متى تنتهي كل حركة وحدها. ما ليس هنا يبقى حتى يغيّره التطبيق. */
export function motionEnd(motion: MicroLogoSymbolMotion): number | null {
  switch (motion) {
    case 'invite':
      return V.invite.backAtMs + V.invite.backMs;
    case 'start':
      return V.start.backAtMs + V.start.backMs;
    case 'saved':
      return V.saved.tightMs + V.saved.openMs;
    case 'answer':
      return V.answer.tightMs + V.answer.openMs;
    default:
      return null;
  }
}

/** متى يثبت الشكل، فلا حاجة لرسم إطار جديد. null = مستمرة. */
export function motionStill(motion: MicroLogoSymbolMotion): number | null {
  switch (motion) {
    case 'press':
      return V.holdPress.tightMs;
    case 'arm':
      return V.arm.openMs;
    case 'wait':
      return V.wait.openMs;
    case 'think':
    case 'listen':
      return null;
    default:
      return motionEnd(motion) ?? 0;
  }
}

/** زمن الالتحام بالشكل السابق. */
export const joinMs = (motion: MicroLogoSymbolMotion): number =>
  motion === 'none' || motion === 'think' || motion === 'wait' ? V.joinLongMs : V.joinMs;

/* ── يستمع: نبضات متساوية يحددها مستوى الصوت ─────────────────── */
export interface Listener {
  step(dt: number, level: number): void;
  state(calm: boolean): LogoState;
}

export function createListener(): Listener {
  const v = V.listen;
  let beat = -1;
  let amp = 0;
  let target = 0;
  let awake = 0;
  return {
    step(dt, raw) {
      const level = clamp(raw);
      const heard = level > v.floor;
      if (beat >= 0) beat += dt;
      if (beat >= v.beatMs) beat = heard ? beat - v.beatMs : -1;
      else if (beat < 0 && heard) beat = dt;
      const fresh = beat >= 0 && beat <= dt;
      if (fresh) {
        amp = level;
        target = level;
      } else if (beat >= 0 && beat < v.beatMs * v.rise) {
        target = Math.max(target, level);
        amp = Math.min(target, amp + dt / V.listenAttackMs);
      }
      const ending = beat < 0 || (!heard && v.beatMs - beat <= v.calmMs);
      awake = clamp(ending ? awake - dt / v.calmMs : awake + dt / v.wakeMs);
    },
    state(calm) {
      const s = restState();
      const p = beat < 0 ? 0 : beat / v.beatMs;
      const lift = beat < 0 ? 0 : amp * (p < v.rise ? easeBoth(p / v.rise) : 1 - easeBoth((p - v.rise) / (1 - v.rise)));
      if (calm) {
        s.glow = v.reducedTint * lift;
        s.ring = { gap: v.ringRest, opacity: v.ringRestOpacity };
        return s;
      }
      const on = easeBoth(awake);
      setVoid(s, mix(v.rest, v.talk, on) + v.reach * lift);
      s.pieces.forEach((q) => {
        q.dy -= v.push * lift;
      });
      const out = beat < 0 ? 0 : amp * v.ringGain * Math.min(1, p * v.ringAttack) * (1 - p) * on;
      const waiting = v.ringRestOpacity * (1 - on);
      s.ring = out > waiting
        ? { gap: v.ringNear + v.ringReach * easeOut(p), opacity: out }
        : { gap: v.ringRest, opacity: waiting };
      return s;
    },
  };
}

/* ── الانتقال من مكان إلى مكان ─────────────────────────────── */

/** التراكوتا تقود، وكل قطعة تلحق التي قبلها بلا تراكب، ثم تتراصّ. */
export function flight(a: Point, b: Point, t: number, ms: number, s: LogoState): Point {
  const v = V.travel;
  const at = (u: number): Point => {
    const p = clamp(u / ms);
    return { x: mix(a.x, b.x, easeBoth(p)), y: mix(a.y, b.y, easeBoth(Math.pow(p, v.climb))), k: mix(a.k, b.k, easeBoth(p)) };
  };
  const lead = at(t);
  [1, 2, 3, 0].forEach((i, n) => {
    const late = at(t - n * v.followMs);
    const lag = (from: number, to: number): number => clamp(((from - to) / lead.k) * v.spreadRatio, -v.spread, v.spread);
    const x = lag(late.x + HALF * late.k, lead.x + HALF * lead.k);
    const y = lag(late.y + HALF * late.k, lead.y + HALF * lead.k);
    const [dx, dy] = [[x, y], [y, -x], [-x, -y], [-y, x]][i] as [number, number];
    const q = s.pieces[i] as Piece;
    q.dx += dx;
    q.dy += dy;
    q.dy += v.land * hump(seg(t, ms + n * v.landStepMs - v.landLeadMs, v.landLeadMs + v.landTailMs));
  });
  return lead;
}

/** آخر أثر للانتقال على القطع. */
export const flightEnd = (ms: number): number => ms + 3 * V.travel.landStepMs + V.travel.landTailMs;

/* ── فتح التطبيق ───────────────────────────────────────────── */

function openFirst(t: number): LogoState {
  const v = V.openFirst;
  const s = restState();
  const [top, right, bottom, left] = s.pieces;
  const half = v.seed * settle(seg(t, 0, v.seedMs), V.curve.settleSoftTurns);
  const move = easeBoth(seg(t, v.moveAtMs, v.moveMs));
  if (t < v.stretchEndMs) {
    right.x0 = mix(HALF - half, 0, easeOut(seg(t, v.stretchAtMs, v.stretchMs)));
    right.x1 = mix(HALF + half, LONG, move);
    right.y0 = mix(HALF - half, 0, move);
    right.y1 = mix(HALF + half, THICK, move);
  }
  const born = (q: Piece, at: number): void => {
    const p = seg(t, at, v.bornMs);
    q.hidden = p <= 0;
    q.x1 = mix(v.bornFrom, LONG, easeBoth(seg(t, at, v.bornWidenMs)));
    q.x0 = mix(v.bornFrom, 0, easeOut(p)) - v.bornOver * hump(seg(t, at + v.bornOverAtMs, v.bornOverMs));
  };
  born(top, v.bornTopAtMs);
  born(left, v.bornLeftAtMs);
  born(bottom, v.bornBottomAtMs);
  right.dx -= v.close * hump(seg(t, v.closeAtMs, v.closeMs));
  top.dx -= v.closeTop * hump(seg(t, v.closeTopAtMs, v.closeTopMs));
  return s;
}

function openReturn(t: number): LogoState {
  const v = V.openReturn;
  const s = restState();
  s.opacity = seg(t, 0, v.appearMs);
  setVoid(s, mix(v.closed, REST, settle(seg(t, v.openAtMs, v.openMs))));
  const slide = -v.slide * hump(seg(t, v.openAtMs, v.slideMs));
  s.pieces.forEach((q) => {
    q.dx = slide;
  });
  return s;
}

export interface OpeningFrame {
  symbol: LogoState;
  /** الاسم: إزاحته بوحدة لوحته، وما يُخفى منه من اليسار بالمئة. */
  name: { shift: number; hidden: number; opacity: number; dots: number; behind: boolean };
  /** ظهور الصفحة تحت الشعار، من 0 إلى 1. */
  page: number;
}

export const departAt = (motion: MicroLogoOpeningMotion): number =>
  ({ 'open-first': V.openFirst, 'open-daily': V.openDaily, 'open-return': V.openReturn })[motion].departAtMs;

export const openTravelMs = (motion: MicroLogoOpeningMotion): number =>
  motion === 'open-daily' ? V.travel.openDailyMs : V.travel.openMs;

export function openingFrame(motion: MicroLogoOpeningMotion, t: number): OpeningFrame {
  const go = departAt(motion);
  const o = V.opening;
  const page = seg(t, go + o.pageAtMs, o.pageMs);
  if (motion === 'open-daily') {
    return {
      symbol: restState(),
      name: { shift: 0, hidden: 0, opacity: 1 - seg(t, go, V.openDaily.nameFadeMs), dots: 0, behind: false },
      page,
    };
  }
  const first = motion === 'open-first';
  const nameAt = first ? V.openFirst.nameAtMs : V.openReturn.nameAtMs;
  const dots = -o.dotsDrop * (1 - easeOut(seg(t, nameAt + o.dotsAtMs, o.dotsMs)));
  if (first) {
    const v = V.openFirst;
    return {
      symbol: t < v.symbolMs ? openFirst(t) : restState(),
      name: {
        shift: v.nameShift * (1 - easeOut(seg(t, nameAt, v.nameMs))),
        hidden: v.nameHidden * (1 - easeBoth(seg(t, nameAt, v.nameRevealMs))),
        opacity: t > nameAt ? 1 - seg(t, go, o.nameFadeMs) : 0,
        dots,
        behind: true,
      },
      page,
    };
  }
  const v = V.openReturn;
  const out = settle(seg(t, nameAt, v.nameMs)) - easeIn(seg(t, go - v.nameBackLeadMs, v.nameBackMs));
  return {
    symbol: t < v.symbolMs ? openReturn(t) : restState(),
    name: {
      shift: v.nameShift * (1 - out),
      hidden: 0,
      opacity: seg(t, nameAt - v.nameShowLeadMs, v.nameShowMs) * (1 - seg(t, go + v.nameGoneAtMs, v.nameGoneMs)),
      dots,
      behind: true,
    },
    page,
  };
}
