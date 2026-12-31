/**
 * Gallery.types.ts — props of the listing photo gallery
 * (BATCH2-SPECS §5.2 + ADDENDUM §1.2, the fullscreen viewer mode).
 *
 * The listing detail's photos: a horizontal scroll-snap strip — each
 * photo the container's width at 4:3, r-md — and the 23.16 dots 8 under.
 * ONE photo: no dots, no scroll. Uploading is PhotoUploader, NOT this.
 *
 * The viewer mode (ADDENDUM §1.2): the fullscreen layer at sheet-2 with
 * the counter, the close button, the zoom buttons, pinch/keyboard zoom
 * (1–4), pan at zoom > 1, photo swipe at zoom 1, drag-down dismiss, and
 * Esc to close with focus restored to the opener.
 */
import type { HTMLAttributes, ReactNode, Ref } from 'react';
export interface GalleryItem {
    /** The image URL. */
    value: string;
    /** The alt word (the listing's title) for the screen reader. */
    caption?: string;
    /** MICRO-ADMIN (`review` only): added since the last published version. */
    fresh?: boolean;
    /** MICRO-ADMIN (`review` only): this photo is turned down. */
    rejected?: boolean;
}
/** One overlay button over the bleed photo strip (market §2.1.3). */
export interface GalleryOverlays {
    /** The start-side button (back in M-09's detail) — rendered content. */
    start?: ReactNode;
    /** The end-side button — `save` ALONE in M-09 (owner decision
     *  2026-12-13): share and report ride the sub bar's `more`† sheet. */
    end?: ReactNode;
}
export interface GalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'items'> {
    /** The photos in order (one item: no dots, no snap scroll). */
    items: readonly GalleryItem[];
    /** Market §2.1.3 (A9): the photos ride the FULL screen width — no
     *  border radius, the 4:3 ratio stays, and the dots sit under the
     *  photo INSIDE the screen margins. Default keeps the padded strip
     *  exactly as it was. */
    bleed?: boolean;
    /** Market §2.1.3 (A9): buttons over the photo — each host-rendered
     *  node rides its own `size.bar-button` (40) toast-bg circle with a
     *  48 touch zone, space-8 from the top OF THE IMAGE (M-09's gallery
     *  rides under the sub bar, which owns the top safe area) and the
     *  screen margin from the sides; they scroll WITH the photo
     *  (never fixed). */
    overlays?: GalleryOverlays;
    /** 13-market S12/S13 (the kit): the dots ride ON the photo — a
     *  compact pill at bottom 12, centered (scrim-gallery background,
     *  r-full, padding 6 8): idle dot 6 in white/55, the active one
     *  stretches to 14 solid surface. The strip keeps its own 23.16
     *  look (naked 8-dot rows under the photo) — this mode is the
     *  market detail's literal kit look alone. Default `strip`. */
    dots?: 'strip' | 'overlay';
    /** لون حلقات أزرار الطرف فوق الصورة (الحفظ ونحوه — 23.18 tone):
     *  `dark` (الافتراضي) حلقة toast-bg وأيقونة on-dark؛ `light` حلقة
     *  surface وأيقونة brand-text (نموذج تفاصيل الإعلان S12 — جولة
     *  المكوّنات: كانت قواعد من خارجه). */
    tone?: 'dark' | 'light';
    /** بُعد أزرار الطرف عن حافة الصورة: `default` (الافتراضي) أعلى 8
     *  وجانب هامش الشاشة؛ `frame` أعلى 12 وجانب 12 (نموذج S12 نفسه:
     *  الحلقة 40 عند 12/12). */
    indent?: 'default' | 'frame';
    /** The current photo's index. */
    value?: number;
    /** Fires when the visible photo changes (scroll or the hidden
     *  previous/next buttons). */
    onChange?: (value: number) => void;
    /** The rendering mode: `inline` (the strip, the default) or `viewer`
     *  (the fullscreen layer — ADDENDUM §1.2). */
    mode?: 'inline' | 'viewer' | 'review';
    /** `review`: every photo at once in a grid. A press on a photo asks the
     *  app to open it large (`viewer`). */
    onOpen?: (index: number) => void;
    /** `review`: the button under a photo turned it down or restored it. */
    onReject?: (index: number, rejected: boolean) => void;
    /** Fires when the viewer asks to close (the X, Esc, the drag-down
     *  threshold). The app unmounts the mode — the exit motion is the
     *  honest close (و-2 item 30). */
    onDismiss?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
