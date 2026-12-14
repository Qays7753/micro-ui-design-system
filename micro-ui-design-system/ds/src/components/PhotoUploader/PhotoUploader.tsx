/**
 * PhotoUploader.tsx — the photo uploader (BATCH2-SPECS §1.11 + ADDENDUM
 * §2.3).
 *
 * - A 3-column grid (criterion 1) with 8 (space) gaps; the tile is
 *   square — side = (container − 16) ÷ 3 (م-ر2), via aspect-ratio.
 * - The ADD tile (first): surface-well, r-md, the camera icon 24 in
 *   text-secondary and «أضف صورة» caption-strong. It opens the device
 *   picker (accept = JPEG/PNG/WebP, §2.3); a hidden file input carries
 *   it. Rejections never enter the grid: each reason shows once per
 *   cause under the grid in caption status-problem-fg (§2.3) and clears
 *   on the next successful add. At max the add tile disappears.
 * - The PHOTO tile: the image with a center crop, r-md, a 1px inner
 *   entity-image-edge border. The FIRST photo is the cover: a neutral
 *   StatusBadge «الغلاف» in its bottom-start corner at 4. The top-end
 *   corner: the `more` IconButton on a 32 toast-bg circle with the
 *   on-dark icon — its touch zone (48) extends beyond the tile
 *   (criterion 2).
 * - UPLOADING: the image pulses (motion.skeleton-pulse on its opacity)
 *   and NO buttons ride the tile. FAILED: a border.draft
 *   status-problem-fg border and the `retry` IconButton on the toast-bg
 *   circle (§1.11-4).
 * - The `more` sheet (23.24 (7)): «اجعلها الغلاف»، «قدّمها»، «أخّرها»،
 *   «احذف الصورة» last in status-problem-fg. قدّمها/أخّرها reorder the
 *   list WITHOUT the drag (criterion 3); delete opens ConfirmSheet
 *   (criterion 4); the cover choice moves the photo first.
 * - Reordering ALSO rides long-press + drag: the tile lifts
 *   scale(motion.drag-lift-scale) with the float elevation, pointer
 *   moves swap the neighbours live, release drops (§1.11-5).
 * - Screen reader (§1.11-7): «صورة 1 من 4، الغلاف»; an add announces
 *   «تُرفع الصورة» politely; a failure «لم تُرفع الصورة» immediately.
 * - 200%: the tiles stay fixed, the add label breaks (§1.11-6). 320: the
 *   tile is 90 (the arithmetic's own result).
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { CameraIcon, MoreIcon, RetryIcon } from '../../icons';
import { usePress } from '../../lib/use-press';
import { Button } from '../Button/index';
import { ConfirmSheet } from '../ConfirmSheet/index';
import { IconButton } from '../IconButton/index';
import { Sheet } from '../Sheet/index';
import { StatusBadge } from '../StatusBadge/index';
import type { PhotoItem, PhotoUploaderProps } from './PhotoUploader.types';
import './PhotoUploader.css';

/** ADDENDUM §2.3: the per-image cap (5MB) and the formats. */
const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = 'image/jpeg,image/png,image/webp';
const ACCEPTED_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'];

/** The rejection reason keys (§2.3), typed. */
const REJECTION_KEYS: Readonly<Record<string, 'photo.tooBig' | 'photo.badType' | 'photo.tooMany'>> = {
  'photo.tooBig': 'photo.tooBig',
  'photo.badType': 'photo.badType',
  'photo.tooMany': 'photo.tooMany',
};

export function PhotoUploader({
  label,
  items,
  max = 6,
  single = false,
  onChange,
  disabled = false,
  state = 'idle',
  className,
  id,
  style,
  ref,
  ...rest
}: PhotoUploaderProps) {
  const [rejections, setRejections] = useState<string[]>([]);
  const [menuFor, setMenuFor] = useState<string | undefined>(undefined);
  const [confirmFor, setConfirmFor] = useState<string | undefined>(undefined);
  const [dragging, setDragging] = useState<string | undefined>(undefined);
  const input = useRef<HTMLInputElement | null>(null);
  // أ4 (2.3.5): the front camera's own input — capture=user.
  const cameraInput = useRef<HTMLInputElement | null>(null);
  const classes = ['mds-photo-uploader', disabled ? 'mds-photo-uploader--disabled' : '', className]
    .filter(Boolean)
    .join(' ');

  /** §1.11-7: the upload announcement rides a polite region. */
  const announce = useRef('');
  const [announcement, setAnnouncement] = useState('');

  /** The picked files: validated (§2.3), the good ones reported, each
   *  reason shown once per cause. In `single` (أ4, 2.3.5) the FIRST good
   *  file REPLACES the list — the one tile; `max` never applies. */
  const handleFiles = (files: FileList | null): void => {
    if (!files || files.length === 0) return;
    const reasons: string[] = [];
    const added: PhotoItem[] = [];
    for (const file of Array.from(files)) {
      if (file.size > MAX_BYTES) {
        if (!reasons.includes('photo.tooBig')) reasons.push('photo.tooBig');
        continue;
      }
      if (!ACCEPTED_TYPES.includes(file.type)) {
        if (!reasons.includes('photo.badType')) reasons.push('photo.badType');
        continue;
      }
      if (!single && items.length + added.length >= max) {
        if (!reasons.includes('photo.tooMany')) reasons.push('photo.tooMany');
        continue;
      }
      added.push({ value: `${file.name}-${file.size}`, url: URL.createObjectURL(file), state: 'uploading' });
    }
    if (added.length > 0) {
      setRejections(reasons.filter((r) => r !== 'photo.tooMany' || added.length === 0));
      announce.current = t('photo.srUploading');
      setAnnouncement(announce.current);
      onChange?.(single ? [added[0]] : [...items, ...added]);
      if (reasons.length > 0) {
        // the reasons that still apply (a partial add keeps the tooMany note)
        setRejections(reasons);
      }
    } else {
      setRejections(reasons);
    }
  };

  const move = (value: string, delta: -1 | 1): readonly PhotoItem[] => {
    const index = items.findIndex((item) => item.value === value);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= items.length) return items;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  };

  const menuTarget = items.find((item) => item.value === menuFor);

  // ---- أ4 (spec 3.1 §2.3.5): the driver's single photo ----
  // One 4:5 tile 160 wide; under it the two secondary sm buttons (or the
  // one «غيّر الصورة» after a photo rests). Upload/failure/rejection ride
  // the grid's own rules; the DriverCard-preview composition is the app's.
  if (single) {
    const item = items[0];
    const resting = item && item.state !== 'uploading' && item.state !== 'failed';
    return (
      <div ref={ref} id={id} style={style} className={classes} {...rest}>
        <div className="mds-photo-single">
          {item ? (
            <PhotoTile
              item={item}
              index={0}
              total={1}
              disabled={disabled}
              dragging={false}
              single
              onMenu={() => setMenuFor(item.value)}
              onRetry={() => onChange?.(
                items.map((one) => (one.value === item.value ? { ...one, state: 'uploading' as const } : one)),
              )}
              onDragStart={() => undefined}
              onDragOver={() => undefined}
              onDragEnd={() => undefined}
            />
          ) : (
            <AddTile disabled={disabled} onOpen={() => input.current?.click()} single />
          )}
          {resting ? (
            <div className="mds-photo-single-actions">
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                data-ds-exempt={disabled ? undefined : ''}
                onPress={() => input.current?.click()}
              >
                {t('photo.changePhoto')}
              </Button>
            </div>
          ) : !item ? (
            <div className="mds-photo-single-actions">
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                data-ds-exempt={disabled ? undefined : ''}
                onPress={() => cameraInput.current?.click()}
              >
                {t('photo.shootNow')}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={disabled}
                data-ds-exempt={disabled ? undefined : ''}
                onPress={() => input.current?.click()}
              >
                {t('photo.pickFromPhone')}
              </Button>
            </div>
          ) : null}
        </div>
        {rejections.length > 0 ? (
          <div className="mds-photo-rejections">
            {rejections.map((key) => (
              <span key={key} className="mds-photo-rejection mds-type-caption">{t(REJECTION_KEYS[key])}</span>
            ))}
          </div>
        ) : null}
        {state === 'error' && items.length === 0 ? (
          <span className="mds-photo-error mds-type-caption">{t('photo.needOne')}</span>
        ) : null}
        <span className="mds-visually-hidden" aria-live="polite">{announcement}</span>
        <input
          ref={input}
          type="file"
          accept={ACCEPT}
          className="mds-photo-input"
          tabIndex={-1}
          aria-hidden="true"
          data-ds-exempt=""
          disabled={disabled}
          onChange={(event) => {
            handleFiles(event.target.files);
            event.target.value = '';
          }}
        />
        <input
          ref={cameraInput}
          type="file"
          accept={ACCEPT}
          capture="user"
          className="mds-photo-input mds-photo-input--camera"
          tabIndex={-1}
          aria-hidden="true"
          data-ds-exempt=""
          disabled={disabled}
          onChange={(event) => {
            handleFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </div>
    );
  }

  return (
    <div ref={ref} id={id} style={style} className={classes} {...rest}>
      <div className="mds-photo-grid" role="list" aria-label={label}>
        {items.length < max ? (
          <AddTile
            disabled={disabled}
            onOpen={() => input.current?.click()}
          />
        ) : null}
        {items.map((item, index) => (
          <PhotoTile
            key={item.value}
            item={item}
            index={index}
            total={items.length}
            disabled={disabled}
            dragging={dragging === item.value}
            onMenu={() => setMenuFor(item.value)}
            onRetry={() => onChange?.(
              items.map((one) => (one.value === item.value ? { ...one, state: 'uploading' as const } : one)),
            )}
            onDragStart={() => setDragging(item.value)}
            onDragOver={(other) => {
              if (other !== item.value) {
                const from = items.findIndex((one) => one.value === item.value);
                const to = items.findIndex((one) => one.value === other);
                if (from >= 0 && to >= 0) {
                  const next = [...items];
                  [next[from], next[to]] = [next[to], next[from]];
                  onChange?.(next);
                }
              }
            }}
            onDragEnd={() => setDragging(undefined)}
          />
        ))}
      </div>
      {rejections.length > 0 ? (
        <div className="mds-photo-rejections">
          {rejections.map((key) => (
            <span key={key} className="mds-photo-rejection mds-type-caption">{t(REJECTION_KEYS[key])}</span>
          ))}
        </div>
      ) : null}
      {state === 'error' && items.length === 0 ? (
        <span className="mds-photo-error mds-type-caption">{t('photo.needOne')}</span>
      ) : null}
      <span className="mds-visually-hidden" aria-live="polite">{announcement}</span>
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        multiple
        className="mds-photo-input"
        tabIndex={-1}
        aria-hidden="true"
        data-ds-exempt=""
        disabled={disabled}
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = '';
        }}
      />
      {menuTarget ? (
        <Sheet label={label} onDismiss={() => setMenuFor(undefined)}>
          <div className="mds-photo-menu" role="menu" aria-label={label}>
            {menuTargetIndex(menuTarget, items) > 0 ? (
              <MenuRow label={t('photo.makeCover')} onPress={() => {
                onChange?.([menuTarget, ...items.filter((one) => one.value !== menuTarget.value)]);
                setMenuFor(undefined);
              }} />
            ) : null}
            {menuTargetIndex(menuTarget, items) > 0 ? (
              <MenuRow label={t('photo.moveEarlier')} onPress={() => {
                onChange?.(move(menuTarget.value, -1));
                setMenuFor(undefined);
              }} />
            ) : null}
            {menuTargetIndex(menuTarget, items) < items.length - 1 ? (
              <MenuRow label={t('photo.moveLater')} onPress={() => {
                onChange?.(move(menuTarget.value, 1));
                setMenuFor(undefined);
              }} />
            ) : null}
            <MenuRow label={t('photo.delete')} danger onPress={() => {
              setConfirmFor(menuTarget.value);
              setMenuFor(undefined);
            }} />
          </div>
        </Sheet>
      ) : null}
      {confirmFor ? (
        <ConfirmSheet
          label={t('photo.confirmTitle')}
          caption={t('photo.confirmCaption')}
          value={t('photo.delete')}
          onPress={() => {
            onChange?.(items.filter((one) => one.value !== confirmFor));
            setConfirmFor(undefined);
          }}
          onDismiss={() => setConfirmFor(undefined)}
        />
      ) : null}
    </div>
  );
}

function menuTargetIndex(target: PhotoItem, items: readonly PhotoItem[]): number {
  return items.findIndex((one) => one.value === target.value);
}

/** The add tile: surface-well, the camera icon and the word. In `single`
 *  (أ4, 2.3.5) the tile is the 4:5 driver tile (160 wide). */
function AddTile({ disabled, onOpen, single }: { disabled: boolean; onOpen: () => void; single?: boolean }) {
  const { isPressed, pressProps } = usePress({ onPress: onOpen, disabled });
  const classes = [
    'mds-photo-tile',
    'mds-photo-add',
    single ? 'mds-photo-tile--single' : '',
    isPressed ? 'mds-photo-add--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      type="button"
      className={classes}
      aria-label={t('photo.add')}
      disabled={disabled}
      data-ds-check={single ? 'photo-single-add' : 'photo-uploader'}
      {...pressProps}
    >
      <CameraIcon size={24} className="mds-photo-add-icon" />
      <span className="mds-photo-add-label mds-type-caption-strong">{t('photo.add')}</span>
    </button>
  );
}

/** One photo tile: the image, the cover badge, the more button, the
 *  upload pulse and the failed retry. In `single` (أ4, 2.3.5) the tile
 *  is the 4:5 driver tile: no cover badge, no more button, no drag. */
function PhotoTile({
  item,
  index,
  total,
  disabled,
  dragging,
  single,
  onMenu,
  onRetry,
  onDragStart,
  onDragOver,
  onDragEnd,
}: {
  item: PhotoItem;
  index: number;
  total: number;
  disabled: boolean;
  dragging: boolean;
  single?: boolean;
  onMenu: () => void;
  onRetry: () => void;
  onDragStart: () => void;
  onDragOver: (other: string) => void;
  onDragEnd: () => void;
}) {
  const cover = index === 0 && !single;
  const uploading = item.state === 'uploading';
  const failed = item.state === 'failed';
  const name = single
    ? t('photo.srSingle')
    : cover
      ? t('photo.srTileCover', { index: index + 1, total, cover: t('photo.cover') })
      : t('photo.srTile', { index: index + 1, total });
  const { pressProps } = usePress({
    onPress: () => undefined,
    onLongPress: single ? undefined : onDragStart,
    disabled: disabled || uploading,
  });
  const classes = [
    'mds-photo-tile',
    single ? 'mds-photo-tile--single' : '',
    'mds-photo-photo',
    uploading ? 'mds-photo-photo--uploading' : '',
    failed ? 'mds-photo-photo--failed' : '',
    dragging ? 'mds-photo-photo--dragging' : '',
  ]
    .filter(Boolean)
    .join(' ');

  useEffect(() => {
    if (failed) {
      // §1.11-7: the failure is announced immediately
      const live = document.createElement('span');
      live.className = 'mds-visually-hidden';
      live.setAttribute('role', 'alert');
      live.textContent = t('photo.srFailed');
      document.body.appendChild(live);
      const timer = window.setTimeout(() => live.remove(), 100);
      return () => {
        window.clearTimeout(timer);
        live.remove();
      };
    }
    return undefined;
  }, [failed]);

  return (
    <div
      className={classes}
      role={single ? undefined : 'listitem'}
      aria-label={failed ? t('photo.srTileFailed', { name }) : name}
      onPointerOver={!single && dragging ? (event) => {
        const other = (event.currentTarget as HTMLElement).dataset.photo;
        if (other) onDragOver(other);
      } : undefined}
      data-photo={item.value}
    >
      <div className="mds-photo-frame" {...(dragging ? {} : pressProps)} onPointerUp={dragging ? onDragEnd : undefined}>
        {item.url ? (
          <img src={item.url} alt="" className="mds-photo-image" draggable={false} />
        ) : (
          <div className="mds-photo-image mds-photo-image--missing" />
        )}
      </div>
      {cover ? (
        <span className="mds-photo-cover">
          <StatusBadge tone="neutral" label={t('photo.cover')} />
        </span>
      ) : null}
      {!uploading && !failed && !single ? (
        <span className="mds-photo-more">
          <IconButton label={t('photo.more')} onPress={onMenu} disabled={disabled}>
            <span className="mds-photo-circle" aria-hidden="true">
              <MoreIcon size={20} className="mds-photo-more-icon" />
            </span>
          </IconButton>
        </span>
      ) : null}
      {failed ? (
        <span className="mds-photo-retry">
          <IconButton label={t('photo.retry')} onPress={onRetry} disabled={disabled}>
            <span className="mds-photo-circle" aria-hidden="true">
              <RetryIcon size={20} className="mds-photo-retry-icon" />
            </span>
          </IconButton>
        </span>
      ) : null}
    </div>
  );
}

/** One menu row (23.24 (7)). */
function MenuRow({ label, danger, onPress }: { label: string; danger?: boolean; onPress: () => void }) {
  const { isPressed, pressProps } = usePress({ onPress });
  const classes = [
    'mds-photo-menu-row',
    danger ? 'mds-photo-menu-row--danger' : '',
    isPressed ? 'mds-photo-menu-row--pressed' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" role="menuitem" className={classes} {...pressProps}>
      <span className="mds-photo-menu-label mds-type-body-strong">{label}</span>
    </button>
  );
}
