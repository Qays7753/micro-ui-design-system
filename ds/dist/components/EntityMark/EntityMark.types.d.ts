/**
 * EntityMark.types.ts — props of the entity mark (BRIEF 9.3, 23.5, 23.24(4)).
 *
 * One neutral mark for every entity: a person/project renders the single
 * isolated initial of `value`; an object (fund, movement, order) renders its
 * type icon as `children`; an optional verification badge comes from `tone`
 * (done = approved ✓, waiting = pending clock) per 23.24(4). One background
 * and one text color for everyone — never per-name colors (23.5).
 */
import type { HTMLAttributes, ReactNode } from 'react';
import type { Ref } from 'react';
import type { Size } from '../../lib/types';
import type { Tone } from '../../tokens/tokens';
export interface EntityMarkProps extends HTMLAttributes<HTMLSpanElement> {
    /** sm = 32, md = 44, lg = 64 with radii 8/10/14 (23.18 EntityMark subset, 1.7),
     *  plus the two sizes of the approved account pages (item 280, MICRO-PANEL-2.0
     *  K05 and K08, measured on the model): `md-lg` = 56 (radius 14 — the photo of
     *  the «صورتك» row) and `xl` = 112 (radius 24 — the project photo card). */
    size?: Size | 'md-lg' | 'xl';
    /** The name; the mark renders its first letter in its isolated form (23.5). */
    value?: string;
    /** Spec 3.1 §2.3.4 (unit أ4): the photo URL — the mark becomes the
     *  photo itself: a CENTER crop filling the whole square with the inner
     *  hairline `entity-image-edge` edge (23.5). While it loads the mark
     *  keeps `entity-bg`; if the load FAILS (or no src at all) the letter
     *  rides exactly as before. Radii and sizes are the same ones. */
    src?: string;
    /** إصلاح 12 (02/01/2027): the camera badge of the approved account
     *  panel header (ACCOUNT-PANEL-1.0 §4.2, MICRO-PANEL-2.0 K01/K04): a
     *  `surface` circle of `size.entity-badge + 2 × size.entity-badge-overlap`
     *  (26 on the model) with a hairline `surface-edge` border and Camera
     *  Bold 14 in `text-primary`, riding the bottom-END corner and poking
     *  out by `size.entity-badge-overlap` (4). The start corner stays
     *  reserved for the verification badge. Presentational like the mark:
     *  the host (the header's whole mark is a button) names the action —
     *  «أضف صورة» without a photo, «غيّر الصورة» with one. */
    camera?: boolean;
    /** Optional verification badge: done → approved ✓, waiting → pending clock (23.24(4)). */
    /** Where the mark rides: `surface` (default, entity-bg) or `canvas`
     *  (entity-bg-canvas — the ContextBar switcher, 1.7 §3.1). */
    variant?: 'surface' | 'canvas';
    tone?: Tone;
    /** Object marks pass their type icon (FundCashIcon / FundBankIcon / FundWalletIcon) as children. */
    children?: ReactNode;
    /** React 19 ref-as-prop on the root span. */
    ref?: Ref<HTMLSpanElement>;
}
