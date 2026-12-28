/**
 * MicroLogoFirst — حركة الشعار في أول دخول بعد التثبيت (MICRO-R7، النقطة 1).
 * طبقة فوق الشاشة الأولى. أي لمسة أو مفتاح يتخطاها. مع تقليل الحركة: لا
 * حركة، وتختفي الطبقة بهدوء. متى تعمل؟ يقرر التطبيق.
 */
import { useLayoutEffect, useRef } from 'react';
import { LetteringSvg, LockupArt } from '../../lib/micro-logo/art';
import { createClock } from '../../lib/micro-logo/player';
import { useReduced } from '../../lib/micro-logo/use-reduced';
import { getToken } from '../../tokens/tokens';
import { ENGLISH_NAME } from './english';
import { FIRST_END, drawFirst, markTarget } from './first';
import type { MicroLogoFirstProps } from './MicroLogoFirst.types';
import './MicroLogoFirst.css';

const TONE = ['base', 'signal', 'base', 'data'] as const;
const SPLASH_MS = getToken('motion.brand.logo.opening.splash-ms');
const REDUCED_MS = getToken('motion.brand.logo.first.reduced-ms');

export function MicroLogoFirst({ to, onEnd, splash = false, reduced, at, rate = 1 }: MicroLogoFirstProps) {
  const calm = useReduced(reduced);
  const layer = useRef<HTMLSpanElement>(null);
  const page = useRef<HTMLSpanElement>(null);
  const symbol = useRef<SVGSVGElement>(null);
  const english = useRef<HTMLSpanElement>(null);
  const arabic = useRef<HTMLSpanElement>(null);
  const still = useRef<HTMLSpanElement>(null);
  const end = useRef(onEnd);

  useLayoutEffect(() => { end.current = onEnd; });

  useLayoutEffect(() => {
    const target = to.current;
    if (!target || !layer.current || !page.current || !symbol.current || !english.current || !arabic.current) return undefined;
    const parts = { layer: layer.current, page: page.current, symbol: symbol.current, english: english.current, arabic: arabic.current };
    const wait = splash && !calm ? SPLASH_MS : 0;
    let time = 0;
    let done = false;
    markTarget(target, calm ? 'still' : 'wait');

    const draw = (ms: number) => {
      if (calm) {
        parts.symbol.style.visibility = 'hidden';
        parts.page.style.opacity = String(1 - Math.min(1, ms / REDUCED_MS));
        return;
      }
      if (still.current) still.current.style.opacity = String(wait ? Math.max(0, 1 - ms / wait) : 0);
      drawFirst(Math.min(FIRST_END, Math.max(0, ms - wait)), parts, target.getBoundingClientRect());
    };
    const finish = () => {
      if (done) return;
      done = true;
      clock.stop();
      markTarget(target, calm ? 'still' : 'in');
      end.current();
    };
    const clock = createClock((dt) => {
      time += dt * rate;
      draw(time);
      if (time < (calm ? REDUCED_MS : wait + FIRST_END)) return true;
      finish();
      return false;
    });

    draw(at ?? 0);
    if (at === undefined) clock.start();
    window.addEventListener('keydown', finish);
    layer.current.addEventListener('pointerdown', finish);
    const el = layer.current;
    return () => {
      clock.stop();
      window.removeEventListener('keydown', finish);
      el.removeEventListener('pointerdown', finish);
      if (!done) markTarget(target, null);
    };
  }, [to, calm, splash, at, rate]);

  return (
    <span ref={layer} className="mds-logo-first" aria-hidden="true" data-ds-check="logo-first">
      <span ref={page} className="mds-logo-first-page" />
      {splash && !calm ? (
        <span ref={still} className="mds-logo-first-still"><LockupArt width={getToken('size.start-logo-splash')} /></span>
      ) : null}
      <span ref={english} className="mds-logo-first-window">
        <span className="mds-logo-first-name">
          <svg viewBox="0 0 1440 450" focusable="false" dangerouslySetInnerHTML={{ __html: ENGLISH_NAME }} />
        </span>
      </span>
      <span ref={arabic} className="mds-logo-first-window">
        <span className="mds-logo-first-name"><LetteringSvg /></span>
      </span>
      <svg ref={symbol} className="mds-logo-first-symbol" viewBox="0 0 192 192" width={192} height={192} focusable="false">
        {([2, 3, 0, 1] as const).map((i) => (
          <path key={i} data-piece={i} className={`mds-micro-logo-piece--${TONE[i]}`} transform={`rotate(${i * 90} 96 96)`} />
        ))}
      </svg>
    </span>
  );
}
