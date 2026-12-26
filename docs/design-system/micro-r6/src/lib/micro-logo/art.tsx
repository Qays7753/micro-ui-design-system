/** art.tsx — الرسم الساكن: مطابق للملف، وبلا أي id. */
import { getToken } from '../../tokens/tokens';
import { GRID } from './engine';
import { LETTERS, LOCKUP, MODULE_PATH } from './paths';

/** السفلى فاليسرى فالعليا فالتراكوتا: القطع تولد من تحتها في أول فتح. */
const ORDER = [2, 3, 0, 1] as const;
const TONE = ['base', 'signal', 'base', 'data'] as const;

export function SymbolSvg({ size, unread = false, className }: { size: number; unread?: boolean; className?: string }) {
  return (
    <svg
      className={['mds-micro-logo-symbol', className].filter(Boolean).join(' ')}
      viewBox={`16 16 ${GRID} ${GRID}`}
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(16 16)">
        <path className="mds-micro-logo-ring" />
        {ORDER.map((i) => (
          <path
            key={i}
            data-piece={i}
            className={`mds-micro-logo-piece mds-micro-logo-piece--${TONE[i]}`}
            d={MODULE_PATH}
            transform={`rotate(${i * 90} 96 96)`}
          />
        ))}
        {unread ? (
          <circle className="mds-micro-logo-unread" cx={GRID / 2} cy={GRID / 2} r={(getToken('size.dot-ask') / 2) * (GRID / size)} />
        ) : null}
      </g>
    </svg>
  );
}

export function LetteringSvg() {
  return (
    <svg className="mds-micro-logo-name" viewBox={LOCKUP.viewBox} aria-hidden="true" focusable="false">
      <g transform={LOCKUP.frame}>
        <g transform={LOCKUP.lettering}>
          <g className="mds-micro-logo-letters">
            {LETTERS.map((letter) => (
              <g key={letter.name} transform={letter.transform}>
                {letter.paths.map((p) =>
                  p.dot ? (
                    <g key={p.transform} className="mds-micro-logo-dot">
                      <path d={p.d} transform={p.transform} fillRule="evenodd" />
                    </g>
                  ) : (
                    <path key={p.transform} d={p.d} transform={p.transform} fillRule="evenodd" />
                  ),
                )}
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}

/** مكان الرمز داخل لوحة الشعار بعرض width. box: مقاس رسمه بعدد صحيح،
 *  فلا يقرّبه المتصفح، والباقي بالتكبير. */
export function symbolInLockup(width: number): { x: number; y: number; size: number; box: number } {
  const k = width / LOCKUP.width;
  const f = k * LOCKUP.frameScale;
  const size = GRID * LOCKUP.symbolScale * f;
  return {
    x: LOCKUP.frameX * k + LOCKUP.symbolX * f,
    y: LOCKUP.frameY * k + LOCKUP.symbolY * f,
    size,
    box: Math.max(1, Math.round(size)),
  };
}

/** الشعار كاملاً، ساكناً: الاسم والرمز في مكانيهما. */
export function LockupArt({ width, children }: { width: number; children?: React.ReactNode }) {
  const at = symbolInLockup(width);
  return (
    <>
      <LetteringSvg />
      <span className="mds-micro-logo-spot" style={{ transform: `translate(${at.x}px, ${at.y}px) scale(${at.size / at.box})` }}>
        {children ?? <SymbolSvg size={at.box} />}
      </span>
    </>
  );
}
