/**
 * AskThinking — the answer's working indicator (BATCH2-SPECS §7.9 +
 * MICRO-ASK-CHAT-1.0 §2.4, 0.20.0).
 *
 * - The symbol at 24 — «الرمز 24 مكان أول سطر من الجواب» — its quarters
 *   stepping a quarter-turn (motion.ask-think-step: 240ms steps with
 *   the 120ms pause) — on `transform` ONLY (ق2). The first answer word
 *   lands in its place and it leaves (the app owns that swap).
 * - After caption-after (6000) the line «ما زلت أبحث…» appears BESIDE
 *   the symbol (§2.4) — one honest sentence, never a pulsing text.
 * - Reduced motion: the symbol rests with the skeleton pulse
 *   (OPACITY ONLY — no rotation); the late line still appears.
 * - Screen reader hears «يعمل Micro على الجواب» ONCE (23.17, ق1 —
 *   the polite region announces, never repeats).
 */
import { useEffect, useState } from 'react';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import { AskSymbolIcon } from '../../icons';
import type { AskThinkingProps } from './AskThinking.types';
import './AskThinking.css';

export function AskThinking({ ref }: AskThinkingProps) {
  /* §2.4: after caption-after the working line joins the symbol — a
   * mounted timer, cleaned on leave (the app unmounts the thinking
   * node when the answer's first word lands). */
  const [late, setLate] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setLate(true), getToken('motion.brand.think.caption-after'));
    return () => window.clearTimeout(id);
  }, []);
  return (
    <span
      ref={ref}
      className="mds-ask-thinking"
      role="status"
      aria-live="polite"
      aria-label={t('ask.thinkingSr')}
      data-ds-check="ask-thinking"
    >
      <span className="mds-ask-thinking-symbol" aria-hidden="true">
        <AskSymbolIcon size={24} />
      </span>
      {late ? <span className="mds-ask-thinking-late mds-type-caption">{t('ask.thinkingStill')}</span> : null}
    </span>
  );
}
