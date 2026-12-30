/**
 * AmountVisibilityToggle.types.ts — props of the amounts toggle (BRIEF 23.22).
 *
 * The component displays the app-owned visibility state (from the context,
 * never a prop) and reports the requested change back through the unified
 * `onChange` (23.18). The library never stores the state (BRIEF 11, 16.20).
 */
import type { ButtonHTMLAttributes } from 'react';
import type { Ref } from 'react';
import type { Density } from '../../lib/types';
export interface AmountVisibilityToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
    /** Called with the requested visibility after a press; the app applies it to AmountVisibilityProvider. */
    onChange?: (visible: boolean) => void;
    /** Disabled look: icon in disabled-fg (BRIEF 23.2). */
    disabled?: boolean;
    /** regular = 48 touch; large = driver mode 56 (BRIEF 23.18, 7). */
    density?: Density;
    /**
     * `tone="on-anchor"` (DIAGNOSIS 269) — the eye rides a DARK (anchor)
     * card: its ink becomes the card's own secondary ink (on-anchor-secondary,
     * 6.35:1) instead of text-secondary, which is unreadable there. Disabled
     * keeps the one disabled colour of the system (DIAGNOSIS 204). HeroSurface's
     * dark card passes this tone; a host's own dark hero passes it too instead
     * of repainting the component from outside.
     */
    tone?: 'on-anchor';
    /** React 19 ref-as-prop on the button. */
    ref?: Ref<HTMLButtonElement>;
}
