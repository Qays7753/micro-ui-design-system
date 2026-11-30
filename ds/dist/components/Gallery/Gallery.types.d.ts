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
import type { HTMLAttributes, Ref } from 'react';
export interface GalleryItem {
    /** The image URL. */
    value: string;
    /** The alt word (the listing's title) for the screen reader. */
    caption?: string;
}
export interface GalleryProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'items'> {
    /** The photos in order (one item: no dots, no snap scroll). */
    items: readonly GalleryItem[];
    /** The current photo's index. */
    value?: number;
    /** Fires when the visible photo changes (scroll or the hidden
     *  previous/next buttons). */
    onChange?: (value: number) => void;
    /** The rendering mode: `inline` (the strip, the default) or `viewer`
     *  (the fullscreen layer — ADDENDUM §1.2). */
    mode?: 'inline' | 'viewer';
    /** Fires when the viewer asks to close (the X, Esc, the drag-down
     *  threshold). The app unmounts the mode — the exit motion is the
     *  honest close (و-2 item 30). */
    onDismiss?: () => void;
    /** React 19 ref-as-prop on the root element. */
    ref?: Ref<HTMLDivElement>;
}
