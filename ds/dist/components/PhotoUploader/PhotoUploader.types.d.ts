/**
 * PhotoUploader.types.ts — props of the photo uploader (BATCH2-SPECS
 * §1.11 + ADDENDUM §2.3, 23.18).
 *
 * The display photos of the market listing editor — NOT for delivery proof
 * (the deleted EvidenceSlot). The grid of square 3-column tiles: the ADD tile first,
 * then the photos (the first is the COVER). Rejection rules live here
 * (§2.3: 5MB per image, JPEG/PNG/WebP, 6 max) — a rejected file never
 * enters the grid; its reason shows once per cause under the grid and
 * disappears on the next successful add.
 */
import type { HTMLAttributes, Ref } from 'react';
export interface PhotoItem {
    /** The photo's stable identity. */
    value: string;
    /** The preview URL (a file/object/data URL). */
    url?: string;
    /** idle · uploading (the pulse, no buttons) · failed (the retry tile). */
    state?: 'idle' | 'uploading' | 'failed';
}
export interface PhotoUploaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
    /** The accessible name of the grid. */
    label: string;
    /** The photos; the FIRST is the cover (§1.11-2). */
    items: readonly PhotoItem[];
    /** The most photos (ADDENDUM §2.3: 6 — the add tile hides at max). */
    max?: number;
    /** Spec 3.1 §2.3.5 (unit أ4): the DRIVER's single photo. ONE 4:5 tile
     *  160 wide (size.driver-photo-tile) in the add tile's own shape
     *  (surface-well, radius.md, camera 24, «أضف صورة»); under it 12: two
     *  secondary sm buttons — «صوّر الآن» (the FRONT camera, capture=user)
     *  and «اختر من الهاتف». After the upload ONE button «غيّر الصورة»
     *  replaces them. Upload pulses, failure shows the draft border + the
     *  centered retry, rejections show under the tile — all exactly the
     *  grid's own rules. The DriverCard-preview composition that follows a
     *  successful upload (the photo + the name) belongs to the app's screen,
     *  not the library. */
    single?: boolean;
    /** Reports the changed list: adds, deletes, reorders (menu or drag),
     *  the cover change, and retries. */
    onChange?: (items: readonly PhotoItem[]) => void;
    /** Disables the uploader (23.2). */
    disabled?: boolean;
    /** idle · error — the error line «أضف صورة واحدة على الأقل» (§1.11-4). */
    state?: 'idle' | 'error';
    /** React 19 ref-as-prop on the grid root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
