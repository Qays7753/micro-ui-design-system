/**
 * Button.types.ts — props of the Button (BRIEF 9.3, 23.2, 23.3, 23.18).
 *
 * Unified names only: `variant` (primary · secondary · text · danger),
 * `size` (md = 52, sm = 44 inside a 48 touch zone), `loading`, `disabled`,
 * `leading`/`trailing` (one icon each, 23.3), `onPress`/`onLongPress`.
 * The label arrives as children — always dictionary text from the app
 * (BRIEF 24: verb + object, ≤ 3 words). Free design-value props are banned.
 */
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import type { ButtonVariant, Density, Size } from '../../lib/types';
/** md = 52 with radius 12 (radius.md, 1.7); sm = 44 visual inside a 48 touch zone (23.3). */
export type ButtonSize = Extract<Size, 'md' | 'sm'>;
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onPress' | 'onLongPress'> {
    /** Visual weight: primary · secondary · text · danger (23.18). */
    /** WHERE the button rides (1.7 ت3 + VISUAL-REVIEW-1.0 ق1/ج2, unit أ14).
     *  `auto` (the default, lib-review R1/13): a SECONDARY reads its place
     *  from the library's own containers — on a white library surface
     *  (Surface, a sheet panel, a card, an action bar…) it keeps the
     *  brand-selected-bg fill; anywhere else (the canvas floor, a sheet
     *  body) it takes the surface background + a hairline surface-edge
     *  border, because brand-selected-bg is 1.02:1 against canvas and read
     *  as no button at all. `surface` — force the fill on a hand-drawn white
     *  container of the app; `canvas` — force the outlined look; `focus` —
     *  a SECONDARY on the FOCUS surface (Surface focus, role.surface-focus)
     *  takes the surface background + surface-edge border treatment
     *  (ج2: «الزر الثانوي يصير خلفية surface + حد surface-edge، كما في ت3»). */
    mode?: 'auto' | 'surface' | 'canvas' | 'focus' | 'on-dark';
    /** DIAGNOSIS 276/1 (جولة الإصلاح ب5): the button fills its container's
     *  width — the journey screens' pinned bottom button. Off by default: a
     *  button is as wide as its content (the ActionBar and the Sheet reserve
     *  full width by themselves). */
    stretch?: boolean;
    variant?: ButtonVariant;
    /**
     * القرار 37 (P6.1): `tone="anchor"` — a SECONDARY riding a hero screen.
     * Border `border.draft` in brand-anchor, and the label/ink in
     * brand-anchor; the caller's icon carries the Fill weight. Takes the
     * filled primary's place in the action row whenever the screen has a
     * `HeroSurface` (the hero is the one dark block in the screen,
     * `MAIN-SCREENS` 3.1). Starts as a draft option (DESIGN-STANDARD 4.0
     * الجزء 12); on `primary`/`text`/`danger` it does nothing (a filled
     * primary next to a hero is the case the rule exists to replace).
     *
     * `tone="filled"` (DIAGNOSIS 269) — a DANGER button takes the filled
     * confirm look outside ConfirmSheet (problem-fg fill, on-anchor label;
     * pressed and disabled fall to the problem bg/fg pair exactly as the
     * sheet's confirm does). A host's destructive primary inside a plain
     * Sheet asks for it by name instead of repainting the class from
     * outside. On the other variants it does nothing (the filled primary
     * is already the default look; text stays text).
     */
    tone?: 'anchor' | 'filled';
    /**
     * `mode="on-dark"` (DIAGNOSIS 269) — the button rides a DARK surface (a
     * saved notice, a dark strip): a TEXT button's ink becomes
     * on-dark-action (23.12 — the toast action's own ink) because
     * brand-text has no contrast there. Press, hover and disabled keep
     * their text-button treatment; nothing changes for the other variants.
     */
    /** md (default, 52) · sm (44 inside the 48 touch zone) (23.3). */
    size?: ButtonSize;
    /** أ2 (spec 2.3.3): the driver density — md+large rides size.touch-driver
     *  (56), sm+large rides size.button-compact-large (48, its 56 touch from
     *  the container row like sm's 48). The font never grows (zoom for the
     *  finger, not the eye); every other state is unchanged at the new
     *  height. Reads the screen's DensityProvider; an explicit prop wins. */
    density?: Density;
    /** True while the action runs: spinner 20 replaces the icon, width fixed,
     *  aria-busy on (23.3, 23.24(1)); the caller swaps the label to the
     *  ongoing verb form («يحفظ…»). */
    loading?: boolean;
    /** MANAGE §3.4 (ح24/ح25, PLAN-MANAGE MA3) — the save lifecycle on the
     *  primary button, under the unified 23.18 name: `sending` replaces the
     *  LABEL with the spinner after motion.pending-delay (width fixed, the
     *  label keeps its box invisible); `saved` replaces it with ✓ (the
     *  selected icon 20 Bold in the button's own text color) revealed by
     *  the check-draw clip (left to right, never mirrored), announces
     *  «حُفظ» politely, and fires onSaveShown after motion.save-hold
     *  (save-hold-reduced under reduced motion); `failed` returns the label
     *  immediately with no motion. A `saved` arriving before the pending
     *  delay never shows the spinner (the early transition). */
    saveState?: 'idle' | 'sending' | 'saved' | 'failed';
    /** MANAGE §3.4 ن-خ19: fires once the saved state has held for
     *  motion.save-hold — the app closes the sheet, then lands the element
     *  (no Toast after the save, manage 5.3). */
    onSaveShown?: () => void;
    /** One leading icon (20, at the start) — most buttons have none (23.3). */
    leading?: ReactNode;
    /** One trailing direction icon (20, at the end) (23.3). */
    trailing?: ReactNode;
    /** Fired on release unless the press was cancelled (moved > 8px). */
    onPress?: () => void;
    /** Fired after the 500ms long-press while still held (lib/use-press). */
    onLongPress?: () => void;
    /** Disabled look of 23.2: disabled-bg + disabled-fg. */
    disabled?: boolean;
    /** React 19 ref-as-prop on the button element. */
    ref?: Ref<HTMLButtonElement>;
}
