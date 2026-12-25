/**
 * AskThinking — the answer's working indicator (BATCH2-SPECS §7.9).
 *
 * - The symbol (favicon) at size.ask-symbol-inline, its quarters
 *   stepping a quarter-turn (motion.ask-think-step: 240ms steps with
 *   the 120ms pause) — on `transform` ONLY (ق2).
 * - NO text. Reduced motion: the symbol rests with the skeleton pulse.
 * - The screen reader hears «يعمل Micro على الجواب» ONCE (23.17, ق1 —
 *   the polite region announces, never repeats).
 */
import { t } from '../../i18n/ar';
import { AskSymbolIcon } from '../../icons';
import type { AskThinkingProps } from './AskThinking.types';
import './AskThinking.css';

export function AskThinking({ ref }: AskThinkingProps) {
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
        <AskSymbolIcon size={16} />
      </span>
    </span>
  );
}
