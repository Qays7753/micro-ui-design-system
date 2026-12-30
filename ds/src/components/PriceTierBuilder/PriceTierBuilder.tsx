/**
 * PriceTierBuilder.tsx — the quantity price-tier builder
 * (BATCH2-SPECS §1.14 + MARKET 2.1.11).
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
 *
 * MARKET 2.1.11 (A9) — the `from` model and the market limits:
 * - model="from": each tier is a START quantity at a unit price — the
 *   row reads «من 10 كراتين» (the unit form by the count rule: an
 *   integer 3–10 takes the plural, the rest the singular — spec 3.6
 *   through `unitForms`) with Money `detailed` at the end, and the
 *   rows stay sorted by quantity ALWAYS. The sheet: «من كمية»
 *   (numeric, up to 3 decimals — quantities can be fractional) LOCKED
 *   on the first tier (firstFrom = the minimum order, its caption says
 *   it), then «سعر {المعرّف}» — the AmountField carries the unit's
 *   defined form («سعر الكرتونة»); no «إلى» at all.
 * - Validation fires IMMEDIATELY on field exit (onBlur): the quantity
 *   under the previous tier's «اكتب كمية أكبر من {prev}», at/over the
 *   next tier's «اكتب كمية أقل من {next}», and a price above the
 *   previous tier's «سعر الوحدة هنا يجب ألا يزيد عن {prev}».
 * - minItems (the market: 2 — concept §8.3): under the floor the hint
 *   «أضف شريحتين على الأقل.» rides under the surface, and a tier's
 *   trash hides. maxItems (6): at it «أضف شريحة» disappears.
 * - lockStructure (S-02): prices-only editing — no add, no delete, no
 *   quantity change; the sheet carries the price alone.
 * - A firstFrom change from the app updates tier 1's start; when it
 *   reaches the second tier's start, the error rides UNDER THE SECOND
 *   ROW («اكتب كمية أكبر من {prev}») until the app fixes its order.
 */
import { useRef, useState } from 'react';
import { t, getMoneyTexts, pluralNouns } from '../../i18n/ar';
import { pluralAr } from '../../i18n/plural';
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

/** MARKET 2.1.11: the from-model quantity — digits with up to THREE
 *  decimals («2.5 كيلو»); everything else is refused by the parse. */
const FRACTION = /^\d+(?:\.\d{1,3})?$/;

function parseFromQuantity(raw: string): number | undefined {
  const cleaned = raw.trim().replace(/[,،]/g, '');
  if (!cleaned || !FRACTION.test(cleaned)) return undefined;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

/** The counted unit form (spec 3.6): an INTEGER 3–10 takes the plural,
 *  everything else (1, 2, 11+, fractions) the singular. */
function unitFormOf(
  quantity: number,
  unit: string,
  forms: PriceTierBuilderProps['unitForms'],
): string {
  if (!forms) return unit;
  return Number.isInteger(quantity) && quantity >= 3 && quantity <= 10
    ? forms.plural
    : forms.singular;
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
  model = 'range',
  firstFrom,
  minItems,
  maxItems,
  lockStructure = false,
  unitForms,
  className,
  id,
  style,
  ref,
  ...rest
}: PriceTierBuilderProps) {
  const fromModel = model === 'from';
  /* range: the chain (criterion 1). from: sorted by quantity ALWAYS,
   * tier 1's start = firstFrom when the app passes it (the minimum
   * order — locked). */
  const tiers = fromModel
    ? items
        .map((tier) => ({ ...tier, to: undefined }))
        .sort((a, b) => a.from - b.from)
        .map((tier, index) => (index === 0 && firstFrom !== undefined
          ? { ...tier, from: firstFrom }
          : tier))
    : normalize(items);
  const [editTarget, setEditTarget] = useState<EditTarget | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  /** The sheet's own fields: the end quantity (raw digits) and the
   *  price (AmountField's raw string). */
  const [toValue, setToValue] = useState('');
  const [fromValue, setFromValue] = useState('');
  const [priceValue, setPriceValue] = useState('');
  const [toError, setToError] = useState<string | undefined>(undefined);
  const [fromError, setFromError] = useState<string | undefined>(undefined);
  const [priceError, setPriceError] = useState<string | undefined>(undefined);
  /** Mints ids for tiers the builder itself adds (the app can remap). */
  const nextTierId = useRef(0);

  const atMax = maxItems !== undefined && tiers.length >= maxItems;
  const underMin = minItems !== undefined && tiers.length > 0 && tiers.length < minItems;

  const isLastSlot =
    !fromModel
    && (editTarget === 'new' || (typeof editTarget === 'number' && editTarget === tiers.length - 1));
  const lockedFrom =
    editTarget === 'new'
      ? (tiers.length > 0 && tiers[tiers.length - 1]?.to !== undefined
        ? (tiers[tiers.length - 1]?.to as number) + 1
        : 1)
      : (typeof editTarget === 'number' ? tiers[editTarget]?.from ?? 1 : 1);
  /** MARKET 2.1.11: the from model's first tier — locked when the app
   *  pins the minimum order, and always untrashable. */
  const isFirstSlot = fromModel && (editTarget === 0
    || (editTarget === 'new' && tiers.length === 0));

  /** Opening a target seeds the sheet's fields from the tier at press
   *  time — no effect, no reseed mid-edit. */
  const openSheet = (target: EditTarget): void => {
    const tier = typeof target === 'number' ? tiers[target] : undefined;
    setToValue(tier?.to !== undefined ? String(tier.to) : '');
    setFromValue(tier ? String(tier.from) : '');
    setPriceValue(tier && tier.price !== null && tier.price !== undefined ? String(tier.price) : '');
    setToError(undefined);
    setFromError(undefined);
    setPriceError(undefined);
    setConfirmDelete(false);
    setEditTarget(target);
  };

  const closeSheet = (): void => {
    setEditTarget(null);
    setConfirmDelete(false);
  };

  const sheetTitle = editTarget === 'new' ? t('tier.addRow') : t('tier.editRow');

  /** The from model's neighbours of the edited slot (sorted list). */
  const neighbours = (): { prev?: PriceTier; next?: PriceTier } => {
    if (editTarget === null || editTarget === 'new') return {};
    return { prev: tiers[editTarget - 1], next: tiers[editTarget + 1] };
  };

  /** MARKET 2.1.11: the exit validation — quantity against the
   *  neighbours, price against the previous tier's price (the unit
   *  price may only DROP as the quantity grows). */
  const validateFromQuantity = (): number | undefined => {
    const parsed = parseFromQuantity(fromValue);
    if (parsed === undefined) {
      setFromError(t('tier.errorNeedStart'));
      return undefined;
    }
    const { prev, next } = neighbours();
    if (prev && parsed <= prev.from) {
      setFromError(t('tier.errorAbovePrev', { n: prev.from }));
      return undefined;
    }
    if (next && parsed >= next.from) {
      setFromError(t('tier.errorBelowNext', { n: next.from }));
      return undefined;
    }
    setFromError(undefined);
    return parsed;
  };

  const validateFromPrice = (): number | undefined => {
    const price = Number(priceValue);
    if (priceValue === '' || !Number.isFinite(price) || price <= 0) {
      setPriceError(t('amount.biggerThanZero'));
      return undefined;
    }
    const { prev } = neighbours();
    if (prev && price > Number(prev.price)) {
      setPriceError(t('tier.errorPriceAbove', { price: formatMoney(prev.price, { texts: getMoneyTexts() }).display }));
      return undefined;
    }
    setPriceError(undefined);
    return price;
  };

  const validate = (): { to?: number; ok: boolean } => {
    if (fromModel) {
      const parsed = validateFromQuantity();
      const price = validateFromPrice();
      return { ok: parsed !== undefined && price !== undefined };
    }
    const parsed = parseQuantity(toValue);
    if (parsed === undefined) {
      // Empty end: «فما فوق» — the LAST slot only (criterion 2).
      setToError(isLastSlot ? undefined : t('tier.errorNeedEnd'));
      setPriceError(priceValue === '' || Number(priceValue) <= 0 ? t('amount.biggerThanZero') : undefined);
      return { ok: false };
    }
    if (parsed <= lockedFrom) {
      setToError(t('tier.errorBelow', { min: lockedFrom }));
      setPriceError(priceValue === '' || Number(priceValue) <= 0 ? t('amount.biggerThanZero') : undefined);
      return { ok: false };
    }
    if (priceValue === '' || Number(priceValue) <= 0) {
      setToError(undefined);
      setPriceError(t('amount.biggerThanZero'));
      return { ok: false };
    }
    setToError(undefined);
    setPriceError(undefined);
    return { to: parsed, ok: true };
  };

  const save = (): void => {
    if (fromModel) {
      const from = validateFromQuantity();
      const price = validateFromPrice();
      if (from === undefined || price === undefined || editTarget === null) return;
      let next: PriceTier[];
      if (editTarget === 'new') {
        nextTierId.current += 1;
        next = [...tiers, { value: `tier-${nextTierId.current}`, from: 1, price }];
      } else {
        next = tiers.map((tier, index) =>
          index === editTarget ? { ...tier, from, price } : tier);
      }
      // Sorted by quantity ALWAYS (2.1.11) — and tier 1 keeps its
      // pinned minimum order.
      next = next.sort((a, b) => a.from - b.from)
        .map((tier, index) => (index === 0 && firstFrom !== undefined ? { ...tier, from: firstFrom } : tier));
      onChange?.(next);
      closeSheet();
      return;
    }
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
    if (editTarget === null || editTarget === 'new' || (fromModel && editTarget === 0)) return;
    const next = tiers.filter((_, index) => index !== editTarget);
    onChange?.(fromModel
      ? next.sort((a, b) => a.from - b.from)
      : normalize(next));
    closeSheet();
  };

  const rangeTitle = (tier: PriceTier): string => {
    if (fromModel) {
      return t('tier.fromRow', { from: tier.from, unit: unitFormOf(tier.from, unit, unitForms) });
    }
    return tier.to === undefined
      ? t('tier.rangeUp', { from: tier.from })
      : `${t('tier.range', { from: tier.from, to: tier.to })} ${unit}`;
  };

  const rowName = (tier: PriceTier): string => {
    if (fromModel) {
      const range = t('tier.fromRow', { from: tier.from, unit: unitFormOf(tier.from, unit, unitForms) });
      const price = formatMoney(tier.price, { texts: getMoneyTexts() }).aria;
      return t('tier.srRow', { range, price });
    }
    const range = tier.to === undefined
      ? t('tier.srRangeUp', { from: tier.from })
      : `${t('tier.srRange', { from: tier.from, to: tier.to })} ${unit}`;
    const price = formatMoney(tier.price, { texts: getMoneyTexts() }).aria;
    return t('tier.srRow', { range, price });
  };

  /** MARKET 2.1.11: a row's error — the second tier when the app's
   *  minimum-order change reached it (its start is not above the row
   *  before it). */
  const rowError = (index: number): string | undefined => {
    if (!fromModel || index === 0) return undefined;
    const previous = tiers[index - 1];
    const current = tiers[index];
    if (previous && current && current.from <= previous.from) {
      return t('tier.errorAbovePrev', { n: previous.from });
    }
    return undefined;
  };

  const tailOpen = !fromModel && tiers.length > 0 && tiers[tiers.length - 1]?.to === undefined;
  const classes = [
    'mds-price-tier',
    /* الحارس (فحص المكوّنات 25/12/2026): صنفا الحالة والتعطيل على الجذر
     * كانا ميتين — لا قاعدة لهما في CSS قط (الأشكال الحية على الأبناء:
     * price-tier-loading/-skeleton عند التحميل) — فحُذفا. */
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
            disabled={disabled || lockStructure}
            aria-label={t('tier.addFirst')}
            onClick={() => openSheet('new')}
          >
            <PlusIcon size={20} className="mds-price-tier-row-icon" />
            <span className="mds-price-tier-row-text mds-type-body">{t('tier.addFirst')}</span>
          </button>
        ) : (
          <Surface>
            {tiers.map((tier, index) => (
              <div key={tier.value} className="mds-price-tier-row-wrap">
                <button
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
                {rowError(index) ? (
                  <span className="mds-price-tier-row-error mds-type-caption">{rowError(index)}</span>
                ) : null}
              </div>
            ))}
          </Surface>
        )}
      </AmountVisibilityProvider>
      {underMin ? (
        <span className="mds-price-tier-min-hint mds-type-caption" role="status">
          {t('tier.minItemsHint', { count: pluralAr(minItems!, pluralNouns.tiers) })}
        </span>
      ) : null}
      {state === 'idle' && !lockStructure && !tailOpen && !atMax && tiers.length > 0 ? (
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
        /* 12-sheet-or-page (الجولة 4 البند 6): من يكتب — شاشة كتابة
         *  كاملة size="full" و✕ (SHEETS.md §5: PriceTierBuilder شاشة
         *  كتابة). متغير form المهجور زال. */
        <Sheet
          size="full"
          label={sheetTitle}
          headerActions={
            editTarget !== 'new' && !lockStructure && !isFirstSlot
            && !(minItems !== undefined && tiers.length <= minItems) ? (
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
            {/* ت8: the amount is the FIRST field of any creation sheet.
                The exit validation rides the wrapper's blur — focus
                events bubble, and AmountField itself stays untouched. */}
            <span
              className="mds-price-tier-price-wrap"
              onBlur={fromModel ? validateFromPrice : undefined}
            >
              <AmountField
                label={fromModel && unitForms
                  ? t('tier.priceOfUnit', { unit: unitForms.defined })
                  : t('tier.price')}
                value={priceValue}
                state={priceError ? 'error' : 'idle'}
                caption={priceError}
                onChange={(value) => {
                  setPriceValue(value);
                  setPriceError(undefined);
                }}
              />
            </span>
            {fromModel ? (
              <TextField
                label={t('tier.from')}
                value={isFirstSlot && firstFrom !== undefined ? String(firstFrom) : fromValue}
                disabled={isFirstSlot || lockStructure}
                inputMode="decimal"
                state={fromError ? 'error' : 'idle'}
                caption={fromError
                  ?? (isFirstSlot && firstFrom !== undefined ? t('tier.firstFromCaption') : undefined)}
                onChange={(value) => {
                  setFromValue(value);
                  setFromError(undefined);
                }}
                onBlur={validateFromQuantity}
              />
            ) : (
              <>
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
              </>
            )}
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
