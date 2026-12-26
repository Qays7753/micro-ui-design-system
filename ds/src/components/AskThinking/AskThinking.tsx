/**
 * AskThinking — the answer's working state (BATCH2-SPECS §7.9 +
 * MICRO-ASK-CHAT-1.0 §2.4, 0.20.0) after MICRO-R6 §7 (القرار 93):
 * the quarter-turn rotation RETIRED — the app's animated mark (the
 * MicroLogo `think` motion at size.logo-message) takes the symbol's
 * place, and this component keeps the two things the retirement
 * spared:
 *
 * - the late working line «ما زلت أبحث…» after caption-after (§2.4 —
 *   one honest sentence, never a pulsing text), BESIDE the mark;
 * - the screen reader's one-time «يعمل Micro على الجواب» (23.17, ق1 —
 *   the polite region announces, never repeats).
 *
 * The mark itself is decorative (aria-hidden is the app's choice); the
 * caption rides this status so its timing stays in one tested place.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { AskThinkingProps } from './AskThinking.types';
import './AskThinking.css';

export function AskThinking({ mark, ref }: AskThinkingProps) {
  /* §2.4: after caption-after the working line joins the mark — a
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
      {mark ? <span className="mds-ask-thinking-mark" aria-hidden="true">{mark}</span> : null}
      {late ? <span className="mds-ask-thinking-late mds-type-caption">{t('ask.thinkingStill')}</span> : null}
    </span>
  );
}
