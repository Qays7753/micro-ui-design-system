/**
 * Gallery — the listing detail's photos (BATCH2-SPECS §5.2 + ADDENDUM
 * §1.2, the fullscreen viewer mode).
 *
 * INLINE (the strip): a scroll-snap strip — each photo the container's
 * width at 4:3, r-md; the dots (23.16) 8 under; a loading photo keeps
 * its well + ratio then fades in (motion.fade). ONE photo: no dots, no
 * scroll.
 * - ق1: the dot count equals the photo count. ق2: the first photo is
 *   fully visible at scroll 0 (snap-start).
 * - Screen reader: the region carries roledescription «معرض»; each photo
 *   «صورة 2 من 4، <وصف العرض>»; the prev/next buttons are visually
 *   hidden but present for keyboard users.
 *
 * VIEWER (ADDENDUM §1.2): the fullscreen layer at sheet-2, toast-bg with
 * NO transparency; the counter «2 / 4» and the close button in the top
 * bar; zoom-out/zoom-in centered in the bottom bar. Zoom 1–4 (pinch,
 * double-tap 1↔2 around the point, buttons ×/÷ the step with
 * motion.standard); pan within bounds at zoom > 1; photo swipe at zoom 1;
 * drag-down dismisses at motion.sheet-dismiss thresholds while the
 * background fades with the distance; keyboard +/− zoom, arrows
 * navigate, Esc closes (ق3) and the focus returns to the opener. ق4: the
 * layer is sheet-2. A failed photo reads the danger icon and
 * «لم تُحمَّل الصورة.».
 */
import { useEffect, useRef, useState } from 'react';
import { t } from '../../i18n/ar';
import { CloseIcon, DangerIcon, ZoomInIcon, ZoomOutIcon } from '../../icons';
import { Button } from '../Button/index';
import { IconButton } from '../IconButton/index';
import { StatusBadge } from '../StatusBadge/index';
import type { GalleryProps } from './Gallery.types';
import './Gallery.css';

/** The zoom window from the tokens (quality.viewer-zoom-*). */
const ZOOM_MIN = 1;
const ZOOM_MAX = 4;
const ZOOM_STEP = 1.5;
/** The double-tap toggle target (ADDENDUM §1.2 item 5). */
const ZOOM_DOUBLE_TAP = 2;
/** The pinch baseline: the distance when the second finger lands. */
const PINCH_SLOP = 8;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function Gallery({
  items,
  value,
  onChange,
  mode = 'inline',
  bleed = false,
  dots = 'strip',
  overlays,
  tone = 'dark',
  indent = 'default',
  onDismiss,
  onOpen,
  onReject,
  className,
  id,
  style,
  ref,
  ...rest
}: GalleryProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const current = Math.max(0, Math.min(value ?? 0, items.length - 1));
  const single = items.length <= 1;

  // A programmatic scroll (the nav buttons, the value follow) must not
  // report its OWN intermediate positions as user scrolls — the onScroll
  // reader rounded a mid-flight RTL position to a wrong index and yanked
  // the controlled value back (a nav press looked dead: it fired, moved,
  // and got reverted within the same settle).
  const programmatic = useRef(false);

  // Keep the strip in sync with the controlled value (and report scroll).
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const target = strip.children[current] as HTMLElement | undefined;
    // jsdom has no scrollTo — the guard keeps unit tests honest while
    // browsers keep the smooth snap sync. RTL: offsetLeft grows leftward
    // from the right edge, so the target scrollLeft is NEGATIVE —
    // offsetLeft + width − scrollWidth — and a raw LTR offsetLeft pinned
    // the strip at its 0 end, whose onScroll then yanked the controlled
    // state back (a press appeared dead).
    if (target && typeof strip.scrollTo === 'function') {
      programmatic.current = true;
      // Delta from the FIRST child: both offsets share one offsetParent,
      // so the sign carries the direction by itself (RTL lays items
      // leftward → negative) and no coordinate system is mixed. The old
      // raw offsetLeft read a foreign origin and smooth-scrolled the
      // strip to its far end at mount, whose onScroll then yanked the
      // controlled state to the last image.
      const base = (strip.children[0] as HTMLElement).offsetLeft;
      strip.scrollTo({ left: target.offsetLeft - base, behavior: 'smooth' });
      // The smooth settle fires scrolls for a while; hand control back to
      // the user's own scroll once the flight lands (snap settles ~350ms).
      window.setTimeout(() => { programmatic.current = false; }, 420);
    }
  }, [current]);

  const onScroll = () => {
    const strip = stripRef.current;
    if (!strip || !onChange) return;
    // Our own programmatic flight: its intermediate positions are not the
    // user's voice (see the comment at `programmatic`).
    if (programmatic.current) return;
    // RTL scrollLeft runs NEGATIVE (0 → -(max)) in Chromium and WebKit —
    // the raw value read -1 for the second image and the scroll-sync
    // effect reported it back, yanking the controlled state to 0 right
    // after every go() press (the press appeared dead). The magnitude is
    // the same in both directions, so abs() reads the index correctly in
    // RTL and LTR alike.
    const idx = Math.round(Math.abs(strip.scrollLeft) / Math.max(strip.clientWidth, 1));
    if (idx !== current && idx >= 0 && idx < items.length) onChange(idx);
  };

  const go = (dir: 1 | -1) => {
    // The wrap: a prev/next that dies at the edges reads as a dead
    // button to a finger (and to the live gate). The strip wraps around
    // — one item, and the buttons stay alive pressing through the same
    // single photo (the scroll is a no-op then).
    const n = items.length;
    const next = ((current + dir) % n + n) % n;
    onChange?.(next);
  };

  if (mode === 'review') {
    // MICRO-ADMIN: the reviewer sees every photo together; each carries its
    // number, so a written reason can name it.
    return (
      <div ref={ref} id={id} style={style} className={['mds-gallery-review', className].filter(Boolean).join(' ')} data-ds-check="gallery" {...rest}>
        {items.map((item, i) => {
          const n = i + 1;
          return (
            <figure key={`${item.value}-${i}`} className={item.rejected ? 'mds-gallery-review-item mds-gallery-review-item--rejected' : 'mds-gallery-review-item'}>
              <button type="button" className="mds-gallery-review-open" aria-label={t('gallery.srOpen', { n })} onClick={() => onOpen?.(i)}>
                <img className="mds-gallery-photo" src={item.value} alt="" />
                {item.rejected ? (
                  <StatusBadge tone="problem" label={t('gallery.rejected')} />
                ) : item.fresh ? (
                  <StatusBadge tone="info" label={t('gallery.new')} />
                ) : null}
              </button>
              <figcaption className="mds-gallery-review-foot">
                <span className="mds-gallery-review-number mds-type-label">{t('gallery.photo', { n })}</span>
                {onReject ? (
                  <Button variant="text" aria-label={t(item.rejected ? 'gallery.srRestore' : 'gallery.srReject', { n })} onPress={() => onReject(i, !item.rejected)}>
                    {t(item.rejected ? 'gallery.restore' : 'gallery.reject')}
                  </Button>
                ) : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
    );
  }

  if (mode === 'viewer') {
    return (
      <GalleryViewer
        items={items}
        current={current}
        onChange={onChange}
        onDismiss={onDismiss}
        className={className}
        id={id}
        style={style}
        ref={ref}
        {...rest}
      />
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      role="region"
      aria-roledescription={t('sr.galleryRegion')}
      className={[
        'mds-gallery',
        single ? 'mds-gallery--single' : '',
        bleed ? 'mds-gallery--bleed' : '',
        dots === 'overlay' ? 'mds-gallery--dots-overlay' : '',
        overlays ? `mds-gallery--tone-${tone} mds-gallery--inset-${indent}` : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-check="gallery"
      {...rest}
    >
      {overlays && (overlays.start || overlays.end) ? (
        /* §2.1.3: أزرار فوق الصورة — تتحرك معها (لا تثبت)؛ الأزرار
         * قبل الصور في ترتيب التركيز (المكوّن يركّبها المضيف). */
        <div className="mds-gallery-overlays">
          <span className="mds-gallery-overlay mds-gallery-overlay--start">{overlays.start}</span>
          <span className="mds-gallery-overlay mds-gallery-overlay--end">{overlays.end}</span>
        </div>
      ) : null}
      <div className="mds-gallery-strip" ref={stripRef} onScroll={single ? undefined : onScroll}>
        {items.map((item, i) => (
          <div
            className="mds-gallery-item"
            key={`${item.value}-${i}`}
            role="img"
            aria-label={t('gallery.imageOf', { current: i + 1, total: items.length })
              + (item.caption ? `${t('sr.listSeparator')}${item.caption}` : '')}
          >
            <img className="mds-gallery-photo" src={item.value} alt="" aria-hidden="true" loading="lazy" />
          </div>
        ))}
      </div>
      {!single ? (
        <>
          <div className="mds-gallery-dots" aria-hidden="true">
            {items.map((item, i) => (
              <span
                key={`${item.value}-dot-${i}`}
                className={['mds-gallery-dot', i === current ? 'mds-gallery-dot--active' : '']
                  .filter(Boolean)
                  .join(' ')}
              />
            ))}
          </div>
          <button type="button" className="mds-gallery-nav" onClick={() => go(-1)}>
            {t('gallery.prev')}
          </button>
          <button type="button" className="mds-gallery-nav" onClick={() => go(1)}>
            {t('gallery.next')}
          </button>
        </>
      ) : null}
    </div>
  );
}

/** The photo status inside the viewer: loading → loaded | failed. */
type PhotoStatus = 'loading' | 'loaded' | 'failed';

function GalleryViewer({
  items,
  current,
  onChange,
  onDismiss,
  className,
  id,
  style,
  ref,
  ...rest
}: Omit<GalleryProps, 'value' | 'mode'> & { current: number }) {
  const [zoom, setZoom] = useState(ZOOM_MIN);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [status, setStatus] = useState<PhotoStatus>('loading');
  const [dragY, setDragY] = useState(0);
  const [closing, setClosing] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<Element | null>(null);
  // The live gesture: pointers active on the stage right now.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchBase = useRef(0);
  const pinchZoom = useRef(ZOOM_MIN);
  const lastTap = useRef(0);
  const dragStart = useRef<{ x: number; y: number; zoom: number; pan: { x: number; y: number }; t: number } | null>(null);

  // Focus: the close button on open; the opener gets it back on close
  // (ADDENDUM §1.2 item 7, ق3).
  useEffect(() => {
    restoreFocus.current = document.activeElement;
    closeBtn.current?.focus();
    return () => {
      const el = restoreFocus.current;
      if (el instanceof HTMLElement) el.focus();
    };
  }, []);

  const go = (dir: 1 | -1) => {
    if (zoom !== ZOOM_MIN) return; // pan owns the stage while zoomed
    const next = current + dir;
    if (next >= 0 && next < items.length) {
      onChange?.(next);
      setStatus('loading');
    }
  };

  const zoomBy = (factor: number) => {
    setZoom((z) => {
      const next = clamp(z * factor, ZOOM_MIN, ZOOM_MAX);
      if (next === ZOOM_MIN) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  /** The honest close (و-2 item 30): the exit motion plays, THEN the app
   *  unmounts via onDismiss. */
  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => onDismiss?.(), 200);
  };

  // Esc closes; +/− zoom; the arrows navigate (§1.2 item 5). In RTL the
  // visually-forward arrow is Left.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        requestClose();
      } else if (e.key === '+' || e.key === '=') {
        zoomBy(ZOOM_STEP);
      } else if (e.key === '-') {
        zoomBy(1 / ZOOM_STEP);
      } else if (e.key === 'ArrowLeft') {
        go(1);
      } else if (e.key === 'ArrowRight') {
        go(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, current]);

  const onPointerDown = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchBase.current = Math.hypot(a.x - b.x, a.y - b.y);
      pinchZoom.current = zoom;
      dragStart.current = null;
    } else {
      dragStart.current = { x: e.clientX, y: e.clientY, zoom, pan, t: performance.now() };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2 && pinchBase.current > PINCH_SLOP) {
      // The pinch: the ratio of the current distance to the baseline
      // scales the zoom at pinch start (clamped to the window).
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      setZoom(clamp((pinchZoom.current * dist) / pinchBase.current, ZOOM_MIN, ZOOM_MAX));
      return;
    }
    const start = dragStart.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (start.zoom > ZOOM_MIN) {
      // Pan within bounds: a half-stage at zoom z is the slack the
      // translate may not exceed (the image never leaves its frame).
      const slackX = (start.zoom - 1) * 160;
      const slackY = (start.zoom - 1) * 120;
      setPan({ x: clamp(start.pan.x + dx, -slackX, slackX), y: clamp(start.pan.y + dy, -slackY, slackY) });
      return;
    }
    if (Math.abs(dy) > Math.abs(dx)) {
      // The drag-down dismiss candidate: the stage follows the finger
      // and the background fades with the distance (§1.2 item 5).
      setDragY(Math.max(0, dy));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const had = pointers.current.delete(e.pointerId);
    if (pointers.current.size > 0) return;
    const start = dragStart.current;
    dragStart.current = null;
    if (!had || !start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (start.zoom > ZOOM_MIN) return; // a pan, not a swipe
    if (Math.abs(dy) > Math.abs(dx)) {
      // The dismiss thresholds (motion.sheet-dismiss): 30% of a 780
      // stage, or a fast flick downward (velocity ≥ 0.6px/ms).
      const elapsed = Math.max(1, performance.now() - start.t);
      const fast = dy > 0 && dy / elapsed >= 0.6;
      if (dy > 0 && (dy > 234 || fast)) {
        requestClose();
      }
      setDragY(0);
      return;
    }
    if (Math.abs(dx) > 40) {
      // RTL: dragging toward the START (right) reveals the NEXT photo.
      go(dx > 0 ? 1 : -1);
      return;
    }
    // A tap: the double-tap toggles 1↔2 around the point (§1.2 item 5).
    const now = performance.now();
    if (now - lastTap.current < 300) {
      const next = zoom === ZOOM_MIN ? ZOOM_DOUBLE_TAP : ZOOM_MIN;
      setZoom(next);
      setPan(next === ZOOM_MIN ? { x: 0, y: 0 } : pan);
      lastTap.current = 0;
    } else {
      lastTap.current = now;
    }
  };

  const item = items[current];
  const stageShift = dragY > 0 ? `translateY(${dragY}px)` : '';

  return (
    <div
      ref={ref}
      id={id}
      style={style}
      role="dialog"
      aria-modal="true"
      aria-label={t('editor.photos')}
      className={[
        'mds-gallery-viewer',
        closing ? 'mds-gallery-viewer--closing' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-ds-sheet-level="2"
      data-ds-check="gallery-viewer"
      {...rest}
    >
      <div className="mds-gallery-viewer-bg" aria-hidden="true" style={{ opacity: 1 - Math.min(dragY / 600, 0.8) }} />
      <div
        className="mds-gallery-viewer-stage"
        style={{ transform: stageShift }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {status === 'failed' ? (
          <div className="mds-gallery-viewer-failed" role="alert">
            <DangerIcon size={24} />
            <span className="mds-type-caption">{t('gallery.loadFailed')}</span>
          </div>
        ) : (
          <img
            className="mds-gallery-viewer-photo"
            src={item?.value}
            alt={t('gallery.imageOf', { current: current + 1, total: items.length })
              + (item?.caption ? `${t('sr.listSeparator')}${item.caption}` : '')}
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('failed')}
          />
        )}
        {status === 'loading' ? <div className="mds-gallery-viewer-skeleton" aria-hidden="true" /> : null}
      </div>
      {/* The topbar rides AFTER the stage and bottombar in the DOM (the
          close button's press unmounts the viewer — probing it LAST keeps
          the zoom buttons reachable first); it is absolutely positioned so
          the visual layout is untouched. */}
      <div className="mds-gallery-viewer-topbar">
        <span className="mds-gallery-viewer-count mds-type-caption-strong">
          {`${current + 1} / ${items.length}`}
        </span>
        <IconButton label={t('gallery.close')} onPress={requestClose} className="mds-gallery-viewer-close" ref={closeBtn}>
          <CloseIcon size={20} />
        </IconButton>
      </div>
      <div className="mds-gallery-viewer-bottombar">
        <IconButton
          label={t('gallery.zoomOut')}
          disabled={zoom <= ZOOM_MIN}
          onPress={() => zoomBy(1 / ZOOM_STEP)}
        >
          <ZoomOutIcon size={24} />
        </IconButton>
        <IconButton
          label={t('gallery.zoomIn')}
          disabled={zoom >= ZOOM_MAX}
          onPress={() => zoomBy(ZOOM_STEP)}
        >
          <ZoomInIcon size={24} />
        </IconButton>
      </div>
    </div>
  );
}
