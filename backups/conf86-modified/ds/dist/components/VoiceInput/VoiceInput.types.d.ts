/**
 * VoiceInput.types.ts — props of the voice input (BATCH2-SPECS §1.12 +
 * ADDENDUM §2.13, 23.18).
 *
 * INSIDE AskPanel and the AskButton long-press ONLY — never in forms.
 * The value is the transcript; the review TextArea carries it after the
 * recording (no auto-send, criterion 1).
 */
import type { HTMLAttributes, Ref } from 'react';
export interface VoiceInputProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'children'> {
    /** The transcript; undefined = nothing recorded yet. */
    value?: string;
    /** idle · loading — the loading rides the Ask flow's own states. */
    state?: 'idle' | 'loading';
    /** Reports the growing transcript while recording and after. */
    onChange?: (value: string) => void;
    /** Disables the mic and the field (23.2). */
    disabled?: boolean;
    /** The permission was denied: the notice line shows (§1.12-4). */
    permissionDenied?: boolean;
    /** The browser has no speech recognition: the mic button never
     *  renders (§1.12-4). */
    supported?: boolean;
    /** Decision 74(هـ): the ask panel's inline presentation — the
     *  recording visual (the wave + «يسجّل» + the clock, then the
     *  trailing stop) renders as a FLAT cluster the host seats in its
     *  field's own place (AskPanel swaps the placeholder for it), with
     *  NO bar floor of its own — the host's box is the surface. The
     *  default bar keeps the standalone size.field bar (§1.12) and its
     *  own review row; inline seats the review in the HOST's field. */
    presentation?: 'bar' | 'inline';
    /** Decision 74(هـ): reports the recording's start and every end to
     *  the host — AskPanel hides its field's placeholder while the
     *  inline cluster takes the field's place. Fires on each transition
     *  (an idle mount reports false harmlessly). */
    onRecordingChange?: (recording: boolean) => void;
    /** React 19 ref-as-prop on the root. */
    ref?: Ref<HTMLDivElement>;
    /** Standard pass-throughs. */
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    /** Arbitrary data attributes ride the root (the gates' data-ds-check). */
    [key: `data-${string}`]: string | number | boolean | undefined;
}
