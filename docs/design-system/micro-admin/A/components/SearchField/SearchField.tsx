/**
 * SearchField — the section search (ADDENDUM §1.1, BRIEF 9.1).
 *
 * - Height size.search (52), r-full, surface background, a border.field
 *   hairline in border-field; the search icon 20 in text-secondary stands
 *   layout.chip-padding from the START, then layout.button-icon-gap, then
 *   the input (body 16/26, ≥16 against iOS zoom, 27.5); at the END the
 *   clear IconButton (clear icon 20, text-secondary) appears ONLY while
 *   the field holds text (ق2), 4 from the END edge (§1.1-2), named
 *   «امسح البحث».
 * - Focus: the TextField treatment — focus border in focus-ring + the halo
 *   (§1.1-4). Disabled: the hairline and the text in disabled-fg.
 * - role=searchbox named by label; the placeholder is «ابحث في <القسم>»
 *   and label mirrors it; enterkeyhint=search (§1.1-8, the 23.24(10)
 *   exception — no visible field label).
 * - Motion: the clear button fades motion.quick (§1.1-5).
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { SearchIcon, ClearIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import { t } from '../../i18n/ar';
import type { SearchFieldProps, SearchResults } from './SearchField.types';
import './SearchField.css';

export function SearchField({
  label,
  placeholder,
  value = '',
  onChange,
  disabled = false,
  results,
  shortcut,
  className,
  id,
  style,
  ref,
  ...rest
}: SearchFieldProps) {
  const hasText = value.length > 0;
  const listId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const flat = results && !results.message ? results.groups.flatMap((g) => g.items) : [];
  const [at, setAt] = useState(-1);
  // The query changed: the arrows start again from the top.
  const [query, setQuery] = useState(value);
  if (query !== value) {
    setQuery(value);
    setAt(-1);
  }
  const active = at < flat.length ? at : -1;
  const onDismiss = results?.onDismiss;
  const drop = results !== undefined && results.placement !== 'inline';
  useEffect(() => {
    if (!drop || !onDismiss) return undefined;
    const outside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) onDismiss();
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [drop, onDismiss]);
  useEffect(() => {
    if (active >= 0) document.getElementById(`${listId}-${active}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [active, listId]);
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!results) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!flat.length) return;
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setAt(active < 0 && step < 0 ? flat.length - 1 : (active + step + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      const hit = flat[Math.max(active, 0)];
      if (!hit) return;
      e.preventDefault();
      results.onSelect(hit.value);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      results.onDismiss();
    }
  };
  const classes = [
    'mds-search-field',
    disabled ? 'mds-search-field--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inline = results?.placement === 'inline';
  const field = (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      id={id}
      style={style}
      className={classes}
      data-ds-check="search-field"
      {...rest}
    >
      <SearchIcon size={20} />
      <input
        type="search"
        className="mds-search-field-input"
        role={results ? 'combobox' : 'searchbox'}
        aria-expanded={results ? true : undefined}
        aria-controls={results ? listId : undefined}
        aria-autocomplete={results ? 'list' : undefined}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        onKeyDown={results ? onKeyDown : undefined}
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        enterKeyHint="search"
        onChange={(e) => onChange?.(e.target.value)}
      />
      {hasText ? (
        <IconButtonClear
          onClear={() => {
            onChange?.('');
          }}
        />
      ) : shortcut ? (
        <kbd className="mds-search-field-key mds-type-label" aria-hidden="true">{shortcut}</kbd>
      ) : null}
      {results && !inline ? <Results id={listId} results={results} active={active} /> : null}
    </div>
  );
  // Inline results follow the field in the page's own flow, so the page
  // scrolls through all of them.
  return inline ? (
    <>
      {field}
      <Results id={listId} results={results} active={active} />
    </>
  ) : (
    field
  );
}

function Results({ id, results, active }: { id: string; results: SearchResults; active: number }) {
  // The running place of each group's first item, so one arrow walks all.
  const starts = results.groups.map((_, g) => results.groups.slice(0, g).reduce((n, x) => n + x.items.length, 0));
  return (
    <div className={results.placement === 'inline' ? 'mds-search-results mds-search-results--inline' : 'mds-search-results'}>
      {results.message ? (
        <div className="mds-search-results-message mds-type-body" role="status">{results.message}</div>
      ) : null}
      <div id={id} role="listbox" aria-label={results.label}>
        {results.message
          ? null
          : results.groups.map((group, g) => (
              <div key={group.label} role="group" aria-label={group.label}>
                <div className="mds-search-results-heading mds-type-label" aria-hidden="true">{group.label}</div>
                {group.items.map((item, i) => {
                  const at = starts[g]! + i;
                  return (
                    <div
                      key={item.value}
                      id={`${id}-${at}`}
                      role="option"
                      aria-selected={at === active}
                      className={at === active ? 'mds-search-result mds-search-result--active' : 'mds-search-result'}
                      onClick={() => results.onSelect(item.value)}
                    >
                      {item.leading}
                      <span className="mds-search-result-text">
                        <span className="mds-type-body-strong">{item.label}</span>
                        {item.caption ? <span className="mds-search-result-caption mds-type-caption">{item.caption}</span> : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
      </div>
    </div>
  );
}

function IconButtonClear({ onClear }: { onClear: () => void }) {
  const { isPressed, pressProps } = usePress({ onPress: onClear });
  return (
    <button
      data-ds-check="search-field"
      type="button"
      className={['mds-search-field-clear', isPressed ? 'mds-search-field-clear--pressed' : '']
        .filter(Boolean)
        .join(' ')}
      data-ds-exempt=""
      aria-label={t('sr.clearSearch')}
      {...pressProps}
    >
      <ClearIcon size={20} />
    </button>
  );
}
