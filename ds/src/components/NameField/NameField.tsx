/**
 * NameField — free-typed name with suggestions (MANAGE-COMPONENTS-SPECS
 * §2.3), built beside PartyPicker, never instead of it.
 *
 * - The input is a TextField look: 56 high, r-md, no EntityMark.
 * - The suggestion list shows UNDER the field INSIDE the form flow (a
 *   plain block that pushes what's under it — NOT a floating layer, so
 *   the keyboard never covers it): a Surface-like box of at most 5 rows
 *   (row-plain) with row-padding-inline; the name `body` with the matched
 *   part `body-strong`, the optional caption `caption` in text-secondary.
 * - Filtering: the library keeps «contains» matching with an Arabic
 *   display-normalization (أ إ آ → ا، ة → ه، ى → ي, the tashkeel
 *   stripped) — a display transform, not logic (§2.3 item 4). ق1:
 *   «احمد» surfaces «أحمد», «سلمي» surfaces «سلمى».
 * - No match → no list. A non-listed text is always acceptable; refusing
 *   it is the app's error. Select: the value = the name, the list closes,
 *   the focus stays. Blur/error: the list closes.
 * - Combobox semantics: the input role=combobox with aria-expanded and
 *   aria-controls, the list role=listbox, the rows role=option; arrows
 *   move, Enter selects; the count is announced politely (sr.suggestions).
 * - ق2: the list is never position:absolute/fixed. ق3: six matches show
 *   five rows.
 */
import { useId, useRef, useState } from 'react';
import { pluralNouns } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
import { FieldErrorIcon } from '../../icons';
import type { NameFieldProps, NameSuggestion } from './NameField.types';
import './NameField.css';

/** Display normalization: 1:1 letter folds + the tashkeel stripped. */
function normalize(text: string): string {
  return text
    .replace(/[\u064B-\u0650\u0670]/g, '')
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A');
}

/** Contains-match with the source index of the first match, honoring the
 *  normalization without losing alignment (the folds are 1:1; the
 *  tashkeel strip maps through a source-index walk). */
function findMatch(label: string, query: string): number {
  if (!query) return -1;
  const map: number[] = [];
  let norm = '';
  for (let i = 0; i < label.length; i++) {
    const ch = label[i];
    if (/[\u064B-\u0650\u0670]/.test(ch)) continue;
    const folded = ch.replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064A');
    for (const c of folded) {
      norm += c;
      map.push(i);
    }
  }
  const at = norm.indexOf(normalize(query));
  return at >= 0 ? (map[at] ?? -1) : -1;
}

function SuggestionRow({
  suggestion,
  query,
  active,
  onPick,
  onHover,
}: {
  suggestion: NameSuggestion;
  query: string;
  active: boolean;
  onPick: () => void;
  onHover: () => void;
}) {
  const at = findMatch(suggestion.value, query);
  let body: React.ReactNode = suggestion.value;
  if (at > 0) {
    body = (
      <>
        <span>{suggestion.value.slice(0, at)}</span>
        <strong className="mds-name-field-match">{suggestion.value.slice(at)}</strong>
      </>
    );
  } else if (at === 0) {
    body = <strong className="mds-name-field-match">{suggestion.value}</strong>;
  }
  return (
    <button
      type="button"
      role="option"
      aria-selected={active}
      className={[
        'mds-name-field-row',
        active ? 'mds-name-field-row--active' : '',
      ].join(' ')}
      onMouseDown={(event) => event.preventDefault()}
      onMouseEnter={onHover}
      onClick={onPick}
    >
      <span className="mds-name-field-row-value mds-type-body">{body}</span>
      {suggestion.caption ? (
        <span className="mds-name-field-row-caption">{suggestion.caption}</span>
      ) : null}
    </button>
  );
}

const MAX_ROWS = 5;

export function NameField({
  label,
  value,
  onChange,
  disabled = false,
  error,
  suggestions = [],
  onSelect,
  className,
  id,
  style,
  ref,
}: NameFieldProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  // «الاختيار: القيمة = الاسم، والقائمة تُغلق، والتركيز يبقى في الحقل» —
  // the list closes after a pick and reopens when the user types again.
  const [picked, setPicked] = useState(false);
  const showList = focused && !error && !disabled && !picked;
  const matched: NameSuggestion[] = value
    ? suggestions.filter((s) => findMatch(s.value, value) >= 0)
    : suggestions;
  const rows = matched.slice(0, MAX_ROWS);
  const listOpen = showList && rows.length > 0;

  const pick = (s: NameSuggestion) => {
    onChange(s.value);
    onSelect?.(s.value);
    setPicked(true);
    inputRef.current?.focus();
  };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!listOpen) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
      setActiveIndex((i) => (i + 1) % rows.length);
      event.preventDefault();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
      setActiveIndex((i) => (i - 1 + rows.length) % rows.length);
      event.preventDefault();
    } else if (event.key === 'Enter') {
      pick(rows[activeIndex] ?? rows[0]);
      event.preventDefault();
    }
  };
  return (
    <div
      data-ds-check="name-field"
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-name-field',
        error ? 'mds-name-field--error' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
    >
      <div className="mds-name-field-label">{label}</div>
      <input
        ref={inputRef}
        type="text"
        className="mds-name-field-input"
        value={value}
        disabled={disabled}
        role="combobox"
        aria-expanded={listOpen}
        aria-controls={listOpen ? listId : undefined}
        aria-autocomplete="list"
        aria-label={label}
        aria-invalid={error ? true : undefined}
        onChange={(event) => {
          onChange(event.target.value);
          setActiveIndex(0);
          setPicked(false);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={onKeyDown}
      />
      {error ? (
        <div className="mds-field-error-row" role="alert">
          <FieldErrorIcon size={16} weight="bold" />
          <span className="mds-type-caption-strong">{error}</span>
        </div>
      ) : null}
      {listOpen ? (
        <div className="mds-name-field-list" id={listId} role="listbox" aria-label={label}>
          <span className="mds-visually-hidden" aria-live="polite">
            {/* إصلاح 14: العدّ بصيغة عربية صحيحة (24.8) — «اقتراح واحد»
                و«اقتراحان» و«3 اقتراحات»، لا «1 اقتراحات». */}
            {pluralAr(rows.length, pluralNouns.suggestions)}
          </span>
          {rows.map((s, i) => (
            <SuggestionRow
              key={s.value}
              suggestion={s}
              query={value}
              active={i === activeIndex}
              onPick={() => pick(s)}
              onHover={() => setActiveIndex(i)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
