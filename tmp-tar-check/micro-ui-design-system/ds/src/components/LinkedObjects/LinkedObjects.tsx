/**
 * LinkedObjects.tsx — the linked-objects strip (BATCH2-SPECS-ADDENDUM §3.6).
 *
 * - sm (the card): a horizontal scrolling row of chips (23.16 — hidden
 *   scrollbar, no arrows, no fades, the last chip keeping its 16 end
 *   padding). Each chip: size.chip tall, a hairline surface-edge border,
 *   r-full, the object's 16 type icon, 8, then the short title `label`.
 *   A chip press OPENS the object (the app mounts it in layer.sheet-2).
 *   No links registered: nothing renders (§3.6-4).
 * - md (the sheet): a `Section` «مرتبط بـ» over a `Surface` of
 *   size.row-plain rows — the same content with the object's StatusBadge
 *   at the end — and under it a compact secondary «اربط كائناً» button
 *   with the link icon, NO «+» (و-2 item 17, criterion 1). No links:
 *   the button rides alone (§3.6-4).
 * - The link sheet: SegmentedControl over the app-passed types, a
 *   SearchField, and the linkable rows — choosing links and closes.
 * - Unlink: a LONG PRESS on a linked row opens the actions menu (the
 *   BRIEF 23.24(7) sheet sized to its content) with «افصل الربط» in
 *   status-problem-fg.
 * - A new link appears with motion.fade; amounts inside the titles ride
 *   Money nodes so they hide with the page (§3.6-6).
 * - Screen reader: the list is named «مرتبط بـ»; a chip reads
 *   «<the object's name>» through its `link` role (§3.6-7).
 */
import { Fragment, isValidElement, useState, type ReactNode } from 'react';
import { Button } from '../Button/index';
import { LinkIcon } from '../../icons';
import { SearchField } from '../SearchField/index';
import { Section } from '../Section/index';
import { SegmentedControl } from '../SegmentedControl/index';
import { Sheet } from '../Sheet/index';
import { Surface } from '../Surface/index';
import { useAmountVisibility } from '../../lib/amount-visibility';
import { usePress } from '../../lib/use-press';
import { t } from '../../i18n/ar';
import type { LinkedObject, LinkedObjectsProps } from './LinkedObjects.types';
import './LinkedObjects.css';

/** The searchable text of a node (strings, numbers, nested children). */
function nodeText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join(' ');
  if (isValidElement(node)) {
    return nodeText((node.props as { children?: ReactNode }).children);
  }
  return '';
}

/** The chip (sm) — opens the object in layer.sheet-2 through onPress. */
function Chip({
  item,
  disabled,
  onPress,
  probe,
}: {
  item: LinkedObject;
  disabled?: boolean;
  onPress?: (item: LinkedObject) => void;
  probe?: boolean;
}) {
  const { isPressed, pressProps } = usePress({ onPress: () => onPress?.(item), disabled });
  // §6 (القرار 85): with the amounts hidden the circles keep their gray
  // shape — the meaning's color waits for the showing.
  const { hidden } = useAmountVisibility();
  const classes = [
    'mds-linked-chip',
    !hidden && item.direction !== undefined ? `mds-linked-chip--${item.direction}` : '',
    isPressed ? 'mds-linked-chip--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      role="link"
      className={classes}
      aria-label={nodeText(item.label)}
      disabled={disabled}
      /* The 48-high row (with its 4 block padding) is the touch zone; the
         chip visual height is 40 (9.1) — the documented exemption pattern
         of Button sm inside its 48 row (23.3). */
      data-ds-exempt={disabled ? undefined : ''}
      data-ds-check={probe ? 'linked-chip' : undefined}
      {...pressProps}
    >
      {item.leading ? <span className="mds-linked-chip-icon" aria-hidden="true">{item.leading}</span> : null}
      <span className="mds-linked-chip-label mds-type-label">{item.label}</span>
    </button>
  );
}

/** The row (md) — presses open, a LONG PRESS opens the actions menu. */
function Row({
  item,
  disabled,
  onPress,
  onLongPress,
}: {
  item: LinkedObject;
  disabled?: boolean;
  onPress?: (item: LinkedObject) => void;
  onLongPress?: (item: LinkedObject) => void;
}) {
  const { isPressed, pressProps } = usePress({
    onPress: () => onPress?.(item),
    onLongPress: () => onLongPress?.(item),
    disabled,
  });
  const { hidden } = useAmountVisibility();
  const classes = [
    'mds-linked-row',
    !hidden && item.direction !== undefined ? `mds-linked-row--${item.direction}` : '',
    isPressed ? 'mds-linked-row--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      role="button"
      tabIndex={0}
      className={classes}
      aria-label={nodeText(item.label)}
      data-ds-exempt={disabled ? undefined : ''}
      {...pressProps}
    >
      {item.leading ? <span className="mds-linked-row-icon" aria-hidden="true">{item.leading}</span> : null}
      <span className="mds-linked-row-label mds-type-body">{item.label}</span>
      {item.trailing ? <span className="mds-linked-row-status">{item.trailing}</span> : null}
    </div>
  );
}

/** «اربط كائناً»: the type segments, the search, the linkable rows. */
function LinkSheet({
  types,
  linkable,
  linked,
  onDismiss,
  onLink,
}: {
  types: readonly { value: string; label: string }[];
  linkable: readonly LinkedObject[];
  linked: readonly LinkedObject[];
  onDismiss: () => void;
  onLink: (item: LinkedObject) => void;
}) {
  const [segment, setSegment] = useState(types[0]?.value ?? '');
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const rows = linkable.filter((item) => {
    if (types.length > 0 && segment !== '' && item.mode !== undefined && item.mode !== segment) {
      return false;
    }
    return needle === '' || nodeText(item.label).toLowerCase().includes(needle);
  });
  return (
    <Sheet label={t('linked.add')} onDismiss={onDismiss}>
      <div className="mds-linked-sheet">
        {types.length > 0 ? (
          <SegmentedControl
            leading={types.map((option) => ({ value: option.value, label: option.label }))}
            value={segment}
            onChange={setSegment}
            label={t('linked.types')}
          />
        ) : null}
        {linkable.length >= 6 ? (
          <SearchField
            label={t('linked.add')}
            placeholder={t('search.in', { area: t('linked.section') })}
            value={query}
            onChange={setQuery}
          />
        ) : null}
        {rows.length === 0 ? (
          <p className="mds-linked-empty mds-type-body">{t('linked.nothing')}</p>
        ) : (
          <div className="mds-linked-candidates" role="list" aria-label={t('linked.add')}>
            {rows.map((item) => (
              <Fragment key={item.value}>
                <LinkedCandidateRow
                  item={item}
                  linked={linked.some((current) => current.value === item.value)}
                  onPick={() => onLink(item)}
                />
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </Sheet>
  );
}

function LinkedCandidateRow({
  item,
  linked,
  onPick,
}: {
  item: LinkedObject;
  linked: boolean;
  onPick: () => void;
}) {
  const { isPressed, pressProps } = usePress({ onPress: onPick });
  const classes = [
    'mds-linked-row',
    'mds-linked-candidate',
    isPressed ? 'mds-linked-row--pressed' : '',
    linked ? 'mds-linked-candidate--linked' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      role="button"
      tabIndex={0}
      className={classes}
      aria-label={nodeText(item.label)}
      aria-disabled={linked || undefined}
      data-ds-exempt={linked ? undefined : ''}
      {...pressProps}
    >
      {item.leading ? <span className="mds-linked-row-icon" aria-hidden="true">{item.leading}</span> : null}
      <span className="mds-linked-row-label mds-type-body">{item.label}</span>
      {linked ? <span className="mds-linked-candidate-mark mds-type-caption">{t('linked.linked')}</span> : null}
    </div>
  );
}

/** The actions menu (BRIEF 23.24(7)): a content-height sheet of 56 rows,
 * the destructive action in status-problem-fg. */
function ActionsMenu({
  item,
  onDismiss,
  onUnlink,
}: {
  item: LinkedObject;
  onDismiss: () => void;
  onUnlink: () => void;
}) {
  return (
    <Sheet label={nodeText(item.label)} onDismiss={onDismiss}>
      <div className="mds-linked-menu" role="menu" aria-label={t('linked.unlink')}>
        <button
          type="button"
          role="menuitem"
          className="mds-linked-menu-row mds-type-body"
          onClick={onUnlink}
        >
          {t('linked.unlink')}
        </button>
      </div>
    </Sheet>
  );
}

export function LinkedObjects({
  items,
  size = 'sm',
  types = [],
  linkable = [],
  onPress,
  onChange,
  disabled,
  className,
  id,
  style,
  ref,
  ...rest
}: LinkedObjectsProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [menuFor, setMenuFor] = useState<LinkedObject | null>(null);

  // §3.6-4: in the card, no links = nothing at all.
  if (size === 'sm' && items.length === 0) {
    return null;
  }

  const rootClasses = [
    'mds-linked',
    /* Full literals (not a template) so the registry knows both roots. */
    size === 'md' ? 'mds-linked--md' : 'mds-linked--sm',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (size === 'sm') {
    return (
      <div
        ref={ref}
        id={id}
        style={style}
        className={rootClasses}
        data-ds-check="linked-objects"
        {...rest}
      >
        <div className="mds-linked-scroll" role="list" aria-label={t('linked.section')}>
          {items.map((item, index) => (
            <Chip
              key={item.value}
              item={item}
              disabled={disabled}
              onPress={onPress}
              probe={index === 0}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      className={rootClasses}
      data-ds-check="linked-objects"
      {...rest}
    >
      {items.length > 0 ? (
        <Section label={t('linked.section')} caption={items.length}>
          <Surface>
            {items.map((item) => (
              <Row
                key={item.value}
                item={item}
                disabled={disabled}
                onPress={onPress}
                onLongPress={setMenuFor}
              />
            ))}
          </Surface>
        </Section>
      ) : null}
      {/* §3.6-2: under the surface — compact secondary, the link icon, NO «+».
          The 48-high wrapper is the touch zone; the sm button's visual is
          44 (23.3) — the Button-sm-in-its-48-row pattern. */}
      <div className="mds-linked-add">
        <Button
          variant="secondary"
          size="sm"
          leading={<LinkIcon size={20} />}
          disabled={disabled}
          data-ds-exempt={disabled ? undefined : ''}
          onPress={() => setSheetOpen(true)}
        >
          {t('linked.add')}
        </Button>
      </div>
      {sheetOpen ? (
        <LinkSheet
          types={types}
          linkable={linkable}
          linked={items}
          onDismiss={() => setSheetOpen(false)}
          onLink={(item) => {
            setSheetOpen(false);
            onChange?.([...items, item]);
          }}
        />
      ) : null}
      {menuFor ? (
        <ActionsMenu
          item={menuFor}
          onDismiss={() => setMenuFor(null)}
          onUnlink={() => {
            setMenuFor(null);
            onChange?.(items.filter((current) => current.value !== menuFor.value));
          }}
        />
      ) : null}
    </div>
  );
}
