/**
 * slide-name.ts — حركة الاسم الطويل (MICRO-R7، النقطة 6).
 *
 * طابور واحد لكل الشاشة: اسم واحد يتحرك في أي لحظة، من الأعلى إلى الأسفل،
 * ومرة واحدة كلما ظهر الصف. الترتيب: وقفة، ثم إلى آخر الاسم، ثم وقفة، ثم رجوع.
 * لا مؤقّت دائم: يعمل فقط حين يكون في الشاشة اسم أطول من سطره.
 */
import { tokens } from '../tokens/tokens';

const CFG = tokens.motion['slide-name'];
const EASE = tokens.motion.ease['slide-name'];
/** الصف ظاهر: 90% من سطر الاسم داخل الشاشة. */
const VISIBLE_RATIO = 0.9;

interface Entry {
  readonly root: HTMLElement;
  readonly text: HTMLElement;
  visible: boolean;
  played: boolean;
  over: number;
}

const entries = new Map<Element, Entry>();
let running: { entry: Entry; cancel: () => void } | null = null;
let seen: IntersectionObserver | null = null;
let sized: ResizeObserver | null = null;

function reduced(el: HTMLElement): boolean {
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    el.closest("[data-ds-motion-reduced='true']") !== null
  );
}

/** مدة المشي: ثابتة السرعة، ولها حد أدنى حتى لا يخطف الاسم القصير. */
export function slideDuration(px: number, way: 'forward' | 'back'): number {
  return Math.max(CFG[`${way}-min-ms`], Math.round(px * CFG[`${way}-rate`]));
}

function measure(e: Entry): void {
  const over = Math.ceil(e.text.getBoundingClientRect().width - e.root.clientWidth);
  e.over = over > 1 ? over : 0;
  if (e.over === 0) {
    delete e.root.dataset.at;
    e.root.removeAttribute('dir');
  } else {
    e.root.dataset.at ??= 'start';
    // اسم إنجليزي أطول من سطره: يبدأ من أوله على اليسار، ويمشي بالعكس.
    if (/^[^\p{L}]*\p{Script=Latin}/u.test(e.text.textContent ?? '')) e.root.dir = 'ltr';
  }
}

function play(e: Entry): void {
  const sign = getComputedStyle(e.root).direction === 'rtl' ? 1 : -1;
  const end = `translateX(${sign * e.over}px)`;
  let timer = 0;
  let anim: Animation | null = null;
  const stop = () => {
    window.clearTimeout(timer);
    anim?.cancel();
    if (e.over > 0) e.root.dataset.at = 'start';
    running = null;
  };
  running = { entry: e, cancel: stop };
  const move = (from: string, to: string, way: 'forward' | 'back', then: () => void) => {
    e.root.dataset.at = 'mid';
    const last = anim;
    anim = e.text.animate([{ transform: from }, { transform: to }], {
      duration: slideDuration(e.over, way),
      easing: EASE,
      fill: 'forwards',
    });
    last?.cancel();
    anim.onfinish = then;
  };
  timer = window.setTimeout(() => {
    move('none', end, 'forward', () => {
      e.root.dataset.at = 'end';
      timer = window.setTimeout(() => {
        move(end, 'none', 'back', () => {
          stop();
          next();
        });
      }, CFG.hold);
    });
  }, CFG.hold);
}

function next(): void {
  if (running !== null || document.hidden) return;
  const ready = [...entries.values()]
    .filter((e) => e.visible && !e.played && e.over > 0)
    // صفحة أو لوح فوق الصف يجعل ما تحته inert، فلا يتحرك شيء لا يُرى.
    .filter((e) => e.root.closest('[inert]') === null && !reduced(e.root))
    .sort((a, b) => a.root.getBoundingClientRect().top - b.root.getBoundingClientRect().top);
  const e = ready[0];
  if (e === undefined) return;
  e.played = true;
  play(e);
}

function start(): void {
  if (seen !== null) return;
  seen = new IntersectionObserver(
    (list) => {
      for (const item of list) {
        const e = entries.get(item.target);
        if (e === undefined) continue;
        e.visible = item.intersectionRatio >= VISIBLE_RATIO;
        if (!e.visible) {
          e.played = false;
          if (running?.entry === e) running.cancel();
        }
      }
      next();
    },
    { threshold: [0, VISIBLE_RATIO] },
  );
  sized = new ResizeObserver((list) => {
    for (const item of list) {
      const e = entries.get(item.target) ?? entries.get(item.target.parentElement as Element);
      if (e === undefined) continue;
      if (running?.entry === e) running.cancel();
      measure(e);
    }
    next();
  });
  document.addEventListener('visibilitychange', next);
}

/** يراقب اسماً واحداً. الجذر يقص، وأول ابن فيه هو النص. يرجع دالة الإيقاف. */
export function observeSlideName(root: HTMLElement): () => void {
  const text = root.firstElementChild;
  if (
    !(text instanceof HTMLElement) ||
    typeof IntersectionObserver === 'undefined' ||
    typeof ResizeObserver === 'undefined'
  ) {
    return () => {};
  }
  start();
  const e: Entry = { root, text, visible: false, played: false, over: 0 };
  entries.set(root, e);
  measure(e);
  seen?.observe(root);
  sized?.observe(root);
  sized?.observe(text);
  return () => {
    if (running?.entry === e) running.cancel();
    seen?.unobserve(root);
    sized?.unobserve(root);
    sized?.unobserve(text);
    entries.delete(root);
    next();
  };
}
