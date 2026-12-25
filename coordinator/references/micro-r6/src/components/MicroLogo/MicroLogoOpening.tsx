/**
 * MicroLogoOpening.tsx — فتح التطبيق: الشعار في وسط الشاشة، ثم ينتقل
 * الرمز إلى مكانه في الشريط العلوي. طبقة فوق الصفحة لا تمسك اللمس:
 * الصفحة تحتها تعمل من أول لحظة.
 *
 * الهدف (to) هو ref على <MicroLogo> الذي في الشريط. يُخفى رسمه وحده حتى
 * يصل الرمز إليه، ويبقى زرّه يعمل. ومكانه يُقاس في كل إطار.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { LOCKUP, LockupArt, createOpening, type MicroLogoOpeningMotion, type OpeningInput } from '../../lib/micro-logo';
import type { MicroLogoProps } from './MicroLogo.types';

/** خصائص <MicroLogo> نفسها، بعد أن حُسمت الحركة والمقاس. */
type OpeningProps = Omit<MicroLogoProps, 'motion' | 'size' | 'reduced' | 'to' | 'shape'> &
  Pick<OpeningInput, 'size' | 'reduced' | 'to'> & Record<'motion', MicroLogoOpeningMotion | 'none'>;

export function MicroLogoOpening({ motion, size, to, run, reduced, paused = false, at, rate = 1, onEnd, splash = false, className }: OpeningProps) {
  const key = `${motion}|${run ?? ''}`;
  const [doneKey, setDoneKey] = useState<string | null>(null);
  const layer = useRef<HTMLSpanElement | null>(null);
  const live = useRef<OpeningInput>({ motion, to, reduced, at, onEnd, size, splash, paused, rate });
  const engine = useRef<ReturnType<typeof createOpening> | null>(null);
  const shown = useRef<string | null>(null);

  // finish: motion صار 'none' والفتح ما زال ظاهراً، فيكمل سريعاً.
  const [last, setLast] = useState(key);
  const finishing = motion === 'none';
  if (!finishing && last !== key) setLast(key);
  const visible = finishing ? last !== key && doneKey !== last : doneKey !== key;

  useLayoutEffect(() => {
    live.current = { motion, to, reduced, at, onEnd, size, splash, paused, rate };
    const el = layer.current;
    if (!el || !visible) return;
    if (!engine.current) {
      engine.current = createOpening(el, live, () => {
        engine.current = null;
        setDoneKey(shown.current);
      });
    }
    if (motion === 'none') engine.current.finish();
    else if (shown.current !== key) {
      shown.current = key;
      engine.current.begin(motion);
    }
    engine.current.refresh();
  });

  useLayoutEffect(
    () => () => {
      engine.current?.destroy();
      engine.current = null;
      shown.current = null;
    },
    [],
  );

  if (!visible) return null;
  return (
    <span ref={layer} className={['mds-micro-logo-opening', className].filter(Boolean).join(' ')} aria-hidden="true">
      <span className="mds-micro-logo-back" />
      <span className="mds-micro-logo-board" style={{ width: size, height: (size * LOCKUP.height) / LOCKUP.width }}>
        <LockupArt width={size} />
      </span>
    </span>
  );
}
