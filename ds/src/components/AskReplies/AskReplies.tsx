/**
 * AskReplies.tsx — Micro's question reply buttons (MICRO-ASK-CHAT-1.0
 * §4.1, decision 84's second new component).
 *
 * - TWO to FIVE options; the SHAPE is chosen for the GROUP, never per
 *   button: every option plain and ≤16 characters → the SHORT row
 *   (adjacent buttons, height 48, padding 16, radius.md,
 *   border.field/border-field, type.body-strong) that wraps to a second
 *   line; one longer option, or ANY option with a caption → the LONG
 *   single list (a row per option, ≥ size.row-plain, radius.lg, the
 *   list's own border, line-table between, label body-strong + caption
 *   text-secondary).
 * - No special color for any option, and NOTHING preselected: the
 *   likelier one simply comes first (§4.1).
 * - The states: WAITING (visible — the suggestions are gone elsewhere);
 *   PRESSED (the chosen one paints brand-selected-bg with a
 *   brand-anchor border, the rest leave through motion.exit.sm); after
 *   the choice the APP swaps the buttons for the user's message — no
 *   dead buttons live in the conversation. The press reports
 *   immediately through onPress; the pressed visual plays while the
 *   component stays mounted (the app owns the swap's timing).
 */
import { useState } from 'react';
import { t } from '../../i18n/ar';
import type { AskRepliesOption, AskRepliesProps } from './AskReplies.types';
import { IsolatedText } from '../../lib/isolate';
import './AskReplies.css';

/** §4.1: the SHORT shape's character ceiling — an option longer than
 *  this (or any option with a caption) takes the whole group LONG. */
const SHORT_MAX_CHARS = 16;

/** §4.1: two to five options. */
const MIN_OPTIONS = 2;
const MAX_OPTIONS = 5;

function normalize(options: AskRepliesProps['options']): AskRepliesOption[] {
  return options.slice(0, MAX_OPTIONS).map((o) => (typeof o === 'string' ? { label: o } : o));
}

export function AskReplies({
  options,
  onPress,
  className,
  id,
  style,
  ref,
  ...rest
}: AskRepliesProps) {
  const list = normalize(options);
  const [chosen, setChosen] = useState<number | null>(null);
  /* The shape is the GROUP's: SHORT only when every option is plain and
   * within the ceiling; one long option or any caption takes it LONG
   * (a node caption is a caption whatever it renders — DIAGNOSIS 186). */
  const short = list.every((o) => !o.caption && o.label.length <= SHORT_MAX_CHARS);
  const choose = (index: number, label: string) => {
    if (chosen !== null) return;
    setChosen(index);
    onPress(label);
  };
  const classes = [
    'mds-ask-replies',
    short ? 'mds-ask-replies--short' : 'mds-ask-replies--long',
    chosen !== null ? 'mds-ask-replies--chosen' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (list.length < MIN_OPTIONS) return null;

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="group"
      aria-label={t('askReplies.group')}
      data-ds-check="ask-replies"
      {...rest}
    >
      {list.map((option, index) => {
        const picked = chosen === index;
        const gone = chosen !== null && !picked;
        const rowClasses = [
          'mds-ask-reply',
          picked ? 'mds-ask-reply--picked' : '',
          gone ? 'mds-ask-reply--gone' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <button
            key={option.label}
            type="button"
            className={rowClasses}
            onClick={() => choose(index, option.label)}
            disabled={chosen !== null}
          >
            <span className="mds-ask-reply-words">
              {/* البند 300(3): التسمية قد تكون تاريخاً («31/12») — معزولة كقيمة. */}
              <span className="mds-ask-reply-label mds-type-body-strong"><IsolatedText text={option.label} /></span>
              {!short && option.caption ? (
                <span className="mds-ask-reply-caption mds-type-caption">{option.caption}</span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
