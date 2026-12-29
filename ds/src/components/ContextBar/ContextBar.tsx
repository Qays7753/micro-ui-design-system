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
 * - Decision 79ج (MICRO-POLISH-R2 §7): the expansion is NATIVE, never a
 *   web-popup — NO scrim and NO dropdown panel: the box expands in its
 *   place by clip-path and the content UNDER the bar becomes the search
 *   page on a fully opaque canvas (the original screen is never seen
 *   behind it). The tiles hide (motion.exit.xs fade) and «إلغاء» — a
 *   TEXT button, type.label-strong in brand-text, touch 48 — takes the
 *   end slot: it replaces the in-field back arrow (K1.3: leaving
 *   without submitting = cancel) and names exactly what happens.
 *   Clear inside the field (XCircle, touch 48) when text exists, Enter
 *   submits, Escape/back/إلغاء cancels the unsubmitted draft. Typing
 *   debounces onQueryChange by quality.search-debounce-ms. The library
 *   stores NOTHING (23.18). ف18: the instructive guidance line is GONE
 *   (the placeholder suffices); ف19: no scrim, no panel.
 * - K1.4: the box expands by clip-path — never an animated width (M4).
 *   The field enters AT the box's own measured rect (the «from» frame
 *   carries the insets), then opens to the full row over the md step
 *   (motion.standard today; the A8 ladder renames it motion.duration.md);
 *   closing reverses over motion.exit, and the tiles/name ride the xs
 *   opacity fades. Reduced motion swaps instantly.
 * - K1.3: the focus rides the press handler itself (flushSync lands the
 *   field inside the same activation), so the iOS keyboard opens on the
 *   gesture — never a deferred-timeout focus.
 * - K1.1 «⋯» (Decision 35): `onMore` on the sub bar renders the
 *   corner IconButton after the host's own end tiles.
 * - layer.bars (23.15); the top safe area rides the padding (27.3).
 */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from '../../lib/flush-sync';
import { usePress } from '../../lib/use-press';
import { ClearIcon, CloseIcon, HistoryIcon, MoreIcon, SearchIcon } from '../../icons';
import { Skeleton } from '../Skeleton/index';
import { t } from '../../i18n/ar';
import { getToken } from '../../tokens/tokens';
import type { ContextBarProps } from './ContextBar.types';
import './ContextBar.css';

/** quality.search-debounce-ms from tokens.json by name (K1.3). */
const SEARCH_DEBOUNCE_MS: number = getToken('quality.search-debounce-ms');

/** motion.exit.md from tokens.json by name (K1.4 — the closing fallback
 *  timer that guarantees the state change even without transition events
 *  (jsdom, engines without the transition, interrupted frames). A8/F5.5:
 *  the old flat motion.exit (200) is now the ladder's exit.md — same value,
 *  the scale's name. */
const EXIT_MS: number = getToken('motion.exit.md');

/** The K1.4 clip phases: «from» plants the field at the box's own rect
 *  (measured, never guessed), «open» eases the clip to the full row, and
 *  «closing» eases it back before the state change unmounts the field. */
type ClipPhase = { mode: 'from' | 'open' | 'closing'; L: number; R: number };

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
  /* ---- K1.4: the clip-path expansion state (the insets are measured,
   * never guessed; the phases ride the state changes, see the doc). */
  const [clip, setClip] = useState<ClipPhase | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nameRef = useRef<HTMLSpanElement | null>(null);
  const boxRef = useRef<HTMLButtonElement | null>(null);
  const fieldRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /* K1.4: the expand-time insets — closing returns to the same rect (the
   * layout that produced them is unchanged between the two states). */
  const lastInsetsRef = useRef<{ L: number; R: number }>({ L: 0, R: 0 });
  const collapseTimerRef = useRef<number | null>(null);
  const collapseCancelledRef = useRef(true);
  /* K1.2: the box's hidden description id — React's own stable id
   * (never an impure random during render). */
  const boxHintId = useId();

  /* R2-S1 (العين الجديدة، القرار: لا يحتاج — عقد مكوّن قائم): the lens
   * is PERMANENT. The old rule hid it whenever the name's own drawn width
   * fell under size.row-text-min-width (96) — a FLOOR MEANT FOR ROW TEXT,
   * so every short screen name («الطلبات» ≈46px) lost its lens on all
   * screens (measured live: the hide class was on every bar). The new
   * contract measures SQUEEZE, not the name: the lens hides only when the
   * name is actually truncated (scrollWidth > clientWidth — the real
   * pressure at 200%), and comes back only when the name owns the icon's
   * full footprint again (icon 20 + layout.button-icon-gap by name) — a
   * two-threshold hysteresis, so freeing the icon's own space can never
   * oscillate the swap. The hidden description stays either way (K1.2). */
  const [iconHidden, setIconHidden] = useState(false);
  useLayoutEffect(() => {
    const name = nameRef.current;
    if (!name || typeof ResizeObserver === 'undefined') return;
    const iconSpace = 20 + getToken('layout.button-icon-gap');
    const check = () => {
      const slack = name.clientWidth - name.scrollWidth;
      setIconHidden((hidden) => (hidden ? slack < iconSpace : slack < 0));
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(name);
    /* Fonts landing after first paint can raise the name's content width
     * at a constant client width — re-check once they are ready. */
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => check()).catch(() => {});
    }
    return () => ro.disconnect();
  }, [expanded, label]);

  const collapse = useCallback(
    (cancelled: boolean) => {
      setExpanded(false);
      setClip(null);
      setDraft('');
      if (debounceRef.current !== null) clearTimeout(debounceRef.current);
      /* K1.3: typing with no submission then leaving = cancel — the
       * draft and the results clear, never a silent filter. */
      if (cancelled) search?.onCancel?.();
    },
    [search],
  );

  /* K1.4: the collapse reverses the clip over motion.exit before the
   * state change — the transition's own end (or the fallback timer, for
   * engines without transition events) unmounts the field. */
  const finishCollapse = useCallback(() => {
    if (collapseTimerRef.current !== null) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    collapse(collapseCancelledRef.current);
  }, [collapse]);

  const beginCollapse = useCallback(
    (cancelled: boolean) => {
      if (!expanded) return;
      collapseCancelledRef.current = cancelled;
      const reduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      /* K1.4 — reduced motion: an instant swap, no animation to wait for. */
      if (reduced) {
        collapse(cancelled);
        return;
      }
      /* Zero insets (a box that already spans the row) still ride the
       * same phase — the transition never fires, the fallback timer
       * finishes the collapse; the behavior stays one path for all. */
      const { L, R } = lastInsetsRef.current;
      setClip({ mode: 'closing', L, R });
      if (collapseTimerRef.current !== null) window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = window.setTimeout(finishCollapse, EXIT_MS + 120);
    },
    [expanded, collapse, finishCollapse],
  );

  useEffect(
    () => () => {
      if (collapseTimerRef.current !== null) window.clearTimeout(collapseTimerRef.current);
    },
    [],
  );

  /* Escape closes the expansion (K1.3) — window-level while open only. */
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      beginCollapse(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, beginCollapse]);

  /* K1.3: Enter submits the draft (the search key). */
  const onSubmitDraft = () => {
    if (!draft) return;
    if (debounceRef.current !== null) clearTimeout(debounceRef.current);
    search?.onQueryChange?.(draft);
    search?.onSubmit?.(draft);
  };

  /* §6 (the search's return session): the host's resume request — the
   * same K1.4 measurement openSearch takes (the box's own insets BEFORE
   * any state change), the draft seeded from the session's word, and NO
   * focus: a remount re-opening its field, never a fresh gesture (no
   * keyboard). onQueryChange fires with the results' return (no debounce)
   * so they come back with their word. A token already seen — or a field
   * that is already open (a sheet rode over the open search) — is a
   * no-op. The sets ride one rAF (the measurement keeps the collapsed
   * DOM of this commit) — never a synchronous setState inside the
   * effect (the lint's cascading-render rule, the same discipline of
   * بند 237). */
  const resumeToken = search?.resume?.token ?? 0;
  const resumeSeenRef = useRef(0);
  useEffect(() => {
    const r = search?.resume;
    if (!r || r.token === resumeSeenRef.current) return;
    resumeSeenRef.current = r.token;
    if (expanded) return;
    let L = 0;
    let R = 0;
    const boxRect = boxRef.current?.getBoundingClientRect();
    const barEl = rootRef.current;
    if (boxRect && barEl) {
      const barStyle = window.getComputedStyle(barEl);
      const barRect = barEl.getBoundingClientRect();
      const padL = parseFloat(barStyle.paddingLeft) || 0;
      const padR = parseFloat(barStyle.paddingRight) || 0;
      L = Math.max(0, boxRect.left - (barRect.left + padL));
      R = Math.max(0, barRect.right - padR - boxRect.right);
    }
    requestAnimationFrame(() => {
      lastInsetsRef.current = { L, R };
      setDraft(r.query);
      setExpanded(true);
      setClip({ mode: 'from', L, R });
      search?.onQueryChange?.(r.query);
      requestAnimationFrame(() => {
        setClip((c) => (c && c.mode === 'from' ? { ...c, mode: 'open' } : c));
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeToken]);

  const openSearch = () => {
    if (expanded) return;
    /* K1.4 — the clip's origin: the box's own rect, measured BEFORE any
     * state change. The insets are physical (left/right) so they hold in
     * both directions; getComputedStyle resolves the logical paddings. */
    let L = 0;
    let R = 0;
    const boxRect = boxRef.current?.getBoundingClientRect();
    const barEl = rootRef.current;
    if (boxRect && barEl) {
      const barStyle = window.getComputedStyle(barEl);
      const barRect = barEl.getBoundingClientRect();
      const padL = parseFloat(barStyle.paddingLeft) || 0;
      const padR = parseFloat(barStyle.paddingRight) || 0;
      L = Math.max(0, boxRect.left - (barRect.left + padL));
      R = Math.max(0, barRect.right - padR - boxRect.right);
    }
    lastInsetsRef.current = { L, R };
    setDraft(query ?? '');
    /* K1.3: flushSync lands the field in the DOM inside the press
     * handler's own activation — the focus below rides the same gesture,
     * so iOS opens the keyboard (never a deferred-timeout focus). */
    flushSync(() => {
      setExpanded(true);
      setClip({ mode: 'from', L, R });
    });
    search?.onOpen?.();
    inputRef.current?.focus();
    /* K1.4: the from frame painted (double rAF), then the clip eases to
     * the full row over the md step — the transition lives in CSS. */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setClip((c) => (c && c.mode === 'from' ? { ...c, mode: 'open' } : c));
      });
    });
  };

  const onDraftChange = (value: string) => {
    setDraft(value);
    if (debounceRef.current !== null) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search?.onQueryChange?.(value), SEARCH_DEBOUNCE_MS);
  };

  const { isPressed: boxPressed, pressProps: boxPress } = usePress({ onPress: openSearch });
  /* 79ج: «إلغاء» تُغلق التوسيع كإلغاء — نفس عقد السهم القديم
   * (K1.3: الكتابة بلا اعتماد لا تفلتر شيئاً أبدًا). */
  const { isPressed: cancelPressed, pressProps: cancelPress } = usePress({ onPress: () => beginCollapse(true) });
  const { isPressed: morePressed, pressProps: morePress } = usePress({ onPress: onMore });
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
    /* R2-S2 (العين الجديدة): the closing phase is on the root too — the
     * scrim rides its own exit fade while the field reverses its clip. */
    expanded && clip?.mode === 'closing' ? 'mds-context-bar--closing' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const showPanel = expanded && (searchState !== 'idle' || !!results);
  const showRecent = expanded && !draft && !!recent?.length;

  return (
    <div
      ref={(el: HTMLDivElement | null) => {
        rootRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) (ref as { current: HTMLDivElement | null }).current = el;
      }}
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
          `search` the h1 STAYS mounted while expanded (hidden, out of
          reach — the screen never loses its name) and the K1.4 field
          rides above it; without it the bare title, never a button. */}
      <div className="mds-context-bar-center">
        {search ? (
          <h1
            className={[
              'mds-context-bar-h1',
              expanded ? 'mds-context-bar-h1--searching' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <button
              ref={boxRef}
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
              aria-hidden={expanded || undefined}
              inert={expanded || undefined}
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

        {/* K1.3/K1.4 — the field, mounted while expanded: it enters AT the
            box's own rect (the «from» frame carries the measured insets)
            and opens to the full row by clip-path — never an animated
            width (M4). Closing reverses over motion.exit, then unmounts. */}
        {expanded ? (
          <div
            ref={fieldRef}
            role="search"
            className={[
              'mds-context-bar-field',
              clip?.mode === 'open' ? 'mds-context-bar-field--open' : '',
              clip?.mode === 'closing' ? 'mds-context-bar-field--closing' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={
              clip
                ? {
                    /* K1.4: the from frame plants the box's own insets; the
                     * open frame eases the SAME property to the full row
                     * (the class carries the transition); closing eases it
                     * back to the insets. One property, three phases. */
                    /* #72 (F12): unitless zeros — the gate bans the raw
                     * 0px literal in .tsx; inset() takes a bare 0. */
                    clipPath:
                      clip.mode === 'open'
                        ? 'inset(0 0 0 0)'
                        : `inset(0 ${Math.round(clip.R)}px 0 ${Math.round(clip.L)}px)`,
                  }
                : undefined
            }
            onTransitionEnd={(e) => {
              if (e.propertyName === 'clip-path' && clip?.mode === 'closing') finishCollapse();
            }}
          >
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
        ) : null}

        {/* 79ج (MICRO-POLISH-R2 §7): «إلغاء» نصية في جهة النهاية —
            تحل محل سهم الرجوع داخل المربع: تُقرأ على المنصتين وتقول
            بالضبط ماذا يحدث (K1.3: الخروج بلا اعتماد = إلغاء).
            type.label-strong بلون brand-text ولمس 48. تدخل بإزاحة
            motion.tab.shift وشفافية بعد motion.value.overlap. */}
        {expanded ? (
          <button
            type="button"
            className={[
              'mds-context-bar-cancel',
              cancelPressed ? 'mds-context-bar-cancel--pressed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            {...cancelPress}
          >
            {t('button.cancel')}
          </button>
        ) : null}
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
        /* 79ج (ف19): لا غشاء ولا لوحة منبثقة — المحتوى تحت الشريط
           يُستبدل بمحتوى البحث على canvas معتم بالكامل؛ الشاشة
           الأصلية لا تُرى خلفه (لا شفافية على الإطلاق). */
        <div className="mds-context-bar-below">
          {showRecent ? (
            <div className="mds-context-bar-recent">
              {/* R2-S5 (العين الجديدة): the recents' own section header — the
                  rows floated nameless under the bar (a «سلمى» row read as
                  a RESULT, not a record). The library's small section
                  header style: caption-strong in text-secondary, the rows
                  it names right under it. «امسح الكل» stays Decision 62's
                  own text in the host's results slot. */}
              <p className="mds-context-bar-recent-title mds-type-caption-strong">
                {t('search.recentTitle')}
              </p>
              {recent!.slice(0, 5).map((text) => (
                <RecentRow key={text} text={text} onPress={onRecentPress} onRemove={onRecentRemove} />
              ))}
            </div>
          ) : null}
          {showPanel ? (
            <div className="mds-context-bar-panel" aria-live="polite">
              {searchState === 'loading' ? (
                /* 79ج: لا سطر «جارٍ البحث…» — ثلاثة صفوف هيكلية
                   (motion.skeleton.*) بلا نص؛ تظهر بعد
                   skeleton.show-after عبر CSS animation-delay. */
                <div className="mds-context-bar-loading" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <Skeleton key={i} variant="body" className="mds-context-bar-loading-row" />
                  ))}
                </div>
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
          {/* R4-3 (العين الجديدة): the first open with NOTHING to show — no
              results yet, no recents — was a dark scrim with not one word
              in it. A light guidance line names what the field searches;
              real content (states, results, recents) replaces it the
              moment it exists. */}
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

/** The recent row (K1.3): the history icon 20, the text, the remove —
 *  the host stores the list, not us. R2-S5 (العين الجديدة): the remove
 *  is the CALM Phosphor X (no disc) in text-secondary — never the
 *  field's own x-circle fill, so a row's delete never reads as the
 *  field's clear; its SR label names the row it removes. */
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
          aria-label={t('sr.removeRecent', { text })}
          {...removePress}
        >
          <CloseIcon size={20} />
        </button>
      ) : null}
    </div>
  );
}

