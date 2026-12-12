/**
 * ContextBar — the top context bar (BRIEF 9.1, 23.16, 27.3 + MAIN-SCREENS-1.1
 * §1.2, unit ج4 + DESIGN-STANDARD-4.0 K1, A4).
 *
 * - 56 (size.context-bar), `canvas` background; a 1px `surface-edge`
 *   BOTTOM hairline appears ONLY while content scrolled under it
 *   (23.16 — the host passes the signal through `caption`).
 * - K1.1: [start slot] [the title+search box] [end slot]. The slots are
 *   the host's own tiles (menu/back · ask/bell); the BOX is the bar's
 *   own (K1.2): the screen name, type.body-strong, the screen's ONLY
 *   h1 (L7). With `search` it is a surface pill (radius.full, hairline
 *   edge) that expands into the search field (K1.3); without it the
 *   name paints bare at the same position — never a button.
 * - K1.3: the expansion hides the tiles (motion.quick fade), the input
 *   takes the row (the name fades into the placeholder), the scrim
 *   (color.scrim at layer.scrim) rides under the bar over the screen,
 *   and the recents/results/states show under the bar. Clear inside
 *   the field (touch 48), Enter submits, Escape/scrim/back cancels the
 *   unsubmitted draft. Typing debounces onQueryChange by
 *   quality.search-debounce-ms. The library stores NOTHING (23.18).
 * - K1.1 «⋯» (Decision 35): `onMore` on the sub bar renders the
 *   corner IconButton after the host's own end tiles.
 * - layer.bars (23.15); the top safe area rides the padding (27.3).
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { usePress } from '../../lib/use-press';
import { BackIcon, ClearIcon, HistoryIcon, MoreIcon, SearchIcon } from '../../icons';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { ContextBarProps } from './ContextBar.types';
import './ContextBar.css';

/** quality.search-debounce-ms from tokens.json by name (K1.3). */
const SEARCH_DEBOUNCE_MS: number = getToken('quality.search-debounce-ms');

export function ContextBar({
  leading,
  trailing,
  variant = 'sub',
  caption = false,
  label,
  search,
  query,
  results,
  recent,
  onRecentPress,
  onRecentRemove,
  searchState = 'idle',
  applied,
  onClearApplied,
  onMore,
  className,
  id,
  style,
  ref,
  children,
  ...rest
}: ContextBarProps) {
  /* ---- K1.3: the expansion's own state (never stored anywhere). */
  const [expanded, setExpanded] = useState(false);
  /** The typing draft — lives only while the expansion is open. */
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLSpanElement | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /* K1.2: the box's hidden description id — React's own stable id
   * (never an impure random during render). */
  const boxHintId = useId();

  /* K1.2: the search icon hides when the name's own width falls under
   * size.row-text-min-width (the hidden description stays) — measured,
   * never guessed (the same discipline as the bar's own 200% growth). */
  const [iconHidden, setIconHidden] = useState(false);
  useLayoutEffect(() => {
    const name = nameRef.current;
    if (!name || typeof ResizeObserver === 'undefined') return;
    const min = getToken('size.row-text-min-width');
    const check = () => setIconHidden(name.getBoundingClientRect().width < min);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(name);
    return () => ro.disconnect();
  }, [expanded, label]);

  const collapse = useCallback(
    (cancelled: boolean) => {
      setExpanded(false);
      setDraft('');
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      /* K1.3: typing with no submission then leaving = cancel — the
       * draft and the results clear, never a silent filter. */
      if (cancelled) search?.onCancel?.();
    },
    [search],
  );

  /* Escape closes the expansion (K1.3) — window-level while open only. */
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      collapse(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, collapse]);

  /* K1.3: Enter submits the draft (the search key). */
  const onSubmitDraft = () => {
    if (!draft) return;
    if (debounceRef.current !== null) clearTimeout(debounceRef.current);
    search?.onQueryChange?.(draft);
    search?.onSubmit?.(draft);
  };

  const openSearch = () => {
    setDraft(query ?? '');
    setExpanded(true);
    search?.onOpen?.();
    /* K1.3: the focus rides the press handler itself, so the iOS
     * keyboard opens on the same gesture. */
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const onDraftChange = (value: string) => {
    setDraft(value);
    if (debounceRef.current !== null) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search?.onQueryChange?.(value), SEARCH_DEBOUNCE_MS);
  };

  const { isPressed: boxPressed, pressProps: boxPress } = usePress({ onPress: openSearch });
  const { isPressed: backPressed, pressProps: backPress } = usePress({ onPress: () => collapse(true) });
  const { isPressed: morePressed, pressProps: morePress } = usePress({ onPress: onMore });
  const { pressProps: scrimPress } = usePress({ onPress: () => collapse(true) });
  const { isPressed: clearPressed, pressProps: clearPress } = usePress({
    onPress: () => {
      setDraft('');
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      search?.onQueryChange?.('');
      inputRef.current?.focus();
    },
  });
  /* The retry re-runs the live draft; the applied clear hands the host
   * its own callback — both ride the same press discipline (hooks at the
   * top, never conditional in the render). */
  const { pressProps: retryPress } = usePress({ onPress: () => search?.onQueryChange?.(draft) });
  const { pressProps: appliedClearPress } = usePress({ onPress: () => onClearApplied?.() });

  const classes = [
    'mds-context-bar',
    variant === 'main' ? 'mds-context-bar--main' : '',
    caption ? 'mds-context-bar--scrolled' : '',
    expanded ? 'mds-context-bar--searching' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const showPanel = expanded && (searchState !== 'idle' || !!results);
  const showRecent = expanded && !draft && !!recent?.length;

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="banner"
      aria-label={label}
      data-ds-check="context-bar"
      {...rest}
    >
      <div className="mds-context-bar-start" aria-hidden={expanded || undefined}>
        {leading ?? children}
      </div>

      {/* K1.2 — the title+search box: the screen's ONLY h1 (L7). With
          `search` it is a button that expands (K1.3); without it the
          bare title, never a button, start-aligned. */}
      <div className="mds-context-bar-center">
        {expanded ? (
          <div className="mds-context-bar-field" role="search">
            <button
              type="button"
              className={[
                'mds-context-bar-back',
                backPressed ? 'mds-context-bar-back--pressed' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={t('button.back')}
              {...backPress}
            >
              <BackIcon />
            </button>
            <input
              ref={inputRef}
              className="mds-context-bar-input mds-type-body-strong"
              type="search"
              enterKeyHint="search"
              placeholder={t('search.placeholder', { screen: label })}
              value={draft}
              onChange={(e) => onDraftChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') onSubmitDraft();
              }}
              aria-label={t('search.placeholder', { screen: label })}
            />
            {draft ? (
              <button
                type="button"
                className={[
                  'mds-context-bar-clear',
                  clearPressed ? 'mds-context-bar-clear--pressed' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={t('sr.clearSearch')}
                {...clearPress}
              >
                <ClearIcon />
              </button>
            ) : null}
          </div>
        ) : search ? (
          <h1 className="mds-context-bar-h1">
            <button
              type="button"
              className={[
                'mds-context-bar-box',
                'mds-context-bar-box--search',
                iconHidden ? 'mds-context-bar-box--icon-hidden' : '',
                boxPressed ? 'mds-context-bar-box--pressed' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-label={label}
              aria-describedby={boxHintId}
              {...boxPress}
            >
              {!iconHidden ? <SearchIcon size={20} /> : null}
              <span ref={nameRef} className="mds-context-bar-name">
                {label}
              </span>
              <span id={boxHintId} className="mds-context-bar-hint">
                {t('search.openHint', { screen: label })}
              </span>
            </button>
          </h1>
        ) : (
          <h1 className="mds-context-bar-h1">
            <span ref={nameRef} className="mds-context-bar-name mds-context-bar-name--bare">
              {label}
            </span>
          </h1>
        )}
      </div>

      <div className="mds-context-bar-end" aria-hidden={expanded || undefined}>
        {trailing}
        {/* K1.1 (Decision 35): the sub bar's «⋯» — the LAST tile, only
            when the object HAS secondary actions. */}
        {variant === 'sub' && onMore ? (
          <button
            type="button"
            className={[
              'mds-context-bar-more',
              morePressed ? 'mds-context-bar-more--pressed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-label={t('sr.more')}
            {...morePress}
          >
            <MoreIcon />
          </button>
        ) : null}
      </div>

      {/* K1.3 — everything that rides UNDER the bar while the search is
          open or applied: the scrim (layer.scrim) over the screen, the
          recents, the results, the states, and the applied row. */}
      {expanded ? (
        <div className="mds-context-bar-below">
          <div className="mds-context-bar-scrim" {...scrimPress} />
          {showRecent ? (
            <div className="mds-context-bar-recent">
              {recent!.slice(0, 5).map((text) => (
                <RecentRow key={text} text={text} onPress={onRecentPress} onRemove={onRecentRemove} />
              ))}
            </div>
          ) : null}
          {showPanel ? (
            <div className="mds-context-bar-panel" aria-live="polite">
              {searchState === 'loading' ? (
                <p className="mds-context-bar-state mds-type-caption">{t('search.searching')}</p>
              ) : null}
              {searchState === 'empty' ? (
                <div className="mds-context-bar-state">
                  <p className="mds-type-body">{t('search.empty', { query: draft, screen: label })}</p>
                  <p className="mds-type-caption">{t('search.emptyHint')}</p>
                </div>
              ) : null}
              {searchState === 'error' ? (
                <div className="mds-context-bar-state">
                  <p className="mds-type-body">{t('search.error')}</p>
                  <button
                    type="button"
                    className="mds-context-bar-retry"
                    {...retryPress}
                  >
                    {t('button.retry')}
                  </button>
                </div>
              ) : null}
              {results}
            </div>
          ) : null}
        </div>
      ) : applied ? (
        <div className="mds-context-bar-applied">
          <span className="mds-context-bar-applied-text mds-type-caption">{t('search.applied', { query: applied })}</span>
          <button
            type="button"
            className="mds-context-bar-applied-clear"
            aria-label={t('sr.clearSearch')}
            {...appliedClearPress}
          >
            <ClearIcon size={20} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** The recent row (K1.3): the history icon 20, the text, the clear
 *  IconButton for removing it — the host stores the list, not us. */
function RecentRow({
  text,
  onPress,
  onRemove,
}: {
  text: string;
  onPress?: (text: string) => void;
  onRemove?: (text: string) => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(text) });
  const { pressProps: removePress } = usePress({ onPress: () => onRemove?.(text) });
  return (
    <div className={['mds-context-bar-recent-row', isPressed ? 'mds-context-bar-recent-row--pressed' : ''].filter(Boolean).join(' ')}>
      <button type="button" className="mds-context-bar-recent-hit" {...pressProps}>
        <span className="mds-context-bar-recent-icon" aria-hidden="true">
          <HistoryIcon size={20} />
        </span>
        <span className="mds-context-bar-recent-text">{text}</span>
      </button>
      {onRemove ? (
        <button
          type="button"
          className="mds-context-bar-recent-remove"
          aria-label={t('sr.clearSearch')}
          {...removePress}
        >
          <ClearIcon size={20} />
        </button>
      ) : null}
    </div>
  );
}

