/**
 * first.ts — رسم أول دخول في أي لحظة (MICRO-R7، النقطة 1).
 *
 * الرمز ثابت في الوسط ولا يتحرك يميناً ولا يساراً. تتركب قطعه، ثم يصغر في
 * مكانه، ويخرج الاسم الإنجليزي من ورائه إلى اليمين ويعود، ثم العربي إلى
 * اليسار ويعود. ينبض مرتين، ثم يطير إلى مكانه في الشاشة الأولى.
 *
 * كل حركة transform وopacity ومسارات SVG. لا تتغير أبعاد أي عنصر، فلا
 * يعيد المتصفح ترتيب الصفحة.
 */
import { LOCKUP, MODULE_PATH } from '../../lib/micro-logo/paths';
import { getToken } from '../../tokens/tokens';

const k = <T extends string>(n: T) => `motion.brand.logo.first.${n}` as const;
const V = {
  symbolMax: getToken(k('symbol-max')),
  symbolRatio: getToken(k('symbol-ratio')),
  symbolSmall: getToken(k('symbol-small')),
  gap: getToken(k('gap')),
  fitRatio: getToken(k('fit-ratio')),
  center: getToken(k('center')),
  seedRate: getToken(k('seed-rate')),
  resizeLead: getToken(k('resize-lead-ms')),
  resize: getToken(k('resize-ms')),
  english: getToken(k('english-at-ms')),
  arabic: getToken(k('arabic-at-ms')),
  nameIn: getToken(k('name-in-ms')),
  nameHold: getToken(k('name-hold-ms')),
  nameOut: getToken(k('name-out-ms')),
  slide: getToken(k('name-slide')),
  open: getToken(k('open')),
  openMore: getToken(k('open-more')),
  openLess: getToken(k('open-less')),
  pulseAt: getToken(k('pulse-at-ms')),
  pulseLead: getToken(k('pulse-lead-ms')),
  pulseStep: getToken(k('pulse-step-ms')),
  pulseMs: getToken(k('pulse-ms')),
  pulse: getToken(k('pulse-scale')),
  pulseSpread: getToken(k('pulse-spread')),
  pulseOut: getToken(k('pulse-out')),
  flyAt: getToken(k('fly-at-ms')),
  fly: getToken(k('fly-ms')),
  lift: getToken(k('fly-lift')),
  pageLead: getToken(k('page-lead-ms')),
};

/** نهاية الحركة. بعدها ينكشف الاسم في الشاشة الأولى. */
export const FIRST_END = V.flyAt + V.fly;

/* لوحة الشعار 1440×450: الرمز 254.1، ووسطه عند 225، وبُعد طرفه عن حافة
   اللوحة في كل ملف كما هو. */
const SYMBOL = 192 * LOCKUP.symbolScale * LOCKUP.frameScale;
const HALF = SYMBOL / 2;
const EN_LEFT = 121.95 + HALF;
const AR_CENTER = LOCKUP.frameX + LOCKUP.symbolX * LOCKUP.frameScale + HALF;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (t: number, a: number, d: number) => clamp((t - a) / d);
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** ease-out تكعيبي. */
const out = (p: number) => 1 - (1 - p) ** 3;
/** ease-in-out تكعيبي. */
const both = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2);
/** يذهب ويرجع: نصف موجة. */
const wave = (p: number) => Math.sin(Math.PI * clamp(p));
/** نابض خفيف. */
const spring = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.exp(-6.2 * p) * Math.cos(p * Math.PI * 1.35));

interface Piece { x0: number; y0: number; x1: number; y1: number; out: number; hidden: boolean }

const rest = (): Piece[] => [0, 1, 2, 3].map(() => ({ x0: 0, y0: 0, x1: 116, y1: 64, out: 0, hidden: false }));

function path(q: Piece): string {
  if (!q.x0 && !q.y0 && Math.abs(q.out) < 0.01 && Math.abs(q.x1 - 116) < 0.01 && Math.abs(q.y1 - 64) < 0.01) return MODULE_PATH;
  const x = q.x0;
  const y = q.y0 + q.out;
  const X = q.x1;
  const Y = q.y1 + q.out;
  const s = Math.min(1, Math.max(0.01, X - x) / 60, Math.max(0.01, Y - y) / 52);
  const A = 36 * s;
  const B = 8 * s;
  const E = 12 * s;
  const f = (v: number) => v.toFixed(2);
  return `M${f(x + A)} ${f(y)}H${f(X - B)}Q${f(X)} ${f(y)} ${f(X)} ${f(y + B)}V${f(Y - B)}Q${f(X)} ${f(Y)} ${f(X - B)} ${f(Y)}H${f(x + E)}Q${f(x)} ${f(Y)} ${f(x)} ${f(Y - E)}V${f(y + A)}C${f(x)} ${f(y + A * 0.447)} ${f(x + A * 0.447)} ${f(y)} ${f(x + A)} ${f(y)}Z`;
}

/** تركيب الرمز: «البداية الصغيرة» المعتمدة في open-first، أسرع. */
function seed(ms: number): Piece[] {
  const t = ms * V.seedRate;
  const s = rest();
  const q = s[1]!;
  const h = 32 * spring(seg(t, 0, 260));
  const b = both(seg(t, 360, 230));
  if (t < 860) {
    q.x0 = mix(96 - h, 0, out(seg(t, 540, 220)));
    q.x1 = mix(96 + h, 116, b);
    q.y0 = mix(96 - h, 0, b);
    q.y1 = mix(96 + h, 64, b);
  }
  ([[0, 690], [3, 850], [2, 1010]] as const).forEach(([i, at]) => {
    const p = seg(t, at, 270);
    const e = s[i]!;
    e.hidden = p <= 0;
    e.x1 = mix(134, 116, both(seg(t, at, 170)));
    e.x0 = mix(134, 0, out(p)) - 7 * wave(seg(t, at + 190, 150));
  });
  return s;
}

export interface FirstParts {
  layer: HTMLElement;
  page: HTMLElement;
  symbol: SVGSVGElement;
  english: HTMLElement;
  arabic: HTMLElement;
}

/** يرسم اللحظة t. target هو الشعار الثابت في الشاشة الأولى. */
export function drawFirst(t: number, el: FirstParts, target: DOMRect): void {
  const base = el.layer.getBoundingClientRect();
  const w = base.width;
  const small = Math.min(V.symbolSmall, (w / 2 - V.gap) / V.fitRatio);
  const big = Math.min(V.symbolMax, w * V.symbolRatio);
  const unit = small / SYMBOL;
  const shown = (at: number) => both(seg(t, at, V.nameIn)) * (1 - both(seg(t, at + V.nameIn + V.nameHold, V.nameOut)));
  const en = shown(V.english);
  const ar = shown(V.arabic);
  const shrink = both(seg(t, V.english - V.resizeLead, V.resize)) * (1 - both(seg(t, V.pulseAt - V.resizeLead, V.resize)));
  const beat = wave(seg(t, V.pulseAt + V.pulseLead, V.pulseMs)) + wave(seg(t, V.pulseAt + V.pulseLead + V.pulseStep, V.pulseMs));

  let size = mix(big, small, shrink) * (1 + V.pulse * beat);
  let cx = w / 2;
  let cy = base.height * V.center;

  const pieces = t < V.english ? seed(t) : rest();
  if (t >= V.english) {
    const open = V.open
      + V.openMore * wave(seg(t, V.english - 40, 360))
      + V.openMore * wave(seg(t, V.arabic - 20, 340))
      + V.pulseSpread * beat
      - V.openLess * wave(seg(t, V.arabic - 190, 340));
    pieces.forEach((q) => {
      q.x1 = 96 + Math.max(0, open) - 12;
      q.y1 = 96 - Math.max(0, open);
      q.out = -V.pulseOut * beat;
    });
  }

  const fly = both(seg(t, V.flyAt, V.fly));
  const lift = both(seg(t, V.flyAt, V.fly) ** V.lift);
  const logo = 192 * LOCKUP.symbolScale * LOCKUP.frameScale * (LOGO_WIDTH / LOCKUP.width);
  size = mix(size, logo, fly);
  cx = mix(cx, target.right - base.left - logo / 2, fly);
  cy = mix(cy, target.top - base.top + target.height / 2, lift);

  el.symbol.style.transform = `translate(${cx - size / 2}px, ${cy - size / 2}px) scale(${size / 192})`;
  el.symbol.querySelectorAll<SVGPathElement>('path').forEach((p) => {
    const q = pieces[Number(p.dataset.piece)]!;
    p.setAttribute('d', path(q));
    p.style.visibility = q.hidden ? 'hidden' : 'visible';
  });

  /* الاسم داخل نافذة تبدأ من حافة الرمز. النافذة تتحرك، والاسم ينزلق فيها. */
  const board = LOCKUP.width * unit;
  const edge = size / 2 + small * 0.1;
  const top = cy - LOCKUP.height * unit * 0.5;
  const place = (box: HTMLElement, x: number, inner: number, on: boolean) => {
    box.style.visibility = on ? 'visible' : 'hidden';
    box.style.transform = `translate(${x}px, ${top}px)`;
    const name = box.firstElementChild as HTMLElement;
    name.style.width = `${board}px`;
    name.style.transform = `translate(${inner}px, 0)`;
  };
  place(el.english, w / 2 + edge, -edge - EN_LEFT * unit - (1 - en) * board * V.slide, en > 0);
  // نافذة العربي بعرض الشاشة، وحافتها اليمنى عند حافة الرمز.
  place(el.arabic, -(w / 2 + edge), w + edge - AR_CENTER * unit + (1 - ar) * board * V.slide, ar > 0);
  el.page.style.opacity = String(1 - seg(t, V.flyAt + V.pageLead, V.fly - V.pageLead));
}

/** عرض لوحة الشعار في الشاشة الأولى: ‏size.start-logo-board. */
const LOGO_WIDTH = getToken('size.start-logo-board');

/** wait: مخفي حتى تصل الحركة. in: ينكشف اسمه. still: ظاهر بلا حركة. */
export function markTarget(target: HTMLElement, state: 'wait' | 'in' | 'still' | null): void {
  if (state) target.setAttribute('data-logo-first', state);
  else target.removeAttribute('data-logo-first');
}
