/**
 * PriceTierBuilder.tsx — the quantity price-tier builder
 * (BATCH2-SPECS §1.14).
 *
 * - The LIST: a Surface of size.row-plain rows — one per tier: the
 *   range title `body-strong` at the start («1 إلى 9 عبوات» /
 *   «50 فما فوق») and `Money` md at the end; the press opens the
 *   tier's edit sheet. The prices are price-list data, not the
 *   project's financial amounts: a nested visible visibility scope
 *   keeps them SHOWN even when the app hides amounts (§1.14-6).
 * - Below the surface (layout.surface-to-surface) the «أضف شريحة»
 *   secondary Button with the plus icon — it disappears when the tail
 *   is open («فما فوق» cannot be extended: adding would move it off
 *   the last position, criterion 2's own consequence; the
 *   PhotoUploader's max-add precedent). EMPTY list: ONE row without a
 *   range — «أضف أول شريحة» — instead of the surface.
 * - THE SHEET (a form sheet per 1.7 ت6/ت7 — 92%, surface background,
 *   the fields directly on it; §1.14's "50%" yields to the addendum's
 *   standing edit-sheet rule): the PRICE first (ت8: the amount is the
 *   first field of any creation sheet), then «من كمية» LOCKED (tier 1
 *   = 1; others = the previous «إلى» + 1, filled automatically —
 *   criterion 1), then «إلى كمية» (empty = «فما فوق», the LAST tier
 *   only — criterion 2; «إلى» below «من» fails with «اكتب كمية أكبر
 *   من <من>», an empty end on a non-last tier with «اكتب نهاية هذه
 *   الشريحة»), and the ActionBar «احفظ الشريحة». The sheet header
 *   carries the delete IconButton (Sheet's headerActions) — the
 *   destructive press routes through ConfirmSheet (BRIEF 12.x); the
 *   delete recalculates the following tiers' «من» (criterion 3).
 * - Every change reports the NORMALIZED list through onChange (the
 *   froms recomputed; no overlap and no gap by construction).
 * - Screen reader: the row's name is «من <من> إلى <إلى> <الوحدة>،
 *   <المبلغ بالكلمات>» (the price through formatMoney's aria words).
 */
import { useRef, useState } from 'react';
import { t, getMoneyTexts } from '../../i18n/ar';
import { PlusIcon, TrashIcon } from '../../icons';
import { formatMoney } from '../../lib/format-money';
import { AmountVisibilityProvider } from '../../lib/amount-visibility';
import { ActionBar } from '../ActionBar/index';
import { AmountField } from '../AmountField/index';
import { Button } from '../Button/index';
import { ConfirmSheet } from '../ConfirmSheet/index';
import { IconButton } from '../IconButton/index';
import { Money } from '../Money/index';
import { Sheet } from '../Sheet/index';
import { Skeleton } from '../Skeleton/index';
import { Surface } from '../Surface/index';
import { TextField } from '../TextField/index';
import type { PriceTier, PriceTierBuilderProps } from './PriceTierBuilder.types';
import './PriceTierBuilder.css';

/** from₁ = 1; fromₙ = toₙ₋₁ + 1 — computed, never trusted (criterion 1). */
function normalize(items: readonly PriceTier[]): PriceTier[] {
  let previousEnd = 0;
  return items.map((tier) => {
    const from = Math.max(1, previousEnd + 1);
    previousEnd = tier.to ?? from;
    return { ...tier, from };
  });
}

const DIGITS = /\D+/g;

function parseQuantity(raw: string): number | undefined {
  const cleaned = raw.replace(DIGITS, '');
  if (!cleaned) return undefined;
  const parsed = Number.parseInt(cleaned, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** The target of the open sheet: a tier's index, or 'new'. */
type EditTarget = number | 'new';

export function PriceTierBuilder({
  label,
  unit,
  items,
  onChange,
  disabled = false,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: PriceTierBuilderProps) {
  const tiers = normalize(items);
  const [editTarget, setEditTarget] = useState<EditTarget | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  /** The sheet's own fields: the end quantity (raw digits) and the
   *  price (AmountField's raw string). */
  const [toValue, setToValue] = useState('');
  const [priceValue, setPriceValue] = useState('');
  const [toError, setToError] = useState<string | undefined>(undefined);
  const [priceError, setPriceError] = useState(false);
  /** Mints ids for tiers the builder itself adds (the app can remap). */
  const nextTierId = useRef(0);

  const isLastSlot =
    editTarget === 'new' || (typeof editTarget === 'number' && editTarget === tiers.length - 1);
  const lockedFrom =
    editTarget === 'new'
      ? (tiers.length > 0 && tiers[tiers.length - 1]?.to !== undefined
        ? (tiers[tiers.length - 1]?.to as number) + 1
        : 1)
      : (typeof editTarget === 'number' ? tiers[editTarget]?.from ?? 1 : 1);

  /** Opening a target seeds the sheet's fields from the tier at press
   *  time — no effect, no reseed mid-edit. */
  const openSheet = (target: EditTarget): void => {
    const tier = typeof target === 'number' ? tiers[target] : undefined;
    setToValue(tier?.to !== undefined ? String(tier.to) : '');
    setPriceValue(tier && tier.price !== null && tier.price !== undefined ? String(tier.price) : '');
    setToError(undefined);
    setPriceError(false);
    setConfirmDelete(false);
    setEditTarget(target);
  };

  const closeSheet = (): void => {
    setEditTarget(null);
    setConfirmDelete(false);
  };

  const sheetTitle = editTarget === 'new' ? t('tier.addRow') : t('tier.editRow');

  const validate = (): { to?: number; ok: boolean } => {
    const parsed = parseQuantity(toValue);
    if (parsed === undefined) {
      // Empty end: «فما فوق» — the LAST slot only (criterion 2).
      setToError(isLastSlot ? undefined : t('tier.errorNeedEnd'));
      setPriceError(priceValue === '' || Number(priceValue) <= 0);
      return { ok: false };
    }
    if (parsed <= lockedFrom) {
      setToError(t('tier.errorBelow', { min: lockedFrom }));
      setPriceError(priceValue === '' || Number(priceValue) <= 0);
      return { ok: false };
    }
    if (priceValue === '' || Number(priceValue) <= 0) {
      setToError(undefined);
      setPriceError(true);
      return { ok: false };
    }
    setToError(undefined);
    setPriceError(false);
    return { to: parsed, ok: true };
  };

  const save = (): void => {
    const { to, ok } = validate();
    if (!ok || editTarget === null) return;
    const price = Number(priceValue);
    let next: PriceTier[];
    if (editTarget === 'new') {
      nextTierId.current += 1;
      next = [
        ...tiers,
        { value: `tier-${nextTierId.current}`, from: 1, to, price },
      ];
    } else {
      next = tiers.map((tier, index) =>
        index === editTarget ? { ...tier, to, price } : tier);
    }
    onChange?.(normalize(next));
    closeSheet();
  };

  const remove = (): void => {
    if (editTarget === null || editTarget === 'new') return;
    const next = tiers.filter((_, index) => index !== editTarget);
    onChange?.(normalize(next));
    closeSheet();
  };

  const rangeTitle = (tier: PriceTier): string => (
    tier.to === undefined
      ? t('tier.rangeUp', { from: tier.from })
      : `${t('tier.range', { from: tier.from, to: tier.to })} ${unit}`
  );

  const rowName = (tier: PriceTier): string => {
    const range = tier.to === undefined
      ? t('tier.srRangeUp', { from: tier.from })
      : `${t('tier.srRange', { from: tier.from, to: tier.to })} ${unit}`;
    const price = formatMoney(tier.price, { texts: getMoneyTexts() }).aria;
    return t('tier.srRow', { range, price });
  };

  const tailOpen = tiers.length > 0 && tiers[tiers.length - 1]?.to === undefined;
  const classes = [
    'mds-price-tier',
    /* The state modifier rides the non-idle states only (its CSS rules
     * are real; idle is the unmodified base — the registry's rule). */
    state !== 'idle' ? `mds-price-tier--${state}` : '',
    disabled ? 'mds-price-tier--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={classes}
      role="group"
      aria-label={label}
      aria-busy={state === 'loading' || undefined}
      data-ds-check="price-tier-builder"
      {...rest}
    >
      {/* The prices are price-list data, not the project's financial
          amounts — a nested visible scope keeps them shown (§1.14-6). */}
      <AmountVisibilityProvider hidden={false}>
        {state === 'loading' ? (
          <div className="mds-price-tier-loading" aria-busy="true">
            {[0, 1, 2].map((row) => (
              <div key={row} className="mds-price-tier-skeleton">
                <Skeleton variant="body" />
                <Skeleton variant="caption" />
              </div>
            ))}
          </div>
        ) : tiers.length === 0 ? (
          <button
            type="button"
            className="mds-price-tier-row mds-price-tier-row--add-first"
            disabled={disabled}
            aria-label={t('tier.addFirst')}
            onClick={() => openSheet('new')}
          >
            <PlusIcon size={20} className="mds-price-tier-row-icon" />
            <span className="mds-price-tier-row-text mds-type-body">{t('tier.addFirst')}</span>
          </button>
        ) : (
          <Surface>
            {tiers.map((tier, index) => (
              <button
                key={tier.value}
                type="button"
                className="mds-price-tier-row"
                disabled={disabled}
                aria-label={rowName(tier)}
                data-ds-check={index === 0 ? 'price-tier-row' : undefined}
                onClick={() => openSheet(index)}
              >
                <span className="mds-price-tier-row-text mds-type-body-strong">
                  {rangeTitle(tier)}
                </span>
                <Money value={tier.price} />
              </button>
            ))}
          </Surface>
        )}
      </AmountVisibilityProvider>
      {state === 'idle' && tiers.length > 0 && !tailOpen ? (
        <Button
          variant="secondary"
          className="mds-price-tier-add"
          disabled={disabled}
          leading={<PlusIcon size={20} />}
          onPress={() => openSheet('new')}
        >
          {t('tier.addRow')}
        </Button>
      ) : null}

      {editTarget !== null ? (
        <Sheet
          variant="form"
          label={sheetTitle}
          headerActions={
            editTarget !== 'new' ? (
              <IconButton
                label={t('tier.deleteRow')}
                onPress={() => setConfirmDelete(true)}
              >
                <TrashIcon size={24} />
              </IconButton>
            ) : undefined
          }
          onDismiss={closeSheet}
        >
          <div className="mds-price-tier-sheet">
            {/* ت8: the amount is the FIRST field of any creation sheet. */}
            <AmountField
              label={t('tier.price')}
              value={priceValue}
              state={priceError ? 'error' : 'idle'}
              onChange={(value) => {
                setPriceValue(value);
                setPriceError(false);
              }}
            />
            <TextField
              label={t('tier.from')}
              value={String(lockedFrom)}
              disabled
              inputMode="numeric"
            />
            <TextField
              label={t('tier.to')}
              value={toValue}
              state={toError ? 'error' : 'idle'}
              caption={toError ?? (isLastSlot ? t('tier.upTo') : undefined)}
              inputMode="numeric"
              onChange={(value) => {
                setToValue(value);
                setToError(undefined);
              }}
            />
            <ActionBar label={t('tier.saveRow')} onPress={save} />
          </div>
        </Sheet>
      ) : null}
      {confirmDelete ? (
        <ConfirmSheet
          label={t('tier.confirmTitle')}
          caption={t('tier.confirmCaption')}
          value={t('tier.deleteRow')}
          onPress={remove}
          onDismiss={() => setConfirmDelete(false)}
        />
      ) : null}
    </div>
  );
}
