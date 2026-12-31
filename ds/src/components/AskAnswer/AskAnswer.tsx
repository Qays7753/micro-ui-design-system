/**
 * AskAnswer — Micro's answer in the conversation (BATCH2-SPECS §7.4).
 *
 * - NO bubble (ق1: no background, no border): the full conversation
 *   width. The first line starts with the symbol
 *   (size.ask-symbol-inline) then 8 then the text.
 * - The embedded pieces (computed results, tables, nav cards, charts)
 *   arrive as children and space themselves with row-gap.
 * - Loading: AskThinking takes the answer's place. Error: the caption
 *   «لم يكتمل الجواب.» + the text Button «أعد المحاولة».
 * - Decision 74(هـ): the answer's own small action row (IconButton
 *   «انسخ» under the LAST completed answer alone) renders in the idle
 *   state alone; the suggestions' FIRST appearance fades in on
 *   motion.duration.sm (never during the stream).
 * - Screen reader (§7.4 item 7): «Micro:» before the text; the polite
 *   region announces at completion (23.17) — the region carries the
 *   answer's words only once complete, never the working state.
 */
import { useId } from 'react';
import { t } from '../../i18n/ar';
import { AskSymbolIcon, AdviceIcon } from '../../icons';
import { AskThinking } from '../AskThinking/index';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import type { AskAnswerProps } from './AskAnswer.types';
import './AskAnswer.css';

export function AskAnswer({
  children,
  state = 'idle',
  suggestions,
  onSuggestion,
  actions,
  mark,
  detail,
  variant = 'data',
  working = false,
  onRetry,
  className,
  id,
  style,
  ref,
  ...rest
}: AskAnswerProps) {
  const liveId = useId();
  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={['mds-ask-answer', mark ? 'mds-ask-answer--mark' : '', variant === 'advice' ? 'mds-ask-answer--advice' : '', className]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="ask-answer"
      aria-live={state === 'idle' && !working ? 'polite' : undefined}
      aria-atomic={state === 'idle' && !working ? 'true' : undefined}
      {...rest}
    >
      {state === 'loading' && !mark ? (
        <AskThinking />
      ) : (
        <>
          {variant === 'advice' ? (
            <span className="mds-ask-answer-head">
              <span className="mds-ask-answer-kind mds-type-label-strong">
                <AdviceIcon size={20} />
                {t('ask.advice')}
              </span>
              {/* MICRO-R8-3: المصدر قبل النصيحة، فيُقرأ أولاً. */}
              <span className="mds-ask-answer-source mds-type-caption">{t('ask.adviceSource')}</span>
            </span>
          ) : (
          <span className="mds-ask-answer-first">
            {/* MICRO-R6 §4: the app's mark REPLACES the built-in symbol —
             * the MicroLogo carries the think/answer/wait/saved motions
             * (the panel stays shape-only; the app owns the marks). */}
            {mark ?? (
              <span className="mds-ask-answer-symbol" aria-hidden="true">
                <AskSymbolIcon size={16} />
              </span>
            )}
          </span>
          )}
          <span id={liveId} className="mds-ask-answer-body">
            {children}
          </span>
          {detail && state !== 'loading' ? <div className="mds-ask-answer-detail">{detail}</div> : null}
          {state === 'error' ? (
            <span className="mds-error-row">
              <span className="mds-ask-answer-error-text mds-type-caption">{t('ask.incomplete')}</span>
              {/* The error row is the retry's 48 touch zone (23.3); the sm
                  text button's visual stays 44 — the documented exemption
                  pattern of Button sm inside its 48 row. */}
              <Button variant="text" size="sm" data-ds-exempt="" onPress={onRetry}>
                {t('ask.retry')}
              </Button>
            </span>
          ) : null}
        </>
      )}
    
      {state === 'idle' && actions && actions.length ? (
        <div className="mds-ask-actions" role="group" aria-label={t('ask.actions')}>
          {actions.map((action, i) => (
            <IconButton
              key={`${action.label}-${i}`}
              label={action.label}
              onPress={action.onPress}
              className="mds-ask-action"
            >
              {action.icon}
            </IconButton>
          ))}
        </div>
      ) : null}

      {state !== 'loading' && suggestions && suggestions.length ? (
        <div className="mds-ask-suggestions" role="group" aria-label={t('ask.suggestions')}>
          {/* K2.4: up to 4 in the EMPTY conversation, up to 3 after each
              answer — the channel's own max is 4 (the spec's ceiling);
              the host passes the conversation's own count. */}
          {suggestions.slice(0, 4).map((s) => {
            const text = typeof s === 'string' ? s : s.text;
            return (
              <button
                key={text}
                type="button"
                className="mds-ask-suggestion"
                onClick={() => onSuggestion?.(text)}
              >
                <span className="mds-ask-suggestion-label">{text}</span>
              </button>
            );
          })}
        </div>
      ) : null}</div>
  );
}
