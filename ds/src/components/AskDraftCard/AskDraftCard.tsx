/**
 * AskDraftCard.tsx — the confirmation card of an Ask action
 * (MICRO-ASK-CHAT-1.0 §5, decision 84's first new component; decision 6's
 * irreversible shape; decision 8's receipt — the amount never flies, the
 * card folds to the receipt and the app owns the landing).
 *
 * - GENERAL: the card does NOT know the action's kind, never saves, and
 *   the state is the app's. «نعم» spoken or written never confirms —
 *   the button alone does (§5.3). Two quick presses = ONE call (ك8): the
 *   presses inside motion.response-max-ms are one intent, then the app's
 *   own state (sending) quiets the button — the guard is documented in
 *   SPEC.md §12.
 * - The amount displays through Money with `direction` passed from the
 *   app: the card writes no color and no sign of its own.
 * - §5.1 anatomy: surface + border.field + radius.lg + padding 16, no
 *   shadow; the header (icon 20, title label-strong, StatusBadge at the
 *   end); the ONE prominent value (Money lg for a number — the hero 40
 *   of §5.1 is prepared but blocked by Money's own cascade bug, item
 *   193 in DIAGNOSIS-PHONE; the switch is one line when it lands — or
 *   title-section up to two lines for a string); the rows (label
 *   text-secondary at the start, value body-strong at the end, wrapping,
 *   40 high — 48 while pressed, line-table between; the first four when
 *   more than five, the missing and the uncertain ALWAYS visible);
 *   «تأكيد» primary md at the card's full width; «تعديل» + «إلغاء» text
 *   buttons, 48, equal widths under it.
 * - §5.2: the missing row paints the whole row status-waiting-bg edge to
 *   edge (no rounding of its own — the flat band runs into the card's
 *   walls) with «اختر» + the arrow, and the card's BADGE reads «ناقص»
 *   (never «لم يُحفظ» while a row is missing); it blocks the confirm
 *   (the button becomes «أكمل الناقص» and opens the first missing); the
 *   uncertain row shows its value with «تأكّد منه» in status-waiting-fg
 *   under it and never blocks. The color is never alone — a word
 *   always rides it.
 * - §5.3 states: pending («لم يُحفظ») · editing (the value becomes an
 *   AmountField, every row opens its tool, «تم» + «تراجع عن التعديل») ·
 *   sending («يحفظ…», nothing pressable, the spinner rides Button's own
 *   pending-delay) · failed («لم يكتمل الحفظ. لم يتغير شيء في أرقامك.»,
 *   no shake) · unknown («لم نتأكد» + «انقطع الاتصال. نتحقق هل حُفظت.» —
 *   «لم يُحفظ» is NEVER shown before the check; the button «تحقّق») ·
 *   offline («لا يوجد اتصال…», the confirm disabled — it works again by
 *   itself when the connection returns and never confirms alone) · the
 *   five receipt states below.
 * - §5.4 the receipt: size.row-with-mark (72), the 32 mark (done circle
 *   + check-draw for saved; the neutral gray marks for the rest), title
 *   + amount in body-strong, the sub-line, «تراجع» at the end (saved
 *   only — it stays while the conversation is open; the held/expired
 *   receipts carry «افتحها»/«جهّزها» instead). The receipt's press opens
 *   the motion itself (onPress).
 * - §5.5 irreversible (decision 6, a lab-only shape): the «لم يُنفَّذ»
 *   badge, the warning line, the action's OWN words on a danger button
 *   (actionLabel — never a bare «تأكيد»), «لا، ارجع» instead of «إلغاء»,
 *   and ConfirmSheet before the call; after it a receipt WITHOUT
 *   «تراجع». SlideToConfirm is never used here (its contract is the
 *   driver's alone).
 * - §5.6 items: several actions in one card — the rows slot becomes the
 *   items list (icon + name + line + amount); the first five when more
 *   than five + «كل الأشياء ({count})»; «تأكيد الكل ({count})» says the
 *   count; the partial save paints every row with its own result and the
 *   button says «أعد محاولة الباقي»; the irreversible never joins a
 *   group; no amount total in the header (in and out live together).
 * - §5.7 motion: the appear rides duration.md (opacity + 8 shift);
 *   pending↔editing swaps the content through the presence channel (the
 *   card never jumps from its place); a value changed after an edit
 *   flashes (motion.value.flash) on the value ALONE; saved folds to the
 *   receipt through presence.reflow with the mark's check-draw; failed
 *   shows the line with NO shake.
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { ClockIcon, HistoryIcon, RetryIcon, RecordingDoneIcon, CloseIcon, DangerIcon, ForwardIcon, ToneDoneIcon, ToneProblemIcon } from '../../icons';
import { IsolatedText } from '../../lib/isolate';
import { getToken } from '../../tokens/tokens';
import { AmountField } from '../AmountField/index';
import { Button } from '../Button/index';
import { ConfirmSheet } from '../ConfirmSheet/index';
import { Money } from '../Money/index';
import { StatusBadge } from '../StatusBadge/index';
import type {
  AskDraftCardProps,
  AskDraftCardState,
  AskDraftItem,
  AskDraftItemState,
  AskDraftRow,
} from './AskDraftCard.types';
import './AskDraftCard.css';

/** ك8 (SPEC §12): the presses inside the response window are ONE intent;
 *  the app's own state (sending) quiets the button after it. */
const DOUBLE_PRESS_WINDOW_MS = getToken('motion.response-max-ms');

/** The five states that fold the card into its receipt (§5.4). */
const RECEIPT_STATES: readonly AskDraftCardState[] = ['saved', 'cancelled', 'undone', 'held', 'expired'];

/** The rows' fold: the first four when more than five — the missing and
 *  the uncertain rows stay visible ALWAYS (§5.1), and with them the rows
 *  marked `keep` (ASK-2 §4 item 6: «الباقي» and «الموعد» are never folded). */
const ROWS_SHOWN = 4;
/** The items' fold: the first five when more than five (§5.6). */
const ITEMS_SHOWN = 5;

/** The receipt's mark by state (§5.4): the done circle for saved; the
 *  gray neutral marks for the rest. */
function ReceiptMark({ state }: { state: AskDraftCardState }) {
  const done = state === 'saved';
  const icon =
    state === 'cancelled' ? <CloseIcon size={24} /> :
    state === 'undone' ? <HistoryIcon size={24} /> :
    state === 'held' ? <ClockIcon size={20} /> :
    state === 'expired' ? <RetryIcon size={20} /> :
    <RecordingDoneIcon size={24} />;
  return (
    <span className={done ? 'mds-ask-draft-mark mds-ask-draft-mark--done' : 'mds-ask-draft-mark'} aria-hidden="true">
      {icon}
    </span>
  );
}

export function AskDraftCard({
  title,
  icon,
  value,
  direction,
  rows,
  items,
  state = 'pending',
  irreversible = false,
  actionLabel,
  note,
  onChange,
  onPress,
  onEdit,
  onCancel,
  onUndo,
  previous,
  className,
  id,
  style,
  ref,
  ...rest
}: AskDraftCardProps) {
  /* §5.5: ConfirmSheet carries the irreversible call — the sheet's own
   * confirm is the ONLY path to onPress there. */
  const [confirmOpen, setConfirmOpen] = useState(false);
  /* ك8: the double-press guard — the presses inside the response window
   * are one intent (SPEC §12). */
  const lastFire = useRef(0);
  /* §5.7: a value changed after an edit flashes on the value ALONE — the
   * one-shot key re-mounts the flash span on every change. */
  const prevValue = useRef<typeof value>(value);
  const [valueKey, setValueKey] = useState(0);
  useEffect(() => {
    if (prevValue.current !== value) {
      prevValue.current = value;
      setValueKey((k) => k + 1);
    }
  }, [value]);

  const isReceipt = RECEIPT_STATES.includes(state);
  const list: AskDraftRow[] | AskDraftItem[] = items ?? rows ?? [];
  const missingRow = (rows ?? []).find((r) => r.state === 'missing');
  const missingItem = (items ?? []).find((i: AskDraftItem) => i.state === 'missing');
  const hasMissing = Boolean(missingRow ?? missingItem);
  const savedSome = (items ?? []).some((i: AskDraftItem) => i.state === 'saved');
  const failedSome = (items ?? []).some((i: AskDraftItem) => i.state === 'failed');
  const nothingPressable = state === 'sending';

  /* §5.6: the partial save — every row carries its own result and the
   * button says «أعد محاولة الباقي» (nothing saved is re-saved). */
  const partial = Boolean(items && savedSome && failedSome);

  /* The primary button's words by state (§5.3/§5.6/§5.5) — the label
   * carries the state's meaning, never a color alone. */
  let primaryLabel: string;
  if (state === 'sending') {
    primaryLabel = t('askDraft.saving');
  } else if (state === 'editing') {
    primaryLabel = t('askDraft.done');
  } else if (state === 'unknown') {
    primaryLabel = t('askDraft.verify');
  } else if (partial) {
    primaryLabel = t('askDraft.retryRest');
  } else if (state === 'failed') {
    primaryLabel = t('ask.retry');
  } else if (hasMissing) {
    primaryLabel = t('askDraft.completeMissing');
  } else if (previous && state === 'pending') {
    primaryLabel = t('askDraft.recordSecond');
  } else if (items) {
    primaryLabel = t('askDraft.confirmAll').replace('{count}', String(items.length));
  } else if (irreversible) {
    primaryLabel = actionLabel ?? t('askDraft.confirm');
  } else {
    primaryLabel = t('askDraft.confirm');
  }

  /* The primary press: the missing opens the FIRST missing row's tool
   * (§5.2); the irreversible opens ConfirmSheet (§5.5); the receipt's
   * body opens the motion (§5.4); the rest call onPress — once per
   * intent (ك8). */
  const firePrimary = () => {
    if (nothingPressable) return;
    const now = Date.now();
    if (now - lastFire.current < DOUBLE_PRESS_WINDOW_MS) return;
    lastFire.current = now;
    if (hasMissing) {
      (missingRow ?? missingItem)?.onPress?.();
      return;
    }
    if (irreversible && state !== 'saved') {
      setConfirmOpen(true);
      return;
    }
    onPress?.();
  };

  /* §5.3/§5.2/§5.6: the badge by state — a MISSING row carries «ناقص»
 *   (§5.2: the word rides the waiting tone, never «لم يُحفظ» while
 *   something is missing); the partial save carries the problem-tone
 *   «لم يُحفظ» (a word always rides the color). The unknown NEVER shows
 *   «لم يُحفظ» before the check — «لم نتأكد» alone. */
  const badge = (() => {
    if (partial) {
      return { tone: 'problem' as const, label: t('askDraft.badgeUnsaved') };
    }
    if (irreversible && state === 'pending') {
      return { tone: 'waiting' as const, label: t('askDraft.badgeNotDone') };
    }
    switch (state) {
      case 'pending':
      case 'sending':
      case 'offline':
        return hasMissing
          ? { tone: 'waiting' as const, label: t('askDraft.badgeMissing') }
          : { tone: 'waiting' as const, label: t('askDraft.badgeUnsaved') };
      case 'editing':
        return { tone: 'info' as const, label: t('askDraft.badgeEditing') };
      case 'failed':
        return { tone: 'problem' as const, label: t('askDraft.badgeUnsaved') };
      case 'unknown':
        return { tone: 'waiting' as const, label: t('askDraft.badgeUnknown') };
      case 'saved':
      case 'cancelled':
      case 'undone':
      case 'held':
      case 'expired':
        return undefined;
    }
    return undefined;
  })();

  /* §5.4: the receipt's sub-line — the saved receipt COMPOSES «حُفظ ·
   * {place}» from the app's note; the gray states take the note as
   * their whole line or their own words. */
  const receiptLine = (() => {
    if (note !== undefined) {
      return state === 'saved' ? `${t('askDraft.receiptSaved')} · ${note}` : note;
    }
    switch (state) {
      case 'saved': return t('askDraft.receiptSaved');
      case 'cancelled': return t('askDraft.receiptCancelled');
      case 'undone': return t('askDraft.receiptUndone');
      case 'held': return t('askDraft.receiptHeld');
      case 'expired': return t('askDraft.receiptExpired');
      default: return '';
    }
  })();

  /* The prominent value (§5.1): a NUMBER through Money with the app's
   * direction — no color, no sign, from this card; a STRING as text in
   * title-section, up to two lines. In editing the AMOUNT becomes an
   * AmountField whose edit reports through onChange (§5.3). A value
   * changed after an edit flashes on the value ALONE (§5.7). */
  const flashClass = valueKey > 0 ? 'mds-ask-draft-value--flash' : '';
  const renderValue = () => {
    if (value === undefined) return null;
    if (typeof value === 'number') {
      if (state === 'editing') {
        return (
          <div className="mds-ask-draft-value-field">
            <AmountField
              label={title}
              value={String(value)}
              onChange={onChange}
              disabled={nothingPressable}
            />
          </div>
        );
      }
      return (
        <div className={['mds-ask-draft-value mds-ask-draft-value--amount', flashClass].filter(Boolean).join(' ')} key={valueKey}>
          {/* §5.1: المبلغ بارز بـdisplay-hero 40 — size="hero" في Money
              (القرار 85 §8). البند 193 أُغلق بإصلاح الوكيل الأول
              (‏`.mds-money.mds-money--hero` بخصوصية 0,2,0 متأخرة) فتحقق
              الشرط الموثق في SPEC §12-1: التبديل من lg إلى hero بعد أن
              كان مقاس hero لا يُطبق (16px) — القياس الحي بعده 40. */}
          <Money value={value} size="hero" direction={direction} muted={state === 'cancelled' || state === 'undone' || state === 'expired'} />
        </div>
      );
    }
    return (
      <div className={['mds-ask-draft-value mds-ask-draft-value--text mds-type-title-section', flashClass].filter(Boolean).join(' ')} key={valueKey}>
        {value}
      </div>
    );
  };

  /* §5.1/§5.6: the fold — the first rows/items when the list is long;
   * the missing and the uncertain stay visible ALWAYS (in their list
   * order), and a row marked `keep` with them (ASK-2 §4 item 6). */
  const visible: (AskDraftRow | AskDraftItem)[] = [];
  let normalShown = 0;
  let foldedCount = 0;
  for (const row of list as (AskDraftRow | AskDraftItem)[]) {
    const keep = !items && 'keep' in row && row.keep === true;
    const review = row.state === 'missing' || row.state === 'uncertain' || keep;
    const limit = items ? ITEMS_SHOWN : ROWS_SHOWN;
    if (review || normalShown < limit) {
      visible.push(row);
      if (!review) normalShown += 1;
    } else {
      foldedCount += 1;
    }
  }
  const allKey = t(items ? 'askDraft.allThings' : 'askDraft.allDetails').replace('{count}', String(foldedCount));

  const rootClasses = [
    'mds-ask-draft-card',
    `mds-ask-draft-card--${state}`,
    irreversible ? 'mds-ask-draft-card--irreversible' : '',
    isReceipt ? 'mds-ask-draft-card--receipt' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  /* §5.4 — the receipt: 72 high, the mark, the title + amount, the
   * sub-line, and the trailing action. */
  if (isReceipt) {
    const trailing =
      state === 'saved' ? (
        onUndo ? <Button variant="text" size="sm" onPress={onUndo} disabled={nothingPressable}>{t('askDraft.undo')}</Button> : null
      ) : state === 'held' ? (
        <Button variant="text" size="sm" onPress={() => { lastFire.current = Date.now(); onPress?.(); }}>{t('askDraft.open')}</Button>
      ) : state === 'expired' ? (
        <Button variant="text" size="sm" onPress={() => { lastFire.current = Date.now(); onPress?.(); }}>{t('askDraft.prepare')}</Button>
      ) : null;
    return (
      <section
        ref={ref}
        id={id}
        style={style}
        className={rootClasses}
        data-ds-check="ask-draft-card"
        {...rest}
      >
        <div className="mds-ask-draft-receipt">
          <button type="button" className="mds-ask-draft-receipt-body" onClick={() => { lastFire.current = Date.now(); onPress?.(); }}>
            <ReceiptMark state={state} />
            <span className="mds-ask-draft-receipt-words">
              {/* §5.4/النموذج (.rc b): «العنوان والمبلغ type.body-strong»
               * على سطر واحد (72 حده الأدنى) — والسطر الثاني للسياق
               * وحده («حُفظ · درج الكاش»). المبلغ الطويل يلتف تحت
               * العنوان فلا يقص (ك13). */}
              <span className="mds-ask-draft-receipt-line">
                <span className="mds-ask-draft-receipt-title mds-type-body-strong">{title}</span>
                {value !== undefined ? (
                  typeof value === 'number' ? (
                    /* §2.6 (القرار 85): الإيصال يأخذ لونه — والمطفأة الرمادية
                     * للإيصالات الميتة وحدها (أُلغي/تراجعت/قديم — §5.3). */
                    <Money
                      value={value}
                      size="md"
                      direction={direction}
                      muted={state === 'cancelled' || state === 'undone' || state === 'expired'}
                    />
                  ) : (
                    <span className="mds-ask-draft-receipt-value mds-type-body-strong">{value}</span>
                  )
                ) : null}
              </span>
              <span className="mds-ask-draft-receipt-note mds-type-caption">{receiptLine}</span>
            </span>
          </button>
          {trailing}
        </div>
      </section>
    );
  }

  /* §5.1 — the open card. */
  const rowNodes = (listSlice: (AskDraftRow | AskDraftItem)[]) =>
    listSlice.map((row, i) => {
      const isItem = items !== undefined;
      const missing = row.state === 'missing';
      const uncertain = row.state === 'uncertain';
      const itemState = row.state as AskDraftItemState;
      const classes = [
        'mds-ask-draft-row',
        isItem ? 'mds-ask-draft-row--item' : '',
        missing ? 'mds-ask-draft-row--missing' : '',
        uncertain ? 'mds-ask-draft-row--uncertain' : '',
        itemState === 'saved' ? 'mds-ask-draft-row--saved' : '',
        itemState === 'failed' ? 'mds-ask-draft-row--failed' : '',
      ]
        .filter(Boolean)
        .join(' ');
      const inner = (
        <>
          {isItem && (row as AskDraftItem).icon ? (
            <span className="mds-ask-draft-row-icon" aria-hidden="true">{(row as AskDraftItem).icon}</span>
          ) : null}
          <span className="mds-ask-draft-row-words">
            <span className="mds-ask-draft-row-label">{row.label}</span>
            {isItem && (row as AskDraftItem).caption ? (
              <span className="mds-ask-draft-row-caption mds-type-caption"><IsolatedText text={(row as AskDraftItem).caption ?? ''} /></span>
            ) : null}
            {uncertain && row.value ? (
              <span className="mds-ask-draft-row-uncertain-note">
                <span className="mds-ask-draft-row-value mds-type-body-strong">{typeof row.value === 'string' ? <IsolatedText text={row.value} /> : row.value}</span>
                <span className="mds-ask-draft-confirm-note mds-type-caption">
                  {t('askDraft.confirmIt')}
                  <ForwardIcon size={16} />
                </span>
              </span>
            ) : null}
          </span>
          {missing ? (
            <span className="mds-ask-draft-row-missing-note mds-type-body-strong">
              {t('askDraft.choose')}
              <ForwardIcon size={16} />
            </span>
          ) : itemState === 'saved' ? (
            <span className="mds-ask-draft-row-result mds-ask-draft-row-result--saved mds-type-caption">
              <ToneDoneIcon size={14} />
              {t('askDraft.badgeSaved')}
            </span>
          ) : itemState === 'failed' ? (
            <span className="mds-ask-draft-row-result mds-ask-draft-row-result--failed mds-type-caption">
              <ToneProblemIcon size={14} />
              {t('askDraft.badgeUnsaved')}
            </span>
          ) : !uncertain && row.value ? (
            <span className="mds-ask-draft-row-value mds-type-body-strong">{typeof row.value === 'string' ? <IsolatedText text={row.value} /> : row.value}</span>
          ) : null}
        </>
      );
      const pressable = !nothingPressable && (row.onPress !== undefined || missing);
      return pressable ? (
        <button
          key={`${row.label}-${i}`}
          type="button"
          className={classes}
          onClick={() => row.onPress?.()}
          disabled={nothingPressable}
        >
          {inner}
        </button>
      ) : (
        <div key={`${row.label}-${i}`} className={classes} role="row">
          {inner}
        </div>
      );
    });

  return (
    <section
      ref={ref}
      id={id}
      style={style}
      className={rootClasses}
      data-ds-check="ask-draft-card"
      aria-busy={state === 'sending' || undefined}
      {...rest}
    >
      <div className="mds-ask-draft-body" data-ds-presence="entering" key={state === 'editing' ? 'editing' : 'view'}>
        <header className="mds-ask-draft-header">
          {icon ? <span className="mds-ask-draft-header-icon" aria-hidden="true">{icon}</span> : null}
          <span className="mds-ask-draft-title mds-type-label-strong">{title}</span>
          {badge ? <StatusBadge tone={badge.tone} label={badge.label} /> : null}
        </header>
        {renderValue()}
        {irreversible ? (
          <p className="mds-ask-draft-warning mds-type-body">
            <DangerIcon size={24} />
            {t('askDraft.warningIrreversible')}
          </p>
        ) : null}
        {state === 'failed' ? (
          <p className="mds-ask-draft-problem mds-type-body">
            <ToneProblemIcon size={14} />
            {t('askDraft.failedLine')}
          </p>
        ) : null}
        {state === 'unknown' ? (
          <p className="mds-ask-draft-note mds-type-body">
            {t('askDraft.unknownLine')}
          </p>
        ) : null}
        {state === 'offline' ? (
          <p className="mds-ask-draft-note mds-type-body">
            {t('askDraft.offlineLine')}
          </p>
        ) : null}
        {/* ASK-2 (6ج): المسجّلة قبلها، وتُضغط لفتحها. */}
        {previous && state === 'pending' ? (
          <button type="button" className="mds-ask-draft-previous" onClick={previous.onPress} disabled={!previous.onPress}>
            <HistoryIcon size={20} />
            <span className="mds-ask-draft-previous-words">
              <span className="mds-type-body-strong"><IsolatedText text={t('askDraft.previous', { time: previous.time })} /></span>
              <span className="mds-ask-draft-previous-line mds-type-caption">
                <IsolatedText text={previous.label} /> {previous.value}
              </span>
            </span>
            {previous.onPress ? <ForwardIcon size={16} /> : null}
          </button>
        ) : null}
        {list.length ? (
          <div className="mds-ask-draft-rows">
            {rowNodes(visible)}
            {foldedCount > 0 ? (
              <button type="button" className="mds-ask-draft-row mds-ask-draft-row--all" onClick={() => onPress?.()} disabled={nothingPressable}>
                <span className="mds-ask-draft-row-label">{allKey}</span>
                <ForwardIcon size={16} />
              </button>
            ) : null}
          </div>
        ) : null}
        {/* D3 + D8 (owner, 31/12/2026; R1/9): the irreversible action is the
            SOLID red button (danger, filled — the ConfirmSheet's own look),
            and it sits BELOW «رجوع»: stacked pairs keep the primary on top
            except this one. The reversible card keeps primary → secondaries. */}
        <div className={irreversible ? 'mds-ask-draft-actions mds-ask-draft-actions--irreversible' : 'mds-ask-draft-actions'}>
          {irreversible && onCancel ? (
            <div className="mds-ask-draft-secondaries">
              <Button variant="text" size="sm" onPress={onCancel} disabled={state === 'offline'}>
                {t('askDraft.back')}
              </Button>
            </div>
          ) : null}
          <Button
            variant={irreversible ? 'danger' : 'primary'}
            tone={irreversible ? 'filled' : undefined}
            size="md"
            onPress={firePrimary}
            loading={state === 'sending'}
            disabled={state === 'offline' || nothingPressable}
            className="mds-ask-draft-primary"
          >
            {primaryLabel}
          </Button>
          {state === 'editing' ? (
            <Button variant="text" size="sm" onPress={onCancel} className="mds-ask-draft-back">
              {t('askDraft.undoEdit')}
            </Button>
          ) : !irreversible && state !== 'sending' && state !== 'unknown' ? (
            <div className="mds-ask-draft-secondaries">
              {!irreversible && onEdit ? (
                <Button variant="text" size="sm" onPress={onEdit} disabled={state === 'offline'}>{t('askDraft.edit')}</Button>
              ) : null}
              {onCancel ? (
                <Button variant="text" size="sm" onPress={onCancel} disabled={state === 'offline'}>
                  {t('askDraft.cancel')}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      {irreversible && confirmOpen ? (
        <ConfirmSheet
          label={actionLabel ?? t('askDraft.confirm')}
          caption={t('askDraft.warningIrreversible')}
          value={actionLabel ?? t('askDraft.confirm')}
          onPress={() => {
            setConfirmOpen(false);
            onPress?.();
          }}
          onDismiss={() => setConfirmOpen(false)}
        />
      ) : null}
    </section>
  );
}
