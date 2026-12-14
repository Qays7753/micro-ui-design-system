/**
 * SlideToConfirm.types.ts — props of the driver's slide-to-confirm
 * control (BATCH2-SPECS §1.13).
 *
 * Driver mode ONLY — the step that changes the task's state («تمّ
 * التسليم»); never for the owner, never for a delete. The whole track
 * is ONE native button: activation (click/keyboard/screen reader)
 * opens ConfirmSheet with the same result (criterion 3); dragging the
 * handle to the ratio or holding it confirms directly (criteria 1–2).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface SlideToConfirmProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onChange' | 'children' | 'onClick' | 'disabled' | 'type'> {
    /** The visible track label, the app's words — «اسحب: تمّ التسليم». */
    label: string;
    /** Fires once the confirmation completes (slide, hold, or sheet). */
    onChange?: () => void;
    /** Disables the track (23.2): disabled-bg track, disabled-fg handle. */
    disabled?: boolean;
    /** idle · loading (the spinner after the confirm) · done (✓ check-draw). */
    state?: 'idle' | 'loading' | 'done';
    /** React 19 ref-as-prop on the root button. */
    ref?: Ref<HTMLButtonElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
