/**
 * LineItemRow — a sale-form line (MANAGE-COMPONENTS-SPECS §2.5).
 *
 * - The row rides size.row-with-mark (72) with row-padding-inline/block,
 *   inside the «البنود» Surface the caller composes.
 * - Line 1: the description `body-strong` one line clipped with «…», and
 *   at the END the edit IconButton (edit 20, text-secondary) on a 48
 *   touch zone. The row itself presses (ح03) — both paths open the P-62
 *   sheet through onEdit, each firing ONCE: the icon and the editor stop
 *   the pointerdown from bubbling into the row press, so presses never
 *   double (ق3).
 * - Line 2: the QuantityStepper (integer now — the fractional option is
 *   MA3, «يُكمَّل بعد الدمج») with the unit word, and the optional end
 *   caption in text-secondary.
 * - Locked: no stepper and no edit icon — the quantity text with the
 *   unit rides in `body`, the whole line text-secondary, and the press
 *   reports onLockedPress ONCE (ق1: no input element exists).
 * - NO delete anywhere in the row (ق2): the delete lives in the P-62
 *   sheet (the owner's order 2026-11-30).
 * - Screen reader: the row «<الوصف>، الكمية <القيمة> <الوحدة>»; the edit
 *   button «تعديل، <الوصف>»; the locked line adds «للقراءة فقط».
 */
import { t } from '../../i18n/ar';
import { EditIcon, FieldErrorIcon } from '../../icons';
import { IconButton } from '../IconButton/index';
import { QuantityStepper } from '../QuantityStepper/index';
import { usePress } from '../../lib/use-press';
import type { LineItemRowProps } from './LineItemRow.types';
import './LineItemRow.css';

/** Stops the press from reaching the row handler (ق3, single fire). */
function stopPointer(event: React.SyntheticEvent) {
  event.stopPropagation();
}

export function LineItemRow({
  label,
  quantity,
  onQuantityChange,
  unit,
  caption,
  onEdit,
  locked = false,
  onLockedPress,
  error,
  className,
  id,
  style,
  ref,
}: LineItemRowProps) {
  const { pressProps } = usePress({
    disabled: locked ? !onLockedPress : !onEdit,
    onPress: locked ? onLockedPress : onEdit,
  });
  const srQuantity = unit ? `${quantity} ${unit}` : `${quantity}`;
  return (
    <div
      data-ds-check="line-item-row"
      /* القرار 75(أ): the list-row marker for the Surface list hairline. */
      data-ds-row=""
      ref={ref}
      id={id}
      style={style}
      className={[
        'mds-line-item-row',
        locked ? 'mds-line-item-row--locked' : '',
        className ?? '',
      ].filter(Boolean).join(' ')}
    >
      <div className="mds-line-item-row-main" {...pressProps}>
        <div className="mds-line-item-row-line1">
          <span className="mds-line-item-row-label">{label}</span>
          {!locked && onEdit ? (
            <span className="mds-line-item-row-edit" onPointerDown={stopPointer} onClick={stopPointer}>
              <IconButton
                label={[t('manage.aEdit'), label].filter(Boolean).join(t('sr.listSeparator'))}
                onPress={onEdit}
                density="large"
              >
                <EditIcon size={20} weight="regular" />
              </IconButton>
            </span>
          ) : null}
        </div>
        <div className="mds-line-item-row-line2">
          {locked ? (
            <span className="mds-line-item-row-qtytext mds-type-body">
              {/* R2/18 (جولة الإصلاح 31/12/2026): «المعطّل يكرر اسم الصنف» —
                  الاسم في السطر الأول فوقه، فلا يعاد في سطر الكمية. */}
              {[`${t('lineItem.quantity')} ${srQuantity}`, t('sr.read_only')]
                .filter(Boolean)
                .join(t('sr.listSeparator'))}
            </span>
          ) : (
            <span className="mds-line-item-row-editor" onPointerDown={stopPointer} onClick={stopPointer}>
              <QuantityStepper
                label={t('lineItem.quantity')}
                value={quantity}
                onChange={onQuantityChange}
              />
              {unit ? <span className="mds-line-item-row-unit">{unit}</span> : null}
            </span>
          )}
          {caption && !locked ? (
            <span className="mds-line-item-row-caption">{caption}</span>
          ) : null}
        </div>
      </div>
      {error ? (
        <div className="mds-line-item-row-error mds-field-error-row" role="alert">
          <FieldErrorIcon size={16} weight="bold" />
          <span className="mds-type-caption-strong">{error}</span>
        </div>
      ) : null}
    </div>
  );
}
